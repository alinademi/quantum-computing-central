import test from 'node:test';
import assert from 'node:assert/strict';
import { distance,search,convergence } from './solovay-kitaev.ts';
import { fullMatrix,gate } from './gate-lab.ts';
import { RZ,RY,T,I,H,dagger,abs,inner,matMul,type Matrix } from '../quantum.ts';
test('dedupe chooses shortest exact ties and improves non-Clifford targets',()=>{
 assert.equal(search(I,28).word.length,0);assert.deepEqual(search(T,28).word,['T']);
 for(const r of [RY,RZ])for(const angle of [30,60,17,100]){
  const target=r(angle*Math.PI/180),v=convergence(target);
  assert.ok(v.at(-1)!.error<v[0].error/2, 'real improvement');
  for(const x of v){
   assert.ok(x.word.length<=x.length);
   assert.ok(Math.abs(distance(fullMatrix(1,x.word.map(n=>gate(n))),target)-x.error)<1e-9);
  }
 }
});
test('phase-normalized BFS agrees with independent exhaustive matrices to length 11',()=>{
 const targets=[RY,RZ].flatMap(r=>[30,60,17,100].map(a=>r(a*Math.PI/180))),best=targets.map(()=>({error:Infinity,length:0}));
 const alphabet=[H,T,dagger(T)];
 function walk(u:Matrix,length:number){
  for(const [i,target] of targets.entries()){
   // Trace-overlap distance computed directly on full matrices.
   const error=Math.sqrt(Math.max(0,4-2*abs(inner(u.flat(),target.flat()))));
   if(error<best[i].error-1e-12||Math.abs(error-best[i].error)<1e-12&&length<best[i].length)best[i]={error,length};
  }
  if(length<11)for(const g of alphabet)walk(matMul(g,u),length+1);
 }
 walk(I,0);
 for(const [i,target] of targets.entries()){const actual=search(target,11);assert.ok(Math.abs(actual.error-best[i].error)<1e-9);assert.equal(actual.word.length,best[i].length);}
});

import { c } from '../quantum.ts';
import { guess } from './solovay-kitaev.ts';
test('reject invalid shape, data and nonunitary targets before numerical search',()=>{
 assert.throws(()=>distance([[c(1)]],[[c(1),c(0)]]),/shape/);
 assert.throws(()=>distance([[c(NaN)]],[[c(1)]]),/finite/);
 assert.throws(()=>search([[c(1),c(0)],[c(0),c(0)]],4),/unitary/);
 assert.throws(()=>search([[c(1)]],4),/2×2/);
 assert.throws(()=>search(I,29),/budget/);
 assert.throws(()=>convergence(I,5),/offered/);
});
test('all 56 menu points match a separate complex-matrix calculation',()=>{
 type Complex=[number,number];type Mat=Complex[][];
 const cp=(a:Complex,b:Complex):Complex=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const cm=(a:Mat,b:Mat):Mat=>a.map(r=>b[0].map((_,j)=>r.reduce<Complex>((s,x,k)=>{const z=cp(x,b[k][j]);return [s[0]+z[0],s[1]+z[1]]},[0,0])));
 const h:Mat=[[[Math.SQRT1_2,0],[Math.SQRT1_2,0]],[[Math.SQRT1_2,0],[-Math.SQRT1_2,0]]],t=(s:number):Mat=>[[[1,0],[0,0]],[[0,0],[Math.SQRT1_2,s*Math.SQRT1_2]]],id:Mat=[[[1,0],[0,0]],[[0,0],[1,0]]];
 for(const axis of ['Y','Z'])for(const angle of [30,60,17,100]){
  const r=angle*Math.PI/360,co=Math.cos(r),si=Math.sin(r);
  const target:Mat=axis==='Y'?[[[co,0],[-si,0]],[[si,0],[co,0]]]:[[[co,-si],[0,0]],[[0,0],[co,si]]];
  let prev=Infinity;
  for(const x of convergence((axis==='Y'?RY:RZ)(2*r))){
   const m=x.word.reduce((u,g)=>cm(g==='H'?h:t(g==='T'?1:-1),u),id);
   const z=m.flat().reduce<Complex>((s,a,i)=>{const p=cp([a[0],-a[1]],target.flat()[i]);return [s[0]+p[0],s[1]+p[1]]},[0,0]);
   assert.ok(Math.abs(Math.sqrt(Math.max(0,4-2*Math.hypot(...z)))-x.error)<1e-9);
   assert.ok(x.error<=prev+1e-12);prev=x.error;
  }
 }
 assert.equal(guess.answer,1);
});

test('each of the 56 menu points shows the best error there is, and the fewest gates that reach it',()=>{
 // Expected [error, gates] at 4, 8, ..., 28 from a separate exact search: integers in Z[e^(i pi/4)], all 441,292 different gates.
 const best:Record<string,[number,number][]>={
  Y30: [[0.3691838, 0], [0.1849880, 7], [0.1849880, 7], [0.1256175, 15], [0.1086476, 17], [0.0422671, 24], [0.0422671, 24]],
  Y60: [[0.6560515, 4], [0.1849880, 7], [0.1849880, 7], [0.1086476, 16], [0.1086476, 16], [0.0422671, 24], [0.0422671, 24]],
  Y17: [[0.2096105, 0], [0.2096105, 0], [0.2082586, 12], [0.1011784, 15], [0.0620344, 20], [0.0620344, 20], [0.0555927, 26]],
  Y100: [[0.5643974, 4], [0.1233743, 5], [0.1233743, 5], [0.1233743, 5], [0.0765124, 17], [0.0442817, 21], [0.0340554, 27]],
  Z30: [[0.1849880, 1], [0.1849880, 1], [0.1849880, 1], [0.1180854, 16], [0.1086476, 19], [0.0422671, 24], [0.0318763, 28]],
  Z60: [[0.1849880, 1], [0.1849880, 1], [0.1849880, 1], [0.1180854, 16], [0.1086476, 19], [0.0422671, 22], [0.0422671, 22]],
  Z17: [[0.2096105, 0], [0.2096105, 0], [0.2082586, 10], [0.1011784, 15], [0.1011784, 15], [0.0620344, 23], [0.0620344, 23]],
  Z100: [[0.1233743, 2], [0.1233743, 2], [0.1233743, 2], [0.1233743, 2], [0.0971476, 20], [0.0442817, 21], [0.0442817, 21]],
 };
 for(const [name,want] of Object.entries(best)){
  const got=convergence((name[0]==='Y'?RY:RZ)(Number(name.slice(1))*Math.PI/180));
  assert.deepEqual(got.map(x=>x.word.length),want.map(x=>x[1]),name);
  for(const [i,x] of got.entries())assert.ok(Math.abs(x.error-want[i][0])<1e-7,`${name} ${x.length}`);
 }
});
