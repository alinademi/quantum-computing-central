import test from 'node:test';
import assert from 'node:assert/strict';
import * as g from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { ladder,guess } from './pauli-rotations.ts';

import * as q from '../quantum.ts';
import { checkLabs,matrix,all,state,close,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['pauli-rotations']);
test('Pauli rotation: basis-change parity ladder equals the Pauli exponential for every three-wire string',()=>{
 for(const p of all(3,['I','X','Y','Z'])){
  const t=.37;matrix(g.fullMatrix(3,ladder(p,t)),g.phaseRotation(pauli(p),t));
  assert.equal(ladder(p,t).filter(o=>o.name.startsWith('CNOT')).length,2*Math.max(0,[...p].filter(x=>x!=='I').length-1));
 }
});

test('ZZZ at π/4 entangles three plus states, not three independent rotations',()=>{
 const s=last('pauli-rotations',{p:'ZZZ',theta:'45',start:'+++'});
 const plus=q.tensor(q.plus(),q.tensor(q.plus(),q.plus())),minus=q.tensor(q.minus(),q.tensor(q.minus(),q.minus()));
 state(s.state!,plus.map((a,i)=>q.add(q.scale(a,Math.SQRT1_2),q.mul(q.c(0,-Math.SQRT1_2),minus[i]))));
 for(let i=0;i<3;i++)close(value(s,'Purity of q'+i),.5);
 assert.equal(s.rows!.find(r=>r.label.startsWith('Entangled?'))!.value,'Yes');
 const eigen=last('pauli-rotations',{p:'ZZZ',theta:'45',start:'000'});
 for(let i=0;i<3;i++)close(value(eigen,'Purity of q'+i),1);
});

test('IZX entangles the last two wires from ++0 at 45 degrees',async()=>{const {lab}=await import('./pauli-rotations.ts');const s=lab.run({p:'IZX',start:'++0',theta:'45'}).at(-1)!;if(s.rows!.find(r=>r.label==='Entangled? (pure joint state)')!.value!=='Yes')throw Error('expected entanglement');});

test('near-zero and near-half-turn angles retain genuine nonzero amplitudes, and identity has only global phase',()=>{
 for(const t of [1e-14,Math.PI/2-1e-14]){
  const out=g.runOps(q.basis(3,0),ladder('XII',t));
  assert.ok(q.abs2(out[0])>0);assert.ok(q.abs2(out[4])>0);
  // Relative comparison near the tiny amplitude, not an absolute tolerance that accepts clipping.
  assert.ok(Math.abs(out[4].im+Math.sin(t))<1e-15);
  assert.ok(Math.abs(out[0].re-Math.cos(t))<1e-15);
 }
 const t=.37,ops=ladder('III',t),m=g.fullMatrix(3,ops);
 assert.ok(ops.every(o=>!o.name.startsWith('CNOT')&&!o.name.startsWith('RZ')));
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){close(m[i][j].re,i===j?Math.cos(t):0);close(m[i][j].im,i===j?-Math.sin(t):0);}
 assert.throws(()=>ladder('HII',t));assert.throws(()=>ladder('',t));assert.throws(()=>ladder('XYZ',Infinity));
});

test('every setting: gates, states, purities and texts against cos θ − i sin θ P worked out letter by letter',async()=>{
 const {lab}=await import('./pauli-rotations.ts');
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value).join(' ')]),[['Pauli string','ZZZ XYZ XIX YZI IZX ZII III'],['Start state','+++ +01 000 111 +0+ ++0'],['θ in exp(−iθP), degrees','45 30 90 180 0']]);
 // Gate lists by hand; R stands for RZ(2θ) and its wire.
 const circuits:Record<string,string>={
  ZZZ:'CNOT 0 2|CNOT 1 2|R 2|CNOT 1 2|CNOT 0 2',XYZ:'H 0|S† 1|H 1|CNOT 0 2|CNOT 1 2|R 2|CNOT 1 2|CNOT 0 2|H 0|H 1|S 1',
  XIX:'H 0|H 2|CNOT 0 2|R 2|CNOT 0 2|H 0|H 2',YZI:'S† 0|H 0|CNOT 0 1|R 1|CNOT 0 1|H 0|S 0',
  IZX:'H 2|CNOT 1 2|R 2|CNOT 1 2|H 2',ZII:'R 0',III:'Global phase 0'};
 for(const [p,list] of Object.entries(circuits))for(const start of lab.controls[1].options.map(o=>o.value))for(const theta of ['45','30','90','180','0']){
  const steps=lab.run({p,start,theta}),t=Number(theta)*Math.PI/180;
  const titles=list.split('|').map(x=>{const [,name,w]=x.match(/^(.*?) ([\d ]+)$/)!;return (name==='R'?'RZ('+2*Number(theta)+'°)':name)+' on '+w.split(' ').map(i=>'q'+i).join(', ');});
  assert.deepEqual(steps.map(s=>s.title),['Start state',...titles]);
  const note=p==='III'?'All identity: only a formal global phase, no physical gate needed in an unconditional circuit.':'Each basis change and parity computation is undone.';
  assert.ok(steps.at(-1)!.note.endsWith(': '+note));
  const amp=Array.from({length:8},(_,i)=>[...start].reduce((a,k,w)=>a*(k==='+'?Math.SQRT1_2:Number(k)===(i>>(2-w)&1)?1:0),1));
  const out=amp.map(a=>[Math.cos(t)*a,0]);
  amp.forEach((a,i)=>{let j=i,k=0;for(let w=0;w<3;w++){const one=i>>(2-w)&1,l=p[w];if(l==='X'||l==='Y')j^=4>>w;if(l==='Y')k+=one?3:1;if(l==='Z'&&one)k+=2;}
   const x=-Math.sin(t)*a; // times i · i^k
   const [re,im]=[[0,x],[-x,0],[0,-x],[x,0]][k%4];out[j][0]+=re;out[j][1]+=im;});
  const last=steps.at(-1)!;last.state!.forEach((z,i)=>{close(z.re,out[i][0]);close(z.im,out[i][1]);});
  // Purity from the pair of half vectors: 1 − 2 (|u|²|v|² − |⟨u,v⟩|²).
  const pure=[0,1,2].map(w=>{let u=0,v=0,re=0,im=0;for(let i=0;i<8;i++)if(!(i&4>>w)){const [a,b]=out[i],[c,d]=out[i|4>>w];u+=a*a+b*b;v+=c*c+d*d;re+=a*c+b*d;im+=a*d-b*c;}return 1-2*(u*v-re*re-im*im);});
  const rows=last.rows!.slice(-5);
  assert.deepEqual(rows.map(r=>r.label),['Purity of q0','Purity of q1','Purity of q2','Entangled? (pure joint state)','Full matrix vs exp(−iθP): largest entry gap']);
  pure.forEach((x,i)=>close(Number(rows[i].value),x,1e-6));
  assert.deepEqual(rows.slice(3).map(r=>r.value),[pure.some(x=>x<1-1e-6)?'Yes':'No','0']);
  assert.deepEqual(steps[0].rows,[0,1,2].map(i=>({label:'Purity of q'+i,value:'1'})).concat({label:'Entangled? (pure joint state)',value:'No'}));
 }
});
test('a ladder that passes the parity from wire to wire builds the same matrix as the lab circuit',()=>{
 for(const t of [.37,-1.2]){const ladderOps=[g.cx(0,1),g.cx(1,2),g.op('RZ',q.RZ(2*t),2),g.cx(1,2),g.cx(0,1)];matrix(g.fullMatrix(3,ladderOps),g.fullMatrix(3,ladder('ZZZ',t)));}
});
test('RZ label, error texts and Guess, every word',()=>{
 assert.equal(ladder('ZII',.37)[0].name,'RZ(42.3989°)'); // 0.74 · 180/π = 42.39887…
 assert.throws(()=>ladder('X',NaN),{message:'Expected a finite angle'});
 assert.deepEqual(guess,{question:'How many CNOTs does this construction use for the string XIX?',choices:['1','2','4'],answer:1,why:'Only the two X sites are active; the I in the middle is skipped. One CNOT collects the parity and one undoes it. In the lab, set “Pauli string” to XIX and look at the circuit.'});
});
