import { makeGuess } from '../guess.ts';
import { choice, product, apply, cx, branch, gate, distribution, mixture, probability, bits, stateStep,row,type Lab } from './gate-lab.ts';
import { probs,inner,type State } from '../quantum.ts';
export const lab:Lab={
 controls:[choice('a','Control start',['+','−','0','1']),choice('b','Target start',['0','1','+']),choice('reuse','Use q0 again?',['No','Yes'])],
 run:v=>{
  const reuse=v.reuse==='Yes',start='|'+v.a+'⟩ |'+v.b+'⟩'+(reuse?' |0⟩':''),s=product(v.a,v.b,...(reuse?['0']:[]));
  const bs=[0,1].flatMap(k=>{const b=branch(s,0,k);if(!b)return [];let out=b.state;
    if(k){out=apply(out,gate('X',1));if(reuse)out=apply(out,gate('X',2));}
    if(reuse)out=apply(out,gate('H',0));return [{p:b.p,state:out}];});
  let deferred=reuse?apply(apply(apply(s,cx(0,2)),cx(2,1)),gate('H',0)):apply(s,cx(0,1));
  const labels=bits(reuse?3:2),p=mixture(bs),q=probs(deferred);
  const witness=(state:State)=>inner(state,reuse?apply(apply(apply(state,gate('Z',0)),gate('X',1)),gate('X',2)):apply(apply(state,gate('X',0)),gate('X',1))).re;
  const omitted=reuse?apply(apply(s,cx(0,1)),gate('H',0)):undefined;
  const name=reuse?'ZXX':'XX',early=bs.reduce((sum,b)=>sum+b.p*witness(b.state),0),late=witness(deferred);
  return [stateStep('Input','Same input for both procedures.',s),distribution('Measure, then classically control',reuse?'Measure q0 and write the result in q2. Flip q1 if it is 1, then apply H to q0. Odds of q0, q1, q2 at the end.':'Measure q0, and flip q1 only if the result is 1. Odds of q0, q1 at the end.',labels,p),stateStep('Quantum control instead',reuse?'CNOT from q0 to the helper q2, CNOT from q2 to q1, then H on q0. Nothing is measured yet.':'CNOT from q0 to q1. Nothing is measured yet.',deferred),distribution('Measure at the end','The final odds are the same in both ways. '+name+' is a different reading that you could make instead: multiply the ±1 results of '+(reuse?'Z on q0, X on q1 and X on q2':'X on q0 and X on q1')+'. Its average can differ, because the deferred circuit can still hold a superposition that an early measurement ends.',labels,q,[row('Maximum probability gap',Math.max(...p.map((x,i)=>Math.abs(x-q[i])))),row('Average '+name+' after early measurement',early),row('Average '+name+' in the deferred circuit',late),...(omitted?[row('Chance of q0 = 0, early measurement',p.slice(0,4).reduce((a,b)=>a+b,0)),row('Chance of q0 = 0, with helper',probability(deferred,0,0)),row('Chance of q0 = 0, no helper (not safe in general)',probability(omitted,0,0))]:[])])].map(step=>({...step,start}));
 }
};

const noHelper=lab.run({a:'+',b:'0',reuse:'Yes'}).at(-1)!.rows!.find(r=>r.label.includes('no helper'))!;
export const guess=makeGuess({question:'Start q0 in |+⟩ and q1 in |0⟩. Leave out the helper: apply the CNOT from q0 to q1, then H to q0. What is the ideal chance of q0 = 0?',choices:['0%','50%','100%'],answer:Math.round(2*Number(noHelper.value)),why:'With q1 in |0⟩, the CNOT writes the 0 or 1 of q0 into q1. So q1 already keeps the record, and the two parts of q0 cannot add or cancel. With q1 in |+⟩ nothing is written, and the chance is 100%. In the lab, set "Use q0 again?" to Yes, "Control start" to + and "Target start" to 0, then to +, and read the last row of the last step.'});
