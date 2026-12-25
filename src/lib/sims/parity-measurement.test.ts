import test from 'node:test';
import * as q from '../quantum.ts';

import { checkLabs,close,state,value } from './gate-lab-checks.ts';
const {run}=await checkLabs(['parity-measurement']);
test('parity measurement preserves coherence inside parity subspaces, including sign',()=>{
 const s=run('parity-measurement',{a:'−',b:'+'});close(s[3].distribution!.p[0],.5);close(s[3].distribution!.p[1],.5);
 const even=q.basis(3,0).map((x,i)=>q.c(i===0?Math.SQRT1_2:i===6?-Math.SQRT1_2:0));
 const odd=q.basis(3,0).map((x,i)=>q.c(i===3?Math.SQRT1_2:i===5?-Math.SQRT1_2:0));
 state(s[4].state!,even);state(s[5].state!,odd);
});

test('the two methods have equal parity odds but individual bit records destroy the XX correlation',()=>{const s=run('parity-measurement',{a:'+',b:'+'});for(const step of s.slice(-2)){close(value(step,'Average of XX, only parity measured'),1);close(value(step,'Average of XX, both data qubits measured first'),0);}});

test('X readout samples a signed parity witness for each allowed branch',()=>{for(const [a,expected] of [['+',1],['−',0]] as const){const s=run('parity-measurement',{a,b:'+',readout:'X basis'});for(const step of s.slice(-2)){const p=q.probs(step.state!).reduce((t,p,i)=>t+((i>>2)===(i>>1&1)?p:0),0);close(p,expected);}}});

import assert from 'node:assert/strict';
import { guess } from './parity-measurement.ts';
test('every parity setting matches independent branch probabilities, kets and readout witness',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const [a,[x,y]] of Object.entries(named))for(const [b,[u,v]] of Object.entries(named))for(const readout of ['Z basis','X basis']){
  const steps=run('parity-measurement',{a,b,readout});
  const t=[x*u,0,0,x*v,0,y*u,y*v,0];
  state(steps[2].state!,t.map(z=>q.c(z)));
  const p=[(x*u)**2+(y*v)**2,(x*v)**2+(y*u)**2];
  steps[3].distribution!.p.forEach((v,i)=>close(v,p[i]));
  let next=4;
  for(let bit=0;bit<2;bit++){
   if(p[bit]===0)continue;
   const step=steps[next++];
   close(step.condition!.p,p[bit]);
   assert.match(step.condition!.outcome,new RegExp('helper = '+bit));
   const branch=t.map((z,i)=>i%2===bit?z/Math.sqrt(p[bit]):0);
   close(value(step,'Average of XX, only parity measured'),bit===0?2*branch[0]*branch[6]:2*branch[3]*branch[5],1e-6);
   close(value(step,'Average of XX, both data qubits measured first'),0);
   const expected=readout==='Z basis'?branch:branch.map((_,i)=>branch.reduce((sum,z,j)=>{
    if(i%2!==j%2)return sum;
    const sign=(((i>>2)&1)*((j>>2)&1)+((i>>1)&1)*((j>>1)&1))%2?-1:1;
    return sum+sign*z/2;
   },0));
   state(step.state!,expected.map(z=>q.c(z)));
  }
  assert.equal(next,steps.length);
 }
 assert.equal(guess.choices[guess.answer],'0%');
});

// Worked by hand. |a⟩|b⟩ = Σ a_x b_y |xy⟩: the even part has a_0 b_0 and a_1 b_1, the odd part a_0 b_1 and a_1 b_0.
// Average of XX after the parity check: the product of the signs if both data qubits start in + or −, else 0.
import { lab } from './parity-measurement.ts';
test('Given each setting, then every title, note, start, label and row reads as worked out by hand',()=>{
 const names=['+','0','1','−'];
 assert.deepEqual(lab.controls.map(c=>[c.label,...c.options.map(o=>o.value)]),[['Data q0',...names],['Data q1',...names],['Data readout after the helper','Z basis','X basis']]);
 for(const a of names)for(const b of names)for(const readout of ['Z basis','X basis']){
  // The settings go in by the key of each control, as on the page.
  const steps=run('parity-measurement',Object.fromEntries(lab.controls.map((c,i)=>[c.key,[a,b,readout][i]]))),at=a+b+readout,basis='01'.includes(a)&&'01'.includes(b),start='|'+a+'⟩ |'+b+'⟩ |0⟩';
  const results=basis?[a===b?0:1]:[0,1],name=(i:number)=>i?'odd':'even';
  assert.deepEqual(steps.map(s=>s.start),steps.map(()=>start),at);
  assert.deepEqual(steps.map(s=>s.title),['Start state','CNOT on q0, q2','CNOT on q1, q2','Measure helper',...results.map(i=>'State after the result '+name(i))],at);
  const x='H was applied to both data qubits, so now 0 stands for + and 1 for −. XX is +1 if the bits of q0 and q1 agree, and −1 if they differ. ',z='The three qubits after this helper result. ';
  assert.deepEqual(steps.slice(2).map(s=>s.note),['Started as '+start+', after CNOT: In each part of the state, q2 holds the XOR of the two data bits.','0 means even parity, 1 means odd. Measuring both data qubits and comparing the bits would give the same parity odds.',
   ...results.map(()=>(readout==='X basis'?x:z)+'If both data qubits had been measured in the Z basis first, the average of XX would be 0.')],at);
  assert.deepEqual(steps[3].distribution!.labels,['Even (+1)','Odd (−1)']);
  assert.deepEqual(steps[3].measuredWires,[2]);assert.deepEqual(steps[2].diagram!.measureWires,[2]);
  const xx=basis||'01'.includes(a)||'01'.includes(b)?'0':a===b?'1':'-1';
  results.forEach((i,j)=>{
   const step=steps[4+j];
   assert.equal(step.condition!.outcome,'helper = '+i+' ('+name(i)+' parity)');
   assert.deepEqual(step.rows!.map(r=>[r.label,r.value]),[['Chance of this helper result',basis?'1':'0.5'],['Data readout',readout==='X basis'?'X basis on q0 and q1, Z basis on q2':'Z basis on all three qubits'],['Average of XX, only parity measured',xx],['Average of XX, both data qubits measured first','0']],at);
  });
 }
});
test('Given the Guess, then its reason names the lab settings, and step 5 shows bits that never agree',()=>{
 for(const c of lab.controls)assert.ok(guess.why.includes('"'+c.label+'"'),c.label);
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.equal(guess.question,'q0 starts in |+⟩ and q1 in |−⟩. The helper says "even". Now put H on both data qubits and measure them. What is the ideal chance that the two bits agree?');
 assert.equal(guess.why,'"Even" leaves the data in (|00⟩ − |11⟩)/√2. The minus sign survives, and because of it the two X results always differ. In the lab, set "Data q0" to +, "Data q1" to − and "Data readout after the helper" to X basis, and go to step 5.');
 // H on both turns (|00⟩ − |11⟩)/√2 into (|01⟩ + |10⟩)/√2.
 const step=run('parity-measurement',{a:'+',b:'−',readout:'X basis'})[4];
 q.probs(step.state!).forEach((p,i)=>close(p,[0,0,.5,0,.5,0,0,0][i]));
});
