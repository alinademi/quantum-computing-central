import { makeGuess } from '../guess.ts';
import { choice,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
import { searchSteps } from './algorithm-search.ts';
export const lab:Lab={controls:[choice('n','Input bits',['3','4','5']),choice('marked','Marked items',['1','2','4','0']),choice('rounds','Rounds',['2','0','1','3','4','5'])],run:v=>{
 if(!['3','4','5'].includes(v.n)||!['0','1','2','4'].includes(v.marked)||!['0','1','2','3','4','5'].includes(v.rounds))throw Error('invalid Grover setting');
 return searchSteps(2**+v.n,range(+v.marked),+v.rounds);}};

const after=Number(lab.run({n:'3',marked:'2',rounds:'2'}).at(-1)!.rows![0].value);
export const guess=makeGuess({question:'Two of eight items are marked. What is the success probability after two rounds?',choices:['Still 100%','50%','25%'],answer:[1,.5,.25].indexOf(after),why:'Choose Input bits 3, Marked items 2 and Rounds 2. The start angle is 30°. One round turns the arrow to 90°, a certain success. The second round turns it on to 150°, and the chance falls to 25%.'});
