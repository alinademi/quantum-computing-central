import { makeGuess } from '../guess.ts';
import { inner } from '../quantum.ts';
import { choice, product, apply,cx, branch, gate, sequence,stateStep, distribution,row,type Lab } from './gate-lab.ts';
const xx=(s:NonNullable<ReturnType<typeof branch>>['state'])=>inner(s,apply(apply(s,gate('X',0)),gate('X',1))).re;
export const lab:Lab={
 controls:[choice('a','Data q0',['+','0','1','−']),choice('b','Data q1',['+','0','1','−']),choice('readout','Data readout after the helper',['Z basis','X basis'])],
 run:v=>{
  const s=product(v.a,v.b,'0'),steps=sequence(s,[cx(0,2),cx(1,2)],'In each part of the state, q2 holds the XOR of the two data bits.',undefined,[2]),t=steps.at(-1)!.state!,branches=[0,1].map(i=>branch(t,2,i));
  const read=distribution('Measure helper','0 means even parity, 1 means odd. Measuring both data qubits and comparing the bits would give the same parity odds.', ['Even (+1)','Odd (−1)'],branches.map(b=>b?.p??0),undefined,[2]);
  return [...steps,read,...branches.flatMap((b,i)=>b?[stateStep('State after the result '+(i?'odd':'even'),(v.readout==='X basis'?'H was applied to both data qubits, so now 0 stands for + and 1 for −. XX is +1 if the bits of q0 and q1 agree, and −1 if they differ. ':'The three qubits after this helper result. ')+'If both data qubits had been measured in the Z basis first, the average of XX would be 0.',v.readout==='X basis'?apply(apply(b.state,gate('H',0)),gate('H',1)):b.state,[row('Chance of this helper result',b.p),row('Data readout',v.readout==='X basis'?'X basis on q0 and q1, Z basis on q2':'Z basis on all three qubits'),row('Average of XX, only parity measured',xx(b.state)),row('Average of XX, both data qubits measured first',[0,1].reduce((sum,z)=>{const fine=branch(b.state,0,z);return sum+(fine?fine.p*xx(fine.state):0)},0))],{outcome:'helper = '+i+' ('+(i?'odd':'even')+' parity)',p:b.p})]:[])].map(step=>({...step,start:'|'+v.a+'⟩ |'+v.b+'⟩ |0⟩'}));
 }
};

const even=lab.run({a:'+',b:'−',readout:'X basis'}).find(s=>s.condition?.outcome.startsWith('helper = 0'))!;
export const guess=makeGuess({question:'q0 starts in |+⟩ and q1 in |−⟩. The helper says "even". Now put H on both data qubits and measure them. What is the ideal chance that the two bits agree?',choices:['0%','50%','100%'],answer:Math.round(2*even.state!.reduce((p,z,i)=>p+((i>>2)===(i>>1&1)?z.re*z.re+z.im*z.im:0),0)),why:'"Even" leaves the data in (|00⟩ − |11⟩)/√2. The minus sign survives, and because of it the two X results always differ. In the lab, set "Data q0" to +, "Data q1" to − and "Data readout after the helper" to X basis, and go to step 5.'});
