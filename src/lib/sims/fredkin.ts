import { probs } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, bits, product, control, SWAP, op, cx, ccx, sequence, type Lab } from './gate-lab.ts';
export const fredkin=op('Controlled SWAP',control(SWAP),0,1,2);
export const lab:Lab={
 controls:[choice('control','Control',['1','0','+']),choice('targets','Targets',['01','00','10','11']),choice('method','Implementation',['Direct','Three controlled operations'])],
 run:v=>sequence(product(v.control,v.targets[0],v.targets[1]),v.method==='Direct'?[fredkin]:[cx(1,2),ccx(0,2,1),cx(1,2)],'The targets have changed places only where the control is 1. Each outcome has as many 1s as the start string it came from.')
};

const outputs=probs(lab.run({control:'+',targets:'10',method:'Direct'}).at(-1)!.state!).flatMap((p,i)=>p>0?[bits(3)[i]]:[]).join(' and ');
const outcomes=['010 and 110','010 and 101','001 and 101','101 only'];
export const guess=makeGuess({question:'Start with the control in |+⟩ and the targets in 10. Apply Fredkin once, then measure all three qubits. Which results are possible?',choices:outcomes,answer:outcomes.indexOf(outputs),why:'The start has two equal parts, 010 and 110. The part with control 0 stays 010, and the part with control 1 is swapped to 101. In the lab, set "Control" to +, "Targets" to 10 and "Implementation" to Direct, and go to step 2. Each result has a chance of 50%.'});
