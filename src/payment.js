import {D,zero} from './decimal.js';
export const paymentMethods={advance:'100% advance',split:'Advance + balance (T/T)',tt:'T/T at agreed milestone',lcSight:'Letter of credit — sight',lcUsance:'Letter of credit — usance',dp:'Documents against payment (D/P)',da:'Documents against acceptance (D/A)',open:'Open account',consignment:'Consignment (estimated collection)',escrow:'Escrow',custom:'Custom split',milestones:'Custom multi-installment schedule'};
export function defaultPayment(){return {method:'advance',advance:'100',days:'0',finance:'none',principal:'',annual:'',financeDays:'',payer:'seller'};}
export function paymentPreset(method){return {...defaultPayment(),method,advance:method==='advance'?'100':method==='split'?'30':method==='custom'?'':'0',days:['advance','lcSight','dp','tt','split','escrow'].includes(method)?'0':'',...(method==='milestones'?{installments:[{percent:'30',day:'-10',label:'Deposit'},{percent:'40',day:'0',label:'Shipment'},{percent:'30',day:'30',label:'Balance'}]}:{})};}
function validPaymentDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<'1900-01-01')return false;const d=new Date(s+'T00:00:00Z');return !Number.isNaN(d.valueOf())&&d.toISOString().slice(0,10)===s;}
function dateDays(a,b){return (Date.parse(b+'T00:00:00Z')-Date.parse(a+'T00:00:00Z'))/86400000;}
function datePlus(date,offset){if(!date||!offset||offset.d!==1n||offset.n < -365000n||offset.n > 365000n)return null;const d=new Date(Date.parse(date+'T00:00:00Z')+Number(offset.n)*86400000);if(Number.isNaN(d.valueOf()))return null;const result=d.toISOString().slice(0,10);return validPaymentDate(result)?result:null;}
// Financing principal is explicitly entered in reporting currency; never infer loan from payment method.
export function paymentCosts(p,dec,errors,missing){if(!p){missing.push('Payment assessment missing');return {cost:zero};} if(!Object.hasOwn(paymentMethods,p.method))errors.push('Invalid payment method');let a,days,installments=null;if(p.method==='milestones'){if(!Array.isArray(p.installments)||p.installments.length<2||p.installments.length>20){errors.push('Enter 2–20 payment installments');}else{installments=p.installments.map((row,i)=>{const percent=dec(row.percent,`Installment ${i+1} %`,missing),day=dec(row.day,`Installment ${i+1} day`,missing,{signed:true});if(day&&day.d!==1n)errors.push('Installment day must be whole');return {percent,day,label:row.label||`Installment ${i+1}`};});if(installments.every(x=>x.percent&&x.day)){const total=installments.reduce((n,x)=>n.add(x.percent),zero);if(total.cmp('100')!==0)errors.push('Installment percentages must total 100%');}else installments=null;}}else{a=dec(p.advance,'Payment advance %',missing);days=dec(p.days,'Balance days after shipment',missing);if(a&&a.cmp('100')>0)errors.push('Advance exceeds 100%');if(p.method==='advance'&&a&&a.cmp('100')!==0)errors.push('100% advance requires full advance');if(a&&days&&a.cmp('100')===0&&days.cmp(zero)!==0)errors.push('No balance remains; balance days must be zero');if(days&&days.d!==1n)errors.push('Payment days must be whole');}let cost=zero;
 const shipmentDate=p.shipmentDate||'';if(shipmentDate&&!validPaymentDate(shipmentDate))errors.push('Invalid shipment date');
 if(p.finance==='manual'){const principal=dec(p.principal,'Financed principal',missing),annual=dec(p.annual,'Annual finance rate %',missing),duration=dec(p.financeDays,'Finance days',missing);if(duration&&duration.d!==1n)errors.push('Finance days must be whole');if(principal&&annual&&duration)cost=principal.mul(annual).mul(duration).div('36500');}
 else if(p.finance==='cashflow'){
  const annual=dec(p.annual,'Annual finance rate %',missing),basis=p.dayCount;
  if(!['ACT/365','ACT/360'].includes(basis))errors.push('Select ACT/365 or ACT/360');
  if(!validPaymentDate(p.financeEnd))errors.push('Invalid financing end date');
  if(!Array.isArray(p.cashFlows)||p.cashFlows.length<1||p.cashFlows.length>20)errors.push('Enter 1–20 financing cash flows');
  else if(annual&&['ACT/365','ACT/360'].includes(basis)&&validPaymentDate(p.financeEnd)){
   let balance=zero,previous=null;const events=p.cashFlows.map((x,i)=>({row:x,i})).sort((a,b)=>String(a.row.date).localeCompare(String(b.row.date))||a.i-b.i);
   for(const {row,i} of events){
    if(!validPaymentDate(row.date)||row.date>p.financeEnd){errors.push('Invalid cash-flow date or date after financing end');continue;}
    const amount=dec(row.amount,'Cash flow '+(i+1)+' amount',missing);
    if(!['draw','repay'].includes(row.kind)){errors.push('Invalid cash-flow type');continue;}
    if(previous)cost=cost.add(balance.mul(annual).mul(String(dateDays(previous,row.date))).div(basis==='ACT/365'?'36500':'36000'));
    if(amount){balance=row.kind==='draw'?balance.add(amount):balance.sub(amount);if(balance.cmp(zero)<0)errors.push('Cash-flow repayment exceeds outstanding principal');}
    previous=row.date;
   }
   if(previous&&balance.cmp(zero)>=0)cost=cost.add(balance.mul(annual).mul(String(dateDays(previous,p.financeEnd))).div(basis==='ACT/365'?'36500':'36000'));
  }
 }else if(p.finance!=='none')missing.push('Financing assessment missing');
 if(validPaymentDate(shipmentDate)){if(installments&&installments.some(x=>!datePlus(shipmentDate,x.day)))errors.push('Installment due date is outside supported range');else if(!installments&&days&&!datePlus(shipmentDate,days))errors.push('Balance due date is outside supported range');}
 if(!['seller','buyer'].includes(p.payer))errors.push('Invalid finance payer');return {cost,a,days,installments,payer:p.payer,method:p.method,shipmentDate:validPaymentDate(shipmentDate)?shipmentDate:null};}
// Distribute the rounded shipment total in whole minor units using largest remainders.
// Ties are resolved in schedule order. These amounts are for display/invoicing;
// the underlying quote and all cost calculations remain exact rationals.
export function paymentSchedule(p,quote,minorDigits=2){
 if(!quote || !Number.isInteger(minorDigits) || minorDigits<0 || minorDigits>6 || quote.cmp(zero)<0)return null;
 const scale=10n**BigInt(minorDigits), scaled=quote.n*scale;
 const total=new D(scaled/quote.d+(2n*(scaled%quote.d)>=quote.d?1n:0n),scale);
 let parts;
 if(p.installments){
  if(p.installments.reduce((n,x)=>n.add(x.percent),zero).cmp('100')!==0)return null;
  parts=p.installments;
 }else{
  if(!p.a||!p.days||p.a.cmp('100')>0)return null;
  parts=[{percent:p.a},{percent:D.of('100').sub(p.a)}];
 }
 const ideals=parts.map(x=>total.mul(x.percent).div('100'));
 const floors=ideals.map(x=>x.floorMinor(minorDigits));
 const totalMinor=total.floorMinor(minorDigits);
 const remainder=totalMinor-floors.reduce((a,b)=>a+b,0n);
 const order=ideals.map((x,i)=>({i,fraction:x.sub(new D(floors[i],10n**BigInt(minorDigits)))})).sort((a,b)=>b.fraction.cmp(a.fraction)||a.i-b.i);
 for(let i=0;i<Number(remainder);i++)floors[order[i].i]++;
 const amounts=floors.map(n=>new D(n,10n**BigInt(minorDigits)));
 if(p.installments){
  const rows=parts.map((x,i)=>({...x,amount:amounts[i],dueDate:datePlus(p.shipmentDate,x.day)}));
  const advance=rows.filter(x=>x.day.cmp(zero)<0).reduce((n,x)=>n.add(x.amount),zero);
  return {advance,balance:total.sub(advance),rows,method:p.method,finance:p.cost};
 }
 return {advance:amounts[0],balance:amounts[1],days:p.days,balanceDueDate:datePlus(p.shipmentDate,p.days),method:p.method,finance:p.cost};
}
