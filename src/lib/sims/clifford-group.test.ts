import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { conjugate } from './clifford-group.ts';
import { presets } from './clifford-t.ts';

import { checkLabs,matrix } from './gate-lab-checks.ts';
await checkLabs(['clifford-group']);
test('Clifford conjugation maps to signed Paulis; T does not preserve X or Y',()=>{
 assert.equal(conjugate('H','YI'),'−YI');assert.equal(conjugate('S','XI'),'YI');assert.equal(conjugate('CNOT','XI'),'XX');assert.equal(conjugate('CNOT','IZ'),'ZZ');
 assert.equal(conjugate('T','XI'),'Not a signed Pauli string');assert.equal(conjugate('T','ZI'),'ZI');
 for(const [key,s] of Object.entries({'T² = S':q.S,'T⁴ = Z':q.Z,'T⁸ = I':q.I,'T then T†':q.I}))matrix(g.fullMatrix(1,presets[key].map(x=>g.gate(x))),s);
});

test('Bell preparation creates entanglement while preserving the signed Pauli group',async()=>{const {lab}=await import('./clifford-group.ts');const steps=lab.run({g:'Bell preparation',p:'ZI'});assert.equal(steps[2].rows![0].value,'1');for(const [i,a] of steps[2].state!.entries())assert.ok(q.abs(q.sub(a,q.c(i===0||i===3?Math.SQRT1_2:0)))<1e-9);assert.equal(conjugate('Bell preparation','ZI'),'XX');assert.equal(conjugate('Bell preparation','IZ'),'ZZ');});

test('conjugating XI by T produces the actual non-Pauli matrix, not just a label',async()=>{const {conjugatedMatrix}=await import('./clifford-group.ts');const x=q.kron(q.X,q.I),y=q.kron(q.Y,q.I);matrix(conjugatedMatrix('T','XI'),x.map((r,i)=>r.map((z,j)=>q.scale(q.add(z,y[i][j]),Math.SQRT1_2))));});

test('T maps only X and Y on the first wire outside signed Paulis; all other Clifford examples preserve every signed string',async()=>{
 const {strings}=await import('./clifford-group.ts');
 const H:Record<string,string>={I:'I',X:'Z',Y:'−Y',Z:'X'},S:Record<string,string>={I:'I',X:'Y',Y:'−X',Z:'Z'};
 for(const p of strings){
  for(const [name,table] of [['H',H],['S',S]] as const)assert.equal(conjugate(name,p),table[p[0]]+p[1]);
  assert.equal(conjugate('T',p),'XY'.includes(p[0])?'Not a signed Pauli string':p);
  for(const name of ['CNOT','Bell preparation'])assert.ok(strings.includes(conjugate(name,p).replace('−','')));
 }
});

test('every setting: all 16 images with signs, the matrix, the concurrence and the texts, from tables by hand',async()=>{
 const {lab}=await import('./clifford-group.ts');
 const order='II IX IY IZ XI XX XY XZ YI YX YY YZ ZI ZX ZY ZZ'.split(' '),no='Not a signed Pauli string';
 const images:Record<string,string[]>={
  H:'II IX IY IZ ZI ZX ZY ZZ −YI −YX −YY −YZ XI XX XY XZ'.split(' '),
  S:'II IX IY IZ YI YX YY YZ −XI −XX −XY −XZ ZI ZX ZY ZZ'.split(' '),
  CNOT:'II IX ZY ZZ XX XI YZ −YY YX YI −XZ XY ZI ZX IY IZ'.split(' '),
  T:['II','IX','IY','IZ',...Array(8).fill(no),'ZI','ZX','ZY','ZZ']};
 // H first, then CNOT.
 images['Bell preparation']=images.H.map(x=>{const y=images.CNOT[order.indexOf(x.replace('−',''))],minus=x.startsWith('−')!==y.startsWith('−');return (minus?'−':'')+y.replace('−','');});
 const letters:Record<string,string[][]>={I:[['1','0'],['0','1']],X:[['0','1'],['1','0']],Y:[['0','-1i'],['1i','0']],Z:[['1','0'],['0','-1']]};
 const k=(x:string)=>['1','1i','-1','-1i'].indexOf(x);
 const text=(s:string)=>{const [a,b]=s.replace('−','');return [0,1,2,3].map(r=>[0,1,2,3].map(c=>{const u=letters[a][r>>1][c>>1],v=letters[b][r&1][c&1];return u==='0'||v==='0'?'0':['1','1i','-1','-1i'][(k(u)+k(v)+(s.startsWith('−')?2:0))%4];}).join('  '));};
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' ')]),[['g','Conjugate by','Bell preparation H S CNOT T'],['start','Start q0','0 +'],['p','Pauli input','XI IX IY IZ XX XY XZ YI YX YY YZ ZI ZX ZY ZZ']]);
 for(const [name,want] of Object.entries(images))for(const start of ['0','+'])for(const p of order.slice(1)){
  const steps=lab.run({g:name,start,p}),n=name==='Bell preparation'?2:1,[state,one,all]=steps.slice(n);
  assert.equal(steps.length,n+3);
  assert.deepEqual(steps.slice(1,n+1).map(s=>s.title),({'Bell preparation':['H on q0','CNOT on q0, q1'],CNOT:['CNOT on q0, q1']} as Record<string,string[]>)[name]??[name+' on q0']);
  assert.ok(state.note.endsWith(': '+(name==='T'?'T is outside the Clifford group. Choose X or Y on q0 to see the failed Pauli mapping.':'A Clifford circuit may create entanglement.')));
  // Only |+⟩|0⟩ into CNOT, or |0⟩|0⟩ into H then CNOT, gives a Bell pair.
  assert.deepEqual(state.rows,[{label:'Entanglement (concurrence, 0 to 1)',value:(name==='CNOT'&&start==='+')||(name==='Bell preparation'&&start==='0')?'1':'0'}]);
  assert.equal(one.title,'Conjugation U P U†');assert.equal(one.note,'U is the circuit chosen in “Conjugate by” and P is the “Pauli input”. The matrices are multiplied and the result is compared with every signed Pauli string.');
  const image=want[order.indexOf(p)];
  assert.deepEqual(one.rows!.slice(0,2),[{label:'Input',value:p},{label:'Output',value:image}]);
  if(image!==no)assert.deepEqual(one.rows!.slice(2),text(image).map((value,i)=>({label:'Matrix row '+i,value})));
  assert.equal(all.title,'Check every two-qubit Pauli');assert.equal(all.note,'A Clifford maps every Pauli to a signed Pauli; T on q0 fails for X or Y on q0.');
  assert.deepEqual(all.rows,order.map((label,i)=>({label,value:want[i]})));
 }
});
test('Guess, every word',async()=>{
 const {guess}=await import('./clifford-group.ts');
 assert.deepEqual(guess,{question:'Bell preparation is H on q0, then CNOT from q0 to q1. What does conjugation by it map ZI to?',choices:['XI','ZZ','XX'],answer:2,why:'H turns the Z on q0 into X. CNOT then spreads that X to both wires. In the lab, set “Conjugate by” to Bell preparation and “Pauli input” to ZI, and go to step 4.'});
});
