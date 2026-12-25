import { makeGuess } from '../guess.ts';
import { c,basis,probs } from '../quantum.ts';
import { choice,gate,op,sequence,eye,bits,row,type Lab } from './gate-lab.ts';
const f=(x:number)=>+(x===3);
const diag=(sign:(x:number)=>number)=>eye(4).map((r,i)=>r.map(z=>c(z.re*sign(i))));
export const lab:Lab={controls:[choice('shift','Hidden shift',bits(2))],run:v=>{
 const s=parseInt(v.shift,2),steps=sequence(basis(2,0),[gate('H',0),gate('H',1),op('Shifted phase oracle',diag(x=>(-1)**f(x^s)),0,1),gate('H',0),gate('H',1),op('Known dual phase',diag(x=>(-1)**f(x)),0,1),gate('H',0),gate('H',1)],'a measurement gives the hidden shift every time.','|00⟩');steps.at(-1)!.rows=[row('Expected shift',v.shift)];return steps;}};

// The step before "Known dual phase": the shift is only in the signs, and every reading is equally likely.
const early=lab.run({shift:'10'})[5],choices=['0%','25%','50%','100%'];
export const guess=makeGuess({question:'With hidden shift 10, you measure just before “Known dual phase”. How likely is the reading 10?',choices,answer:choices.indexOf(Math.round(100*probs(early.state!)[2])+'%'),why:'Set “Hidden shift” to 10 and go to step 6. All four amplitudes have the size 1/2, so each reading has the chance 1/4. The shift is only in the signs until the last H gates.'});
