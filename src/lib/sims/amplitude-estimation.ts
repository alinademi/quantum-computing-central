import { makeGuess } from '../guess.ts';
import { choice,distribution,num,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
// 0, 1/2 and 1 are the only exact estimates on these grids; every other one is irrational. No chance in the menu other than 0 and 1 ends within six digits.
const about=(x:number,text:string)=>Number.isInteger(2*x)?String(x):'≈ '+text;
export const lab:Lab={controls:[choice('p','True probability',['0.1','0.25','0.5','0.8','0','1']),choice('t','Phase bits',['3','4','5','6']),choice('eps','Error tolerance',['0.1','0.05','0.02'])],run:v=>{
 const eps=v.eps??'0.1';
 if(!['0.1','0.25','0.5','0.8','0','1'].includes(v.p)||!['3','4','5','6'].includes(v.t)||!['0.1','0.05','0.02'].includes(eps))throw Error('invalid amplitude-estimation setting');
 const m=2**+v.t,a=+v.p,p=estimateOdds(a,m),ok=p.reduce((s,x,y)=>s+(Math.abs(decoded(y,m)-a)<=+eps?x:0),0);
 return [distribution('Decode each phase sample','Labels show the phase bin and probability estimate. The estimate is random.',range(m).map(y=>y+' → '+about(decoded(y,m),decoded(y,m).toFixed(4))),p,[row('Actual probability',a),row('Chance within tolerance',about(ok,num(ok))),row('Controlled Grover applications',m-1)])];}};

// Every possible reading stands for exactly p, on each grid of the menu.
const always=(p:string)=>['3','4','5','6'].every(t=>lab.run({p,t,eps:'0.02'})[0].distribution!.p.every((q,y)=>q===0||decoded(y,2**+t)===+p));
export const guess=makeGuess({question:'For which of these true probabilities is every run exactly right, with 3, 4, 5 or 6 phase bits?',choices:['0.25','0.5','0.8'],answer:['0.25','0.5','0.8'].findIndex(always),why:'Choose True probability 0.5. The angle θ is then 45°, and the only possible integers are M/4 and 3M/4. Both stand for 0.5. For 0.25 and 0.8 the angle lies between two grid values, so no integer gives exactly p.'});
