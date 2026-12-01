import test from 'node:test';
import assert from 'node:assert/strict';
import {D,zero} from '../src/decimal.js';
import {paymentSchedule} from '../src/payment.js';

test('rounded installments reconcile to rounded shipment total with deterministic remainder allocation',()=>{
 const p={method:'milestones',cost:zero,installments:[{percent:D.of('33.33'),day:D.of('-1'),label:'A'},{percent:D.of('33.33'),day:D.of('0'),label:'B'},{percent:D.of('33.34'),day:D.of('30'),label:'C'}]};
 const s=paymentSchedule(p,D.of('100.005'));
 assert.deepEqual(s.rows.map(r=>r.amount.format()),['33.33','33.33','33.35']);
 assert.equal(s.rows.reduce((a,r)=>a.add(r.amount),zero).format(),'100.01');
 assert.equal(s.advance.add(s.balance).format(),'100.01');
});
test('split reconciles tiny amounts and supports zero- and three-decimal units',()=>{
 const p={method:'split',cost:zero,a:D.of('50'),days:D.of('30')};
 for(const [amount,digits,expected] of [['0.01',2,['0.01','0.00']],['1',0,['1','0']],['0.001',3,['0.001','0.000']]]){
  const s=paymentSchedule(p,D.of(amount),digits);
  assert.deepEqual([s.advance.format(digits),s.balance.format(digits)],expected);
 }
});
test('invalid installment shares do not produce a schedule',()=>{
 const p={method:'milestones',cost:zero,installments:[{percent:D.of('60'),day:zero},{percent:D.of('60'),day:zero}]};
 assert.equal(paymentSchedule(p,D.of('100')),null);
});

test('deterministic split allocation reconciles over many amounts and shares',()=>{
 for(let cents=0;cents<=200;cents++)for(let percent=0;percent<=100;percent++){
  const p={method:'split',cost:zero,a:D.of(String(percent)),days:zero};
  const quote=new D(BigInt(cents),100n);const s=paymentSchedule(p,quote);
  assert.equal(s.advance.add(s.balance).cmp(quote),0);
  assert.equal(s.advance.mul('100').d,1n);
  assert.equal(s.balance.mul('100').d,1n);
 }
});
test('large exact totals do not pass through decimal input limits',()=>{
 const p={method:'split',cost:zero,a:D.of('50'),days:zero};
 const quote=new D(9999999999999999999n,100n);const s=paymentSchedule(p,quote);
 assert.equal(s.advance.add(s.balance).cmp(quote),0);
});
