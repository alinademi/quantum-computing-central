import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { stderr, shotStudy } from './shots.ts';

import { checkLabs,close } from './gate-lab-checks.ts';
await checkLabs(['shots']);
test('shot uncertainty follows the binomial standard error, including deterministic endpoints',()=>{
 close(stderr(.5,100),.05);close(stderr(.5,10000),.005);close(stderr(1,100),0);close(stderr(0,100),0);
 const counts=q.sample([0,1,0],100,()=>0.5);assert.deepEqual(counts,[0,100,0]);
});
test('seeded Born frequencies and RMS shrink with shot count',()=>{const p=.25;const n=20000;close(q.sample([1-p,p],n,q.rng(42))[1]/n,p,.015);const a=shotStudy(90,q.rng(921));for(const r of a){close(r.error/r.predicted,1,.35);assert.equal(r.fractions.length,64);close(r.fractions[0],r.ones/r.n);close(r.error,Math.sqrt(r.fractions.reduce((sum,f)=>sum+(f-r.p)**2,0)/64));}close(a[0].predicted/a[1].predicted,2);assert.ok(a[3].error<a[0].error/4);assert.ok(shotStudy(0,q.rng(1)).every(r=>r.ones===0));});

import { guess, lab, shotSizes, shotAngles } from './shots.ts';
test('shot study is independently checked by deterministic threshold draws and exact batch arithmetic',()=>{
 // At 60° p=1/4. Every four consecutive random values contain two >=3/4.
 let j=0;
 const draws=[0,.2,.75,.9];
 const results=shotStudy(60,()=>draws[j++%4],2);
 assert.equal(j,2*(100+400+1600+6400));
 assert.deepEqual(results.map(x=>x.n),[100,400,1600,6400]);
 for(const r of results){
  assert.equal(r.p,.25);assert.equal(r.ones,r.n/2);
  assert.deepEqual(r.fractions,[.5,.5]);
  assert.equal(r.error,.25);
  close(r.predicted,Math.sqrt(3/(16*r.n)),1e-14);
 }
 // At deterministic endpoints even the extreme valid random endpoints cannot return the impossible result.
 for(const theta of [0,360,-360,720,180,-180,540]){
  const ones=Math.abs(theta%360)===180;
  const r=shotStudy(theta,()=>ones?0:1-Number.EPSILON,1);
  for(const row of r){assert.equal(row.ones,ones?row.n:0);assert.equal(row.predicted,0);assert.equal(row.error,0);}
 }
 assert.equal(guess.choices[guess.answer],'16 times');
 assert.deepEqual(lab.controls[0].options.map(o=>o.value),shotAngles);
 for(const [angle,expected] of [['90',.5],['30',(2-Math.sqrt(3))/4],['60',.25],['120',.75],['0',0],['180',1]] as const){
  const rows=lab.run({angle})[0].rows!;
  close(Number(rows[0].value),expected,1e-6);
  assert.deepEqual(rows.slice(1).map(r=>r.label),shotSizes.map(n=>'Standard error at '+n+' shots'));
  for(const [i,n] of shotSizes.entries())close(Number(rows[i+1].value),Math.sqrt(expected*(1-expected)/n),1e-6);
 }
});

test('invalid sample-size, probability and batch settings are rejected rather than silently reporting NaN',()=>{
 for(const p of [-1,1.1,NaN,Infinity])assert.throws(()=>stderr(p,100),RangeError);
 for(const n of [-1,0,1.5,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>stderr(.5,n),RangeError);
 for(const batches of [0,-1,1.5,NaN,Infinity])assert.throws(()=>shotStudy(90,()=>.5,batches),RangeError);
 assert.throws(()=>shotStudy(Infinity,()=>.5),RangeError);
});

import { shown, batchText, rowText } from './shots.ts';
test('shot texts, controls and Guess: every word, with numbers worked out by hand',()=>{
 for(const [x,t] of [[0,'0'],[1,'1'],[.05,'0.05'],[.0125,'0.0125'],[.00625,'0.00625'],[.003125,'0.003125'],[1/3,'≈ 0.3333'],[.25-1e-9,'≈ 0.25'],[2/3,'≈ 0.6667']] as const)assert.equal(shown(x),t);
 const row={n:400,p:.25,ones:91,error:.02,predicted:Math.sqrt(3)/80,batches:64,fractions:[]};
 assert.equal(batchText(60,row),'Started as |0⟩, after RY(60°). One batch of 400 fresh shots: 309 zeros and 91 ones. Fraction of ones: 0.2275. Ideal chance of a 1: 0.25. Predicted standard error: ≈ 0.02165.');
 assert.equal(rowText(row),'RMS error of 64 batches: 0.02 · predicted standard error: ≈ 0.02165');
 // 30°: p = (2 − √3)/4 = 0.066987..., and √(p(1−p)) = sin(30°)/2 = 1/4, so the standard error is 1/(4√n).
 const [r]=shotStudy(30,()=>.5,1);
 assert.equal(batchText(30,r),'Started as |0⟩, after RY(30°). One batch of 100 fresh shots: 100 zeros and 0 ones. Fraction of ones: 0. Ideal chance of a 1: ≈ 0.06699. Predicted standard error: 0.025.');
 assert.equal(rowText(r),'RMS error of 1 batches: ≈ 0.06699 · predicted standard error: 0.025');
 // All results equal, chance 1: exact values, no ≈.
 const one=shotStudy(180,()=>.5,3)[3];
 assert.equal(batchText(180,one),'Started as |0⟩, after RY(180°). One batch of 6400 fresh shots: 0 zeros and 6400 ones. Fraction of ones: 1. Ideal chance of a 1: 1. Predicted standard error: 0.');
 // Same chance written with other angles.
 for(const [angle,p] of [[300,.25],[-60,.25],[240,.75],[-120,.75],[270,.5],[-90,.5],[45,(2-Math.SQRT2)/4]] as const)close(shotStudy(angle,()=>.5,1)[0].p,p,1e-15);
 for(const [angle,p] of [[60,.25],[-60,.25],[300,.25],[90,.5],[270,.5],[120,.75],[240,.75]] as const)assert.equal(shotStudy(angle,()=>.5,1)[0].p,p);
 assert.throws(()=>stderr(-1,100),{message:'Expected a probability in [0,1] and a positive integer shot count'});
 assert.throws(()=>shotStudy(Infinity,()=>.5),{message:'Expected a finite preparation angle'});
 assert.throws(()=>shotStudy(90,()=>.5,0),{message:'Expected a positive integer batch count'});
 assert.equal(lab.controls[0].label,'RY angle from |0⟩ (degrees)');
 const s=lab.run({angle:'60'})[0];
 assert.equal(s.title,'Prepared copies');assert.equal(s.rows![0].label,'Probability of 1');
 assert.equal(s.note,'Each shot: start at |0⟩, RY(θ), measure. The predicted standard error is for the fraction of ones.');
 close(s.state![0].re,Math.sqrt(3)/2);close(s.state![1].re,.5);
 assert.deepEqual(lab.run({angle:'180'})[0].state,q.basis(1,1));
 // The same state |1⟩ from the other side; one shot is a legal batch, and at p = 1/2 its error is always 1/2.
 for(const angle of ['-180','-540'])assert.deepEqual(lab.run({angle})[0].state,q.basis(1,1));
 assert.equal(stderr(.5,1),.5);
 assert.deepEqual(guess,{question:'The chance of a 1 is 50%. You want a typical error one quarter as large. How many times as many shots do you need?',choices:['8 times','16 times','64 times'],answer:1,
  why:'Four times as many shots halve the typical error, and four times as many again halve it once more. Keep “RY angle from |0⟩ (degrees)” at 90 and press “Run 64 batches at each size”: the table predicts 0.05 for 100 shots and 0.0125 for 1600.'});
 // By hand: √(1/4 / 100) = 0.5/10 = 0.05 and √(1/4 / 1600) = 0.5/40 = 0.0125, one quarter of it, with 1600/100 = 16.
 assert.deepEqual([0,2].map(i=>shotStudy(90,()=>0,1)[i].predicted),[.05,.0125]);
});
