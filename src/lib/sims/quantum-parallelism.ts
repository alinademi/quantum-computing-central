import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, sequence, product, gate, op, type Lab, row } from './gate-lab.ts';
import { funcs, bitOracle, f } from './oracles.ts';
export const lab:Lab={
 controls:[choice('f','Function',funcs),choice('a','Prepare input q0',['+','0','1']),choice('b','Prepare input q1',['+','0','1'])],
 run:v=>{const s=sequence(product(v.a,v.b,'0'),[op('Bit oracle',bitOracle(v.f),0,1,2)],'One standard-basis measurement returns just one input-output pair.');s.at(-1)!.rows=['00','01','10','11'].map((x,i)=>row('f('+x+') (computed classically, not read from state)',f(v.f,i)));return s}
};

const answerOne=probs(lab.run({f:'AND',a:'+',b:'+'}).at(-1)!.state!).reduce((t,p,i)=>t+(i&1?p:0),0);
export const guess=makeGuess({question:'The function is AND and both input qubits are in +. You use the oracle once and read all three qubits. What is the chance that the answer qubit q2 reads 1?',choices:['25%','50%','100%'],answer:[.25,.5,1].findIndex(p=>Math.abs(p-answerOne)<1e-12),why:'Only the input 11 has the answer 1, and it is one of four equal parts. This is the chance you would also get with one random input. In the lab, set "Function" to AND, "Prepare input q0" and "Prepare input q1" to +, and look at 111 in step 2.'});
