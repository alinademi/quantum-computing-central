import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { B1, B2 } from './topological-model.ts';

import { checkLabs,matrix,phase,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['topological-model']);
test('Ising braid relation holds and order matters',()=>{
 matrix(g.fullMatrix(1,[B1,B2,B1]),g.fullMatrix(1,[B2,B1,B2]));
 assert.ok(g.matrixGap(g.fullMatrix(1,[B1,B2]),g.fullMatrix(1,[B2,B1]))>.1);
});
test('Ising R and F matrices agree with braid generators up to common phase',()=>{const R=[[q.expi(-Math.PI/8),q.c(0)],[q.c(0),q.expi(3*Math.PI/8)]];matrix(phase(B1.matrix,Math.PI/8),R);matrix(phase(B2.matrix,Math.PI/8),q.matMul(q.H,q.matMul(R,q.H)));});
test('Ising braids generate exactly the 24 single-qubit Cliffords modulo phase',()=>{
 const group=[q.I];const equivalent=(a:q.Matrix,b:q.Matrix)=>q.abs(q.inner(a.flat(),b.flat()))>2-1e-10;
 for(let i=0;i<group.length;i++){
  for(const generator of [B1.matrix,B2.matrix]){
   const next=q.matMul(generator,group[i]);
   if(!group.some(u=>equivalent(u,next)))group.push(next);
  }
  assert.ok(group.length<=24);
 }
 assert.equal(group.length,24);
 for(const u of group)for(const p of [q.X,q.Y,q.Z]){
  const conjugated=q.matMul(u,q.matMul(p,q.dagger(u)));
  assert.ok([q.X,q.Y,q.Z].some(x=>equivalent(x,conjugated)));
 }
});
test('braid lab classifies the selected word and identifies the Hadamard',()=>{for(const order of ['1 then 2','2 then 1','1–2–1','2–1–2','Undo both']){const rows=last('topological-model',{order}).rows!;assert.equal(rows.find(r=>r.label.startsWith('Clifford check'))!.value,'Yes');assert.equal(rows.find(r=>r.label.startsWith('Equals H'))!.value,order==='1–2–1'||order==='2–1–2'?'Yes':'No');}matrix(g.fullMatrix(1,[B1,B2,B1]),phase(q.H,-Math.PI/2));});

test('all braid words and inputs have exact support and signed Pauli images from integer arithmetic',async()=>{
 const {lab,guess}=await import('./topological-model.ts');
 // Ignore a common sqrt(2)^−1 per rotation, using Gaussian integer entries.
 type Z=[number,number];const add=(a:Z,b:Z):Z=>[a[0]+b[0],a[1]+b[1]],mul=(a:Z,b:Z):Z=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const words:Record<string,number[]>={'1 then 2':[1,2],'2 then 1':[2,1],'1–2–1':[1,2,1],'2–1–2':[2,1,2],'Undo both':[1,2,-2,-1]};
 const inputs:Record<string,Z[]>={'0':[[1,0],[0,0]],'1':[[0,0],[1,0]],'+':[[1,0],[1,0]],'+i':[[1,0],[0,1]]};
 const mz=(op:number,v:Z[])=>Math.abs(op)===1?[mul(v[0],[1,-Math.sign(op)]),mul(v[1],[1,Math.sign(op)])]:[add(v[0],mul(v[1],[0,-Math.sign(op)])),add(mul(v[0],[0,-Math.sign(op)]),v[1])];
 const maps:Record<number,string[]>={1:['+Y','−X','+Z'],2:['+X','+Z','−Y'],'-1':['−Y','+X','+Z'],'-2':['+X','−Z','+Y']};
 for(const [word,ops] of Object.entries(words))for(const [start,initial] of Object.entries(inputs)){
  let v=initial,factor=start.startsWith('+')?Math.SQRT1_2:1,images=['+X','+Y','+Z'];const steps=lab.run({order:word,start});
  for(let j=0;j<steps.length;j++){
   const actual=steps[j].state!;
   for(let i=0;i<2;i++){assert.equal(q.abs2(actual[i])===0,v[i][0]===0&&v[i][1]===0);assert.ok(Math.abs(actual[i].re-v[i][0]*factor)<1e-12);assert.ok(Math.abs(actual[i].im-v[i][1]*factor)<1e-12);}
   if(j<ops.length){const o=ops[j];v=mz(o,v);factor*=Math.SQRT1_2;images=images.map(p=>{const x=maps[o][ 'XYZ'.indexOf(p[1])];return (p[0]===x[0]?'+':'−')+x[1];});}
  }
  for(let i=0;i<3;i++)assert.equal(steps.at(-1)!.rows!.find(r=>r.label==='Image of '+'XYZ'[i])!.value,images[i]);
 }
 assert.equal(guess.choices[guess.answer],'Yes');
});

test('the last step prints the word matrix, the comparison and the answer in full',async()=>{
 const {lab,guess}=await import('./topological-model.ts');
 // Worked by hand: B1 = diag(1−i, 1+i)/√2 and B2 = [[1, −i], [−i, 1]]/√2, multiplied right to left.
 const h='−0.707107i',H=[h+'  '+h,h+'  0.707107i'],ONE=['1  0','0  1'];
 const W:Record<string,[string[],string[],string,string,string]>={
  '1 then 2':[['0.5 − 0.5i  0.5 − 0.5i','-0.5 − 0.5i  0.5 + 0.5i'],['+Z','−X','−Y'],'No','Reverse-order matrix gap (largest change of one entry)','1'],
  '2 then 1':[['0.5 − 0.5i  -0.5 − 0.5i','0.5 − 0.5i  0.5 + 0.5i'],['+Y','+Z','+X'],'No','Reverse-order matrix gap (largest change of one entry)','1'],
  '1–2–1':[H,['+Z','−Y','+X'],'Yes','Braid relation gap (difference between 1–2–1 and 2–1–2)','0'],
  '2–1–2':[H,['+Z','−Y','+X'],'Yes','Braid relation gap (difference between 1–2–1 and 2–1–2)','0'],
  'Undo both':[ONE,['+X','+Y','+Z'],'No','Inverse check matrix gap (difference from doing nothing)','0']};
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label]),[['order','Braid word'],['start','Fusion state']]);assert.deepEqual(lab.controls[0].options.map(o=>o.label),Object.keys(W));
 assert.deepEqual(lab.controls[1].options.map(o=>o.label),['0: first pair fuses to vacuum (1)','1: first pair fuses to ψ','+','+i']);
 for(const [order,[m,images,had,name,gap]] of Object.entries(W))for(const start of ['0','1','+','+i']){
  const s=lab.run({order,start}).at(-1)!;
  assert.deepEqual(s.rows!.map(r=>[r.label,r.value.replaceAll('-0.707107i','−0.707107i')]),[
   ['Clifford check: X, Y and Z each become ±X, ±Y or ±Z','Yes'],...images.map((v,i)=>['Image of '+'XYZ'[i],v]),['Equals H up to global phase',had],
   ['Matrix of the whole word, row 0',m[0]],['Matrix of the whole word, row 1',m[1]],[name,gap]]);
  assert.match(s.note,/^Started as \|[01+i]+⟩, after Braid [^:]+: These are ideal Ising-anyon braid matrices on a two-dimensional fusion space, not particle trajectories\. Noise and protection against it are not simulated\.$/);
 }
 assert.deepEqual(lab.run({order:'Undo both',start:'0'}).map(s=>s.title),['Start state','Braid 1–2 on q0','Braid 2–3 on q0','Braid 2–3† on q0','Braid 1–2† on q0']);
 assert.equal(guess.question,'Does the braid word 1–2–1 act like Hadamard, up to a global phase?');assert.deepEqual(guess.choices,['Yes','No']);
 assert.equal(guess.why,'Set "Braid word" to 1–2–1 and go to the last step: "Equals H up to global phase" says Yes. The word 2–1–2 gives the same matrix, −i times H.');
});
test('gates that are not Clifford are reported as such',async()=>{
 const {pauliImages}=await import('./topological-model.ts');
 assert.deepEqual(pauliImages(q.T),['Not Pauli','Not Pauli','+Z']);assert.deepEqual(pauliImages(q.X),['+X','−Y','−Z']);
});
