// Only labs named in their own lesson are imported here, so this file depends on no other lesson.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as g from './gate-lab-text.ts';
import { matrixRows } from './gate-lab.ts';
import { lab as gates } from './gates.ts';
import { lab as cnot } from './cnot.ts';
import { lab as identities } from './circuit-identities.ts';
import { lab as toffoli } from './toffoli.ts';
import * as q from '../quantum.ts';
const one0=gates.run({gate:'H',start:'0'})[0].state;

test('Given printed numbers, Then the lab shows a true minus, a bare i and powers of ten, and leaves names alone',()=>{
 for(const [a,b] of [['1i','i'],['-1i','−i'],['0.5 + 1i','0.5 + i'],['0.1i','0.1i'],['11i','11i'],['-0.5 − 0.5i','−0.5 − 0.5i'],['RZ(-90°) on q0','RZ(−90°) on q0'],
  ['0.500-0.500i; -0.500','0.500−0.500i; −0.500'],['1.5e-16','1.5 × 10⁻¹⁶'],['0.00e+0','0.00'],['energy-2 state','energy-2 state'],['uniform-start','uniform-start'],['(1,-1)','(1,−1)']])assert.equal(g.shown(a),b);
});

test('Given a detail row, Then ≈ marks rounded values only and commas part the matrix entries',()=>{
 for(const [a,b] of [['0.146447','≈ 0.146447'],['0.92388','≈ 0.92388'],['-1.41421','≈ −1.41421'],['0.5','0.5'],['0.140625','0.140625'],['0.015625','0.015625'],['1.37e-9','≈ 1.37 × 10⁻⁹'],['≈ 0.146447','≈ 0.146447'],
  ['0  -1i','0, −i'],['0.707107  -0.707107','≈ 0.707107, ≈ −0.707107'],['0.5 − 0.5i  0','0.5 − 0.5i, 0'],['0  0.707107 + 0.707107i','0, ≈ 0.707107 + 0.707107i'],['0.5  0.866025  -0.25','0.5, ≈ 0.866025, −0.25'],['3','3'],['0.1455','0.1455'],['8 × 8','8 × 8'],['XX, YY','XX, YY']])assert.equal(g.shownRow(a),b);
});

test('Given one qubit, Then no text speaks of other wires; two qubits keep the order sentence',()=>{
 const one=gates.run({gate:'H',start:'0'}),two=cnot.run({a:'0',b:'0'});
 assert.equal(g.noteText(one[0]),'Started as |0⟩.');assert.equal(g.readoutText(one[1]),'Readout if measured now (0 or 1)');
 assert.equal(g.noteText(two[0]),'Started as |0⟩ |0⟩. Qubit 0 is on the left.');assert.equal(g.readoutText(two[0]),'Hypothetical all-wire readout (standard basis)');
 assert.equal(g.modelNote(one),'This is an ideal mathematical model, not a quantum device. The computer keeps about 16 digits, so tiny rounding errors can remain. Details and amplitudes usually show up to six digits. A detail with "≈" was rounded. Any other number can be rounded too, even a 0 or a 1. A part smaller than 10⁻¹² is usually shown as 0. Shots use the unrounded chances. Shots at a step with a state act as if you measured for 0 or 1 at that step; they add no measurement to the circuit. Each shot uses a freshly prepared copy. Change a setting or step to clear old counts.');
 assert.match(g.modelNote([{...two[0],diagram:{n:2,ops:[],current:-1,measureWires:[1]}}]),/circuit\. If only some wires are measured, or in another order, the readout follows that list; the hypothetical readout of all wires in standard order is separate\. Each/);
 assert.match(g.modelNote([{title:'a',note:'b',distribution:{labels:['0'],p:[1]}}]),/circuit\. At a step that lists outcomes only, shots draw from the listed outcomes\. Each/);
 assert.match(g.modelNote([{title:'a',note:'b',state:one0,condition:{outcome:'q0 = 0',p:.5}}]),/copy\. Conditional steps count only runs with the stated earlier result\. Change/);
});

test('Given a step, Then the status line has one period per sentence and rounded chances say so',()=>{
 assert.equal(g.statusText({title:'Output',note:'The output is 1.'},'Input A: 0',1,2),'Start or preparation: Input A: 0. Step 2 of 2: Output. The output is 1.');
 assert.equal(g.statusText({title:'RX(-90°)',note:'x',state:one0,condition:{outcome:'q0 = 0',p:1/3}},'|0⟩',0,1),
  'Start or preparation: |0⟩. Step 1 of 1: RX(−90°). Ideal probabilities (rounded): |0⟩ 100%, |1⟩ 0%. Conditional on q0 = 0; branch probability ≈ 0.333333. Only accepted shots are counted.');
 const chances=(n:number)=>({title:'t',note:'n',distribution:{labels:Array(n).fill('x'),p:Array(n).fill(1/n)}});
 assert.equal(g.statusText(chances(4),'s',0,1),'Start or preparation: s. Step 1 of 1: t. Ideal probabilities (rounded): x 25%, x 25%, x 25%, x 25%.');
 assert.equal(g.statusText(chances(8),'s',0,1),'Start or preparation: s. Step 1 of 1: t. 8 possible outcomes.');
 assert.equal(g.shotText({title:'',note:''},100),'100 fresh shots');
 assert.equal(g.shotText({title:'',note:'',condition:{outcome:'q0 = 0',p:.53125}},100),'100 accepted shots, conditional on q0 = 0 (branch probability 0.53125; expected raw attempts ≈ 188.235)');
});

test('the component sends every printed text through the shared display rules',()=>{
 const t=readFileSync('src/components/tools/GateLab.astro','utf8');
 for(const part of ['e.textContent = shown(text)','e.textContent = shown(content)','<dd>{shownRow(r.value)}</dd>',"el('dd', shownRow(r.value))",'status.textContent=statusText(','textContent=modelNote(steps)','noteText(s)','readoutText(s,allWires())','shotText(s,n)','chanceText('])assert.ok(t.includes(part),part);
 assert.ok(!t.includes("v+' = '+got[i]"),'a count is not equal to a state');
});

test('Given a chance one rounding step below 1, Then it reads 100%; a tiny chance never reads a plain 0%',()=>{
 for(const [p,t] of [[1-4e-16,'100%'],[1,'100%'],[1-1e-8,'>99.9%'],[1-1e-12,'>99.9%'],[0,'0%'],[1e-16,'≈0%'],[1e-8,'<0.1%'],[.5,'50%']] as [number,string][])assert.equal(g.chanceText(p),t);
});

test('Given a two-qubit gate, Then its matrix, read in the order its label names, is the one built from projectors',()=>{
 const P0=[[q.c(1),q.c(0)],[q.c(0),q.c(0)]],P1=[[q.c(0),q.c(0)],[q.c(0),q.c(1)]],I=[[q.c(1),q.c(0)],[q.c(0),q.c(1)]];
 const flips:Record<string,typeof I>={CNOT:q.X,CZ:q.Z};
 const sum=(a:typeof I,b:typeof I)=>a.map((r,i)=>r.map((x,j)=>q.add(x,b[i][j])));
 const seen=new Set<string>();
 const runs=[...['Reverse CNOT','CZ symmetry','Cancel CNOTs'].map(identity=>identities.run({identity,a:'+',b:'1'})),toffoli.run({mode:'SWAP via CNOTs',start:'100'}),cnot.run({a:'0',b:'0'})];
 for(const steps of runs)for(const step of steps){
  const op=step.diagram?.ops[step.diagram.current];
  if(op?.wires.length!==2)continue;
  const rows=step.rows!.filter(r=>r.label.startsWith('Matrix row '));
  if(!rows.length)continue;
  const [,a,b]=g.rowLabel(step,rows[0]).match(/q(\d) then q(\d)$/)!.map(Number);
  const [control,target]=op.wires,U=flips[op.name];
  // Built in the site's order, q0 then q1, then read in the label's order.
  const full=control===0?sum(q.kron(P0,I),q.kron(P1,U)):sum(q.kron(I,P0),q.kron(U,P1));
  const order=a===0&&b===1?[0,1,2,3]:[0,2,1,3];
  assert.deepEqual(rows.map(r=>r.value),matrixRows(order.map(i=>order.map(j=>full[i][j]))).map(r=>r.value),step.title);
  seen.add(op.name+' '+op.wires.join('')+' '+a+b);
 }
 assert.deepEqual([...seen].sort(),['CNOT 01 01','CNOT 10 10','CZ 01 01','CZ 10 10']);
});

test('Given a one-qubit gate, Then the row label is left alone',()=>{
 const one=gates.run({gate:'H',start:'0'})[1];
 assert.equal(g.rowLabel(one,one.rows![0]),'Matrix row 0');
});

test('Given a whole-circuit matrix, Then its label names the site order, q0 first',()=>{
 const rows=identities.run({identity:'Reverse CNOT',a:'0',b:'0'}).at(-1)!;
 const left=rows.rows!.find(r=>r.label==='Left matrix row 0')!;
 assert.equal(g.rowLabel(rows,left),'Left matrix row 0, q0 then q1');
 // The right circuit is one CNOT from q1 to q0. It turns 01 into 11 and back, so read with q0 first it swaps the second and fourth rows.
 assert.deepEqual(rows.rows!.filter(r=>/^Right matrix row/.test(r.label)).map(r=>r.value),['1  0  0  0','0  0  0  1','0  0  1  0','0  1  0  0']);
});

test('a row whose name is a formula waits for Core; plain names do not', () => {
  assert.deepEqual(['Unitary check, largest entry of U†U − I', 'Fidelity |⟨ψ|φ⟩|²', 'Total probability', 'Entangled?'].map(g.signs), [true, true, false, false]);
});
