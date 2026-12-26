import { makeGuess } from '../guess.ts';
import { choice,row,type Lab } from './gate-lab.ts';
import { searchSteps } from './algorithm-search.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('k','Stored distinct outputs',['2','1','4','8']),choice('j','Grover rounds',['1','0','2','3','4'])],run:v=>{
 if(!['1','2','4','8'].includes(v.k)||!['0','1','2','3','4'].includes(v.j))throw Error('invalid collision-finding setting');
 const k=+v.k,table=range(k).map(x=>2*x),partners=table.map(x=>x+1),steps=searchSteps(16,partners,+v.j);
 steps[0].rows!.push(row('Stored input → value',table.map(x=>x+' → '+(x/2)).join(', ')),row('Promise','f(x)=floor(x/2), two to one'),row('Search targets',partners.join(', ')),row('Table setup queries',k));
 // Search rounds count calls to the marking predicate, not total function evaluations.
 for(const step of steps)if(step.rows)for(const r of step.rows)if(r.label==='Oracle queries')r.label='Grover marking calls';
 steps[0].note+=' The stored table is prepared classically; measuring search indices samples only the ideal marked-state search.';
 return steps;}};

export const guess=makeGuess({question:'With 8 stored distinct outputs and 1 Grover round, what is the marked probability?',choices:['0','1/2','1'],answer:[0,.5,1].findIndex(p=>Math.abs(Number(lab.run({k:'8',j:'1'}).at(-1)!.rows!.find(r=>r.label==='Marked probability')!.value)-p)<1e-12),why:'Choose Stored distinct outputs 8 and Grover rounds 1. Half of the 16 inputs are marked, so θ = 45°. One round makes this 135°, and sin² is again 1/2. With half of the inputs marked, no number of rounds helps.'});
