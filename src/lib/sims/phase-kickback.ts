import { makeGuess } from '../guess.ts';
import { X,P,inner,matVec,abs } from '../quantum.ts';
import { choice,product,ket,op,gate,control,deg,sequence,probability,row,num,type Lab } from './gate-lab.ts';
// ≈ marks a rounded value; 0, 0.5 and 1 are exact here.
const odds=(p:number)=>(Math.abs(p-Number(num(p)))<1e-12?'':'≈ ')+num(p);
export const lab:Lab={
 controls:[choice('mode','Controlled gate',['X','P']),choice('eigen','Target state',['−','+','0','1']),choice('angle','P angle (degrees)',['90','45','180','0'],v=>v.mode==='P')],
 run:v=>{
  const u=v.mode==='X'?X:P(deg(v.angle)),target=ket(v.eigen),overlap=inner(target,matVec(u,target));
  const eigen=Math.abs(abs(overlap)-1)<1e-12,phi=Math.atan2(overlap.im,overlap.re);
  const steps=sequence(product('+',v.eigen),[op('Controlled '+v.mode,control(u),0,1),gate('H')],eigen?'H converts the kicked-back relative phase into measurement odds.':'The target is not an eigenstate: the control alone is mixed after the controlled gate.',undefined,[0]);
  steps[1].rows?.push(row('Target eigenstate?',eigen?'Yes':'No'),row('Control before H',eigen?'(|0⟩ + exp(iφ)|1⟩)/√2; φ = '+(phi*180/Math.PI).toFixed(0)+'°':'Mixed; no single control ket'));
  steps[2].rows?.push(row('Target eigenstate?',eigen?'Yes':'No'),row(eigen?'p(control = 1) = sin²(φ/2)':'p(control = 1) = (1 − Re⟨u|U|u⟩)/2',odds(probability(steps[2].state!,0))));
  return steps;
 }
};

export const guess=makeGuess({question:'The control starts in |+⟩ and the target in |1⟩. Apply a controlled P with angle 180°, then H on the control. P leaves |1⟩ the same up to a phase. What is the ideal chance that the control gives 1?',choices:['0%','50%','100%'],answer:Math.round(2*probability(lab.run({mode:'P',eigen:'1',angle:'180'})[2].state!,0)),why:'P(180°) multiplies |1⟩ by −1. The minus sign lands on the 1 part of the control, which turns |+⟩ into |−⟩, and H turns that into 1. In the lab, set "Controlled gate" to P, "Target state" to 1 and "P angle (degrees)" to 180, and go to the last step.'});
