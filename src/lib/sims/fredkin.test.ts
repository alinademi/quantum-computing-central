import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { fredkin,guess,lab } from './fredkin.ts';

import { checkLabs,state,close } from './gate-lab-checks.ts';
const {last,run}=await checkLabs(['fredkin']);
test('Toffoli and Fredkin reproduce truth tables on all eight inputs',()=>{
 for(let i=0;i<8;i++){
  state(g.apply(q.basis(3,i),g.ccx(0,1,2)),q.basis(3,i>=6?i^1:i));
  const j=i<4?i:4+((i&1)<<1)+((i&2)>>1);
  state(g.apply(q.basis(3,i),fredkin),q.basis(3,j));
  state(g.runOps(q.basis(3,i),[g.cx(1,2),g.ccx(0,2,1),g.cx(1,2)]),q.basis(3,j));
 }
});

test('the coherent example preserves total Hamming-weight distribution',()=>{
 const expected=q.basis(3,1).map((z,i)=>q.c(i===1||i===6?Math.SQRT1_2:0));
 for(const method of ['Direct','Three controlled operations']){
  const s=last('fredkin',{control:'+',targets:'01',method}).state!;
  state(s,expected);
  q.probs(s).forEach((p,i)=>close(p,i===1||i===6?.5:0));
 }
 const weights=(s:q.State)=>{const p=[0,0,0,0];q.probs(s).forEach((x,i)=>p[(i&1)+((i>>1)&1)+((i>>2)&1)]+=x);return p;};
 const s=g.product('+','+','+i');
 weights(g.apply(s,fredkin)).forEach((p,i)=>close(p,weights(s)[i]));
});

test('every setting: exact support, equal chances, the count of 1s, titles and notes',()=>{
 const swap:Record<string,string>={'00':'00','01':'10','10':'01','11':'11'},ones=(s:string)=>s.split('1').length-1,plain=': the state below is before measurement.';
 const end=': The targets have changed places only where the control is 1. Each outcome has as many 1s as the start string it came from.';
 for(const control of ['0','1','+'])for(const targets of Object.keys(swap))for(const method of ['Direct','Three controlled operations']){
  const starts=(control==='+'?['0','1']:[control]).map(c=>c+targets),ends=starts.map(s=>s[0]+(s[0]==='1'?swap[targets]:targets));
  starts.forEach((s,i)=>assert.equal(ones(s),ones(ends[i])));
  const steps=run('fredkin',{control,targets,method}),amplitude=Math.sqrt(1/starts.length);
  const want=(list:string[])=>g.bits(3).map(x=>list.includes(x)?amplitude:0);
  steps[0].state!.forEach((z,i)=>{close(z.re,want(starts)[i]);assert.equal(z.im,0);});
  steps.at(-1)!.state!.forEach((z,i)=>{close(z.re,want(ends)[i]);assert.equal(z.im,0);if(!want(ends)[i])assert.equal(z.re,0);});
  const from='Started as |'+control+'⟩ |'+targets[0]+'⟩ |'+targets[1]+'⟩',first=['Start state',from+'. Qubit 0 is on the left.'];
  assert.deepEqual(steps.map(s=>[s.title,s.note]),method==='Direct'?[first,['Controlled SWAP on q0, q1, q2',from+', after Controlled SWAP'+end]]:[first,['CNOT on q1, q2',from+', after CNOT'+plain],['Toffoli on q0, q2, q1',from+', after Toffoli'+plain],['CNOT on q1, q2',from+', after CNOT'+end]]);
 }
});
test('controls and Guess: control in +, targets 10 give 010 and 101, and the start screen does not show it',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['control','Control','1 | 0 | +'],['targets','Targets','01 | 00 | 10 | 11'],['method','Implementation','Direct | Three controlled operations']]);
 assert.equal(guess.question,'Start with the control in |+⟩ and the targets in 10. Apply Fredkin once, then measure all three qubits. Which results are possible?');
 assert.deepEqual(guess.choices,['010 and 110','010 and 101','001 and 101','101 only']);
 assert.equal(guess.choices[guess.answer],'010 and 101');
 assert.equal(guess.why,'The start has two equal parts, 010 and 110. The part with control 0 stays 010, and the part with control 1 is swapped to 101. In the lab, set "Control" to +, "Targets" to 10 and "Implementation" to Direct, and go to step 2. Each result has a chance of 50%.');
});
