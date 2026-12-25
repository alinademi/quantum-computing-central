import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { bitOracle, phaseOracle, funcs, f, oracleOps, guess, lab as oracleLab } from './oracles.ts';

import { checkLabs, close, state, matrix } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['oracles', 'quantum-parallelism']);
const tables:Record<string,number[]>={zero:[0,0,0,0],one:[1,1,1,1],'copy x1':[0,1,0,1],'NOT x1':[1,0,1,0],AND:[0,0,0,1],XOR:[0,1,1,0]};
test('truth tables and elementary oracle circuits agree on every basis column',()=>{
 assert.deepEqual(funcs,Object.keys(tables));
 for(const [name,table] of Object.entries(tables)){
  const bit=bitOracle(name),phaseMap=phaseOracle(name);
  matrix(q.matMul(bit,bit),g.eye(8));
  matrix(g.fullMatrix(3,oracleOps(name,true)),bit);
  matrix(g.fullMatrix(2,oracleOps(name,false)),phaseMap);
  for(let x=0;x<4;x++){
   assert.equal(f(name,x),table[x]);
   for(let y=0;y<2;y++)state(q.matVec(bit,q.basis(3,2*x+y)),q.basis(3,2*x+(y^table[x])));
   state(q.matVec(phaseMap,q.basis(2,x)),q.basis(2,x).map(a=>q.scale(a,table[x]?-1:1)));
   state(q.matVec(bit,q.tensor(q.basis(2,x),q.minus())),q.tensor(q.matVec(phaseMap,q.basis(2,x)),q.minus()));
  }
  const p=q.probs(last('quantum-parallelism',{f:name}).state!);
  for(let i=0;i<8;i++)close(p[i],(i&1)===table[i>>1]?.25:0);
 }
});
test('AND lab builds Toffoli and CZ and reports phase kickback only relatively on superpositions',()=>{
 const bit=run('oracles',{f:'AND',input:'++',type:'Bit flip (target −)'});
 assert.equal(bit.at(-1)!.diagram!.ops[0].name,'Toffoli');
 const phase=last('oracles',{f:'AND',input:'++',type:'Phase flip'});
 assert.equal(phase.diagram!.ops[0].name,'CZ');
 state(phase.state!,[q.c(.5),q.c(.5),q.c(.5),q.c(-.5)]);
 assert.match(last('oracles',{f:'AND',input:'11',type:'Phase flip'}).note,/global phase/);
});

test('all 90 selected outputs match independent truth table amplitudes, not only probabilities',()=>{
 for(const [name,table] of Object.entries(tables))for(const input of ['++','00','01','10','11'])for(const type of ['Bit flip (target 0)','Bit flip (target −)','Phase flip']){
  const phase=type==='Phase flip',kickback=type.includes('−'),expected=Array.from({length:phase?4:8},()=>q.c(0));
  for(let x=0;x<4;x++){
   const a=input==='++'?.5:x===parseInt(input,2)?1:0,f=table[x];
   if(phase)expected[x]=q.c(a*(f?-1:1));
   else if(kickback){expected[2*x]=q.c(a*(f?-1:1)/Math.sqrt(2));expected[2*x+1]=q.c(-expected[2*x].re);}
   else expected[2*x+f]=q.c(a);
  }
  state(last('oracles',{f:name,input,type}).state!,expected);
 }
});
test('oracle examples explicitly reject unsupported dimensions and unknown functions',()=>{
 for(const n of [0,1,3,4,2.5,NaN]){assert.throws(()=>bitOracle('XOR',n),/^RangeError: Only two-bit oracle inputs are supported$/);assert.throws(()=>phaseOracle('AND',n),/^RangeError: Only two-bit oracle inputs are supported$/);}
 for(const x of [-1,4,8,1.5,NaN])assert.throws(()=>f('XOR',x),/^RangeError: Two-bit oracle input must be 0 through 3$/);
 assert.throws(()=>f('unknown',0),/^RangeError: Unknown two-bit oracle function$/);
 assert.throws(()=>bitOracle('unknown'),RangeError);
 assert.throws(()=>phaseOracle('unknown'),RangeError);
 assert.throws(()=>oracleOps('unknown',true),RangeError);
 assert.throws(()=>oracleOps('unknown',false),RangeError);
});
test('Given the AND phase oracle on ++, when both qubits are read at once, then 11 keeps the chance 1/4 (Guess)',()=>{
 assert.deepEqual(guess.choices,['0%','25%','50%','100%']);
 assert.equal(guess.choices[guess.answer],'25%');
 assert.equal(guess.question,'Four inputs start with equal waves (++). You use the phase oracle for AND once and read both qubits right away. What is the chance to read 11?');
 assert.equal(guess.why,'The oracle turns 1/2 into −1/2 for 11. The chance is the square of the size, so it stays 1/4. The sign needs a later gate, such as H, to change a chance. In the lab, set "Boolean function" to AND, "Input" to ++ and "Oracle" to Phase flip, and compare the two steps.');
 const steps=run('oracles',{f:'AND',input:'++',type:'Phase flip'});
 assert.equal(steps.length,2);
 state(steps[1].state!,[q.c(.5),q.c(.5),q.c(.5),q.c(-.5)]);
});
test('every end note says what the final state shows: value, sign, link or global phase',()=>{
 for(const [name,table] of Object.entries(tables))for(const input of ['++','00','01','10','11'])for(const type of ['Bit flip (target 0)','Bit flip (target −)','Phase flip']){
  const s=oracleLab.run(Object.fromEntries([name,input,type].map((x,i)=>[oracleLab.controls[i].key,x]))).at(-1)!,y=table[parseInt(input,2)];
  const bit=type==='Bit flip (target 0)',start=[...input].map(x=>'|'+x+'⟩').join(' ')+(type==='Phase flip'?'':bit?' |0⟩':' |−⟩');
  const gates:Record<string,string>=type==='Phase flip'?{one:'X','copy x1':'Z','NOT x1':'X',AND:'CZ',XOR:'Z'}:{one:'X','copy x1':'CNOT','NOT x1':'CNOT',AND:'Toffoli',XOR:'CNOT'};
  const end=name==='zero'?null:bit
   ?input!=='++'?`f(x) = ${y} is XORed into the target 0, so the target is now ${y}. The input has not changed.`
    :name==='one'?'Every input part now has target 1. The target is not linked to the input.':'Each input part now has its own f(x) in the target. The input qubits and the target are entangled.'
   :name==='one'?'All amplitudes gain the same minus sign, an unobservable global phase.'
   :input!=='++'?`f(x) = ${y}; the factor ${y?'−1':'+1'} is a global phase on this definite input.`
   :'The marked inputs gain a minus sign relative to unmarked inputs. A later interference gate and measurement can reveal that difference.';
  assert.equal(s.note,end===null?`Started as ${start}. The zero function is the identity: no gate is required and all amplitudes are unchanged.`:`Started as ${start}, after ${gates[name]}: ${end}`);
  // Purity of the target alone, from the state: 1 for a product, 1/2 for a balanced link.
  if(bit&&input==='++'){
   let pure=0;for(const a of [0,1])for(const b of [0,1]){let z=0;for(let x=0;x<4;x++)z+=s.state![2*x+a].re*s.state![2*x+b].re;pure+=z*z;}
   const p=table.reduce((t,v)=>t+v,0)/4;close(pure,p*p+(1-p)**2);assert.equal(pure<.99,/entangled/.test(s.note));
  }
  const count=type==='Phase flip'?{zero:0,one:4,'copy x1':1,'NOT x1':3,AND:1,XOR:2}[name]:{zero:0,one:1,'copy x1':1,'NOT x1':2,AND:1,XOR:2}[name];
  const rows=s.rows!.filter(r=>!/^Matrix row/.test(r.label)).map(r=>[r.label,r.value]);
  assert.deepEqual(rows,[['Logical gate instances',String(count)],...table.map((v,i)=>[`f(${i.toString(2).padStart(2,'0')}) (classical truth table)`,String(v)]),['Matrix gap to direct oracle','0']]);
 }
});
test('the menus and the oracle pieces: labels, order, phase kickback with target − for uneven complex inputs',()=>{
 assert.deepEqual(oracleLab.controls.map(c=>[c.label,c.options.map(o=>o.label)]),[
  ['Boolean function',['AND','zero','one','copy x1','NOT x1','XOR']],['Input',['++','00','01','10','11']],['Oracle',['Bit flip (target 0)','Bit flip (target −)','Phase flip']]]);
 const a=[q.c(.1,.5),q.c(-.3,.2),q.c(.6,-.1),q.c(.2,.45)],n=Math.sqrt(a.reduce((t,z)=>t+z.re**2+z.im**2,0)),v=a.map(z=>q.scale(z,1/n));
 for(const [name,table] of Object.entries(tables)){
  const out=q.matVec(bitOracle(name),q.tensor(v,q.minus()));
  state(out,q.tensor(v.map((z,x)=>q.scale(z,table[x]?-1:1)),q.minus()));
  // H on the target, the phase oracle switched on by the target, H again: the bit oracle.
  const y=[q.c(.6),q.c(0,.8)],s=g.runOps(q.tensor(v,y),[g.gate('H',2),g.op('Controlled phase oracle',g.control(phaseOracle(name)),2,0,1),g.gate('H',2)]);
  state(s,q.matVec(bitOracle(name),q.tensor(v,y)));
 }
});
