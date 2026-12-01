import {D,zero,sum,minorString} from './decimal.js';
import {corridors,categories,units,statuses} from './rules.js';
import {termRules,maritime,suggestedPayer} from './incoterms.js';
import {paymentCosts,paymentSchedule} from './payment.js';
import {indiaDutyLayers} from './india-customs.js';
import {singaporeImportGst} from './singapore-customs.js';
import {importProfiles,jurisdictionTaxes} from './jurisdiction-customs.js';
import {validCountry,validCurrency,currencyDigits} from './registry.js';
const present=v=>typeof v==='string'&&v.trim()!=='';
const validEvidenceUrl=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!!u.hostname&&!u.username&&!u.password}catch{return false}};
const validDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'') && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10)===s;
export function evidenceStatus(e={},extra=false){
  if(!statuses.includes(e.status))return 'Missing';
  if(e.status==='Verified source'&&(!validEvidenceUrl(e.url||'')||!validDate(e.date)||!present(e.note)||!e.attested|| (extra&&(!present(e.tariffLine)||!present(e.originRule)||!present(e.proof)))))return 'Missing';
  return e.status;
}
export function calculate(model, {skipCap=false}={}){
 const errors=[], sellerMissing=[], buyerMissing=[], compliance=[], warnings=[];
 const issue=(arr,s)=>{if(!arr.includes(s))arr.push(s)};
 const dec=(v,label,missing=errors,{positive=false,signed=false}={})=>{if(!present(v)){issue(missing,label+' missing');return null}try{const x=D.of(v);if((!signed&&x.cmp(zero)<0)||(positive&&x.cmp(zero)<=0))throw Error();return x}catch{issue(errors,label+' invalid');return null}};
 const generic=model.customsMode==='generic', singapore=model.customsMode==='sg-gst', countryManual=model.customsMode==='country-manual', legacyCountry=countryManual&&importProfiles[model.destination]?.kind==='legacy', jurisdiction=countryManual&&!legacyCountry;
 const routeValid=validCountry(model.dispatch)&&validCountry(model.destination)&&model.dispatch!==model.destination;
 const rule=legacyCountry?(routeValid?{dispatch:model.dispatch,destination:model.destination,customsCurrency:importProfiles[model.destination].currency,terms:Object.keys(termRules)}:null):jurisdiction?(routeValid&&importProfiles[model.destination]?{dispatch:model.dispatch,destination:model.destination,customsCurrency:importProfiles[model.destination].currency,terms:Object.keys(termRules)}:null):singapore?(routeValid&&model.destination==='SG'?{dispatch:model.dispatch,destination:'SG',customsCurrency:'SGD',terms:Object.keys(termRules)}:null):generic?(routeValid?{dispatch:model.dispatch,destination:model.destination,terms:Object.keys(termRules)}:null):corridors[`${model.dispatch}-${model.destination}`];
 if(jurisdiction)compliance.push('Limited jurisdiction estimate: user-confirmed valuation, payable duties and rate; exemptions, other levies and recovery require independent review');
 if(singapore)compliance.push('Singapore GST estimate: user-confirmed value, duties and rate; exemptions and valuation require independent review');
 if(generic)compliance.push('Generic manual customs amounts; no legal or compliance determination');
 if(!rule||!rule.terms.includes(model.incoterm))return {unsupported:true,errors:['Unsupported corridor or Incoterm'],sellerMissing:[],buyerMissing:[],compliance:[],warnings:[]};
 const ddp=model.incoterm==='DDP';
 if(ddp)warnings.push('DDP estimate uses independent declared customs value; recheck valuation and tax treatment before quoting');
 if(ddp&&!model.ddpConfirmed)compliance.push('DDP: confirm seller can legally act as importer and pay import taxes at destination');
 if(maritime.includes(model.incoterm)&&model.mode!=='sea')errors.push('Maritime Incoterm requires sea transport');
 const report=model.currency;if(!validCurrency(report))errors.push('Unsupported reporting currency');
 if(!present(model.namedPlace))sellerMissing.push('Named delivery point missing');
 if(!['road','sea','air','rail','multimodal'].includes(model.mode))sellerMissing.push('Transport mode missing');
 const fx=(currency,missing,label)=>{if(!validCurrency(currency)){issue(errors,label+' invalid currency');return null}return currency===report?D.of('1'):dec(model.fx?.[currency],`${label}: commercial FX ${currency} → ${report}`,missing,{positive:true})};
 const items=model.items||[];if(!items.length)errors.push('At least one item required');
 const ids=new Set(); const lines=items.map((it,i)=>{
  const label=`Item ${i+1}`;if(!present(it.id)||ids.has(it.id))errors.push(label+' duplicate/missing ID');ids.add(it.id);
  if(!present(it.description))sellerMissing.push(label+' description missing');if(!validCountry(it.origin))compliance.push(label+' origin missing/invalid');
  if(!units.includes(it.unit))errors.push(label+' invalid unit');
  const qty=dec(it.quantity,label+' purchased quantity',sellerMissing,{positive:true}), sale=dec(it.saleable,label+' saleable quantity',sellerMissing,{positive:true}), inv=dec(it.invoiced,label+' invoiced quantity',sellerMissing,{positive:true}), weight=dec(it.weight,label+' allocation weight',sellerMissing,{positive:true});
  if(qty&&sale&&sale.cmp(qty)>0||sale&&inv&&inv.cmp(sale)>0)errors.push(label+' requires invoiced ≤ saleable ≤ purchased');
  if(['piece','carton'].includes(it.unit)&&[qty,sale,inv].some(q=>q&&q.d!==1n))errors.push(label+' requires whole pieces/cartons');
  const rate=dec(it.supplierRate,label+' supplier rate',sellerMissing), rateFx=fx(it.supplierCurrency,sellerMissing,label+' supplier');
  const purchase=qty&&rate&&rateFx?qty.mul(rate).mul(rateFx):zero;
  const indiaUae=(model.dispatch==='IN'&&model.destination==='AE')||(model.dispatch==='AE'&&model.destination==='IN');
  for(const [k,n] of [['hs6','HS6'],['tariff','destination tariff code'],['documents','permit/certificate review'],['cepa',indiaUae?'CEPA review':'preference review']]){
   const e=it.evidence?.[k]||{};let st=evidenceStatus(e,k==='cepa');
   if(k==='hs6'&&(!/^\d{6}$/.test(it.hs6||'')))st='Missing';
   if(k==='tariff'&&(!/^\d{7,14}$/.test(it.tariff||'')))st='Missing';
   if(st==='Missing')compliance.push(label+' '+n+' missing');
   if(k==='cepa'&&st==='Verified source'&&(e.tariffLine!==it.tariff||it.origin!==model.dispatch)){compliance.push(label+(indiaUae?' CEPA':' preference')+' tariff line or origin mismatch');st='Missing'}
  }
  return {it,label,qty,sale,inv,weight,rateFx,purchase,seller:purchase,extra:zero,buyer:zero,customs:null};
 });
 const totalWeight=sum(lines.map(l=>l.weight||zero));
 const refs=new Set(), seen=new Map(), covered=new Set(), charges=[],customFingerprints=new Set();
 for(const c of model.charges||[]){
  const ref=(c.ref||'').trim().toLowerCase(), label=c.ref||c.category||'Charge';
  if(!ref||refs.has(ref))issue(errors,'Duplicate or missing charge reference: '+label);refs.add(ref);
  if(!categories.includes(c.category))issue(errors,label+' invalid category');
  const scope=c.itemId||'all';const targets=scope==='all'?lines:lines.filter(l=>l.it.id===scope);if(!targets.length)issue(errors,label+' invalid item scope');
  const prev=seen.get(c.category)||new Set();if(c.category!=='custom'&&(prev.has(scope)||prev.has('all')||scope==='all'&&prev.size))issue(errors,'Overlapping charge category: '+c.category);prev.add(scope);seen.set(c.category,prev);
  for(const l of targets)covered.add(c.category+':'+l.it.id);
  if(!['seller','buyer'].includes(c.payer))issue(errors,label+' invalid payer');
  if(typeof c.inQuote!=='boolean')issue(errors,label+' quote inclusion not specified');
  if(c.payer==='buyer'&&c.inQuote)issue(errors,label+' buyer direct payment cannot also be included in seller quote');
  if(!['shipment','purchased','saleable','invoiced'].includes(c.basis))issue(errors,label+' invalid basis');
  if(c.basis!=='shipment'&&scope==='all')issue(errors,label+' per-unit charge requires a specific item');
  const missing=c.payer==='seller'&&c.inQuote?sellerMissing:buyerMissing;
  if(c.payer==='seller'&&!c.inQuote)warnings.push(label+': seller-paid outside quote, reimbursed separately at cost by buyer');
  let value=zero;const st=evidenceStatus(c.evidence);
  if(st==='Not applicable'){if(present(c.amount)){const n=dec(c.amount,label+' N/A amount');if(n&&n.cmp(zero)!==0)issue(errors,label+' N/A cannot have nonzero amount');}}
  else {if(st==='Missing')issue(missing,label+' status missing');const amount=dec(c.amount,label+' amount',missing), f=fx(c.currency,missing,label);const l=targets[0], q=c.basis==='shipment'?D.of('1'):l?.[{purchased:'qty',saleable:'sale',invoiced:'inv'}[c.basis]];if(amount&&f&&q)value=amount.mul(f).mul(q);}
  for(const l of targets){const v=scope==='all'?(totalWeight.cmp(zero)>0?value.mul(l.weight||zero).div(totalWeight):zero):value;if(c.payer==='seller'&&c.inQuote)l.seller=l.seller.add(v);else if(c.payer==='seller')l.extra=l.extra.add(v);else l.buyer=l.buyer.add(v);}
  if(c.category==='custom'&&st!=='Not applicable'&&value.cmp(zero)>0){const fingerprint=[scope,c.payer,c.inQuote,c.basis,c.currency,c.amount].join('|');if(customFingerprints.has(fingerprint))issue(errors,'Identical custom charge inputs: '+label+'; consolidate or distinguish the actual charge basis');customFingerprints.add(fingerprint);}
  const suggested=suggestedPayer(model.incoterm,c.category);if(value.cmp(zero)>0&&suggested&&(suggested!==c.payer||suggested==='seller'&&!c.inQuote))warnings.push(label+': differs from indicative Incoterm allocation; confirm named point and contract');
  if(value.cmp(zero)>0&&model.incoterm==='EXW'&&c.payer==='seller'&&['exportClearance','inlandTransport'].includes(c.category))warnings.push(label+': EXW seller-paid arrangement; confirm contract and named delivery point');
  if(value.cmp(zero)>0&&model.incoterm==='FCA'&&c.payer==='buyer'&&c.category==='exportClearance')warnings.push(label+': FCA buyer-paid export clearance; confirm contract and actual obligations');
  charges.push({itemId:scope,ref:c.ref,category:c.category,payer:c.payer,inQuote:c.inQuote,value,status:st});
 }
 // Every standard category must be explicitly assessed for every item; absence is not zero.
 for(const l of lines)for(const cat of categories.filter(c=>c!=='custom'))if(!covered.has(cat+':'+l.it.id)){issue(sellerMissing,'Unassigned cost: '+l.label+' '+cat);issue(buyerMissing,'Unassigned cost: '+l.label+' '+cat)}
 if(termRules[model.incoterm].insurance){warnings.push(termRules[model.incoterm].insurance);for(const l of lines)if(!charges.some(c=>c.category==='insurance'&&(c.itemId==='all'||c.itemId===l.it.id)&&c.payer==='seller'&&c.inQuote&&c.status!=='Not applicable'&&c.status!=='Missing'&&c.value.cmp(zero)>0))issue(sellerMissing,'Required seller insurance cost/coverage needs confirmation');}
 const payment=paymentCosts(model.payment,dec,errors,model.payment?.payer==='buyer'?buyerMissing:sellerMissing);
 if(payment.cost.cmp(zero)>0)warnings.push('Financing calculated separately; confirm no interest duplicated in Bank/FX or custom charges');
 if(payment.cost.cmp(zero)>0&&totalWeight.cmp(zero)>0)for(const l of lines){const v=payment.cost.mul(l.weight||zero).div(totalWeight);if(payment.payer==='seller')l.seller=l.seller.add(v);else l.buyer=l.buyer.add(v);}
 const percent=dec(model.profit?.rate,'Profit rate',sellerMissing), mode=model.profit?.mode;
 if(!['markup','margin'].includes(mode))errors.push('Invalid profit mode');if(mode==='margin'&&percent&&percent.cmp('100')>=0)errors.push('Margin must be below 100%');
 const factor=percent&&!(mode==='margin'&&percent.cmp('100')>=0)?(mode==='margin'?D.of('100').div(D.of('100').sub(percent)):D.of('1').add(percent.div('100'))):null;
 for(const l of lines){l.quote=factor?l.seller.mul(factor):null;l.breakEven=l.seller;l.landed=null;
  const c=l.it.customs||{};const missing=ddp?sellerMissing:buyerMissing;const label=l.label+' customs';
  function input(key,allowSigned=false){const e=c.evidence?.[key]||{};const st=evidenceStatus(e);if(st==='Missing')issue(missing,label+' '+key+' evidence missing');if(st==='Not applicable'){if(!['dutyRate','taxRate','adjustment','taxAdjustment','swsRate','swsAmount','otherDuty','cessAmount','dutyAmount','taxAmount'].includes(key)){issue(missing,label+' '+key+' cannot be N/A');return null}if(present(c[key])){const n=dec(c[key],label+' '+key+' N/A amount',errors,{signed:true});if(n&&n.cmp(zero)!==0)issue(errors,label+' '+key+' N/A amount conflicts');}return zero}return dec(c[key],label+' '+key,missing,{signed:allowSigned});}
  if(jurisdiction){
   const cv=input('value'),other=input('otherDuty'),isUS=model.destination==='US';
   const dutyInput=isUS?null:input('dutyAmount'), dutyRate=isUS?input('dutyRate'):null;
   const rate=isUS?null:input('taxRate');
   if(rate&&rate.cmp('100')>0)issue(errors,label+' VAT/GST rate exceeds 100%');
   if(model.destination==='CN')for(const [name,amount] of [['value',cv],['duty',dutyInput],['consumption tax',other]])if(amount&&amount.mul('100').d!==1n)issue(errors,label+' '+name+' must use whole fen');
   const adjustment=['GB','DE','SA','AU'].includes(model.destination)?input('taxAdjustment'):zero;
   if(c.valueCurrency!==rule.customsCurrency)issue(errors,label+' amounts must use '+rule.customsCurrency);
   const computed=jurisdictionTaxes(model.destination,{value:cv,duty:dutyInput,other,adjustment,rate,dutyRate});
   const known=(computed.duty||zero).add(other||zero).add(computed.tax||zero);
   const payFx=known.cmp(zero)===0?D.of('1'):fx(rule.customsCurrency,missing,label+' payment');
   l.customs={currency:rule.customsCurrency,value:cv,dutyRate,duty:computed.duty,taxBase:computed.taxBase,taxRate:rate,tax:computed.tax,commercialFx:payFx,sws:zero,other,cess:zero,addition:zero};
   l.taxCost=payFx?known.mul(payFx):zero;
   if(ddp){l.seller=l.seller.add(l.taxCost);l.breakEven=l.seller;l.quote=factor?l.seller.mul(factor):null;}
   l.landed=l.quote?l.quote.add(l.extra).add(l.buyer).add(ddp?zero:l.taxCost):null;
   continue;
  }
  if(singapore){
   const cv=input('value'),duty=input('dutyAmount'),rate=input('taxRate');
   if(rate&&rate.cmp('100')>0)issue(errors,label+' VAT/GST rate exceeds 100%');
   if(c.valueCurrency!=='SGD')issue(errors,label+' Singapore amounts must be in SGD');
   const {taxBase,tax}=singaporeImportGst(cv,duty,rate);
   const known=(duty||zero).add(tax||zero),payFx=known.cmp(zero)===0?D.of('1'):fx('SGD',missing,label+' payment');
   l.customs={currency:'SGD',value:cv,dutyRate:null,duty,taxBase,taxRate:rate,tax,commercialFx:payFx,sws:zero,other:zero,cess:zero,addition:zero};
   l.taxCost=payFx?known.mul(payFx):zero;
   if(ddp){l.seller=l.seller.add(l.taxCost);l.breakEven=l.seller;l.quote=factor?l.seller.mul(factor):null;}
   l.landed=l.quote?l.quote.add(l.extra).add(l.buyer).add(ddp?zero:l.taxCost):null;
   continue;
  }
  if(generic){
   const duty=input('dutyAmount'),tax=input('taxAmount');
   if(!validCurrency(c.valueCurrency))issue(errors,label+' invalid customs currency');
   const known=(duty||zero).add(tax||zero),payFx=validCurrency(c.valueCurrency)?fx(c.valueCurrency,missing,label+' payment'):null;
   l.customs={currency:c.valueCurrency,value:null,dutyRate:null,duty,taxBase:null,taxRate:null,tax,commercialFx:payFx,sws:zero,other:zero,cess:zero,addition:zero};
   l.taxCost=payFx?known.mul(payFx):zero;
   if(ddp){l.seller=l.seller.add(l.taxCost);l.breakEven=l.seller;l.quote=factor?l.seller.mul(factor):null;}
   l.landed=l.quote?l.quote.add(l.extra).add(l.buyer).add(ddp?zero:l.taxCost):null;
   continue;
  }
  let cv=null;
  if(ddp&&c.mode!=='manual'){issue(missing,label+' DDP requires independent manual customs value (quote-linked circular valuation unsupported)');}
  else if(c.mode==='manual'){const v=input('value'); const cf=c.valueCurrency===rule.customsCurrency?D.of('1'):input('customsFx');if(cf&&cf.cmp(zero)<=0)issue(errors,label+' FX must be positive');if(v&&cf&&cf.cmp(zero)>0)cv=v.mul(cf);if(!validCurrency(c.valueCurrency))issue(errors,label+' invalid valuation currency');}
  else if(c.mode==='quote'){const cf=report===rule.customsCurrency?D.of('1'):input('customsFx'), adj=input('adjustment',true);if(cf&&cf.cmp(zero)<=0)issue(errors,label+' FX must be positive');if(l.quote&&cf&&cf.cmp(zero)>0&&adj)cv=l.quote.mul(cf).add(adj);if(cv&&cv.cmp(zero)<0){issue(errors,label+' negative customs value');cv=null}}
  else issue(missing,label+' valuation mode missing');
  const dr=input('dutyRate'), tr=input('taxRate'), ta=input('taxAdjustment',true);if(!['value','value+duty'].includes(c.taxBase))issue(missing,label+' tax base selection missing');
  const duty=cv&&dr?cv.mul(dr).div('100'):null;
  const layers=rule.destination==='IN'?indiaDutyLayers(c,input,cv,duty):{sws:zero,other:zero,cess:zero,addition:zero};
  if(rule.destination==='IN'&&c.taxBase!=='value+duty')issue(missing,label+' India requires value + applicable customs duties for IGST');
  if(rule.destination==='AE'&&c.taxBase==='value'&&duty&&duty.cmp(zero)>0&&tr&&tr.cmp(zero)>0)issue(missing,label+' UAE VAT base must include duty');
  let taxBase=cv&&ta&&(c.taxBase==='value'||c.taxBase==='value+duty'&&duty)?cv.add(ta).add(c.taxBase==='value+duty'?duty.add(layers.addition||zero):zero):null;if(taxBase&&taxBase.cmp(zero)<0){issue(errors,label+' negative tax base');taxBase=null}const tax=taxBase&&tr?taxBase.mul(tr).div('100'):null;
  const knownTax=(duty||zero).add(tax||zero).add(layers.sws||zero).add(layers.other||zero).add(layers.cess||zero);
  const payFx=knownTax.cmp(zero)===0?D.of('1'):fx(rule.customsCurrency,missing,label+' payment');
  l.customs={currency:rule.customsCurrency,value:cv,dutyRate:dr,duty,taxBase,taxRate:tr,tax,commercialFx:payFx,...layers};
  l.taxCost=payFx?knownTax.mul(payFx):zero;
  if(ddp){l.seller=l.seller.add(l.taxCost);l.breakEven=l.seller;l.quote=factor?l.seller.mul(factor):null;}
  l.landed=l.quote?l.quote.add(l.extra).add(l.buyer).add(ddp?zero:l.taxCost):null;
 }
 const quote=factor?sum(lines.map(l=>l.quote)):null, sellerCost=sum(lines.map(l=>l.seller)), reimbursements=sum(lines.map(l=>l.extra)), buyerDirect=sum(lines.map(l=>l.buyer.add(ddp?zero:l.taxCost))), landed=quote?quote.add(reimbursements).add(buyerDirect):null;
 const result={payment:paymentSchedule(payment,quote,currencyDigits(report)),importPayer:ddp?'seller':'buyer',errors,sellerMissing,buyerMissing,compliance,warnings,lines,charges,sellerCost,sellerOutlay:sellerCost.add(reimbursements),reimbursements,buyerDirect,quote,landed,sellerComplete:!errors.length&&!sellerMissing.length,buyerComplete:!errors.length&&!sellerMissing.length&&!buyerMissing.length,markup:factor?factor.sub('1').mul('100'):null,margin:factor?factor.sub('1').div(factor).mul('100'):null,scope:`${model.incoterm} ${model.namedPlace||'(missing named point)'}`};
 if(!skipCap&&model.cap?.amount!==''&&model.cap?.amount!=null)result.cap=solveCap(model,result);
 return result;
}
// Invert the exact cost model for one supplier line; other rates stay fixed.
// Candidate supplier rates are integer minor units; cap uses exact (unrounded) values.
function solveCap(model,base){
 const c=model.cap, target=base.lines.find(l=>l.it.id===c.itemId);
 if(!target||!['quote','landed'].includes(c.scope)||!['shipment','unit'].includes(c.basis))return {error:'Select valid cap scope, basis and supplier item'};
 // A blank target supplier rate is the unknown we are solving for; substitute zero only for the inversion.
 if(!present(target.it.supplierRate)){const candidate={...model,items:model.items.map(it=>it.id===c.itemId?{...it,supplierRate:'0'}:it)};return solveCap(candidate,calculate(candidate,{skipCap:true}));}
 if(c.scope==='quote'?!base.sellerComplete:!base.buyerComplete)return {error:'Cap unavailable: relevant estimate incomplete'};
 let cap;try{cap=D.of(c.amount);if(cap.cmp(zero)<0)throw Error()}catch{return {error:'Invalid cap amount'}}
 if(c.basis==='unit'&&!target.inv)return {error:'Missing invoiced quantity'};
 if(!target.rateFx||!target.qty)return {error:'Missing supplier FX or quantity'};
 const measure=r=>c.basis==='shipment'?(c.scope==='quote'?r.quote:r.landed):(c.scope==='quote'?r.lines.find(l=>l.it.id===c.itemId).quote:r.lines.find(l=>l.it.id===c.itemId).landed).div(target.inv);
 const digits=currencyDigits(target.it.supplierCurrency);
 function evalAt(n){const m={...model,items:model.items.map(it=>it.id===c.itemId?{...it,supplierRate:minorString(n,digits)}:it)};const r=calculate(m,{skipCap:true});return r;}
 // Quote-linked valuations with negative adjustments may be invalid near zero;
 // do not silently solve an invalid domain or guess valuation floors.
 const r0=evalAt(0n);if(c.scope==='landed'&&!r0.buyerComplete)return {error:'Cap unavailable: zero-rate valuation invalid; use a valid manual valuation or adjust inputs'};
 if(measure(r0).cmp(cap)>0)return {error:'Infeasible even at zero supplier rate'};
 let lo=0n,hi=1n;const max=10n**BigInt(15+digits)-1n;while(hi<max&&measure(evalAt(hi)).cmp(cap)<=0){lo=hi;hi=hi*2n>max?max:hi*2n}if(hi===max&&measure(evalAt(hi)).cmp(cap)<=0)return {error:'Cap exceeds supported numeric range'};
 while(hi-lo>1n){const mid=(lo+hi)/2n;if(measure(evalAt(mid)).cmp(cap)<=0)lo=mid;else hi=mid;}
 return {rate:minorString(lo,digits),currency:target.it.supplierCurrency,unit:target.it.unit,scope:c.scope,basis:c.basis,item:target.it.description,cap:c.amount,achieved:measure(evalAt(lo)),next:measure(evalAt(lo+1n)),fixedValuation:(c.scope==='landed'||model.incoterm==='DDP')&&base.lines.some(l=>l.it.customs?.mode==='manual')};
}
