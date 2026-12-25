import { abs, mul, sub, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { row, choice, product, cx, sequence, type Lab } from './gate-lab.ts';
export function concurrence([a,b,c,d]:State){return 2*abs(sub(mul(a,d),mul(b,c)));}
export const lab: Lab = {
 controls:[choice('a','Control q0',['+','0','1','−','+i','−i']),choice('b','Target q1',['0','1','+','−'])],
 run:v=>sequence(product(v.a,v.b),[cx(0,1),cx(0,1)],'the second CNOT undid the first, and this is the start state again.').map(step=>{const c=concurrence(step.state!);return {...step,rows:[...(step.rows??[]),row('Entangled?',c>1e-10?'Yes':'No'),row('Concurrence (0: not entangled, 1: as entangled as two qubits can be)',c)]};})
};

export const guess=makeGuess({question:'The control is |+⟩ and the target is |0⟩. What does one CNOT give?',choices:['Two separate copies of |+⟩','One entangled pair','The same state as before'],answer:concurrence(lab.run({a:'+',b:'0'})[1].state!)>1e-10?1:0,why:'Press Next once: “Entangled?” turns to Yes and only |00⟩ and |11⟩ are left. Two separate copies of |+⟩ would give all four results.'});
