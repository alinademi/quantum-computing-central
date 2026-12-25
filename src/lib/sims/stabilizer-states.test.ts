import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { evolveGenerators, prep } from './stabilizer-states.ts';
import { expect } from './gottesman-knill.ts';

import { checkLabs,close,state,all,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['stabilizer-states']);
test('signed stabilizer generators and GF(2) expectation solver agree with dense simulation',()=>{
 for(let n=2;n<=4;n++)for(const mode of ['GHZ','Product plus','Signed example']){
  const ops=prep(n,mode),s=g.runOps(q.basis(n,0),ops),gens=evolveGenerators(n,ops);
  for(const gen of gens)close(gen.sign*q.inner(s,q.matVec(pauli(gen.p),s)).re,1);
  for(const query of all(n,['I','X','Y','Z']))close(expect(gens,query),q.inner(s,q.matVec(pauli(query),s)).re);
 }
 assert.equal(expect(evolveGenerators(2,prep(2,'Signed example')),'ZI'),-1);
});
test('generator count grows linearly while dense amplitudes double',()=>{for(let n=2;n<=6;n++){const s=last('stabilizer-states',{n:String(n)});assert.equal(s.state!.length,2**n);assert.equal(value(s,'Independent generators'),n);assert.equal(value(s,'Dense amplitudes'),2**n);for(const row of s.rows!.slice(0,n))assert.equal(row.value,'Signed expectation: 1.000000');}});

test('50-qubit GHZ is tracked by 50 exact generators without a dense vector',()=>{const r=last('stabilizer-states',{n:'50',mode:'GHZ'});assert.equal(r.state,undefined);assert.equal(r.rows!.length,52);assert.equal(r.rows![0].label,'+'+'X'.repeat(50));for(let i=1;i<50;i++)assert.equal(r.rows![i].label,'+'+'I'.repeat(i-1)+'ZZ'+'I'.repeat(49-i));assert.equal(r.rows!.at(-1)!.value,'1125899906842624');});

import { conjugate,zeroGenerators,lab,guess } from './stabilizer-states.ts';
test('cache uses matrix identity not display name; rejects non-Clifford and invalid input',()=>{
 assert.deepEqual(conjugate({sign:1,p:'Z'},g.gate('H')),{sign:1,p:'X'});
 assert.deepEqual(conjugate({sign:1,p:'Z'},g.op('H',q.X,0)),{sign:-1,p:'Z'});
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.op('H',q.T,0)),/Clifford/);
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.op('bad',[[q.c(1),q.c(0)],[q.c(0),q.c(0)]],0)),/unitary/);
 assert.throws(()=>conjugate({sign:1,p:'Z'},g.gate('H',1)),/Invalid/);
 assert.throws(()=>conjugate({sign:0,p:'Z'},g.gate('H')),/Invalid/);
 assert.throws(()=>prep(1,'Signed example'),/Unsupported/);
 assert.throws(()=>prep(2,'unknown'),/Unsupported/);
 assert.throws(()=>zeroGenerators(0),/positive/);
});
test('all 24 menus and every generator step agree with closed-form states',()=>{
 let steps=0;
 for(const mode of ['GHZ','Product plus','Signed example'])for(const n of [2,3,4,5,6,12,32,50]){
  for(const [j,s] of lab.run({mode,n:String(n)}).entries()){
   const expected=Array.from({length:n},(_,i)=>{
    const p=Array(n).fill('I');let sign='+';
    if(mode==='GHZ'&&j>0&&i===0){for(let k=0;k<j;k++)p[k]='X';}
    else if(mode==='GHZ'&&i<j){p[i-1]='Z';p[i]='Z';}
    else if(mode==='Product plus'&&i<j)p[i]='X';
    else if(mode==='Signed example'&&i===0&&j>=1){p[0]='Z';sign='−';}
    else if(mode==='Signed example'&&i===1&&j>=2)p[1]=j===2?'X':'Y';
    else p[i]='Z';return sign+p.join('');
   });
   assert.deepEqual(s.rows!.slice(0,n).map(x=>x.label),expected);assert.equal(!!s.state,n<=6);steps++;
  }
 }
 assert.equal(steps,276);
});

test('menus, notes, starts and every other row of all 24 menus, and every word of the Guess',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['mode','State','GHZ | Product plus | Signed example'],['n','Qubits','3 | 2 | 4 | 5 | 6 | 12 | 32 | 50']]);
 const amplitudes:Record<number,string>={2:'4',3:'8',4:'16',5:'32',6:'64',12:'4096',32:'4294967296',50:'1125899906842624'};
 for(const mode of ['GHZ','Product plus','Signed example'])for(const n of [2,3,4,5,6,12,32,50]){
  const steps=lab.run({mode,n:String(n)}),small=n<=6;
  const titles=mode==='GHZ'?['H on q0',...Array.from({length:n-1},(_,i)=>`CNOT on q${i}, q${i+1}`)]:mode==='Product plus'?Array.from({length:n},(_,i)=>`H on q${i}`):['X on q0','H on q1','S on q1'];
  assert.deepEqual(steps.map(s=>s.title),[small?'Start state':'Start generators',...titles]);
  for(const [i,s] of steps.entries()){
   assert.equal(s.start,small?Array(n).fill('|0⟩').join(' '):`|0⟩ on all ${n} wires`);
   if(!small)assert.equal(s.note,'Generator-only simulation: each signed rule fixes the pure state; no dense vector or shot distribution is stored.'.replace('each signed rule fixes','the signed rules together fix'));
   else if(i===steps.length-1)assert.ok(s.note.endsWith(': The generators uniquely specify this pure stabilizer state.'));
   assert.ok(s.rows!.slice(0,n).every(r=>r.value===(small?'Signed expectation: 1.000000':'+1 (rule)')));
   assert.deepEqual(s.rows!.slice(n),[{label:'Independent generators',value:String(n)},{label:'Dense amplitudes',value:amplitudes[n]}]);
  }
 }
 assert.deepEqual(guess,{question:'Three qubits start as |0⟩|0⟩|0⟩, so one rule is +ZII. The lab makes a GHZ state with H on q0, CNOT from q0 to q1 and CNOT from q1 to q2. What has the rule +ZII turned into at the end?',choices:['+ZII','+XII','+XXX'],answer:2,why:'H turns the Z on q0 into X. Each CNOT then copies the X from its control to its target. In the lab, set “State” to GHZ and “Qubits” to 3, and follow the first rule to the last step.'});
});
test('signed rules under every one- and two-qubit gate of the lab: signs multiply, the wires stay in place, bad input is refused',()=>{
 // By hand: S sends X to Y and Y to −X; H sends Y to −Y; CNOT sends XZ to −YY and YY to −XZ (control first).
 const cases:[number,string,g.Op,number,string][]=[[1,'IX',g.gate('S',1),1,'IY'],[-1,'IY',g.gate('S',1),1,'IX'],[1,'YI',g.gate('H'),-1,'YI'],[-1,'YZ',g.gate('H'),1,'YZ'],[1,'XZ',g.cx(0,1),-1,'YY'],[-1,'YY',g.cx(0,1),1,'XZ'],[1,'XII',g.cx(0,2),1,'XIX'],[1,'IIZ',g.cx(0,2),1,'ZIZ'],[1,'ZIX',g.cx(2,0),-1,'YIY'],[1,'XYZ',g.gate('X',1),-1,'XYZ']];
 for(const [sign,p,o,s2,p2] of cases)assert.deepEqual(conjugate({sign,p},o),{sign:s2,p:p2},p+' '+o.name);
 const bad=(s:{sign:number,p:string},o:g.Op)=>assert.throws(()=>conjugate(s,o),/^Error: Invalid signed Pauli or gate\.$/);
 bad({sign:1,p:''},g.gate('H'));bad({sign:1,p:'A'},g.gate('H'));bad({sign:2,p:'X'},g.gate('H'));
 bad({sign:1,p:'XX'},{...g.cx(0,1),wires:[0,0]});bad({sign:1,p:'XX'},{...g.gate('H'),wires:[-1]});bad({sign:1,p:'XX'},{...g.gate('H'),wires:[.5]});bad({sign:1,p:'XX'},{...g.gate('H'),wires:[2]});
 bad({sign:1,p:'XXX'},g.ccx(0,1,2));bad({sign:1,p:'XX'},{...g.cx(0,1),matrix:q.H});bad({sign:1,p:'X'},{...g.gate('H'),matrix:[[q.c(1),q.c(0)],[q.c(0)]]});
 bad({sign:1,p:'X'},{...g.gate('H'),matrix:[[q.c(NaN),q.c(0)],[q.c(0),q.c(1)]]});bad({sign:1,p:'X'},{...g.gate('H'),matrix:[[q.c(1,Infinity),q.c(0)],[q.c(0),q.c(1)]]});
 assert.throws(()=>conjugate({sign:1,p:'IZ'},{...g.cx(0,1),matrix:g.control(q.S)}),/^Error: Not a Clifford gate\.$/);
 assert.throws(()=>conjugate({sign:1,p:'Z'},{...g.gate('H'),matrix:[[q.c(1),q.c(1)],[q.c(0),q.c(1)]]}),/^Error: Expected a unitary gate\.$/);
 for(const n of [0,-1,1.5,NaN,Infinity])assert.throws(()=>zeroGenerators(n),/^Error: Qubit count must be a positive integer\.$/);
 assert.deepEqual(zeroGenerators(1),[{sign:1,p:'Z'}]);
 for(const [n,m] of [[0,'GHZ'],[1.5,'GHZ'],[1,'Signed example'],[3,'ghz']] as const)assert.throws(()=>prep(n,m),/^Error: Unsupported preparation or qubit count\.$/);
 // Clifford gates that the lab does not use: Y, S†, controlled Z and SWAP.
 assert.deepEqual([conjugate({sign:1,p:'X'},g.gate('Y')),conjugate({sign:1,p:'X'},g.gate('S†')),conjugate({sign:1,p:'XY'},{...g.cx(0,1),matrix:g.control(q.Z)}),conjugate({sign:-1,p:'XYI'},g.swap(0,2))],[{sign:-1,p:'X'},{sign:-1,p:'Y'},{sign:-1,p:'YX'},{sign:-1,p:'IYX'}]);
 assert.deepEqual(prep(1,'GHZ').map(o=>o.name),['H']);assert.equal(prep(2,'Signed example').length,3);
});
