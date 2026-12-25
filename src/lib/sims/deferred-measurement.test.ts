import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';

import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['deferred-measurement']);
test('reusing the measured wire: record and final bits match',()=>{const steps=run('deferred-measurement',{reuse:'Yes'});const expected=[.25,0,0,.25,.25,0,0,.25];for(const i of [1,3])steps[i].distribution!.p.forEach((x,j)=>close(x,expected[j]));});

test('the deferred circuit preserves a Pauli coherence witness absent from the early mixture',()=>{for(const reuse of ['No','Yes']){const s=last('deferred-measurement',{a:'+',b:'0',reuse}),name=reuse==='Yes'?'ZXX':'XX';close(value(s,'Maximum probability gap'),0);close(value(s,'Average '+name+' after early measurement'),0);close(value(s,'Average '+name+' in the deferred circuit'),1);}});

test('the retained record prevents false interference when q0 is reused',()=>{const s=last('deferred-measurement',{a:'+',b:'+',reuse:'Yes'});close(value(s,'Chance of q0 = 0, early measurement'),.5);close(value(s,'Chance of q0 = 0, with helper'),.5);close(value(s,'Chance of q0 = 0, no helper (not safe in general)'),1);});

import { guess } from './deferred-measurement.ts';
test('all settings match independent coherent amplitudes, joint probabilities and witnesses',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [a,[x,y]] of Object.entries(named))for(const b of ['0','1','+'])for(const reuse of ['No','Yes']){
  const [u,v]=named[b],steps=run('deferred-measurement',{a,b,reuse});
  const expected=reuse==='No'?[x*u,x*v,y*v,y*u]:[x*u,y*v,x*v,y*u,x*u,-y*v,x*v,-y*u].map(z=>r*z);
  state(steps[2].state!,expected.map(z=>q.c(z)));
  for(const i of [1,3])steps[i].distribution!.p.forEach((p,j)=>close(p,expected[j]**2));
  const lastStep=steps[3],name=reuse==='Yes'?'ZXX':'XX';
  close(value(lastStep,'Average '+name+' after early measurement'),0);
  close(value(lastStep,'Average '+name+' in the deferred circuit'),2*x*y,1e-6);
  if(reuse==='Yes'){
   close(value(lastStep,'Chance of q0 = 0, early measurement'),.5);
   close(value(lastStep,'Chance of q0 = 0, with helper'),.5);
   close(value(lastStep,'Chance of q0 = 0, no helper (not safe in general)'),.5+2*x*y*u*v,1e-6);
  }
 }
 assert.equal(guess.choices[guess.answer],'50%');
});

// Worked by hand: average of XX (or ZXX) in the deferred circuit is 2xy for control x|0⟩ + y|1⟩;
// with no helper the chance of q0 = 0 is 1/2 + 2xyuv, so it is wrong only for target |+⟩ with a split control.
import { lab } from './deferred-measurement.ts';
test('Given each setting, then every title, note, start, label and row reads as worked out by hand',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['a','Control start','+','−','0','1'],['b','Target start','0','1','+'],['reuse','Use q0 again?','No','Yes']]);
 const average:Record<string,string>={'+':'1','−':'-1','0':'0','1':'0'};
 for(const a of ['+','−','0','1'])for(const b of ['0','1','+'])for(const reuse of ['No','Yes']){
  const yes=reuse==='Yes',xx=yes?'ZXX':'XX',steps=run('deferred-measurement',{a,b,reuse}),at=a+b+reuse;
  const start='|'+a+'⟩ |'+b+'⟩'+(yes?' |0⟩':''),labels=yes?['000','001','010','011','100','101','110','111']:['00','01','10','11'];
  assert.deepEqual(steps.map(s=>s.start),[start,start,start,start],at);
  assert.deepEqual(steps.map(s=>s.title),['Input','Measure, then classically control','Quantum control instead','Measure at the end'],at);
  assert.deepEqual(steps.map(s=>s.note),['Same input for both procedures.',
   yes?'Measure q0 and write the result in q2. Flip q1 if it is 1, then apply H to q0. Odds of q0, q1, q2 at the end.':'Measure q0, and flip q1 only if the result is 1. Odds of q0, q1 at the end.',
   yes?'CNOT from q0 to the helper q2, CNOT from q2 to q1, then H on q0. Nothing is measured yet.':'CNOT from q0 to q1. Nothing is measured yet.',
   'The final odds are the same in both ways. '+xx+' is a different reading that you could make instead: multiply the ±1 results of '+(yes?'Z on q0, X on q1 and X on q2':'X on q0 and X on q1')+'. Its average can differ, because the deferred circuit can still hold a superposition that an early measurement ends.'],at);
  assert.deepEqual(steps[1].distribution!.labels,labels);assert.deepEqual(steps[3].distribution!.labels,labels);
  const bare=b!=='+'?'0.5':a==='+'?'1':a==='−'?'0':'0.5';
  assert.deepEqual(steps[3].rows!.map(r=>[r.label,r.value]),[['Maximum probability gap','0'],['Average '+xx+' after early measurement','0'],['Average '+xx+' in the deferred circuit',average[a]],
   ...(yes?[['Chance of q0 = 0, early measurement','0.5'],['Chance of q0 = 0, with helper','0.5'],['Chance of q0 = 0, no helper (not safe in general)',bare]]:[])],at);
  assert.equal(steps[1].rows,undefined);
 }
});
test('Given the Guess, then its reason names the lab settings and the lab shows both numbers it states',()=>{
 for(const c of lab.controls)assert.ok(guess.why.includes('"'+c.label+'" to '),c.label);
 assert.ok(guess.why.includes('"Target start" to 0, then to +'));assert.ok(guess.why.includes('the chance is 100%'));
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.equal(guess.question,'Start q0 in |+⟩ and q1 in |0⟩. Leave out the helper: apply the CNOT from q0 to q1, then H to q0. What is the ideal chance of q0 = 0?');
 assert.equal(guess.why,'With q1 in |0⟩, the CNOT writes the 0 or 1 of q0 into q1. So q1 already keeps the record, and the two parts of q0 cannot add or cancel. With q1 in |+⟩ nothing is written, and the chance is 100%. In the lab, set "Use q0 again?" to Yes, "Control start" to + and "Target start" to 0, then to +, and read the last row of the last step.');
});
