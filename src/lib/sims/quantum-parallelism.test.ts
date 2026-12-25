import test from 'node:test';
import assert from 'node:assert/strict';
import { lab } from './quantum-parallelism.ts';
import { defaults } from './gate-lab.ts';
import { probs } from '../quantum.ts';
test('one XOR query on uniform amplitudes returns exactly four input-output pairs at 1/4 each',()=>{
 const s=lab.run({...defaults(lab),f:'XOR',a:'+',b:'+'}).at(-1)!.state!;
 const p=probs(s);[0,3,5,6].forEach(i=>assert.ok(Math.abs(p[i]-.25)<1e-12));[1,2,4,7].forEach(i=>assert.ok(p[i]<1e-12));
});

test('every function gives four 1/4 pairs matching an independent truth table',()=>{const tables:Record<string,number[]>={zero:[0,0,0,0],one:[1,1,1,1],'copy x1':[0,1,0,1],'NOT x1':[1,0,1,0],AND:[0,0,0,1],XOR:[0,1,1,0]};for(const [f,table] of Object.entries(tables)){const step=lab.run({...defaults(lab),f}).at(-1)!;probs(step.state!).forEach((p,i)=>assert.ok(Math.abs(p-((i&1)===table[i>>1]?.25:0))<1e-12));assert.ok(step.rows!.every(r=>r.label.includes('computed classically')));}});

test('every input preparation retains the expected positive coherent amplitudes and classical table',async()=>{
 const {guess}=await import('./quantum-parallelism.ts');
 const tables:Record<string,number[]>={zero:[0,0,0,0],one:[1,1,1,1],'copy x1':[0,1,0,1],'NOT x1':[1,0,1,0],AND:[0,0,0,1],XOR:[0,1,1,0]};
 for(const [f,table] of Object.entries(tables))for(const a of ['0','1','+'])for(const b of ['0','1','+']){
  const last=lab.run({f,a,b}).at(-1)!;
  const amplitude=2**(-([a,b].filter(v=>v==='+').length)/2);
  for(let i=0;i<8;i++){
   const x=i>>1, matches=(a==='+'||+a===(x>>1))&&(b==='+'||+b===(x&1))&&(i&1)===table[x];
   assert.ok(Math.abs(last.state![i].re-(matches?amplitude:0))<1e-12);
   assert.equal(last.state![i].im,0);
  }
  assert.deepEqual(last.rows!.map(r=>Number(r.value)),table);
 }
 assert.deepEqual(guess.choices,['25%','50%','100%']);
 assert.equal(guess.choices[guess.answer],'25%');
 assert.equal(guess.question,'The function is AND and both input qubits are in +. You use the oracle once and read all three qubits. What is the chance that the answer qubit q2 reads 1?');
 assert.equal(guess.why,'Only the input 11 has the answer 1, and it is one of four equal parts. This is the chance you would also get with one random input. In the lab, set "Function" to AND, "Prepare input q0" and "Prepare input q1" to +, and look at 111 in step 2.');
 const steps=lab.run({f:'AND',a:'+',b:'+'});
 assert.equal(steps.length,2);
 assert.ok(Math.abs(probs(steps[1].state!)[7]-.25)<1e-12);
});

test('labels, menus and the end note of the lab',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.label)]),[['Function',['zero','one','copy x1','NOT x1','AND','XOR']],['Prepare input q0',['+','0','1']],['Prepare input q1',['+','0','1']]]);
 for(const f of ['zero','AND'])for(const a of ['+','0','1'])for(const b of ['+','0','1']){
  const s=lab.run(Object.fromEntries([f,a,b].map((x,i)=>[lab.controls[i].key,x]))).at(-1)!;
  assert.equal(s.title,'Bit oracle on q0, q1, q2');
  assert.equal(s.note,`Started as |${a}⟩ |${b}⟩ |0⟩, after Bit oracle: One standard-basis measurement returns just one input-output pair.`);
  assert.deepEqual(s.rows!.map(r=>r.value),f==='AND'?['0','0','0','1']:['0','0','0','0']);
  assert.deepEqual(s.rows!.map(r=>r.label),['00','01','10','11'].map(x=>`f(${x}) (computed classically, not read from state)`));
 }
});
