import { makeGuess } from '../guess.ts';
import { c,scale,expi,tensor } from '../quantum.ts';
import { choice,cx,apply,branch,stateStep,distribution,row,type Lab } from './gate-lab.ts';
export const lab:Lab={controls:[choice('s','Hidden shift',['0','1','3','7']),choice('k','First label',['1','3','5','7']),choice('l','Second label',['1','3','5','7'])],run:v=>{
 if(!['0','1','3','7'].includes(v.s)||![v.k,v.l].every(x=>['1','3','5','7'].includes(x)))throw Error('Unsupported Kuperberg lab input.');
 const N=16,k=+v.k,l=+v.l,s=+v.s,psi=(j:number)=>[c(Math.SQRT1_2),scale(expi(2*Math.PI*j*s/N),Math.SQRT1_2)],a=tensor(psi(k),psi(l)),b=apply(a,cx(0,1)),bs=[0,1].map(i=>branch(b,1,i)!);
 return [stateStep('Two phase states','Labels are known; the multiplier of the hidden shift is encoded as relative phase.',a),stateStep('Apply CNOT','Measure the second qubit next.',b),distribution('Measure second qubit','Both branches have probability one half.',['0 (sum)','1 (difference)'],bs.map(x=>x.p)),...bs.map((x,i)=>stateStep('If result '+i,'The first qubit holds the new phase label up to a global phase.',[x.state[i],x.state[2+i]],[row('New label mod 16',(k+(i?-l:l)+N)%N)],{outcome:'second bit = '+i,p:x.p}))].map(step=>({...step,start:'two phase states with labels '+v.k+' and '+v.l+' and hidden shift '+v.s}));}};

const choices=['Result 0 (sum)','Result 1 (difference)','Both give the same number of zeros'];
const zeros=(x:number)=>{let z=0;while(x>0&&x%2===0){x/=2;z++;}return z;};
const [sum,diff]=lab.run({s:'0',k:'7',l:'5'}).slice(-2).map(x=>zeros(+x.rows![0].value));
export const guess=makeGuess({question:'First label 7, second label 5: which result gives a new label with more zeros at the end in binary?',choices,answer:sum===diff?2:sum>diff?0:1,why:'Choose First label 7 and Second label 5, then read New label mod 16 at If result 0 and If result 1: 7 + 5 = 12 is 1100 in binary, two zeros at the end; 7 − 5 = 2 is 0010, one zero. For odd labels the difference wins only if the last two bits agree.'});
