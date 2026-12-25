import { abs, mul, probs, sub, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { row, choice, product, cx, sequence, type Lab } from './gate-lab.ts';
export function concurrence([a,b,c,d]:State){return 2*abs(sub(mul(a,d),mul(b,c)));}
export const lab: Lab = {
 controls:[choice('a','Control q0',['+','0','1','−','+i','−i']),choice('b','Target q1',['0','1','+','−'])],
 run:v=>sequence(product(v.a,v.b),[cx(0,1),cx(0,1)],'the second CNOT undid the first, and this is the start state again.').map(step=>{const c=concurrence(step.state!);return {...step,rows:[...(step.rows??[]),row('Entangled?',c>1e-10?'Yes':'No'),row('Concurrence (0: not entangled, 1: as entangled as two qubits can be)',c)]};})
};

const chances=probs(lab.run({a:'+',b:'1'})[1].state!),same=chances[0]+chances[3];
export const guess=makeGuess({question:'The control is |+⟩ and the target is |1⟩. After one CNOT you measure both qubits. What do you get?',choices:['Always the same bit from both','Always opposite bits','Any of the four results'],answer:same>1-1e-10?0:same<1e-10?1:2,why:'The part 01 stays 01 and the part 11 becomes 10, so the two bits always differ. In the lab, keep “Control q0” at +, set “Target q1” to 1 and press Next once: only |01⟩ and |10⟩ are left.'});
