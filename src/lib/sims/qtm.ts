import { makeGuess } from '../guess.ts';
import { type State } from '../quantum.ts';
import { pct } from '../draw.ts';
import { choice,product,gate,op,permutation,sequence,row,measurementDistribution,type Lab,type Op } from './gate-lab.ts';
// Finite cyclic head-position model (not a universal QTM): q0 coin, q1q2 position.
export const shift=op('Conditional head shift',permutation(8,i=>((i&4)|(((i&3)+(i&4?1:3))%4))),0,1,2);
export const headDistribution=(s:State)=>measurementDistribution(s,[1,2]).p;
export const lab:Lab={
 controls:[choice('pos','Initial head position',['0','1','2','3']),choice('coin','Direction (coin)',['0','+','1']),choice('steps','Number of steps',['1','2','3','4'])],
 run:v=>{const s=sequence(product(v.coin,...(+v.pos).toString(2).padStart(2,'0')),[...Array.from({length:+v.steps},()=>[gate('H'),shift]).flat()],'q0 is the internal coin; q1q2 are the head position on a four-site ring. Tape symbols are fixed in this toy model.');s.forEach(step=>{step.rows=[...(step.rows??[]),...headDistribution(step.state!).map((p,i)=>row('Head position '+i,p))]});return s}
};
/** The page's readout after a run: ideal chance and count for each site. */
export const headText=(v:{pos?:string;coin?:string;steps?:string},p:number[],counts:number[])=>{
 const n=counts.reduce((a,b)=>a+b,0);
 return 'Started at site '+v.pos+' with coin |'+v.coin+'⟩; after '+v.steps+(v.steps==='1'?' step: ':' steps: ')+p.map((q,i)=>'site '+i+' '+pct(q)+' ideal, '+counts[i]+'/'+n+' observed').join('; ')+'.';
};
export const guess=makeGuess({
 question:'The coin starts as |+⟩ and the head at site 0. Where is the head after one step?',
 choices:['Site 1 or site 3, each with chance 1/2','Always site 1','Always site 3','Still at site 0'],
 answer:[[0,.5,0,.5],[0,1,0,0],[0,0,0,1],[1,0,0,0]].findIndex(want=>headDistribution(lab.run({coin:'+',pos:'0',steps:'1'}).at(-1)!.state!).every((p,i)=>Math.abs(p-want[i])<1e-9)),
 why:'Set Initial head position to 0, Direction (coin) to + and Number of steps to 1. H turns |+⟩ into |0⟩, so the coin is 0 for sure and the head moves down: from site 0 to site 3. A classical coin that is 0 or 1 with chance 1/2 would give both sites.'
});
