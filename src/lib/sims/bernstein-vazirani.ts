import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice,product,gate,cx,sequence,distribution,stepDistribution,bits,row,type Lab } from './gate-lab.ts';
import { range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('secret','Hidden string',bits(3))],run:v=>{
 const n=v.secret.length,w=range(n+1),steps=sequence(product(...range(n).map(()=>'0'),'1'),[...w.map(i=>gate('H',i)),...range(n).filter(i=>v.secret[i]==='1').map(i=>cx(i,n)),...range(n).map(i=>gate('H',i))],'Read the input bits; the target remains |−⟩.',undefined,range(n)),p=probs(steps.at(-1)!.state!);
 return [...steps,distribution('Read hidden string','The CNOTs together implement one logical oracle query. For the all-zero secret, that query acts as the identity (no CNOTs).',bits(n),range(2**n).map(i=>p[2*i]+p[2*i+1]),[row('Hidden string',v.secret),row('Oracle CNOT count',Array.from(v.secret).filter(x=>x==='1').length),row('Oracle queries',1)],range(n))];}};

// The input qubits right after the oracle, before the last layer of H gates.
const early=stepDistribution(lab.run({secret:'101'}).find(s=>s.title==='CNOT on q2, q3')!)!.p[5];
export const guess=makeGuess({question:'The hidden string is 101. You read q0, q1 and q2 right after the oracle, before the last three H gates. How often do you get 101?',choices:['Every time','In 1 of 8 runs on average','Never'],answer:[1,1/8,0].findIndex(p=>Math.abs(p-early)<1e-12),why:'The oracle only changes signs, so each of the eight strings still has chance 1/8. The last H gates turn the pattern of signs into 101. In the lab, set "Hidden string" to 101 and compare the step "CNOT on q2, q3" with the last one. The lab rounds 1/8 to 13%.'});
