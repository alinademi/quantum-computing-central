import { makeGuess } from '../guess.ts';
import { Z } from '../quantum.ts';
import { choice,product,ccx,cx,gate,sequence,op,control,runOps,measurementDistribution,distribution,row,type Lab } from './gate-lab.ts';
export const interferenceOps=(clear:boolean)=>[ccx(0,1,2),cx(2,3),...(clear?[ccx(0,1,2)]:[]),op('CZ',control(Z),0,1),gate('H',0),gate('H',1)];
/** Ideal chances of the data 00, 01, 10, 11. Answer wire q3 starts at − (sign only) or at 0 (keeps a copy). */
export function interference(clear:boolean,answer='−'){const state=runOps(product('+','+','0',answer),interferenceOps(clear));return measurementDistribution(state,[0,1]).p;}
const notes={
 'Yes−':'The helper is back at 0 and q3 holds no record, so all four inputs interfere again.',
 'No−':'The helper still holds the AND of the inputs. Inputs with different records do not interfere.',
 'Yes0':'The helper is back at 0, but q3 keeps a copy of the AND. This copy is a record too.',
 'No0':'The helper and q3 both hold the AND of the inputs.'
};
export const lab:Lab={
 controls:[choice('clear','Undo the helper?',['Yes','No']),choice('answer','Answer wire q3 starts in',['−','0'])],
 run:v=>{const clear=v.clear==='Yes',note=notes[(v.clear+v.answer) as keyof typeof notes],start='|+⟩ |+⟩ |0⟩ |'+v.answer+'⟩',s=sequence(product('+','+','0',v.answer),interferenceOps(clear),note,start,[0,1]),p=interference(clear,v.answer);return [...s,{...distribution('Measure data only',note,['00','01','10','11'],p,[row('Probability of 00',p[0])],[0,1]),start}];}
};

/** Display rounded ideal probabilities, without rounding the weights used for sampling. */
export const idealPercent=(p:number)=>Number((100*p).toPrecision(6))+'%';
const probabilityChoices=[1,3/4,5/8,1/4];
const probabilityLabels=['100%','75%','62.5%','25%'];
const find=(want:number)=>probabilityChoices.findIndex(p=>Math.abs(p-want)<1e-12);
export const guess=makeGuess({question:'The helper keeps a AND b and is not undone. How often do both data wires read 0?',choices:probabilityLabels,answer:find(interference(false)[0]),why:'Three of the four inputs leave the record 0 and one leaves the record 1. The chance is (3/4)² + (1/4)² = 9/16 + 1/16 = 10/16. Press "Run 400 fresh shots in each experiment" and look at "Helper left".'});
export const circuitGuess=makeGuess({question:'Now the answer wire q3 starts at 0, so the CNOT writes a copy of a AND b into it. The helper is undone. How often do both data wires read 0?',choices:probabilityLabels,answer:find(interference(true,'0')[0]),why:'The copy in q3 splits the inputs into the same two groups as a helper that is left. Clearing the helper cannot clear the copy. In the lab, set "Answer wire q3 starts in" to 0, keep "Undo the helper?" at Yes, go to the last step and read "Probability of 00".'});
