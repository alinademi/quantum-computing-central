import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { exactFourierSupport } from './fourier-support.ts';
import { choice,sequence,row,type Lab } from './gate-lab.ts';
import { phaseRegister,qftOps,range } from './algorithm-fourier.ts';
export const lab:Lab={controls:[choice('n','Control bits',['2','3','4','5']),choice('phi','Eigenphase as fraction of a turn',['0','0.25','0.375','0.7','0.95'])],run:v=>{
 const n=+v.n,M=2**n,phi=+v.phi,s=phaseRegister(M,phi),steps=sequence(s,qftOps(n,true),'Measurement gives an integer y, interpreted as y/'+M+'.','phase register after controlled powers');
 const fractions:Record<string,[number,number]>={'0':[0,1],'0.25':[1,4],'0.375':[3,8],'0.7':[7,10],'0.95':[19,20]};const [num,den]=fractions[v.phi];
 exactFourierSupport(n,true,range(M).map(k=>k*num),den,steps);
 steps[0].title='Phase kickback from controlled powers';steps[0].note='An eigenstate target factors out. The control amplitudes have phases 2πkφ.';steps.at(-1)!.rows=[row('Actual phase',phi),row('Phase grid spacing',1/M),row('Base-U calls if repeated',M-1)];return steps;}};

const odds=probs(lab.run({n:'2',phi:'0.95'}).at(-1)!.state!);
export const guess=makeGuess({question:'Two control bits and phase 0.95: which integer is the most likely reading?',choices:['0','1','2','3'],answer:odds.indexOf(Math.max(...odds)),why:'Set “Control bits” to 2 and “Eigenphase as fraction of a turn” to 0.95. Four times 0.95 is 3.8. The nearest mark is 4, and on the circle of four marks this is 0.'});
