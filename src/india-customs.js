import {zero} from './decimal.js';
// Narrow manual ad-valorem model. A manually assessed SWS amount is required when other duties apply.
// A partial estimate may retain the BCD-only estimate while awaiting that assessment.
export function indiaDutyLayers(c,input,cv,duty){const other=input('otherDuty'),cess=input('cessAmount');const explicit=(typeof c.swsAmount==='string'&&c.swsAmount.trim()!=='')||c.evidence?.swsAmount?.status==='Not applicable';const manual=explicit||(other&&other.cmp(zero)>0)?input('swsAmount'):null;const rate=manual!==null?null:input('swsRate');const sws=manual!==null?manual:(duty&&rate?duty.mul(rate).div('100'):null);return {sws,other,cess,addition:(sws||zero).add(other||zero)};}
