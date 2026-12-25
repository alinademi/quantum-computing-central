import { X, P, expi, mul, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { choice, product, op, control, ccx, cx, gate, sequence, apply, row, type Lab, type Op } from './gate-lab.ts';

// Integer phase units of π/2^k let us retain exact cardinal phases after adding many terms.
type PhaseLadderOp = Op & { phaseUnits?: number };
function checkCount(k:number) {
 if(!Number.isInteger(k)||k<2||k>4)throw new RangeError('the lab supports 2, 3 or 4 controls');
}
// Exact no-scratch construction via the parity expansion of AND:
// 2^(m-1) AND(bits) = sum of (-1)^(|S|-1) XOR(bits in S), over nonempty subsets.
export function noScratch(controls:number[],target:number):PhaseLadderOp[]{
 checkCount(controls.length);
 const wires=[...controls,target],m=wires.length,ops:PhaseLadderOp[]=[gate('H',target)];
 if(new Set(wires).size!==m||wires.some(w=>!Number.isInteger(w)||w<0||w>=m))throw new RangeError('invalid wires');
 for(let mask=1;mask<2**m;mask++){
  const active=wires.filter((_,i)=>mask&(1<<i)),last=active.at(-1)!;
  const parity=active.slice(0,-1).map(w=>cx(w,last));
  const phaseUnits=active.length%2?1:-1;
  const angle=phaseUnits*Math.PI/2**(m-1);
  ops.push(...parity,{...op('P('+angle/Math.PI+'π)',P(angle),last),phaseUnits},...parity.slice().reverse());
 }
 return [...ops,gate('H',target)];
}

/** Evaluate the same parity circuit gate by gate in an exact integer phase representation.
 * Between its two H gates, CNOT permutes amplitudes and accumulated phase units; each P adds
 * its signed unit to the one branch. Convert to complex floats only for display, not accumulation.
 * The total phase before the last H is exactly 0 or π; this keeps forbidden outcomes at zero
 * on the lab's basis and product preparations without clipping any small physical amplitude.
 */
export function phaseSequence(start:State,controls:number[],target:number){
 const ops=noScratch(controls,target),n=controls.length+1,denom=2**controls.length;
 if(start.length!==2**n)throw new RangeError('invalid phase-ladder state');
 const steps=sequence(start,ops,'The phase gates together multiply the part with all wires at 1 by −1. The two H gates on the target turn that sign into a flip. No helper is used.');
 let carrier=apply(start,ops[0]),units=carrier.map(()=>0);
 const bit=(i:number,w:number)=>((i>>(n-w-1))&1);
 const evaluate=()=>carrier.map((a,i)=>mul(a,expi(Math.PI*(((units[i]%(2*denom))+2*denom)%(2*denom))/denom)));
 steps[1].state=carrier;
 for(let j=1;j<ops.length-1;j++){
  const o=ops[j];
  if(o.phaseUnits!==undefined){units=units.map((u,i)=>u+o.phaseUnits!*bit(i,o.wires[0]));}
  else {
   // CNOT is its own inverse, so source index = output index XOR target mask if control is one.
   const [a,b]=o.wires;
   units=units.map((_,i)=>units[i^(bit(i,a)<<(n-b-1))]);
   carrier=apply(carrier,o);
  }
  steps[j+1].state=evaluate();
 }
 steps.at(-1)!.state=apply(evaluate(),ops.at(-1)!);
 return steps;
}
export function cleanScratch(k:number):Op[]{
 checkCount(k);
 const compute=k>2?[ccx(0,1,k+1),...Array.from({length:k-3},(_,i)=>ccx(k+1+i,2+i,k+2+i))]:[];
 const use=k===2?ccx(0,1,2):ccx(2*k-2,k-1,k);
 return [...compute,use,...compute.slice().reverse()];
}
export function costRows(k:number){
 checkCount(k);
 const ops=noScratch(Array.from({length:k},(_,i)=>i),k);
 return [row('Clean ladder: helper qubits',k-2),row('Clean ladder: Toffolis',cleanScratch(k).length),row('Clean ladder: CNOTs at 6 per Toffoli',6*cleanScratch(k).length),row('Shown phase ladder: helper qubits',0),row('Shown phase ladder: CNOTs',ops.filter(o=>o.name.startsWith('CNOT')).length),row('Shown phase ladder: phase gates',ops.filter(o=>o.name.startsWith('P(')).length),row('Shown phase ladder: H gates',2)];
}
export const lab:Lab={
 controls:[choice('count','Number of controls',['3','2','4']),choice('mode','Implementation',[['Clean scratch','Clean ladder'],['No scratch (phase ladder)','Phase ladder'],'Direct gate']),choice('pattern','Control preparation',['All 1','First 0','First +']),choice('target','Target',['0','1'])],
 run:v=>{
  const n=+v.count;checkCount(n);
  const summary=(steps:ReturnType<typeof sequence>)=>{steps[0].rows=costRows(n);steps[0].note+=" Controls: q0 to q"+(n-1)+". Target: q"+n+". "+(v.mode==='Clean scratch'&&n>2?(n===3?'Helper: q4, starting at 0.':'Helpers: q5 and q6, starting at 0.'):'No helper.')+" Compare CNOT counts, not total hardware cost. The clean ladder also uses one-qubit gates inside each Toffoli, and other circuits can cost less.";return steps;};
  const a=Array(n).fill('1'),controls=Array.from({length:n},(_,i)=>i);
  if(v.pattern!=='All 1')a[0]=v.pattern==='First 0'?'0':'+';
  const direct=op('Multi-controlled X',control(X,n),...controls,n);
  if(v.mode==='Direct gate')return summary(sequence(product(...a,v.target),[direct],'This counts as one gate here. Its cost on a real machine is not shown.'));
  if(v.mode==='No scratch (phase ladder)'){
   const ops=noScratch(controls,n),s=phaseSequence(product(...a,v.target),controls,n);
   s.at(-1)!.rows=[row('Helper qubits',0),row('CNOT count',ops.filter(o=>o.name.startsWith('CNOT')).length),row('Phase gates',ops.filter(o=>o.phaseUnits!==undefined).length),row('H gates',2)];
   return summary(s);
  }
  const ops=cleanScratch(n),s=sequence(product(...a,v.target,...Array(n-2).fill('0')),ops,n===2?'Two controls need no helper.':'Every helper is back at 0.');
  s.at(-1)!.rows=[row('Helper qubits',n-2),row('Toffoli count',ops.length),row('CNOTs if each Toffoli uses 6',6*ops.length)];return summary(s);
 }
};
const cnots=(k:number)=>Number(costRows(k).find(r=>r.label==='Shown phase ladder: CNOTs')!.value);
const choices=['12 more, like the clean ladder','34 more: twice as many','64 more: almost three times as many','102 more: four times as many'];
export const guess=makeGuess({question:'Go from three controls to four. The clean ladder needs 12 more CNOTs. The shown phase ladder has 34 CNOTs with three controls. How many more does it need?',choices,answer:choices.findIndex(x=>x.startsWith((cnots(4)-cnots(3))+' more')),why:'Set Number of controls to 3 and then 4, and read the row Shown phase ladder: CNOTs in step 1. It goes from 34 to 98. A fourth control takes the phase gates from 15 to 31, and longer parities need more CNOTs each.'});
