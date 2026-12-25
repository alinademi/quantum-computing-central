import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './toffoli.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { fredkin } from './fredkin.ts';

import { checkLabs,state,matrix } from './gate-lab-checks.ts';
const {run}=await checkLabs(['toffoli']);
test('Toffoli and Fredkin reproduce truth tables on all eight inputs',()=>{
 for(let i=0;i<8;i++){
  state(g.apply(q.basis(3,i),g.ccx(0,1,2)),q.basis(3,i>=6?i^1:i));
  const j=i<4?i:4+((i&1)<<1)+((i&2)>>1);
  state(g.apply(q.basis(3,i),fredkin),q.basis(3,j));
  state(g.runOps(q.basis(3,i),[g.cx(1,2),g.ccx(0,2,1),g.cx(1,2)]),q.basis(3,j));
 }
});
test('three CNOTs swap two wires for every input',()=>{matrix(g.fullMatrix(3,[g.cx(0,1),g.cx(1,0),g.cx(0,1)]),q.kron(g.SWAP,q.I));});

test('Toffoli and SWAP lab steps follow their exact Boolean truth tables',()=>{
 const label=(i:number)=>i.toString(2).padStart(3,'0');
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let t=0;t<2;t++){
  const start=label(4*a+2*b+t);
  for(const [mode,expected] of [
   ['Toffoli',[4*a+2*b+t,4*a+2*b+(t^(a*b)),4*a+2*b+t]],
   ['SWAP via CNOTs',[4*a+2*b+t,4*a+2*(a^b)+t,4*b+2*(a^b)+t,4*b+2*a+t]]
  ] as const){
   const steps=run('toffoli',{mode,start});
   assert.equal(steps.length,expected.length);
   for(let j=0;j<steps.length;j++)assert.deepEqual(q.probs(steps[j].state!),Array.from({length:8},(_,i)=>+(i===expected[j])));
  }
 }
 assert.equal(guess.choices[guess.answer],'110');
});

test('controls, titles, notes and Guess',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['mode','Gate','Toffoli | SWAP via CNOTs'],['start','Input bits','110 | 000 | 001 | 010 | 011 | 100 | 101 | 111']]);
 const plain=': the state below is before measurement.';
 for(const start of g.bits(3)){
  const from='Started as |'+start+'⟩';
  assert.deepEqual(run('toffoli',{mode:'Toffoli',start}).map(s=>[s.title,s.note]),[['Start state',from+'. Qubit 0 is on the left.'],['Toffoli on q0, q1, q2',from+', after Toffoli'+plain],['Toffoli on q0, q1, q2',from+', after Toffoli: The second Toffoli undid the first, and the input bits are back.']]);
  assert.deepEqual(run('toffoli',{mode:'SWAP via CNOTs',start}).map(s=>[s.title,s.note]),[['Start state',from+'. Qubit 0 is on the left.'],['CNOT on q0, q1',from+', after CNOT'+plain],['CNOT on q1, q0',from+', after CNOT'+plain],['CNOT on q0, q1',from+', after CNOT: The first two bits have changed places. The third did not change.']]);
 }
 assert.equal(guess.question,'Start with 111. The first two bits are the controls and the third is the target. Apply Toffoli once, then measure. Which result do you get every time?');
 assert.deepEqual(guess.choices,['111','110','001']);
 assert.equal(guess.why,'Both controls are 1, so the target flips, here from 1 to 0. The controls keep their values. The target holds the AND of the controls only if it starts at 0; from 1 it ends with the opposite, called NAND. In the lab, set "Gate" to Toffoli and "Input bits" to 111, and go to step 2. Step 3 is the second Toffoli, which brings back 111.');
});
