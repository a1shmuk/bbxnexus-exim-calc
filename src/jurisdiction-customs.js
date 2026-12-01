import {D} from './decimal.js';
// Narrow, user-entered import-tax estimates. These functions do not determine
// valuation, classification, exemptions, applicable rates or recoverability.
// Each basis is documented against the corresponding jurisdiction's authority.
export const importProfiles={
 IN:{currency:'INR',kind:'legacy'},AE:{currency:'AED',kind:'legacy'},
 US:{currency:'USD',kind:'duty'},GB:{currency:'GBP',kind:'vat'},DE:{currency:'EUR',kind:'vat'},
 SA:{currency:'SAR',kind:'vat'},CN:{currency:'CNY',kind:'vat'},AU:{currency:'AUD',kind:'gst'}
};
export function jurisdictionTaxes(country,{value,duty,other,adjustment,rate,dutyRate}){
 let taxBase=null,tax=null;
 if(country==='US')return {duty:value&&dutyRate?value.mul(dutyRate).div('100'):null,taxBase:null,tax:null};
 // UK: HMRC customs value plus import duties/levies and eligible incidental expenses.
 if(country==='GB'&&value&&duty&&other&&adjustment)taxBase=value.add(duty).add(other).add(adjustment);
 // Germany: UStG section 11 customs value, import/consumption taxes and applicable expenses.
 if(country==='DE'&&value&&duty&&other&&adjustment)taxBase=value.add(duty).add(other).add(adjustment);
 // Saudi Arabia: ZATCA declared customs value, duties and applicable incidental charges.
 if(country==='SA'&&value&&duty&&other&&adjustment)taxBase=value.add(duty).add(other).add(adjustment);
 // China: GACC Order 272: dutiable value plus customs duty plus import consumption tax.
 if(country==='CN'&&value&&duty&&other)taxBase=value.add(duty).add(other);
 // Australia: ABF VOTI includes customs value, duties, transport/insurance and WET.
 if(country==='AU'&&value&&duty&&other&&adjustment)taxBase=value.add(duty).add(other).add(adjustment);
 if(taxBase&&rate){const raw=taxBase.mul(rate).div('100');if(country==='CN'){const scaled=raw.n*100n;const cents=scaled/raw.d+(2n*(scaled%raw.d)>=raw.d?1n:0n);tax=new D(cents,100n);}else tax=raw;}
 return {duty,taxBase,tax};
}
