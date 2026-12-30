import { makeGuess } from '../guess.ts';
import { bloch, probs } from '../quantum.ts';
import { choice, kets, ket, rotation, sequence, row, type Lab } from './gate-lab.ts';
export const lab: Lab = {
  controls:[choice('start','Start state',kets),choice('axis','Axis',['X','Y','Z']),choice('angle','Angle (degrees)',['90','30','45','60','120','180','270','360','720','0'])],
  run:v=>sequence(ket(v.start),[rotation(v.axis,v.angle),rotation(v.axis,-Number(v.angle))],'The inverse turn returns the state.').map(s=>({...s,rows:[...(s.rows??[]),...bloch(s.state!).map((x,i)=>row(['Bloch x','Bloch y','Bloch z'][i],x))]}))
};

const oneOdds=probs(lab.run({start:'0',axis:'Y',angle:'120'})[1].state!)[1];
export const guess=makeGuess({question:'Start in |0⟩ and rotate around Y by 120°. What is the chance of reading 1?',choices:['67%','75%','87%'],answer:[67,75,87].indexOf(Math.round(100*oneOdds)),why:'The amplitude for 1 is sin(120°/2) = sin 60° = √3/2, and its square is 3/4. To see it, keep Start state at |0⟩, set Axis to Y and set Angle (degrees) to 120°.'});
