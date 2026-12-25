import { makeGuess } from '../guess.ts';
import { exactFourierSupport } from './fourier-support.ts';
import { c,normalize } from '../quantum.ts';
import { choice,sequence,row,bits,type Lab } from './gate-lab.ts';
import { range,qftOps } from './algorithm-fourier.ts';
const repeats:Record<string,number>={'Uniform':1,'Even positions':2,'Every third position':3,'Every fourth position':4};
export const lab:Lab={controls:[choice('n','Qubits',['2','3','4']),choice('input','Input pattern',['Basis 1','Even positions','Every third position','Every fourth position','Uniform']),choice('inverse','Transform',['QFT','Inverse QFT'])],run:v=>{
 const n=+v.n,N=2**n,r=repeats[v.input],back=v.inverse==='Inverse QFT',filled=range(N).map(i=>r?i%r===0:i===1);
 const steps=sequence(normalize(filled.map(x=>c(+x))),qftOps(n,back),back?'the swaps came first, so the readings are in the usual order.':'after the swaps the readings are in the usual order.',v.input==='Every fourth position'&&n===2?'Every fourth position: |00⟩ only':v.input);
 exactFourierSupport(n,back,filled.map(x=>x?0:null),1,steps);
 steps.at(-1)!.rows=[row('Hadamard gates',n),row('Controlled phases',n*(n-1)/2),row('SWAPs',Math.floor(n/2)),...(r?[row('Peak spacing N/r',N/r)]:[])];return steps;}};

const peaks=lab.run({n:'3',input:'Every fourth position',inverse:'QFT'}).at(-1)!.state!.flatMap((z,i)=>z.re||z.im?[bits(3)[i]]:[]).join(', ');
const choices=['000, 100','000, 010, 100, 110','000 only','All eight readings'];
export const guess=makeGuess({question:'Three qubits, and the input has equal amplitudes at the positions 000 and 100 only. Which readings can come out after the QFT?',choices,answer:choices.indexOf(peaks),why:'Set “Qubits” to 3 and “Input pattern” to Every fourth position, and go to the last step. The input repeats every 4 of 8 places, so the peaks are at the multiples of 8/4 = 2.'});
