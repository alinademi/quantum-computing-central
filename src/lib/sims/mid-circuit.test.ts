import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { checkLabs,close,state } from './gate-lab-checks.ts';
import { guess } from './mid-circuit.ts';

const {run}=await checkLabs(['mid-circuit']);
test('all feed-forward settings match independent joint and branch probabilities and amplitudes',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [start,[a,b]] of Object.entries(named))for(const act of ['X on q1 if 1','Reset q0','Do nothing']){
  const steps=run('mid-circuit',{start,act});
  assert.equal(steps[0].title,'Prepare with CNOT');
  state(steps[0].state!,[a,0,0,b].map(x=>q.c(x)));
  const expected=[a*a,0,0,0];
  expected[act==='X on q1 if 1'?2:act==='Reset q0'?1:3]=b*b;
  steps.at(-1)!.distribution!.p.forEach((p,i)=>close(p,expected[i]));
  const branches=steps.slice(1,-1);
  assert.equal(branches.length,Number(a!==0)+Number(b!==0));
  branches.forEach(s=>{
   const m=Number(s.condition!.outcome.at(-1)),amp=m===0?a:b;
   close(s.condition!.p,amp*amp);
   state(s.state!,[0,1,2,3].map(i=>q.c(i===3*m?Math.sign(amp):0)));
  });
 }
 assert.equal(guess.choices[guess.answer],'0%');
});

import { lab } from './mid-circuit.ts';
test('Given each setting, then every title, note, row and label reads as worked out by hand',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['start','q0 start','+','0','1','−'],['act','After measuring q0','X on q1 if 1','Reset q0','Do nothing']]);
 const seen:Record<string,[number,string][]>={'+':[[0,'0.5'],[1,'0.5']],'−':[[0,'0.5'],[1,'0.5']],'0':[[0,'1']],'1':[[1,'1']]};
 for(const [start,results] of Object.entries(seen))for(const act of ['X on q1 if 1','Reset q0','Do nothing']){
  const steps=run('mid-circuit',{start,act});
  assert.deepEqual(steps.map(s=>[s.title,s.note,s.start,s.rows]),[
   ['Prepare with CNOT','Start q0 as selected, q1 as 0, then CNOT.','|'+start+'⟩ |0⟩',undefined],
   ...results.map(([m,p])=>['If measurement is '+m,'The state after this result, before the chosen action.','|'+start+'⟩ |0⟩',[{label:'Branch probability',value:p}]]),
   ['After the chosen action','The odds of q0 and q1 if you measure both now, averaged over the results of the first measurement. The action does not undo that measurement.','|'+start+'⟩ |0⟩',undefined],
  ]);
  assert.deepEqual(steps.at(-1)!.distribution!.labels,['00','01','10','11']);
  assert.deepEqual(steps.slice(1,-1).map(s=>s.condition!.outcome),results.map(([m])=>'q0 = '+m));
 }
});
test('Given the Guess, then its reason names the lab settings that show 0%',()=>{
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.ok(guess.why.includes('"q0 start" to + and "After measuring q0" to X on q1 if 1'));
 assert.equal(guess.question,'Start q0 in |+⟩ and q1 in |0⟩. Apply CNOT from q0 to q1, measure q0, then apply X to q1 only if the measured q0 is 1. What is the final ideal chance of q1 = 1?');
 assert.equal(guess.why,'The CNOT makes both bits equal. If q0 gives 0, q1 is already 0. If q0 gives 1, q1 is 1 and the X turns it to 0. In the lab, set "q0 start" to + and "After measuring q0" to X on q1 if 1, and go to the last step.');
});
