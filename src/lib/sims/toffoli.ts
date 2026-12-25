import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, bits, bstate, product, ccx, cx, sequence, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('mode','Gate',['Toffoli','SWAP via CNOTs']),choice('start','Input bits',['110',...bits(3).filter(x=>x!=='110')])],
 run:v=>sequence(bstate(v.start),v.mode==='Toffoli'?[ccx(0,1,2),ccx(0,1,2)]:[cx(0,1),cx(1,0),cx(0,1)],v.mode==='Toffoli'?'The second Toffoli undid the first, and the input bits are back.':'The first two bits have changed places. The third did not change.')
};

const afterFirst=probs(lab.run({mode:'Toffoli',start:'111'})[1].state!);
export const guess=makeGuess({question:'Start with 111. The first two bits are the controls and the third is the target. Apply Toffoli once, then measure. Which result do you get every time?',choices:['111','110','001'],answer:[7,6,1].map(i=>afterFirst[i]).findIndex(p=>p===1),why:'Both controls are 1, so the target flips, here from 1 to 0. The controls keep their values. The target holds the AND of the controls only if it starts at 0; from 1 it ends with the opposite, called NAND. In the lab, set "Gate" to Toffoli and "Input bits" to 111, and go to step 2. Step 3 is the second Toffoli, which brings back 111.'});
