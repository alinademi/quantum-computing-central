import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { gaussian,quadratureShots } from './cv-model.ts';

import { checkLabs,close,matrix } from './gate-lab-checks.ts';
await checkLabs(['cv-model']);
test('Gaussian rotations preserve covariance determinant and Heisenberg bound; displacement does not change variance',()=>{
 for(const r of [0,.3,.7,1])for(const t of [0,.7,Math.PI/2,2.1]){
  const a=gaussian(r,t,2),b=gaussian(r,t,0);
  const O=[[q.c(Math.cos(t)),q.c(-Math.sin(t))],[q.c(Math.sin(t)),q.c(Math.cos(t))]];
  const V=[[q.c(Math.exp(-2*r)/2),q.c(0)],[q.c(0),q.c(Math.exp(2*r)/2)]];
  matrix([[q.c(a.vx),q.c(a.cov)],[q.c(a.cov),q.c(a.vp)]],q.matMul(q.matMul(O,V),q.dagger(O)));
  close(a.vx*a.vp-a.cov*a.cov,.25);close(a.vx,b.vx);close(a.vp,b.vp);close(a.cov,b.cov);
  assert.ok(a.vx*a.vp>=.25-1e-9);close(Math.hypot(a.x,a.p),2);
 }
 const a=gaussian(.7,0,0);close(a.vx,Math.exp(-1.4)/2);close(a.vp,Math.exp(1.4)/2);
});
test('seeded separate quadrature measurements recover predicted Gaussian moments',()=>{const s=gaussian(.7,.5,1),a=quadratureShots(s.x,s.vx,12000,q.rng(55));const mean=a.reduce((x,y)=>x+y,0)/a.length,variance=a.reduce((x,y)=>x+(y-mean)**2,0)/a.length;close(mean,s.x,.04);close(variance,s.vx,.06);});

test('every Gaussian menu setting agrees with rotated independent axes; endpoints and shot validation',async()=>{
 const {guess,lab}=await import('./cv-model.ts');
 for(const r of [0,.3,.7,1])for(const theta of [0,45,90,135])for(const d of [0,1,2,-1]){
  const t=theta*Math.PI/180,O=[[Math.cos(t),-Math.sin(t)],[Math.sin(t),Math.cos(t)]];
  const a=gaussian(r,t,d),vx=O[0][0]**2*Math.exp(-2*r)/2+O[0][1]**2*Math.exp(2*r)/2,vp=O[1][0]**2*Math.exp(-2*r)/2+O[1][1]**2*Math.exp(2*r)/2,cov=O[0][0]*O[1][0]*Math.exp(-2*r)/2+O[0][1]*O[1][1]*Math.exp(2*r)/2;
  close(a.x,d*O[0][0]);close(a.p,d*O[1][0]);close(a.vx,vx);close(a.vp,vp);close(a.cov,cov);
  const rows=lab.run({r:String(r),theta:String(theta),d:String(d)}).at(-1)!.rows!;
  close(+rows.find(x=>x.label==='Determinant of covariance')!.value,.25,1e-6);
  assert.deepEqual(rows.map(x=>x.label),['Mean x','Mean p','Variance x','Variance p','Symmetric covariance','Determinant of covariance','Δx Δp']);
  [a.x,a.p,a.vx,a.vp,a.cov,.25,Math.sqrt(a.vx*a.vp)].forEach((x,i)=>close(+rows[i].value,x,1e-4));
 }
 const a=gaussian(.7,Math.PI/2,1);assert.equal(a.x,0);assert.ok(a.cov===0);
 const u=[.5,0],shots=quadratureShots(3,4,1,()=>u.shift()!);close(shots[0],3+2*Math.sqrt(2*Math.log(2)));
 assert.deepEqual(quadratureShots(3,4,1,()=>0),[3]);
 for(const v of [-1,1,NaN,Infinity])assert.throws(()=>quadratureShots(0,1,1,()=>v));
 assert.throws(()=>quadratureShots(0,0,1,()=>.5));assert.throws(()=>quadratureShots(0,1,1.5,()=>.5));
 assert.throws(()=>gaussian(Infinity,0,0));assert.throws(()=>gaussian(1000,0,0));
 assert.equal(guess.choices[guess.answer],'It becomes about 1.9');
});

// Closed forms in double angles, worked separately: with C = cosh 2r and Q = sinh 2r,
// Var x = (C − Q cos 2t)/2, Var p = (C + Q cos 2t)/2, Cov = −(Q/2) sin 2t.
test('the lab text gives the closed-form numbers of all 64 settings, with = only for exact ones',async()=>{
 const {quadratureText}=await import('./cv-model.ts');
 const COS:Record<number,[number,number]>={0:[1,0],45:[0,1],90:[-1,0],135:[0,-1]},MEAN:Record<number,[number,number]>={0:[1,0],45:[Math.SQRT1_2,Math.SQRT1_2],90:[0,1],135:[-Math.SQRT1_2,Math.SQRT1_2]};
 const v=(x:number,exact:boolean)=>(exact?'= '+String(x):'≈ '+x.toFixed(3)).replace('-','−');
 let n=0;
 for(const r of [0,.3,.7,1])for(const t of [0,45,90,135])for(const d of [0,1,2,-1]){
  const C=Math.cosh(2*r),Q=Math.sinh(2*r),[c,s]=COS[t],[mx,mp]=MEAN[t],flat=t===0||t===90,plain=r===0;
  const mean=(m:number)=>v(m*d+0,flat||d===0),db={0:'= 0',.3:'≈ 2.6',.7:'≈ 6.1',1:'≈ 8.7'}[r as 0|.3|.7|1];
  const want=`Started as vacuum, then squeezed, displaced and rotated. Ideal means: x ${mean(mx)}, p ${mean(mp)}. Ideal variances: x ${v(plain?.5:(C-Q*c)/2,plain)}, p ${v(plain?.5:(C+Q*c)/2,plain)}. Covariance ${flat||plain?'= 0':v(-Q*s/2,false)}, determinant of the covariance matrix = 0.25. Uncertainty product Δx·Δp ${flat||plain?'= 0.5':v(C/2,false)}. Squeezing ${db} dB. Dots: 400 measurements of x and 400 of p, each on a fresh copy.`;
  assert.equal(quadratureText(r,t,d),want);n++;
 }
 assert.equal(n,64);
});
test('Guess words, sample formula and input limits',async()=>{
 const {guess}=await import('./cv-model.ts');
 assert.equal(guess.question,'Squeeze vacuum with r = 1, then rotate by 45°. What happens to the uncertainty product Δx·Δp? For vacuum it is 1/2.');
 assert.deepEqual(guess.choices,['It stays 1/2','It becomes about 1.9','It becomes about 3.7']);
 assert.equal(guess.why,'Set "Squeezing r" to 1 and "Rotation (degrees)" to 45: the product is about 1.881. The long side of the ellipse now widens both x and p: each variance is the average of e⁻²/2 and e²/2. Without squeezing, or with rotation 0 or 90, the product is 1/2.');
 // The largest draw below 1: sqrt(−2 ln 2^−53) = 8.5717..., cos(2π(1 − 2^−53)) = 1.
 const top=quadratureShots(0,1,1,()=>1-2**-53)[0];close(top,Math.sqrt(106*Math.LN2),1e-6);
 const half=[.5,.25],quarter=quadratureShots(1,9,1,()=>half.shift()!)[0];close(quarter,1);
 assert.deepEqual(quadratureShots(0,1,0,()=>.5),[]);
 for(const a of [[NaN,1,1],[0,NaN,1],[0,-1,1],[0,1,-1]])assert.throws(()=>quadratureShots(a[0],a[1],a[2],()=>.5),/^Error: Invalid quadrature parameters$/);
 assert.throws(()=>quadratureShots(0,1,1,()=>1),/^Error: RNG must return a value in \[0,1\)$/);
 for(const a of [[NaN,0,0],[0,NaN,0],[0,0,Infinity]])assert.throws(()=>gaussian(a[0],a[1],a[2]),/^Error: Expected finite Gaussian parameters$/);
 for(const r of [400,-400])assert.throws(()=>gaussian(r,0,0),/^Error: Squeezing outside finite numerical range$/);
});
