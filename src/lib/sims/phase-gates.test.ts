import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './phase-gates.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,close,state,phase } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['phase-gates']);
test('phase gates produce sin squared half-angle interference',()=>{
 for(const phi of g.angles)close(q.probs(last('phase-gates',{gate:'P',phi,start:'+'}).state!)[1],Math.sin(g.deg(phi)/2)**2);
});
test('Z, S and T preserve computational probabilities',()=>{for(const k of ['Z','S','T'])for(const start of g.kets){const steps=run('phase-gates',{gate:k,start});q.probs(steps[1].state!).forEach((x,i)=>close(x,q.probs(g.ket(start))[i]));}});

test('P preserves both Z probabilities for arbitrary selected starts and angles',()=>{for(const start of g.kets)for(const phi of g.angles){const steps=run('phase-gates',{start,gate:'P',phi});q.probs(steps[1].state!).forEach((p,i)=>close(p,q.probs(steps[0].state!)[i]));}});

test('the H-only comparison and explanation agree with the actual phase and start state',()=>{
 for(const start of g.kets)for(const gate of ['Z','S','T','P'])for(const phi of g.angles){
  const s=last('phase-gates',{start,gate,phi}),baseline=q.probs(q.matVec(q.H,g.ket(start)))[1],after=q.probs(s.state!)[1];
  close(Number(s.rows!.find(r=>r.label==='Chance of 1 after H alone')!.value),baseline,1e-6);
  close(Number(s.rows!.find(r=>r.label==='Chance of 1 after the phase gate, then H')!.value),after,1e-6);
  const text=gate==='P'&&(phi==='0'||phi==='360')?'P('+phi+'°) does nothing.'
   :start==='0'||start==='1'?'The starts |0⟩ and |1⟩ have only one amplitude, so any phase on it is global: H gives 50/50 for every phase.'
   :Math.abs(after-baseline)<1e-9?'The gate swapped |+i⟩ and |−i⟩, and H gives 50/50 for both: H alone cannot tell them apart. S† (the gate that undoes S), then H, then a measurement would.'
   :'H turns the change in relative phase into different 0/1 odds.';
  assert.equal(s.note,'Started as |'+start+'⟩, after H: '+text);
  assert.equal(run('phase-gates',{start,gate,phi})[1].title,(gate==='P'?'P('+phi+'°)':gate)+' on q0');
 }
});

test('H after phase, every named start and angle, with independent closed form and exact cardinal zeros',()=>{
  const oracle=(start:string,theta:number) => {
    if(start==='0'||start==='1')return .5;
    if(start==='+')return (1-Math.cos(theta))/2;
    if(start==='−')return (1+Math.cos(theta))/2;
    if(start==='+i')return (1+Math.sin(theta))/2;
    return (1-Math.sin(theta))/2;
  };
  for(const start of g.kets)for(const gate of ['Z','S','T','P'])for(const phi of g.angles) {
    const theta=gate==='Z'?Math.PI:gate==='S'?Math.PI/2:gate==='T'?Math.PI/4:Number(phi)*Math.PI/180;
    const steps=run('phase-gates',{start,gate,phi}),f=steps[2].state!;
    const got=f[1].re**2+f[1].im**2, want=oracle(start,theta);
    close(got,want);
    if(want===0) {assert.equal(got,0);assert.deepEqual(q.sample(q.probs(f),1,()=>1-2**-53),[1,0]);}
    if(want===1) {assert.equal(f[0].re**2+f[0].im**2,0);assert.deepEqual(q.sample(q.probs(f),1,()=>0),[0,1]);}
  }
  assert.equal(guess.choices[guess.answer],'15%');
  const t=last('phase-gates',{start:'+',gate:'T'}).state![1];
  close(t.re*t.re+t.im*t.im,(2-Math.SQRT2)/4);
});

test('S† then H separates |+i⟩ and |−i⟩, as the note says',()=>{
 // By hand: S† multiplies the 1 amplitude ±i/√2 by −i, giving ±1/√2; H then gives (1 ± 1)/2 for 0.
 const gates=[q.dagger(q.S),q.H];
 for(const [start,p1] of [['+i',0],['−i',1]] as const)close(q.probs(gates.reduce((s,m)=>q.matVec(m,s),g.ket(start)))[1],p1);
});
test('controls and Guess text',()=>{
 const {controls}=lab;
 assert.deepEqual(controls.map(c=>[c.label,c.options.map(o=>o.label).join(' ')]),[['Start state','+ − +i 0 1 −i'],['Phase gate','Z S T P'],['Angle for P (degrees)','0 30 45 60 90 120 180 270 360']]);
 for(const gate of ['Z','S','T','P'])assert.equal(controls[2].active!({gate}),gate==='P');
 assert.deepEqual({...guess},{question:'Start in |+⟩. Apply T and then H. About what is the chance of measuring 1?',choices:['15%','25%','50%','85%'],answer:0,why:'T adds a 45° relative phase, and H then makes the chance of 1 sin²(22.5°) = (2 − √2)/4, about 14.6%. To see it, keep Start state at +, set Phase gate to T and go to step 3.'});
});
