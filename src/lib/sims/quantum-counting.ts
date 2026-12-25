import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { estimateOdds,decoded } from './algorithm-search.ts';
// Only 0, 8 and 16 are exact on these grids; every other estimate is irrational.
const count=(x:number)=>Number.isInteger(x)?String(x):'≈ '+x.toFixed(3);
export const lab:Lab={controls:[choice('M','Marked items out of 16',['1','2','4','7','0','16']),choice('t','Phase bits',['3','4','5'])],run:v=>{
 if(!['1','2','4','7','0','16'].includes(v.M)||!['3','4','5'].includes(v.t))throw Error('invalid counting setting');
 const m=2**+v.t,p=estimateOdds(+v.M/16,m);return [distribution('Phase-estimation outputs','Either eigenphase sign gives the same decoded count. Each label is y → estimated M.',range(m).map(y=>y+' → '+count(16*decoded(y,m))),p,[row('Actual count',+v.M),row('Phase bins',m),row('Controlled Grover applications',m-1)])];}};

const four=lab.run({M:'4',t:'4'})[0].distribution!,top=four.labels[four.p.indexOf(Math.max(...four.p))];
export const guess=makeGuess({question:'4 of the 16 items are marked, and there are 4 phase bits. Which estimate of the count is most likely?',choices:['About 2.3','4','About 4.9'],answer:['≈ 2.343','4','≈ 4.939'].indexOf(top.split(' → ')[1]),why:'Choose Marked items out of 16: 4 and Phase bits 4. The phases are 1/6 and 5/6 of a turn. On a grid of 16 the nearest integers are 3 and 13, and both stand for about 4.939. No integer on this grid stands for 4.'});
