import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { pauli, antiCount, guess } from './pauli-strings.ts';

import { checkLabs,close,matrix,phase,all } from './gate-lab-checks.ts';
await checkLabs(['pauli-strings']);
test('Pauli strings are orthogonal, and commute according to anticommuting site parity',()=>{
 for(const a of all(2,['I','X','Y','Z']))for(const b of all(2,['I','X','Y','Z'])){
  const ab=q.matMul(pauli(a),pauli(b)),ba=q.matMul(pauli(b),pauli(a));
  const k=[...a].reduce((n,x,i)=>n+(['XY','YX','XZ','ZX','YZ','ZY'].includes(x+b[i])?1:0),0);
  assert.equal(antiCount(a,b),k);
  // The multiplication sign is independently determined by the six ordered pairs above.
  matrix(ab,ba.map(r=>r.map(z=>q.scale(z,k%2?-1:1))));
  close(ab.reduce((s,r,i)=>s+r[i].re,0),a===b?4:0);
 }
});

test('three-wire example has two minus signs for XZI and ZXI, one for XZI and ZZI',async()=>{const {lab}=await import('./pauli-strings.ts');const p=q.kron(q.X,q.kron(q.Z,q.I));matrix(pauli('XZI'),p);for(const [b,k] of [['ZXI',2],['ZZI',1]] as const){const step=lab.run({a:'XZI',b}).at(-1)!;close(Number(step.rows!.find(r=>r.label==='Anticommuting site count')!.value),k);}});

test('odd sign count changes exact matrices, not the standalone measurement state',async()=>{const {lab}=await import('./pauli-strings.ts');const s=lab.run({a:'XZI',b:'ZZI'}).at(-1)!;close(Number(s.rows!.find(r=>r.label==='PQ vs QP: largest entry gap')!.value),2);close(Number(s.rows!.find(r=>r.label==='Output overlap with reversed order |⟨ψ|φ⟩|²')!.value),1);});

test('Pauli columns follow independent bit flips and phases; malformed inputs are rejected',()=>{
 for(const p of all(3,['I','X','Y','Z']))for(let i=0;i<8;i++){
  let j=i,re=1,im=0;
  for(let w=0;w<3;w++){
   const bit=1<<(2-w),one=!!(i&bit);
   if(p[w]==='X'||p[w]==='Y')j^=bit;
   if(p[w]==='Y')[re,im]=[one?im:-im,one?-re:re];
   if(p[w]==='Z'&&one){re=-re;im=-im;}
  }
  const m=pauli(p);for(let r=0;r<8;r++){close(m[r][i].re,r===j?re:0);close(m[r][i].im,r===j?im:0);}
 }
 for(const invalid of ['','S','XH','x'])assert.throws(()=>pauli(invalid));
 assert.throws(()=>antiCount('X',''));assert.throws(()=>antiCount('X','S'));assert.throws(()=>antiCount('XI','X'));
});

test('every setting: rows, sites, sign and both matrices against products of letters worked out by hand',async()=>{
 const {lab}=await import('./pauli-strings.ts');
 // One-qubit products as [letter, power of i]: XY = iZ, YX = −iZ, and so on.
 const T:Record<string,[string,number]>={XY:['Z',1],YX:['Z',3],YZ:['X',1],ZY:['X',3],ZX:['Y',1],XZ:['Y',3]};
 const site=(a:string,b:string):[string,number]=>a==='I'?[b,0]:b==='I'?[a,0]:a===b?['I',0]:T[a+b];
 const rows=(p:string,q:string)=>{ // the matrix of pq as the lab writes it
  const parts=[...p].map((x,i)=>site(x,q[i]));
  return Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>{
   let k=parts.reduce((s,x)=>s+x[1],0);
   for(let w=0;w<3;w++){const a=r>>(2-w)&1,b=c>>(2-w)&1,l=parts[w][0];
    if((l==='X'||l==='Y')!==(a!==b))return '0';
    if(l==='Y')k+=a?1:3;if(l==='Z'&&a)k+=2;}
   return ['1','1i','-1','-1i'][k%4];
  }).join('  '));
 };
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value).join(' ')]),[['String P','XZI XXI XYZ ZII YYI IZZ ZZI III'],['String Q','ZXI ZZI ZII XXI YYI III XYI XYZ']]);
 for(const a of lab.controls[0].options.map(o=>o.value))for(const b of lab.controls[1].options.map(o=>o.value)){
  const steps=lab.run({a,b});
  assert.deepEqual(steps.map(s=>s.title),['Start state',a+' on q0, q1, q2',b+' on q0, q1, q2']);
  assert.ok(steps[2].note.endsWith(': Q follows P, so the resulting matrix is QP. The alternative order may differ by an invisible global sign.'));
  const sites=[0,1,2].filter(i=>'XY YX YZ ZY ZX XZ'.split(' ').includes(a[i]+b[i])),odd=sites.length%2===1;
  assert.deepEqual(steps[2].rows,[
   ['Sites with local minus sign',sites.map(i=>'q'+i).join(', ')||'None'],['Anticommuting site count',String(sites.length)],
   ['Relation',odd?'PQ = −QP':'PQ = QP'],['PQ vs QP: largest entry gap',odd?'2':'0'],
   ['Output overlap with reversed order |⟨ψ|φ⟩|²','1'],['Gap PQ vs ±QP, with the sign from the count','0'],
   ...rows(a,b).map((r,i)=>['PQ matrix row '+i,r]),...rows(b,a).map((r,i)=>['QP matrix row '+i,r]),
  ].map(([label,value])=>({label,value})),a+' '+b);
 }
});
test('Guess and error texts, every word',()=>{
 assert.deepEqual(guess,{question:'Swap the order of XYZ and YYI. How many sites give a minus sign?',choices:['0','1','2'],answer:1,why:'Only the first site has two different letters with no I: X and Y. The second has Y twice, and the third has an I. In the lab, set “String P” to XYZ and “String Q” to YYI and go to the last step.'});
 assert.throws(()=>pauli('H'),{message:'Expected a nonempty IXYZ Pauli string'});assert.throws(()=>antiCount('X','XI'),{message:'Pauli lengths must match'});
});
