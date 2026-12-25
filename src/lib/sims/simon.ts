import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,product,gate,op,sequence,permutation,distribution,bits,row,type Lab } from './gate-lab.ts';
import { range,parity } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('secret','Nonzero hidden mask',bits(3).slice(1))],run:v=>{
 const n=3,N=8,s=parseInt(v.secret,2),f=(x:number)=>Math.min(x,x^s),w=range(2*n),steps=sequence(product(...w.map(()=>'0')),[...range(n).map(i=>gate('H',i)),op('Oracle U_f',permutation(N*N,i=>(i&~(N-1))|((i&(N-1))^f(i>>n))),...w),...range(n).map(i=>gate('H',i))],'Ignore the output label; keep input measurement outcomes.',undefined,range(n)),p=probs(steps.at(-1)!.state!),d=range(N).map(y=>p.slice(y*N,(y+1)*N).reduce((a,b)=>a+b,0));
 return [...steps,distribution('Sample an equation','Every nonzero-probability y satisfies y·s = 0. Multiple independent draws are required.',bits(n),d,[row('Allowed equations',bits(n).filter((_,y)=>!parity(y&s)).join(', ')),row('Hidden mask',v.secret),row('Rank needed',n-1)],range(n))];}};

const count=lab.run({secret:'110'}).at(-1)!.distribution!.p.filter(p=>p>0).length;
export const guess=makeGuess({question:'The hidden mask is 110. How many of the eight strings y can one run give?',choices:['1','2','4','8'],answer:[1,2,4,8].indexOf(count),why:'The first two bits of y must be equal, and the last bit is free: 000, 001, 110 and 111. The string 000 tells nothing. In the lab, set "Nonzero hidden mask" to 110 and read "Allowed equations" at the last step.'});
