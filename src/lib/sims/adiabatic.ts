import { makeGuess } from '../guess.ts';
import { c,X,Z,add,scale,matVec,fromBloch,inner,abs2,type State,type Matrix } from '../quantum.ts';
import { choice,stateStep,row,num,phaseRotation,type Lab } from './gate-lab.ts';
import { approx } from './gate-lab-text.ts';
import { pct } from '../draw.ts';
/** A probability to six digits, or to eight when six would print a rounded 1. Only an exact 1 is shown as 1. */
export const probText=(p:number)=>Math.abs(1-p)<1e-12?'1':num(p)==='1'?'≈ '+p.toFixed(8):approx(num(p));
const about=(p:number)=>pct(p).replace(/^(?=\d)/,'≈ ');
// H(s) = −(1−s)X − sZ; ħ = 1. Midpoint products of exact constant-H evolutions.
function validatePath(time:number,steps:number){
 if(!Number.isFinite(time)||time<0)throw Error('Expected finite nonnegative time');
 if(!Number.isSafeInteger(steps)||steps<10||steps%10!==0)throw Error('Expected a positive step count divisible by 10');
}
function validateGap(gap:number){if(!Number.isFinite(gap)||gap<=0)throw Error('Expected positive finite gap');}
export function evolution(time:number,steps=1000){
 validatePath(time,steps);
 let psi=fromBloch(Math.PI/2,0);const snapshots=[{s:0,psi}];
 for(let j=0;j<steps;j++){const s=(j+.5)/steps,x=1-s,z=s,r=Math.hypot(x,z),p=X.map((row,i)=>row.map((v,k)=>scale(add(scale(v,x),scale(Z[i][k],z)),1/r)));psi=matVec(phaseRotation(p,-r*time/steps),psi);if((j+1)%(steps/10)===0)snapshots.push({s:(j+1)/steps,psi})}
 return snapshots;
}
export const path=(time:number,steps=1000)=>evolution(time,steps).map(({s,psi})=>({s,psi,gap:2*Math.hypot(1-s,s),ground:abs2(inner(fromBloch(Math.atan2(1-s,s),0),psi))}));
export const lab:Lab={
 controls:[choice('time','Total evolution time (ħ = 1)',['1','5','20','50','100'])],
 run:v=>{const coarse=path(+v.time),fine=path(+v.time,2000);return coarse.map(({s,psi,gap,ground},i)=>({...stateStep('s = '+s.toFixed(1),'The ground state of this moment has its Bloch arrow along (1−s, 0, s). Computed with 1000 short steps.',psi,[row('Instantaneous energy gap',gap),row('Ground-state probability',probText(ground)),row('Minimum gap',Math.SQRT2),row('Rough time scale, ‖dH/ds‖ / (minimum gap)²',Math.SQRT2/2),row('Probability change on doubling steps (not an error bound)',Math.abs(ground-fine[i].ground))]),start:'|+⟩'}));}
};

// H(s) = (2s−1) Z − g X. The minimum gap is 2g.
// Exact ground eigenstates point along (g, 0, 1−2s).
export const avoidedGround=(s:number,gap:number)=>{validateGap(gap);if(!Number.isFinite(s)||s<0||s>1)throw Error('Expected s in [0,1]');return fromBloch(Math.atan2(gap/2,1-2*s),0);};
export const avoidedSteps=(time:number)=>{if(!Number.isFinite(time)||time<0)throw Error('Expected finite nonnegative time');return Math.max(2000,Math.ceil(time*40/10)*10);};
export function avoidedPath(time:number,gap:number,steps=avoidedSteps(time)){
 validatePath(time,steps);validateGap(gap);
 const g=gap/2;let psi=avoidedGround(0,gap);
 const result=[{s:0,psi,gap:2*Math.hypot(g,1),ground:1}];
 for(let j=0;j<steps;j++){
  const s=(j+.5)/steps,z=2*s-1,r=Math.hypot(g,z);
  const p=Z.map((row,i)=>row.map((v,k)=>scale(add(scale(v,z),scale(X[i][k],-g)),1/r)));
  psi=matVec(phaseRotation(p,r*time/steps),psi);
  if((j+1)%(steps/10)===0){
   const s=(j+1)/steps;
   result.push({s,psi,gap:2*Math.hypot(g,2*s-1),ground:abs2(inner(avoidedGround(s,gap),psi))});
  }
 }
 return result;
}
export const adiabaticScale=(gap:number)=>{validateGap(gap);return 2/gap**2;};

/** Everything the first lab prints for one setting. */
export function avoidedText(time:number,gap:number){
 const path=avoidedPath(time,gap),steps=avoidedSteps(time),end=path.at(-1)!.ground;
 const delta=Math.abs(end-avoidedPath(time,gap,2*steps).at(-1)!.ground);
 return {path,
  read:'Started in the ground state at s = 0. Minimum gap '+gap+', total time T = '+time+'. Ground-state probability at the end: '+about(end)+'. Lowest of the 11 plotted points: '+about(Math.min(...path.map(v=>v.ground)))+'. Rough time scale, 2/(minimum gap)² = '+adiabaticScale(gap)+'.',
  check:'Computed with '+steps+' short steps. Twice as many steps change the final probability by '+approx(delta.toExponential(1))+'. This is a check, not an error bound.',
  rows:path.map(v=>({s:'s = '+v.s.toFixed(1),value:'Ground-state probability '+probText(v.ground)+'; gap '+approx(num(v.gap))}))};
}
export const compareText=()=>'Three runs that end near 99%: '+[[1,12.5],[.5,49],[.25,192]].map(([d,t])=>'minimum gap '+d+', T = '+t+': '+about(avoidedPath(t,d).at(-1)!.ground)).join('; ')+'.';

const halved=avoidedPath(12.5,.5).at(-1)!.ground;
export const avoidedGuess=makeGuess({question:'With minimum gap 1 and total time 12.5, a run ends in the ground state about 99% of the time. Keep the time and halve the gap to 0.5. How likely is the ground state at the end now?',choices:['Still about 99%','About 70%','Less than 10%'],answer:halved>.985?0:halved>.65&&halved<.75?1:halved<.1?2:-1,why:'Set "Minimum gap" to 0.5 and keep "Total evolution time (ħ = 1)" at 12.5: about 69%. The gap is squared in the rough time scale, so that scale grows from 2 to 8, and 12.5 is no longer much larger.'});
const end1=path(1).at(-1)!.ground;
export const guess=makeGuess({question:'The rough time scale of this path is about 0.71. How likely is the ground state at the end of a run with total time 1?',choices:['More than 95%, because 1 is more than 0.71','Between 50% and 60%','Less than 10%'],answer:end1>.95?0:end1>.5&&end1<.6?1:end1<.1?2:-1,why:'Set "Total evolution time (ħ = 1)" to 1 and go to the last step: about 58%. The state starts as |+⟩, which already gives |0⟩ with 50%, and in this short time it moves only a little. T must be much larger than 0.71, not just larger.'});
