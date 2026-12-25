import { makeGuess } from '../guess.ts';
import { choice, product, gate, cx, apply, branch, stateStep, distribution, mixture, bits, row, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('start','q0 start',['+','0','1','−']),choice('act','After measuring q0',['X on q1 if 1','Reset q0','Do nothing'])],
 run:v=>{const s=apply(product(v.start,'0'),cx(0,1));const out=[stateStep('Prepare with CNOT','Start q0 as selected, q1 as 0, then CNOT.',s)];const bs=[0,1].flatMap(k=>{const b=branch(s,0,k);if(!b)return [];out.push(stateStep('If measurement is '+k,'The state after this result, before the chosen action.',b.state,[row('Branch probability',b.p)],{outcome:'q0 = '+k,p:b.p}));return [{p:b.p,state:k===1&&v.act!=='Do nothing'?apply(b.state,gate('X',v.act==='Reset q0'?0:1)):b.state}]});out.push(distribution('After the chosen action','The odds of q0 and q1 if you measure both now, averaged over the results of the first measurement. The action does not undo that measurement.',bits(2),mixture(bs)));return out.map(step=>({...step,start:'|'+v.start+'⟩ |0⟩'}))}
};

const feedForward=lab.run({start:'+',act:'X on q1 if 1'}).at(-1)!.distribution!.p;
export const guess=makeGuess({question:'Start q0 in |+⟩ and q1 in |0⟩. Apply CNOT from q0 to q1, measure q0, then apply X to q1 only if the measured q0 is 1. What is the final ideal chance of q1 = 1?',choices:['0%','50%','100%'],answer:Math.round(2*(feedForward[1]+feedForward[3])),why:'The CNOT makes both bits equal. If q0 gives 0, q1 is already 0. If q0 gives 1, q1 is 1 and the X turns it to 0. In the lab, set "q0 start" to + and "After measuring q0" to X on q1 if 1, and go to the last step.'});
