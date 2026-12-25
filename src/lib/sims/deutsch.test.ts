import test from 'node:test';
import assert from 'node:assert/strict';
import {lab,guess} from './deutsch.ts';
import {abs2} from '../quantum.ts';
test('all truth tables and prefixes have independently derived amplitudes and exact support',()=>{
 for(const f of ['00','11','01','10']){
  const a=f[0]==='0'?1:-1,b=f[1]==='0'?1:-1,c=Math.SQRT1_2;
  const expected=[[0,1,0,0],[0,c,0,c],[.5,-.5,.5,-.5],[a/2,-a/2,b/2,-b/2],[(a+b)*c/2,-(a+b)*c/2,(a-b)*c/2,-(a-b)*c/2]];
  const steps=lab.run({f});
  for(let j=0;j<expected.length;j++)for(let k=0;k<4;k++){const z=steps[j].state![k];assert.equal(abs2(z)===0,expected[j][k]===0);assert.ok(Math.abs(z.re-expected[j][k])<1e-12);assert.equal(z.im,0);}
  assert.deepEqual(steps.at(-1)!.distribution!.p,a===b?[1,0]:[0,1]);
 }
 for(const f of ['','0','abc','012','02','000'])assert.throws(()=>lab.run({f}));
});
test('Given the function 10, when the target is read after the last gate, then it gives 0 or 1 with equal chance (Guess)',()=>{
 // After the last gate the state is −|1⟩|−⟩: amplitudes 0, 0, −1/√2, 1/√2.
 const s=lab.run({f:'10'});
 assert.equal(s[4].title,'H on q0');
 [0,0,-Math.SQRT1_2,Math.SQRT1_2].forEach((a,i)=>assert.ok(Math.abs(s[4].state![i].re-a)<1e-12));
 assert.equal(guess.question,'The function has f(0) = 1 and f(1) = 0. After the last gate you read the target q1 too. What do you get?');
 assert.deepEqual(guess.choices,['0 every time','1 every time','0 or 1, each half of the time']);
 assert.equal(guess.answer,2);
 assert.equal(guess.why,'The target is back in |−⟩ at the end, so it gives 0 or 1 with equal chance and tells nothing about f. The answer is in the input q0. In the lab, set "Truth table f(0) f(1)" to 10, go to step 5, and set "Readout" to "Hypothetical all-wire readout".');
});
test('every text and row of the Deutsch lab',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label)]),[['f','Truth table f(0) f(1)',['00','11','01','10']]]);
 for(const [f,x] of [['00','0'],['11','0'],['01','1'],['10','1']]){
  const s=lab.run({f});
  assert.deepEqual(s.map(t=>t.title),['Start state','H on q0','H on q1','Oracle U_f on q0, q1','H on q0','Read input']);
  assert.equal(s[4].note,'Started as |0⟩ |1⟩, after H: The target is unchanged; read q0.');
  assert.deepEqual(s.slice(0,5).map(t=>t.diagram!.measureWires),Array(5).fill([0]));
  const end=s[5];
  assert.equal(end.note,'0 means constant; 1 means balanced. One query.');
  assert.deepEqual(end.measuredWires,[0]);
  assert.deepEqual(end.distribution!.labels,['0 (constant)','1 (balanced)']);
  assert.deepEqual(end.rows,[{label:'f(0) XOR f(1)',value:x},{label:'Oracle queries',value:'1'}]);
 }
 assert.throws(()=>lab.run({f:'0'}),/^Error: Expected one of four binary truth tables$/);
});
