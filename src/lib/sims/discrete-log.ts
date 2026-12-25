import { makeGuess } from '../guess.ts';
import { choice,distribution,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('r','Prime group order',['3','5','7']),choice('s','Secret exponent',['0','1','2'])],run:v=>{
 const r=+v.r,s=+v.s;
 if(!['3','5','7'].includes(v.r)||!['0','1','2'].includes(v.s))throw Error('Unsupported discrete log lab input.');
 const xy=range(r*r).map(i=>[Math.floor(i/r),i%r]),p=xy.map(([u,w])=>(u*s+w)%r===0?1/r:0); // Exact support from the finite character sum.
 return [distribution('Fourier sample of kernel coset','For a nonzero u, invert u modulo the prime r and solve su+v≡0 (mod r). This toy uses the zero coset; other cosets have the same odds.',xy.map(x=>x.join(', ')),p,[row('Group order',r),row('Secret exponent',s),row('Chance that u is not 0',(r-1)+'/'+r)])].map(step=>({...step,start:'uniform superposition on the zero kernel coset of the selected prime-order group'}));}};

const choices=['3','6','1'] as const;
const dist=lab.run({r:'7',s:'2'})[0].distribution!;
export const guess=makeGuess({question:'With prime group order 7 and secret exponent 2, a sample has first coordinate 3. What is its second coordinate v?',choices,answer:choices.findIndex(x=>dist.labels.some((label,i)=>dist.p[i]>0&&label==='3, '+x)),why:'Choose Prime group order 7 and Secret exponent 2. The rule su + v ≡ 0 (mod 7) gives v ≡ −6 ≡ 1. The pair 3, 6 has chance 0: the sign matters.'});
