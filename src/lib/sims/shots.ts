import { fromBloch, sample, basis } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, deg, stateStep, row, type Lab } from './gate-lab.ts';
export const stderr=(p:number,n:number)=>{
 if(!Number.isFinite(p)||p<0||p>1||!Number.isSafeInteger(n)||n<1) throw new RangeError('Expected a probability in [0,1] and a positive integer shot count');
 return Math.sqrt(p*(1-p)/n);
};
export const shotSizes=[100,400,1600,6400];
export const shotAngles=['90','30','60','120','0','180'];
function preparation(angle:number){
 if(!Number.isFinite(angle)) throw new RangeError('Expected a finite preparation angle');
 const reduced=angle%360,t=deg(reduced);
 // At mathematically deterministic settings, remove trigonometric roundoff
 // without suppressing genuinely small nonzero probabilities.
 const a=Math.abs(reduced);
 const p=a===0?0:a===180?1:a===90||a===270?.5:a===60||a===300?.25:a===120||a===240?.75:Math.sin(t/2)**2;
 return {p,t,reduced};
}
export const lab: Lab = {
  controls:[choice('angle','RY angle from |0⟩ (degrees)',shotAngles)],
  run:v=>{const {t,p,reduced}=preparation(Number(v.angle));const state=reduced===0?basis(1,0):Math.abs(reduced)===180?basis(1,1):fromBloch(t,0);return [stateStep('Prepared copies','Each shot: start at |0⟩, RY(θ), measure. The predicted standard error is for the fraction of ones.',state,[row('Probability of 1',p),...shotSizes.map(n=>row('Standard error at '+n+' shots',stderr(p,n)))])]}
};

export function shotStudy(angle:number,rand:()=>number,batches=64){
 const {p}=preparation(angle);
 if(!Number.isSafeInteger(batches)||batches<1)throw new RangeError('Expected a positive integer batch count');
 return shotSizes.map(n=>{
  const counts=Array.from({length:batches},()=>sample([1-p,p],n,rand)[1]);
  return {n,p,ones:counts[0],error:Math.sqrt(counts.reduce((sum,k)=>sum+(k/n-p)**2,0)/batches),predicted:stderr(p,n),batches,fractions:counts.map(k=>k/n)};
 });
}

// Four significant digits; ≈ marks a value that this rounding changed.
export const shown=(x:number)=>{const t=Number(x.toPrecision(4));return (Math.abs(t-x)>1e-12?'≈ ':'')+t;};
export type ShotRow=ReturnType<typeof shotStudy>[number];
export const batchText=(angle:number,r:ShotRow)=>'Started as |0⟩, after RY('+angle+'°). One batch of '+r.n+' fresh shots: '+(r.n-r.ones)+' zeros and '+r.ones+' ones. Fraction of ones: '+shown(r.ones/r.n)+'. Ideal chance of a 1: '+shown(r.p)+'. Predicted standard error: '+shown(r.predicted)+'.';
export const rowText=(r:ShotRow)=>'RMS error of '+r.batches+' batches: '+shown(r.error)+' · predicted standard error: '+shown(r.predicted);

const halfRatio=stderr(.5,shotSizes[1])/stderr(.5,shotSizes[0]);
export const guess=makeGuess({question:'At p = 0.5, how does the predicted standard error change from 100 to 400 shots?',choices:['Half as large','A quarter as large','No change'],answer:[1/2,1/4,1].indexOf(halfRatio),why:'The variance falls to a quarter, so its square root falls to a half. Keep the RY angle at 90 and press “Run 64 batches at each size”: the table predicts '+shown(stderr(.5,100))+' for 100 shots and '+shown(stderr(.5,400))+' for 400.'});
