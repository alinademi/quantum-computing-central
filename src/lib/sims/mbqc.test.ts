import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from './gate-lab.ts';
import * as q from '../quantum.ts';

import { checkLabs,close,state,matrix,value } from './gate-lab-checks.ts';
import {chain} from './mbqc.ts';
const {run,last}=await checkLabs(['gate-teleportation', 'mbqc']);
test('magic-state injection and one-way measurement: corrected branches attain target fidelity; omission can fail',()=>{
 for(const input of ['0','1','+','−','+i'])for(const id of ['gate-teleportation','mbqc']){
  const out=run(id,{input});for(const step of out.slice(-2))close(Number(step.rows!.at(-1)!.value),1);
 }
 assert.ok(Number(last('gate-teleportation',{input:'+',correct:'No'}).rows![0].value)<.99);
 assert.ok(value(last('mbqc',{input:'0',correct:'No',angle:'0'}),'Fidelity of displayed state |⟨ψ|φ⟩|²')> .99); // X|+> = |+>
 assert.ok(value(last('mbqc',{input:'+',correct:'No',angle:'0'}),'Fidelity of displayed state |⟨ψ|φ⟩|²')<.01);
});
test('adaptive angle sign yields target in all branches; omission can fail',()=>{for(const input of g.kets)for(const a of [.37,.91]){const bs=chain(g.ket(input),a,.77,true);for(const b of bs){close(b.p,.25);close(b.fidelity,1);close(b.angle,b.m?-.77:.77);}}assert.ok(chain(g.ket('0'),.3,.77,false).some(b=>b.fidelity<.9));});
test('at Clifford angles unadapted measurement requires only the tracked Pauli frame',()=>{for(const input of g.kets)for(const b of [0,Math.PI/2,Math.PI])for(const r of chain(g.ket(input),.37,b,false)){close(r.fidelity,1);assert.equal(r.frameK,r.k^(b===Math.PI/2?r.m:0));}});

test('every displayed MBQC state has its own fidelity to the intended target',()=>{
 for(const input of g.kets.filter(k=>k!=='−i'))for(const angle of ['0','45','90','180'])for(const correct of ['Yes','No'])for(const mode of ['One edge','Two edges'])for(const beta of ['0','45','90','180'])for(const adapt of ['Yes','No']){
  let target=q.matVec(q.H,q.matVec(q.RZ(-g.deg(angle)),g.ket(input)));
  if(mode==='Two edges')target=q.matVec(q.H,q.matVec(q.RZ(-g.deg(beta)),target));
  const branches=run('mbqc',{input,angle,correct,mode,beta,adapt}).slice(mode==='Two edges'?-4:-2);
  for(const step of branches){
   const expected=q.abs2(q.inner(target,step.state!));
   close(value(step,'Fidelity of displayed state |⟨ψ|φ⟩|²'),expected,1e-6);
   close(value(step,correct==='Yes'?'Fidelity after removing tracked Pauli factors |⟨ψ|φ⟩|²':'Fidelity of raw physical state |⟨ψ|φ⟩|²'),expected,1e-6);
  }
 }
});

test('magic injection and both MBQC modes expose the correct branch probability and accepted-shot count',()=>{
 for(const input of ['+','0','1','+i','−'])for(const correct of ['Yes','No']){
  const injection=run('gate-teleportation',{input,correct});
  injection.slice(-2).forEach((step,k)=>{
   assert.equal(step.condition!.outcome,'magic qubit = '+k);
   close(step.condition!.p,injection.at(-3)!.distribution!.p[k]);
   assert.match(g.shotDescription(step,100),/branch probability 0.5; expected raw attempts ≈ 200/);
  });
  for(const mode of ['One edge','Two edges'])for(const angle of ['0','45','90','180'])for(const beta of ['0','45','90','180'])for(const adapt of ['Yes','No']){
   const steps=run('mbqc',{input,correct,mode,angle,beta,adapt}),n=mode==='Two edges'?4:2,branches=steps.slice(-n),measurement=steps.at(-n-1)!;
   assert.ok(!measurement.condition);
   branches.forEach((step,i)=>{
    assert.equal(step.condition!.outcome,n===4?'m = '+(i>>1)+', k = '+(i&1):'m = '+i);
    close(step.condition!.p,measurement.distribution!.p[i]);
    assert.match(g.shotDescription(step,100),n===4?/branch probability 0.25; expected raw attempts ≈ 400/:/branch probability 0.5; expected raw attempts ≈ 200/);
   });
  }
 }
});

test('complex branch amplitudes agree with two independent component formulas for every legal setting',()=>{
 const j=(s:q.State,t:number,m:number):q.State=>{
  const a=q.mul(s[0],q.c(Math.cos(t/2),Math.sin(t/2))),b=q.mul(s[1],q.c(Math.cos(t/2),-Math.sin(t/2)));
  const v=[q.scale(q.add(a,b),Math.SQRT1_2),q.scale(q.sub(a,b),Math.SQRT1_2)];
  return m?[v[1],v[0]]:v;
 };
 for(const input of ['0','1','+','−','+i'])for(const a of [0,45,90,180])for(const b of [0,45,90,180])for(const adaptive of [true,false]){
  const bs=chain(g.ket(input),g.deg(a),g.deg(b),adaptive);
  for(const branch of bs){
   const raw=j(j(g.ket(input),g.deg(a),branch.m),g.deg(adaptive&&branch.m?-b:b),branch.k);
   state(branch.raw,raw);close(branch.p,.25);
   const frame=branch.k^(+(!adaptive&&b===90&&branch.m===1));
   const v=frame?[raw[1],raw[0]]:raw,corrected=[v[0],q.scale(v[1],branch.m?-1:1)];
   state(branch.logical,corrected);
   assert.equal(branch.residual,!adaptive&&branch.m===1&&b===45);
  }
 }
 const near=chain(g.ket('0'),0,Math.PI/2+1e-7,false).find(b=>b.m===1)!;
 assert.equal(near.residual,true);assert.equal(near.frameK,near.k);
});

test('every step prints the right texts, states and fidelities for every setting',async()=>{
 const {lab}=await import('./mbqc.ts'),h=Math.SQRT1_2,C=q.c;
 const amps:Record<string,q.State>={'+':[C(h),C(h)],'0':[C(1),C(0)],'1':[C(0),C(1)],'+i':[C(h),C(0,h)],'−':[C(h),C(-h)]};
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label).join()]),[['input','Input','+,0,1,+i,−'],['angle','First measurement angle (degrees)','45,0,90,180'],['correct','Interpret Pauli correction','Yes,No'],['mode','Cluster','One edge,Two edges'],['beta','Second intended angle (degrees)','45,90,0,180'],['adapt','Adapt second angle?','Yes,No']]);
 for(const c of lab.controls.slice(4))assert.deepEqual([c.active!({mode:'One edge'}),c.active!({mode:'Two edges'})],[false,true]);
 // H diag(1, e^(-i t)), then X if the result is 1: the map of one measured site, up to a global phase.
 const turn=(s:q.State,t:number,m:number):q.State=>{const b=q.mul(s[1],C(Math.cos(t),-Math.sin(t))),v=[q.scale(q.add(s[0],b),h),q.scale(q.sub(s[0],b),h)];return m?[v[1],v[0]]:v;};
 const pauli=(s:q.State,x:number,z:number):q.State=>{const v=x?[s[1],s[0]]:s;return z?[v[0],q.scale(v[1],-1)]:v;};
 const F=(a:q.State,b:q.State)=>q.abs2(q.add(q.mul(q.conj(a[0]),b[0]),q.mul(q.conj(a[1]),b[1])));
 const rad=(d:number)=>d*Math.PI/180,names=['Fidelity of raw physical state |⟨ψ|φ⟩|²','Fidelity after removing tracked Pauli factors |⟨ψ|φ⟩|²','Fidelity of displayed state |⟨ψ|φ⟩|²'];
 for(const [input,psi] of Object.entries(amps))for(const angle of ['0','45','90','180'])for(const correct of ['Yes','No']){
  const yes=correct==='Yes',end=yes?' Displayed state and sampling remove the tracked Pauli factors; physical correction gates need not be applied.':' Displayed state and sampling use the raw physical output, without interpreting the Pauli frame.';
  const same=(shown:q.State,want:q.State)=>close(F(shown,want),1);
  const rows=(s:g.Step,raw:number,logical:number)=>{assert.deepEqual(s.rows!.map(r=>r.label),names);[raw,logical,yes?logical:raw].forEach((f,i)=>close(Number(s.rows![i].value),f,1e-6));};
  const one=lab.run({input,angle,correct,mode:'One edge',beta:'45',adapt:'Yes'});
  assert.deepEqual(one.map(s=>s.title),['Start','Entangled edge','Rotate measurement basis','Measure q0','If result 0','If result 1']);
  assert.deepEqual(one.slice(0,4).map(s=>s.note),['Input on q0, |+⟩ on q1.','CZ builds the two-site cluster resource.','RZ(−α), H, then standard measurement on q0.','Result m is a random bit.']);
  for(const s of one)assert.equal(s.start,'|'+input+'⟩ and one |+⟩ cluster helper');
  assert.deepEqual(one[3].distribution!.labels,['0','1']);
  for(const m of [0,1]){
   const raw=turn(psi,rad(+angle),m),want=turn(psi,rad(+angle),0),s=one[4+m];
   assert.equal(s.note,'q1 carries H RZ(−α)|ψ⟩ up to an X byproduct and global phase.'+end);
   same(s.state!,yes?pauli(raw,m,0):raw);rows(s,F(raw,want),1);
  }
  for(const beta of ['0','45','90','180'])for(const adapt of ['Yes','No']){
   const out=lab.run({input,angle,correct,mode:'Two edges',beta,adapt}),want=turn(turn(psi,rad(+angle),0),rad(+beta),0);
   assert.equal(out[0].title,'Two measurements');assert.equal(out[0].note,'Four outcome pairs, each with probability 1/4.');
   assert.deepEqual(out[0].distribution!.labels,['00','01','10','11']);
   for(const s of out)assert.equal(s.start,'|'+input+'⟩ and two |+⟩ cluster helpers');
   for(const m of [0,1])for(const k of [0,1]){
    const s=out[1+2*m+k],used=m&&adapt==='Yes'?-beta:+beta,raw=turn(turn(psi,rad(+angle),m),rad(used),k);
    const x=k^+(adapt==='No'&&beta==='90'&&m===1),left=adapt==='No'&&beta==='45'&&m===1,logical=pauli(raw,x,m);
    assert.equal(s.title,'Results '+m+', '+k);
    assert.equal(s.note,'Second angle '+(used===0?'0':used)+'°. '+(left?'Nominal Pauli factors':'Pauli frame')+' X^'+x+' Z^'+m+'. '+(left?'Without adaptation a non-Pauli rotation remains; the nominal frame cannot repair it. ':'')+(adapt==='No'?'At Clifford angles 0°, 90° or 180°, a wrong sign can be absorbed into the Pauli frame. At 90° with first outcome 1, flip the X-frame bit.':'')+end);
    same(s.state!,yes?logical:raw);rows(s,F(raw,want),F(logical,want));
    if(!left)close(F(logical,want),1);
   }
  }
 }
});

test('four steps with angles α, β, γ, 0 give RZ(−γ) RX(−β) RZ(−α); X reverses the next angle and Z flips the next result',()=>{
 const step=(t:number)=>q.matMul(q.H,q.RZ(-t));
 for(const [a,b,c] of [[.3,.8,-1.1],[2,.1,.5],[0,Math.PI/2,1]]){
  matrix(q.matMul(step(0),q.matMul(step(c),q.matMul(step(b),step(a)))),q.matMul(q.RZ(-c),q.matMul(q.RX(-b),q.RZ(-a))));
  matrix(q.matMul(step(-b),q.X),q.matMul(q.Z,step(b)));matrix(q.matMul(step(b),q.Z),q.matMul(q.X,step(b)));
 }
});

// The example on the page. Own numbers for I, X, Z, XZ on the raw output: 0, 1/2, 3/4, 3/4 and 1/2, 0, 3/4, 3/4.
test('input |+⟩, 45°, 45°, first result 1: with +45° no X or Z gives more than 3/4, with −45° the record gives 1',async()=>{
 const {lab}=await import('./mbqc.ts'),target=q.matVec(q.H,q.matVec(q.RZ(-Math.PI/4),q.matVec(q.H,q.matVec(q.RZ(-Math.PI/4),g.ket('+')))));
 const F=(m:q.Matrix,s:q.State)=>q.abs2(q.inner(target,q.matVec(m,s)));
 const want=[[0,.5,.75,.75],[.5,0,.75,.75]];
 for(const k of [0,1]){
  const raw=chain(g.ket('+'),Math.PI/4,Math.PI/4,false).find(b=>b.m===1&&b.k===k)!.raw;
  [q.I,q.X,q.Z,q.matMul(q.X,q.Z)].forEach((p,i)=>close(F(p,raw),want[k][i]));
  for(const [adapt,f] of [['No',.75],['Yes',1]] as const)close(value(lab.run({input:'+',angle:'45',correct:'Yes',mode:'Two edges',beta:'45',adapt})[3+k],'Fidelity after removing tracked Pauli factors |⟨ψ|φ⟩|²'),f,1e-6);
 }
});

// H|+⟩ = |0⟩ and X|0⟩ = |1⟩, orthogonal to the wanted state.
test('Guess: an ignored X byproduct ruins |0⟩',async()=>{
 const {guess}=await import('./mbqc.ts');
 assert.deepEqual(guess,{question:'One edge, input |+⟩, angle 0°, and the result is 1. You ignore the byproduct. What is the squared fidelity of the raw output to the wanted state H|+⟩?',
  choices:['0','1/2','1'],answer:0,
  why:'Set First measurement angle (degrees) to 0 and Interpret Pauli correction to No, then open the step If result 1. The wanted state is H|+⟩ = |0⟩, and the extra X makes it |1⟩, which is orthogonal. With input 0 the same X does no harm, because it leaves |+⟩ unchanged.'});
});
