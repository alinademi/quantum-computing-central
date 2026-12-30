import { makeGuess } from '../guess.ts';
import { probs } from '../quantum.ts';
import { choice, bits, bstate, gate, cx, rotation, sequence, fullMatrix, matrixRows, type Lab } from './gate-lab.ts';
export const lab:Lab={
 controls:[choice('start','Input bits',bits(2)),choice('order','Circuit',['H then CNOT','CNOT then H','H then RZ then CNOT'])],
 run:v=>{const ops=v.order==='H then CNOT'?[gate('H'),cx(0,1)]:v.order==='CNOT then H'?[cx(0,1),gate('H')]:[gate('H'),rotation('Z',90),cx(0,1)];const s=sequence(bstate(v.start),ops,'this is the output before measuring. The columns of the whole-circuit matrix are for the starts 00, 01, 10 and 11.');s.at(-1)!.rows=[...(s.at(-1)!.rows??[]),...matrixRows(fullMatrix(2,ops)).map((r,i)=>({...r,label:'Whole circuit, row |'+bits(2)[i]+'⟩'}))];return s}
};

const odds=probs(lab.run({start:'10',order:'CNOT then H'}).at(-1)!.state!),possible=bits(2).filter((_,i)=>odds[i]>1e-10).join(' or ');
const choices=['00 or 11','01 or 11','10 or 11'];
export const guess=makeGuess({question:'Start with 10. Apply CNOT, then H on the first qubit. Which results can a measurement give?',choices,answer:choices.indexOf(possible),why:'CNOT turns 10 into 11. H then gives the first qubit equal chances of 0 and 1, and the second qubit stays 1. In the lab, set Input bits to 10 and Circuit to CNOT then H, and go to step 3.'});
