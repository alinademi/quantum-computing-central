import { makeGuess } from '../guess.ts';
import { c } from '../quantum.ts';
import { choice,stateStep,row,type Lab } from './gate-lab.ts';
import { groverChance } from './algorithm-search.ts';
// Rational menu values; integer scaled amplitudes avoid impossible-support residue.
const weights:Record<string,[bigint,bigint]>={'0.1':[1n,10n],'0.01':[1n,100n],'0.25':[1n,4n],'0.5':[1n,2n],'0':[0n,1n],'1':[1n,1n]};
const rounds=['2','0','1','3','4','5','8'];
export const lab:Lab={controls:[choice('p','Initial good probability',['0.1','0.01','0.25','0.5','0','1']),choice('rounds','Rounds',rounds)],run:v=>{
 if(!Object.hasOwn(weights,v.p)||!rounds.includes(v.rounds))throw Error('invalid amplification setting');
 const [P,D]=weights[v.p],p=Number(P)/Number(D);let a=1n,b=1n,d=1n;
 const state=()=>[c(Math.sqrt(1-p)*Number(a)/Number(d)),c(Math.sqrt(p)*Number(b)/Number(d))];
 const probability=()=>Number(P*b*b)/Number(D*d*d);
 const steps:ReturnType<Lab['run']>=[{...stateStep('Start: bad and good sectors','Basis label 0 means bad, 1 means good.',state(),[row('Good probability',p)]),start:'Prepared bad/good state'}];
 for(let j=1;j<=+v.rounds;j++){
  [a,b]=[(D-2n*P)*a-2n*P*b,2n*(D-P)*a+(D-2n*P)*b];d*=D;
  steps.push(stateStep('Amplification '+j,'Two reflections rotate the state in the bad/good plane.',state(),[row('Good probability',probability()),row('Rotation prediction',groverChance(p,j))]));
 }return steps;
}};
const after=Number(lab.run({p:'0.01',rounds:'5'}).at(-1)!.rows!.find(r=>r.label==='Good probability')!.value);
const guesses=[.06,.8,1];
export const guess=makeGuess({question:'The good probability starts at 1/100. What is it after five rounds?',choices:['About 6%','About 80%','About 100%'],answer:guesses.findIndex(x=>Math.abs(x-after)<.01),why:'Choose Initial good probability 0.01 and Rounds 5. The start angle is about 5.7°. Five rounds turn it to 11 times that, about 63°. The square of the sine is about 0.8.'});
