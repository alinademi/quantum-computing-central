import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { circuits,guess } from './circuit-identities.ts';

import { checkLabs,close,state,matrix } from './gate-lab-checks.ts';
const {labs,last}=await checkLabs(['circuit-identities']);
test('circuit identities agree on all basis columns',()=>{
 for(const name of ['HXH','Reverse CNOT','CZ symmetry','Cancel CNOTs']){const [a,b]=circuits(name);matrix(g.fullMatrix(2,a),g.fullMatrix(2,b));}
});
test('Z vs I agrees only on selected input, not as matrices',()=>{const [a,b]=circuits('Z vs I');state(g.runOps(g.product('0','0'),a),g.runOps(g.product('0','0'),b));close(g.matrixGap(g.fullMatrix(2,a),g.fullMatrix(2,b)),2);});

test('the comparison exposes both complete operator matrices',()=>{const s=last('circuit-identities',{identity:'Z vs I'});const left=s.rows!.filter(r=>r.label.startsWith('Left Matrix row ')),right=s.rows!.filter(r=>r.label.startsWith('Right Matrix row '));assert.deepEqual(left.map(r=>r.value),g.matrixRows(q.kron(q.Z,q.I)).map(r=>r.value));assert.deepEqual(right.map(r=>r.value),g.matrixRows(g.eye(4)).map(r=>r.value));});

test('one selected input agrees but another exposes the counterexample',()=>{const rows=(a:string)=>last('circuit-identities',{identity:'Z vs I',a,b:'0'}).rows!;for(const [a,overlap] of [['0',1],['+',0]] as const){close(Number(rows(a).find(r=>r.label==='Selected input: fidelity |⟨ψ|φ⟩|²')!.value),overlap);close(Number(rows(a).find(r=>r.label==='Counterexample difference')!.value),2);}});

test('phase-only agreement on one basis input does not establish exact operator equality',()=>{const r=last('circuit-identities',{identity:'Z vs I',a:'1',b:'0'}).rows!,get=(k:string)=>Number(r.find(x=>x.label===k)!.value);close(get('Selected input: fidelity |⟨ψ|φ⟩|²'),1);close(get('Selected input: max amplitude difference'),2);const s=last('circuit-identities',{identity:'Z vs I',a:'+',b:'0'}).rows!;close(Number(s.find(x=>x.label==='Left P(q0=1) after H')!.value),1);close(Number(s.find(x=>x.label==='Right P(q0=1) after H')!.value),0);});

test('each rewrite branch agrees with an independent literal matrix on every basis column',()=>{
 const expected:Record<string,{target:number[],sign:number[]}>={HXH:{target:[0,1,2,3],sign:[1,1,-1,-1]},'Reverse CNOT':{target:[0,3,2,1],sign:[1,1,1,1]},'CZ symmetry':{target:[0,1,2,3],sign:[1,1,1,-1]},'Cancel CNOTs':{target:[0,1,2,3],sign:[1,1,1,1]}};
 for(const [name,{target,sign}] of Object.entries(expected)){
  for(const ops of circuits(name))for(let j=0;j<4;j++)state(g.runOps(q.basis(2,j),ops),q.basis(2,target[j]).map(z=>q.scale(z,sign[j])));
 }
});
test('complex phase counterexample, literal matrix serialization, and Guess',()=>{
 const [a,b]=circuits('Z vs I'),s=g.product('+i','0');
 state(g.runOps(s,a),[q.c(Math.SQRT1_2),q.c(0),q.c(0,-Math.SQRT1_2),q.c(0)]);
 state(g.runOps(s,b),[q.c(Math.SQRT1_2),q.c(0),q.c(0,Math.SQRT1_2),q.c(0)]);
 const rows=last('circuit-identities',{identity:'Z vs I'}).rows!;
 assert.deepEqual(rows.filter(r=>r.label.startsWith('Left Matrix row ')).map(r=>r.value),['1  0  0  0','0  1  0  0','0  0  -1  0','0  0  0  -1']);
 // H(1, -i)/√2 = (1-i, 1+i)/2 and H(1, i)/√2 = (1+i, 1-i)/2: each outcome has weight 1/2. Overlap (1 + i·i)/2 = 0.
 const at=(a:string)=>{const r=last('circuit-identities',{identity:'Z vs I',a,b:'0'}).rows!;return ['Left P(q0=1) after H','Right P(q0=1) after H','Selected input: fidelity |⟨ψ|φ⟩|²'].map(k=>r.find(x=>x.label===k)!.value);};
 assert.deepEqual(at('+i'),['0.5','0.5','0']);
 assert.deepEqual(at('+'),['1','0','0']);
 assert.equal(guess.choices[guess.answer],'0.5 and 0.5');
});
test('every control label, step title, note and comparison row of the lab, against literal values',()=>{
 assert.deepEqual(labs['circuit-identities'].controls.map(c=>[c.key,c.label,c.options.map(o=>o.label)]),[['identity','Identity',['HXH','Reverse CNOT','CZ symmetry','Cancel CNOTs','Z vs I']],['a','q0',['0','+','1','+i']],['b','q1',['0','1','+','−']]]);
 const titles:Record<string,[string[],string[]]>={HXH:[['H on q0','X on q0','H on q0'],['Z on q0']],'Reverse CNOT':[['H on q0','H on q1','CNOT on q0, q1','H on q0','H on q1'],['CNOT on q1, q0']],'CZ symmetry':[['CZ on q0, q1'],['CZ on q1, q0']],'Cancel CNOTs':[['CNOT on q0, q1','CNOT on q0, q1'],[]],'Z vs I':[['Z on q0'],[]]};
 for(const [identity,[left,right]] of Object.entries(titles)){
  const steps=labs['circuit-identities'].run({identity,a:'+i',b:'−'}),end=steps.at(-1)!,rows=end.rows!.map(r=>[r.label,r.value]),differs=identity==='Z vs I';
  assert.deepEqual(steps.map(s=>s.title),['Start state',...left,'Right: Start state',...right.map(t=>'Right: '+t),'Compare all inputs']);
  assert.ok(steps[left.length].note.endsWith(': Left-hand circuit.'));
  if(right.length)assert.ok(steps.at(-2)!.note.endsWith(': Right-hand circuit.'));
  assert.equal(end.note,differs?'Z and I agree exactly on |0⟩ and only up to a global phase on |1⟩. On |+⟩, H then measurement distinguishes them.':'The entire matrices agree, not only the selected input.');
  assert.deepEqual(rows.slice(0,3),[['Left gate count',String(left.length)],['Right gate count',String(right.length)],['Selected input: fidelity |⟨ψ|φ⟩|²',differs?'0':'1']]);
  assert.deepEqual(rows[6],differs?['Counterexample difference','2']:['Maximum entry difference','0']);
 }
});
test('Guess words',()=>{
 assert.equal(guess.question,'Z vs I starts with q0 in |+i⟩ = (|0⟩ + i|1⟩)/√2. Put H on q0 after each side. What are the left and right probabilities of 1 on q0?');
 assert.deepEqual(guess.choices,['1 and 0','0.5 and 0.5','0 and 1']);
 assert.equal(guess.why,'Set Identity to Z vs I and q0 to +i, then go to the last step, Compare all inputs. Both probabilities are 0.5, yet the fidelity is 0: the two states are completely different. One test with equal odds does not make two circuits equal.');
});
