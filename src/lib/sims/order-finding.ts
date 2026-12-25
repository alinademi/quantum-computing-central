import { makeGuess } from '../guess.ts';
import { choice,distribution,details,num,row,type Lab } from './gate-lab.ts';
import { orbit,gcd,periodOdds,convergents,range } from './algorithm-fourier.ts';
/** A chance as text, with ≈ when six digits do not hold it exactly. */
export const odds=(p:number)=>(Math.abs(+num(p)-p)<1e-15?'':'≈ ')+num(p);
export const lab:Lab={controls:[choice('N','Modulus',['15','21','35']),choice('a','Base',['2','4','11','13']),choice('t','Counting bits',['4','6','8'])],run:v=>{
 const N=+v.N,a=+v.a,M=2**+v.t,r=orbit(a,N),p=periodOdds(M,r.length);
 const peaks=range(M).filter(y=>p[y]>0).sort((a,b)=>p[b]-p[a]).slice(0,6);
 return [details('Modular orbit','A classical enumeration of the tiny orbit gives a benchmark for quantum phase sampling.',[row('Successive residues',r.join(', ')),row('Order',r.length)]),distribution('Read phase sample','Equivalent ideal law from tracing out the modular residues, or mixing the r eigenphase distributions uniformly. Continued fractions can suggest reduced denominators.',range(M).map(y=>y+'/'+M),p,[row('Ideal probability that a convergent has benchmark order',p.reduce((s,q,y)=>s+(convergents(y,M).some(([,b])=>b===r.length)?q:0),0)),...peaks.map(y=>row('Outcome '+y+'/'+M+' convergents',convergents(y,M).map(([a,b])=>a+'/'+b).join(', ')))])];}};

const choices=['12','4','256'];
export const guess=makeGuess({question:'For N = 35 and a = 2 the order is 12. With eight counting bits a run reads 64, which stands for 64/256. Which denominator does the reduced fraction have?',choices,answer:choices.indexOf(String(convergents(64,256).at(-1)![1])),why:'64/256 = 3/12 = 1/4. The 3 and the 12 share the factor 3, so the denominator is 4 and not the order. Set Modulus to 35, Base to 2 and Counting bits to 8, and find the row "Outcome 64/256 convergents".'});
