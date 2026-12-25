import { makeGuess } from '../guess.ts';
import { pct } from '../draw.ts';
import { probs, type State } from '../quantum.ts';
import { choice, bits, bstate, gate, cx, sequence, row, probability, type Lab } from './gate-lab.ts';
const agree=(s:State)=>{const p=probs(s);return p[0]+p[3];};
export const lab:Lab={
 controls:[choice('start','Bell label (start bits)',bits(2)),choice('decode','Circuit',['Prepare and decode','Prepare only']),choice('basis','Measurement basis',['Z','X'],v=>v.decode==='Prepare only')],
 run:v=>{
  const only=v.decode==='Prepare only',readX=only&&v.basis==='X',[a,b]=[...v.start].map(Number);
  const steps=sequence(bstate(v.start),[gate('H'),cx(0,1),...(only?readX?[gate('H',0),gate('H',1)]:[]:[cx(0,1),gate('H')])],only?'H on each qubit is done. A 0/1 measurement now gives the result of an X measurement on the Bell state.':'The circuit ran backwards, and the start bits are back.');
  const name=(b?'Ψ':'Φ')+(a?'−':'+'),pair=steps[2];
  pair.note='Started as |'+v.start+'⟩: H then CNOT gives '+name+' = (|0'+b+'⟩ '+(a?'−':'+')+' |1'+(1-b)+'⟩)/√2.';
  pair.rows!.push(row('Bell state',name),row('Chance of 1 on q0 alone',pct(probability(pair.state!,0))),row('Chance of 1 on q1 alone',pct(probability(pair.state!,1))));
  if(only)steps.at(-1)!.rows!.push(row('Chance that the two outcomes agree in '+v.basis,pct(agree(steps.at(-1)!.state!))));
  return steps;
 }
};

export const guess=makeGuess({
 question:'Prepare the Bell state with label 01. In Z its two outcomes always disagree. Measure both qubits in X instead. What is the ideal chance that the outcomes agree?',
 choices:['0%','50%','100%'],
 answer:Math.round(2*agree(lab.run({start:'01',decode:'Prepare only',basis:'X'}).at(-1)!.state!)),
 why:'Label 01 is Ψ+ = (|01⟩ + |10⟩)/√2. H on each qubit turns it into (|00⟩ − |11⟩)/√2, so the outcomes agree. In the lab, set "Bell label (start bits)" to 01, "Circuit" to Prepare only and "Measurement basis" to X, and go to the last step.'});
