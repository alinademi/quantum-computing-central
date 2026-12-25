import test from 'node:test';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { circuits } from './circuit-identities.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['cnot', 'circuits']);
test('CNOT creates a Bell pair and the order of a circuit matters',()=>{
 const bell=[q.c(Math.SQRT1_2),q.c(0),q.c(0),q.c(Math.SQRT1_2)];
 state(run('cnot')[1].state!,bell);state(last('circuits').state!,bell);
 state(last('circuits',{order:'CNOT then H'}).state!,g.product('+','0'));
});
test('CNOT entangles +0 but not ++',()=>{for(const [b,expected] of [['0',1],['+',0]] as const)close(Number(run('cnot',{a:'+',b})[1].rows!.find(r=>r.label.startsWith('Concurrence'))!.value),expected);});

import { guess, lab as cnotLab } from './cnot.ts';
import assert from 'node:assert/strict';
test('every CNOT input matches the analytic coefficient permutation and independent reduced purity',()=>{
 const k=[{re:1,im:0},{re:0,im:0}],k1=[k[1],k[0]],s=Math.SQRT1_2;
 const states:Record<string,{re:number,im:number}[]>={
  '0':k,'1':k1,'+':[{re:s,im:0},{re:s,im:0}],'−':[{re:s,im:0},{re:-s,im:0}],
  '+i':[{re:s,im:0},{re:0,im:s}],'−i':[{re:s,im:0},{re:0,im:-s}]
 };
 const m=(a:{re:number,im:number},b:{re:number,im:number})=>({re:a.re*b.re-a.im*b.im,im:a.re*b.im+a.im*b.re});
 for(const aName of ['+','0','1','−','+i','−i'])for(const bName of ['0','1','+','−']){
  const [a,b]=states[aName],[u,v]=states[bName];
  const input=[m(a,u),m(a,v),m(b,u),m(b,v)];
  const output=[input[0],input[1],input[3],input[2]];
  const steps=cnotLab.run({a:aName,b:bName});
  state(steps[0].state!,input);state(steps[1].state!,output);state(steps[2].state!,input);
  const abs2=(z:{re:number,im:number})=>z.re*z.re+z.im*z.im;
  const p0=abs2(output[0])+abs2(output[1]),p1=abs2(output[2])+abs2(output[3]);
  const coherRe=output[0].re*output[2].re+output[0].im*output[2].im+output[1].re*output[3].re+output[1].im*output[3].im;
  const coherIm=output[0].im*output[2].re-output[0].re*output[2].im+output[1].im*output[3].re-output[1].re*output[3].im;
  const purity=p0*p0+p1*p1+2*(coherRe*coherRe+coherIm*coherIm);
  const con=aName==='0'||aName==='1'||bName==='+'||bName==='−'?0:1;
  close(purity,1-con/2);close(Number(steps[1].rows!.find(r=>r.label.startsWith('Concurrence'))!.value),con);
  assert.equal(steps[1].rows!.find(r=>r.label==='Entangled?')!.value,con?'Yes':'No');
  close(p0,abs2(a));close(p1,abs2(b));
 }
 // Reversing wires on |10> must leave |10>, not produce |11>.
 const ten=[k[1],k[1],k[0],k[1]],eleven=[k[1],k[1],k[1],k[0]];
 state(g.apply(ten,g.cx(1,0)),ten);state(g.apply(ten,g.cx(0,1)),eleven);
 assert.equal(guess.choices[guess.answer],'Always opposite bits');
});

import { concurrence } from './cnot.ts';
test('concurrence of uneven complex states, against |⟨ψ|YY|ψ*⟩| worked out by hand',()=>{
 // (0.6|0⟩ + 0.8|1⟩)(0.8|0⟩ + 0.6i|1⟩) after CNOT: C = 2·0.48·|0.64 + 0.36| = 0.96.
 close(concurrence([q.c(.48),q.c(0,.36),q.c(0,.48),q.c(.64)]),.96);
 // (0.6|0⟩ + 0.8|1⟩)(0.8|0⟩ + 0.6|1⟩) after CNOT: C = 2·0.48·(0.64 − 0.36) = 0.2688.
 close(concurrence([q.c(.48),q.c(.36),q.c(.48),q.c(.64)]),.2688);
 close(concurrence([q.c(0,.6),q.c(0),q.c(0),q.c(.8)]),.96);
});
test('CNOT lab texts and Guess, every word',()=>{
 assert.deepEqual(cnotLab.controls.map(c=>c.label),['Control q0','Target q1']);
 const steps=cnotLab.run({a:'+',b:'0'});
 assert.deepEqual(steps.map(s=>s.title),['Start state','CNOT on q0, q1','CNOT on q0, q1']);
 assert.deepEqual(steps.map(s=>s.note),['Started as |+⟩ |0⟩. Qubit 0 is on the left.','Started as |+⟩ |0⟩, after CNOT: the state below is before measurement.','Started as |+⟩ |0⟩, after CNOT: the second CNOT undid the first, and this is the start state again.']);
 const label='Concurrence (0: not entangled, 1: as entangled as two qubits can be)';
 assert.deepEqual(steps.map(s=>s.rows!.slice(-2)),['0','1','0'].map(c=>[{label:'Entangled?',value:c==='1'?'Yes':'No'},{label,value:c}]));
 assert.deepEqual(guess,{question:'The control is |+⟩ and the target is |1⟩. After one CNOT you measure both qubits. What do you get?',choices:['Always the same bit from both','Always opposite bits','Any of the four results'],answer:1,
  why:'The part 01 stays 01 and the part 11 becomes 10, so the two bits always differ. In the lab, keep “Control q0” at +, set “Target q1” to 1 and press Next once: only |01⟩ and |10⟩ are left.'});
 // By hand: (|01⟩ + |11⟩)/√2 goes to (|01⟩ + |10⟩)/√2.
 q.probs(cnotLab.run({a:'+',b:'1'})[1].state!).forEach((p,i)=>close(p,[0,1/2,1/2,0][i]));
});
