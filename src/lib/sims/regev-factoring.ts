import { makeGuess } from '../guess.ts';
import { choice,details,row,type Lab } from './gate-lab.ts';
import { range,powMod,gcd } from './algorithm-fourier.ts';
export function relationGrid(N:number,a:number,b:number,B:number){
 return range(B).flatMap(i=>range(B).map(j=>{
  const x=powMod(a,i,N)*powMod(b,j,N)%N,relation=!!(i||j)&&x*x%N===1,useful=relation&&x!==1&&x!==N-1;
  return {i,j,x,relation,useful,factors:useful?[gcd(x-1,N),gcd(x+1,N)]:[]};
 }));
}
export const lab:Lab={controls:[choice('N','Odd composite',['15','21','35']),choice('bases','Exponent bases',['2,11','4,13','2,13']),choice('bound','Grid side',['4','8','12'])],run:v=>{
 if(!['15','21','35'].includes(v.N)||!['2,11','4,13','2,13'].includes(v.bases)||!['4','8','12'].includes(v.bound))throw Error('Unsupported relation grid input.');
 const N=+v.N,[a,b]=v.bases.split(',').map(Number),B=+v.bound,rels=relationGrid(N,a,b,B).filter(z=>z.relation);
 return [details('Search a small exponent grid','Products of powers are classically enumerated, not quantum Fourier samples.',[row('Bases',v.bases),row('Exponent pairs',B*B),row('Squared-residue relations',rels.length),...rels.map(z=>row('('+z.i+', '+z.j+') → residue',z.x))]),details('Use nontrivial roots','Only residues other than ±1 split N by this method.',rels.filter(z=>z.useful).map(z=>row('Root '+z.x+' gives gcds',z.factors.join(', '))))];}};

const choices=['28 and 30','7 and 5','1 and 35'] as const;
const root=relationGrid(35,2,13,4).find(z=>z.i===0&&z.j===2)!;
export const guess=makeGuess({question:'N = 35, bases 2 and 13: the pair (0, 2) gives 13² mod 35 = 29, and 29² ≡ 1 (mod 35). Which two numbers do gcd(29 − 1, 35) and gcd(29 + 1, 35) give?',choices,answer:choices.findIndex(x=>x===root.factors.join(' and ')),why:'Set Odd composite to 35 and Exponent bases to 2,13. The row for (0, 2) shows root 29 and the numbers 7 and 5: 28 = 4 · 7 and 30 = 6 · 5, and 7 · 5 = 35.'});
