import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('d','Subgroup step d',['1','2','3','4','6','12']),choice('a','Coset offset',['0','1','5'])],run:v=>{
 const N=12,d=+v.d,a=+v.a;
 if(!['1','2','3','4','6','12'].includes(v.d)||!['0','1','5'].includes(v.a))throw Error('Unsupported cyclic HSP lab input.');
 // The finite character sum is exactly zero outside the annihilator.
 const input=range(N).map(x=>(x-a)%d===0?d/N:0),p=range(N).map(y=>y%(N/d)===0?1/d:0);
 return [distribution('Coset input','Each element of the coset has the same chance.',range(N).map(String),input,[row('Subgroup size',N/d)]),distribution('Fourier sample','Only outcomes y whose character equals 1 on all of H are possible.',range(N).map(String),p,[row('Annihilator',range(N).filter(x=>x%(N/d)===0).join(', '))])].map(step=>({...step,start:'equal amplitudes on coset '+v.a+'+H, step '+v.d}));}};
const choices=['1, 5, 9','0, 4, 8','0, 3, 6, 9'];
export const guess=makeGuess({question:'Subgroup step 4 and coset offset 1: the coset is 1, 5, 9. Which Fourier outcomes are possible?',choices,answer:choices.indexOf(lab.run({d:'4',a:'1'}).at(-1)!.rows![0].value),why:'Set Subgroup step d to 4 and Coset offset to 1. The possible outcomes are the multiples of 3, because 12/4 = 3; the offset changes only phases, not where the peaks are.'});
