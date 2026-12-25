import { makeGuess } from '../guess.ts';
import { choice,distribution,details,bits,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export function iterative(n:number,phi:number){
 if(!Number.isInteger(n)||n<1||n>16||!Number.isFinite(phi))throw Error('invalid iterative register');
 const grid=(phi%1)*2**n,nearest=Math.round(grid),e=grid-nearest;
 let p=[1],rounds=[p];
 for(let r=0;r<n;r++){
  const next=range(2**(r+1)).map(()=>0);
  p.forEach((w,l)=>{const m=2**(r+1),odds=(offset:number)=>{
    const j=nearest-l-offset,k=j-m*Math.round(j/m);
    if(e===0){if(k===0)return 0;if(Math.abs(k)===m/2)return 1;}
    return Math.sin(Math.PI*(k+e)/m)**2;
   };const one=odds(0),zero=odds(m/2);next[l]+=w*zero;next[l+2**r]+=w*one;});
  p=next;rounds.push(p);
 }return rounds;
}
export const lab:Lab={controls:[choice('n','Output bits',['2','3','4','5']),choice('phi','Eigenphase',['0.25','0.375','0.7','0.95','0'])],run:v=>{
 const n=+v.n,phi=+v.phi,rounds=iterative(n,phi);
 return rounds.slice(1).map((p,r)=>distribution('After '+(r+1)+(r?' rounds':' round'),(r?'The last '+(r+1)+' digits of the phase, read with one probe. Each round used the results of the rounds before it. These odds count every possible row of earlier results.':'The last digit of the phase, read with one probe.'),bits(r+1),p,[row('Controlled power used',2**(n-1-r)),row('Turned back before the last H',r?'m/'+2**(r+1)+' of a turn, where m is '+(r>1?'the '+r+' bits read before, as one binary number':'the bit read before'):'nothing, no bit is known yet'),row('Actual phase',phi),row('Output resolution',1/2**n)])).map(step=>({...step,start:'reusable |+⟩ probe and eigenstate at phase '+v.phi+' turns'}));}};

const first=iterative(5,.25)[1];
export const guess=makeGuess({question:'The phase is 0.25 and you ask for five bits. What does the first round read?',choices:['1 for sure','0 for sure','0 or 1, half each'],answer:first[1]===1?0:first[0]===1?1:2,why:'With five digits, 0.25 is 0.01000 in binary. The first round uses the largest power and reads the last digit, which is 0. Set Output bits to 5 and Eigenphase to 0.25 and look at step 1.'});
