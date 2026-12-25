import test from 'node:test';
import assert from 'node:assert/strict';

import type { C } from '../quantum.ts';
import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['gate-teleportation', 'mbqc']);
test('magic-state injection and one-way measurement: corrected branches attain target fidelity; omission can fail',()=>{
 for(const input of ['0','1','+','−','+i'])for(const id of ['gate-teleportation','mbqc']){
  const out=run(id,{input});for(const step of out.slice(-2))close(Number(step.rows!.at(-1)!.value),1);
 }
 assert.ok(Number(last('gate-teleportation',{input:'+',correct:'No'}).rows![0].value)<.99);
 assert.ok(Number(last('mbqc',{input:'0',correct:'No',angle:'0'}).rows![0].value)> .99); // X|+> = |+>
 assert.ok(Number(last('mbqc',{input:'+',correct:'No',angle:'0'}).rows![0].value)<.01);
});

test('uncorrected branches equal T and T dagger up to their known global phases',async()=>{const q=await import('../quantum.ts');const g=await import('./gate-lab.ts');for(const input of ['0','1','+','−','+i']){const s=run('gate-teleportation',{input,correct:'No'});const a=g.ket(input);state(s.at(-2)!.state!,q.matVec(q.T,a));state(s.at(-1)!.state!,q.matVec(q.dagger(q.T),a).map(z=>q.mul(q.expi(Math.PI/4),z)));}});

test('all injection branches agree with scalar amplitude derivation',async()=>{
 const q=await import('../quantum.ts');const g=await import('./gate-lab.ts');
 const w=q.c(Math.SQRT1_2,Math.SQRT1_2);
 for(const input of ['0','1','+','−','+i'])for(const correct of ['Yes','No']){
  const [a,b]=g.ket(input),steps=run('gate-teleportation',{input,correct}),branches=steps.slice(-2);
  state(branches[0].state!,[a,q.mul(w,b)]);
  state(branches[1].state!,[q.mul(w,a),correct==='Yes'?q.mul(q.c(0,1),b):b]);
  branches.forEach(step=>close(step.condition!.p,.5));
  close(Number(branches[0].rows![0].value),1);
  close(Number(branches[1].rows![0].value),correct==='Yes'?1:q.abs2(a)**2+q.abs2(b)**2);
 }
});

test('every step prints the right texts, states and chances for every setting',async()=>{
 const q=await import('../quantum.ts'),{lab}=await import('./gate-teleportation.ts');
 const r=Math.SQRT1_2,w=q.c(r,r),amps:Record<string,[C,C]>={'+':[q.c(r),q.c(r)],'0':[q.c(1),q.c(0)],'1':[q.c(0),q.c(1)],'+i':[q.c(r),q.c(0,r)],'−':[q.c(r),q.c(-r)]};
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.label).join()]),[['Data state','+,0,1,+i,−'],['Apply S correction?','Yes,No']]);
 for(const [input,[a,b]] of Object.entries(amps))for(const correct of ['Yes','No']){
  const out=lab.run({input,correct}),start='|'+input+'⟩ and T|+⟩ magic state',wa=q.mul(w,a),wb=q.mul(w,b);
  assert.deepEqual(out.map(s=>s.title),['Start state','CNOT on q0, q1','Measure magic qubit','If result 0','If result 1']);
  for(const s of out)assert.equal(s.start,start);
  state(out[0].state!,[a,wa,b,wb].map(z=>q.scale(z,r)));
  state(out[1].state!,[a,wa,wb,b].map(z=>q.scale(z,r)));
  assert.equal(out[1].note,'Started as '+start+', after CNOT: Control the magic qubit with the data before measuring q1. For some inputs this creates entanglement.');
  assert.equal(out[2].note,'Both outcomes have probability one half.');
  assert.deepEqual([out[2].distribution!.labels,out[2].measuredWires],[['0','1'],[1]]);
  out[2].distribution!.p.forEach(p=>close(p,.5));
  assert.deepEqual(out.slice(3).map(s=>s.note),['Result 0 (probability 1/2): the data already has T applied.',correct==='Yes'?'Result 1 (probability 1/2): S corrects the T† branch up to global phase.':'Result 1 (probability 1/2): no correction, so T† up to global phase.']);
  assert.deepEqual(out.slice(3).map(s=>s.condition!.outcome),['magic qubit = 0','magic qubit = 1']);
  assert.deepEqual(out.slice(3).map(s=>s.rows),[[{label:'Fidelity |⟨Tψ|φ⟩|²',value:'1'}],[{label:'Fidelity |⟨Tψ|φ⟩|²',value:correct==='Yes'||input==='0'||input==='1'?'1':'0.5'}]]);
 }
});

// |0⟩ has no |1⟩ part, so T† and T both leave it alone up to global phase.
test('Guess: forgetting S does no harm to input 0',async()=>{
 const {guess}=await import('./gate-teleportation.ts');
 assert.deepEqual(guess,{
  question:'Input |0⟩, result 1, and you forget the S correction. What is the squared fidelity to the wanted output T|0⟩?',
  choices:['0','1/2','1'],answer:2,
  why:'Set Data state to 0 and Apply S correction? to No, then open the step If result 1. T† and T change only the phase of |1⟩, and |0⟩ has no |1⟩ part, so both give |0⟩ up to global phase. With + the same mistake costs half.'});
});
