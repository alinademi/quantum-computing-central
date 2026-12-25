import { makeGuess } from '../guess.ts';
import { choice,op,gate,product,sequence,permutation,distribution,row,probability,type Lab } from './gate-lab.ts';
export const truth=['00','11','01','10'];
export const lab:Lab={controls:[choice('f','Truth table f(0) f(1)',truth)],run:v=>{
 if(!truth.includes(v.f))throw Error('Expected one of four binary truth tables');
 const f=v.f.split('').map(Number),steps=sequence(product('0','1'),[gate('H',0),gate('H',1),op('Oracle U_f',permutation(4,i=>(i&2)|((i&1)^f[i>>1])),0,1),gate('H',0)],'The target is unchanged; read q0.',undefined,[0]);
 const p=probability(steps.at(-1)!.state!,0);return [...steps,distribution('Read input','0 means constant; 1 means balanced. One query.', ['0 (constant)','1 (balanced)'],[1-p,p],[row('f(0) XOR f(1)',f[0]^f[1]),row('Oracle queries',1)],[0])];}};

// The target q1 after the last gate, for the balanced function 10.
const one=probability(lab.run({f:'10'}).at(-2)!.state!,1);
export const guess=makeGuess({question:'The function has f(0) = 1 and f(1) = 0. After the last gate you read the target q1 too. What do you get?',choices:['0 every time','1 every time','0 or 1, each half of the time'],answer:[0,1,.5].findIndex(p=>Math.abs(p-one)<1e-12),why:'The target is back in |−⟩ at the end, so it gives 0 or 1 with equal chance and tells nothing about f. The answer is in the input q0. In the lab, set "Truth table f(0) f(1)" to 10, go to step 5, and set "Readout" to "Hypothetical all-wire readout".'});
