import {validCurrency,validCountry,knownLegacyRegion,currencyDigits} from './registry.js';
import {terms,units,categories,statuses} from './rules.js';
import {paymentMethods} from './payment.js';
// Local-only quote storage. Imports are parsed as untrusted data and reconstructed
// from a strict schema before they can reach the editor or calculation engine.
const STORE_KEY='bbxnexus.quotes';
const MAX_BYTES=1024*1024, MAX_QUOTES=100;
const numberPattern=/^[+-]?\d{1,15}(?:\.\d{1,10})?$/;
const numericKeys=new Set(['quantity','saleable','invoiced','weight','supplierRate','value','customsFx','adjustment','dutyRate','taxRate','taxAdjustment','swsRate','swsAmount','otherDuty','cessAmount','amount','rate','advance','days','principal','annual','financeDays','percent','day','dutyAmount','taxAmount']);
const evidenceKeys=['status','url','date','note','attested','tariffLine','originRule','proof'];
const specs={
 root:['schemaVersion','payment','dispatch','destination','incoterm','namedPlace','mode','currency','fx','profit','cap','items','charges','demo','ddpConfirmed','customsMode'],
 payment:['method','advance','days','finance','principal','annual','financeDays','payer','installments','shipmentDate','dayCount','financeEnd','cashFlows'],
 item:['id','description','origin','hs6','tariff','unit','quantity','saleable','invoiced','weight','supplierRate','supplierCurrency','evidence','customs'],
 itemEvidence:['hs6','tariff','documents','cepa'],
 customs:['mode','value','valueCurrency','customsFx','adjustment','dutyRate','taxRate','taxBase','taxAdjustment','swsRate','swsAmount','otherDuty','cessAmount','dutyAmount','taxAmount','evidence'],
 customsEvidence:['value','customsFx','adjustment','dutyRate','taxRate','taxAdjustment','swsRate','swsAmount','otherDuty','cessAmount','dutyAmount','taxAmount'],
 charge:['ref','category','itemId','payer','inQuote','basis','currency','amount','evidence'],
 evidence:evidenceKeys, fx:['AED','USD','EUR','GBP','INR'], profit:['mode','rate'],cap:['scope','basis','itemId','amount'], installment:['percent','day','label'], cashFlow:['date','kind','amount']
};
const child={root:{payment:'payment',fx:'fx',profit:'profit',cap:'cap',items:'item[]',charges:'charge[]'},item:{evidence:'itemEvidence',customs:'customs'},itemEvidence:{hs6:'evidence',tariff:'evidence',documents:'evidence',cepa:'evidence'},customs:{evidence:'customsEvidence'},charge:{evidence:'evidence'},payment:{installments:'installment[]',cashFlows:'cashFlow[]'}};
for(const k of specs.customsEvidence)(child.customsEvidence??={})[k]='evidence';
const optional={root:new Set(['ddpConfirmed','customsMode']),customs:new Set(['dutyAmount','taxAmount','swsAmount']),payment:new Set(['installments','shipmentDate','dayCount','financeEnd','cashFlows']),evidence:new Set(evidenceKeys.filter(k=>k!=='status')),customsEvidence:new Set(specs.customsEvidence)};
function object(value,type){
 if(!value||typeof value!=='object'||Array.isArray(value)||Object.getPrototypeOf(value)!==Object.prototype)throw Error('Invalid '+type+' structure');
 const keys=type==='fx'?Object.keys(value):specs[type];for(const k of Object.keys(value))if(type==='fx'?!validCurrency(k):!keys.includes(k))throw Error('Unknown '+type+' field: '+k);
 const out={};
 for(const k of keys){
  if(!Object.hasOwn(value,k)){if(optional[type]?.has(k))continue;throw Error('Missing '+type+' field: '+k)}
  const v=value[k], sub=child[type]?.[k];
  if(sub){if(sub.endsWith('[]')){const max=sub==='item[]'?50:sub==='charge[]'?200:20;if(!Array.isArray(v)||v.length>max||(sub==='item[]'&&v.length===0))throw Error('Invalid '+k+' list');out[k]=v.map(x=>object(x,sub.slice(0,-2)));}else out[k]=object(v,sub);continue;}
  if(k==='schemaVersion'){if(![2,3].includes(v))throw Error('Unsupported quotation model version');out[k]=3;continue;}
  if(['demo','ddpConfirmed','inQuote','attested'].includes(k)){if(typeof v!=='boolean')throw Error('Invalid '+k);out[k]=v;continue;}
  if(typeof v!=='string'||v.length>(k==='note'?4000:500))throw Error('Invalid '+k);
  if((numericKeys.has(k)||type==='fx')&&v!==''){if(!numberPattern.test(v))throw Error('Invalid numeric field: '+k);if(v.startsWith('-')&&!['adjustment','taxAdjustment','day'].includes(k))throw Error('Negative value is not allowed: '+k);if(['percent','advance'].includes(k)&&Number(v)>100)throw Error('Percentage exceeds 100');}
  out[k]=v;
 }
 if(type==='customsEvidence')for(const key of specs.customsEvidence)if(!out[key])out[key]={status:'Missing'};
 return out;
}
export function validateQuoteModel(value){
 const m=object(value,'root');
 const one=(v,allowed,label)=>{if(!allowed.includes(v))throw Error('Invalid '+label)};
 const ev=e=>one(e.status,statuses,'evidence status');
 if(!(validCountry(m.dispatch)||knownLegacyRegion(m.dispatch))||(m.destination!==''&&!(validCountry(m.destination)||knownLegacyRegion(m.destination)))||!validCurrency(m.currency))throw Error('Invalid country or currency');
 one(m.customsMode||'country',['country','generic','sg-gst','country-manual'],'customs mode');one(m.incoterm,terms,'Incoterm');one(m.mode,['road','sea','air','rail','multimodal'],'transport mode');
 one(m.profit.mode,['markup','margin'],'profit method');one(m.cap.scope,['quote','landed'],'cap scope');one(m.cap.basis,['shipment','unit'],'cap basis');
 one(m.payment.method,Object.keys(paymentMethods),'payment method');one(m.payment.finance,['none','manual','unknown','cashflow'],'financing');one(m.payment.payer,['seller','buyer'],'finance payer');
 for(const flow of m.payment.cashFlows||[])one(flow.kind,['draw','repay'],'cash flow type');
 if(m.payment.finance==='cashflow'&&!Array.isArray(m.payment.cashFlows))throw Error('Missing cash flows');
 if(m.payment.method==='milestones'&&!Array.isArray(m.payment.installments))throw Error('Missing installments');
 for(const it of m.items){if((it.origin&&!(validCountry(it.origin)||knownLegacyRegion(it.origin)))||!validCurrency(it.supplierCurrency)||!validCurrency(it.customs.valueCurrency))throw Error('Invalid item country or currency');one(it.unit,units,'unit');one(it.customs.mode,['manual','quote'],'customs valuation');one(it.customs.taxBase,['','value','value+duty'],'tax base');for(const e of Object.values(it.evidence))ev(e);for(const e of Object.values(it.customs.evidence))ev(e);}
 for(const c of m.charges){one(c.category,categories,'charge category');one(c.payer,['seller','buyer'],'charge payer');one(c.basis,['shipment','purchased','saleable','invoiced'],'charge basis');if(!validCurrency(c.currency))throw Error('Invalid charge currency');ev(c.evidence);}
 return m;
}
function checkName(name){if(typeof name!=='string'||!name.trim()||name.length>120)throw Error('Quotation name must contain 1–120 characters');return name.trim();}
function checkRecord(x){if(!x||typeof x!=='object'||Array.isArray(x)||Object.getPrototypeOf(x)!==Object.prototype||Object.keys(x).some(k=>!['id','name','updatedAt','model'].includes(k)))throw Error('Invalid quotation record');if(typeof x.id!=='string'||!/^[a-zA-Z0-9-]{1,80}$/.test(x.id)||typeof x.updatedAt!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(x.updatedAt))throw Error('Invalid quotation metadata');return {id:x.id,name:checkName(x.name),updatedAt:x.updatedAt,model:validateQuoteModel(x.model)};}
export function parseStore(text){
 if(typeof text!=='string'||new TextEncoder().encode(text).length>MAX_BYTES)throw Error('File or storage exceeds 1 MB');
 let data;try{data=JSON.parse(text)}catch{throw Error('Invalid JSON')}if(!data||typeof data!=='object'||Array.isArray(data)||Object.getPrototypeOf(data)!==Object.prototype)throw Error('Invalid quotation file');
 if(Object.keys(data).some(k=>!['schemaVersion','quotes'].includes(k))||![0,1].includes(data.schemaVersion)||!Array.isArray(data.quotes)||data.quotes.length>MAX_QUOTES)throw Error('Unsupported quotation file version or size');
 // v0 and v1 use the same record shape; v1 explicitly versions the container.
 const quotes=data.quotes.map(checkRecord);if(new Set(quotes.map(q=>q.id)).size!==quotes.length)throw Error('Duplicate quotation IDs');return {schemaVersion:1,quotes};
}
export function readQuotes(storage){const text=storage.getItem(STORE_KEY);return text===null?{schemaVersion:1,quotes:[]}:parseStore(text);}
export function clearQuotes(storage){storage.removeItem(STORE_KEY);}
export function writeQuotes(storage,store){const text=JSON.stringify(store);const clean=parseStore(text);storage.setItem(STORE_KEY,JSON.stringify(clean));return clean;}
export function newQuote(name,model,id,updatedAt){return checkRecord({id,name,updatedAt,model});}
export function csvCell(value){let text=String(value??'');if(/^[\s\u0000-\u001f]*[=+\-@]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';}
export function quoteCsv(model,result=null){
 const rows=[['Category','Reference','Payer','Currency','Amount','Basis','Status']];
 rows.push(['Shipment route',model.dispatch+' → '+model.destination,'','','','','User input']);
 rows.push(['Incoterm / named point',model.namedPlace,'','','',model.incoterm,'User input']);
 rows.push(['Customs mode',model.customsMode||'country','','','','','User assumption']);
 for(const item of model.items){
  rows.push(['Purchased quantity',item.description,'seller','',item.quantity,item.unit,'User input']);
  rows.push(['Saleable quantity',item.description,'seller','',item.saleable,item.unit,'User input']);
  rows.push(['Invoiced quantity',item.description,'seller','',item.invoiced,item.unit,'User input']);
  rows.push(['Supplier rate',item.description,'seller',item.supplierCurrency,item.supplierRate,'per purchased '+item.unit,'User input']);
 }
 for(const c of model.charges)rows.push([c.category,c.ref,c.payer,c.currency,c.amount,c.basis,c.evidence.status]);
 if(!result||result.unsupported||result.errors.length){rows.push(['Calculation status','Inputs only; no valid current calculation','','','','','Incomplete or invalid']);}
 else{
  const completeStatus=result.compliance.length?'Cost calculated; compliance review incomplete':'Calculated from stated assumptions';
  const sellerStatus=result.sellerComplete?completeStatus:'Partial: seller inputs missing';
  const buyerStatus=result.buyerComplete?completeStatus:'Partial: buyer inputs missing';
  const fmt=(v,c)=>v==null?'':v.format(currencyDigits(c));
  rows.push(['Seller break-even','Shipment','seller',model.currency,fmt(result.sellerCost,model.currency),'shipment',sellerStatus]);
  rows.push(['Seller quotation','Shipment','seller',model.currency,fmt(result.quote,model.currency),'shipment',sellerStatus]);
  rows.push(['Seller profit','Shipment','seller',model.currency,fmt(result.quote?result.quote.sub(result.sellerCost):null,model.currency),'shipment',sellerStatus]);
  rows.push(['Buyer landed cost','Shipment','buyer',model.currency,fmt(result.landed,model.currency),'shipment',buyerStatus]);
  if(result.payment){const p=result.payment;if(p.rows){for(const row of p.rows)rows.push(['Payment installment',row.label,'buyer → seller',model.currency,fmt(row.amount,model.currency),row.dueDate||('day '+row.day.format(0)),'Schedule only']);}else{rows.push(['Payment advance','Advance','buyer → seller',model.currency,fmt(p.advance,model.currency),'agreed milestone','Schedule only']);rows.push(['Payment balance','Balance','buyer → seller',model.currency,fmt(p.balance,model.currency),p.balanceDueDate||('day '+p.days.format(0)),'Schedule only']);}}
  for(const line of result.lines){const c=line.customs;const india=model.destination==='IN'&&model.customsMode!=='generic';const hasOther=india||(model.customsMode==='country-manual'&&['US','GB','DE','SA','CN','AU'].includes(model.destination));rows.push(['Customs value',line.it.description,result.importPayer,c.currency,fmt(c.value,c.currency),'shipment',buyerStatus]);rows.push(['Customs duty',line.it.description,result.importPayer,c.currency,fmt(c.duty,c.currency),'shipment',buyerStatus]);if(hasOther)rows.push(['Other customs duties',line.it.description,result.importPayer,c.currency,fmt(c.other,c.currency),'shipment',buyerStatus]);if(india){rows.push(['SWS',line.it.description,result.importPayer,c.currency,fmt(c.sws,c.currency),'shipment',buyerStatus]);rows.push(['Additional cess',line.it.description,result.importPayer,c.currency,fmt(c.cess,c.currency),'shipment',buyerStatus]);}rows.push(['Import tax',line.it.description,result.importPayer,c.currency,fmt(c.tax,c.currency),'shipment',buyerStatus]);rows.push(['Total customs payable',line.it.description,result.importPayer,model.currency,fmt(line.taxCost,model.currency),'shipment',buyerStatus]);}
 }
 if(result){for(const [label,items] of [['Input error',result.errors],['Missing seller input',result.sellerMissing],['Missing buyer input',result.buyerMissing],['Compliance gap',result.compliance],['Warning',result.warnings]])for(const message of items||[])rows.push([label,message,'','','','','Review required']);}
 return rows.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
}
