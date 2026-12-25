import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { conjugate } from './clifford-group.ts';
import { presets,mergedTCount } from './clifford-t.ts';
import { shownRow } from './gate-lab-text.ts';

import { checkLabs,close,matrix,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['clifford-t']);
test('Clifford conjugation maps to signed Paulis; T does not preserve X or Y',()=>{
 assert.equal(conjugate('H','YI'),'−YI');assert.equal(conjugate('S','XI'),'YI');assert.equal(conjugate('CNOT','XI'),'XX');assert.equal(conjugate('CNOT','IZ'),'ZZ');
 assert.equal(conjugate('T','XI'),'Not a signed Pauli string');assert.equal(conjugate('T','ZI'),'ZI');
 for(const [key,s] of Object.entries({'T² = S':q.S,'T⁴ = Z':q.Z,'T⁸ = I':q.I,'T then T†':q.I}))matrix(g.fullMatrix(1,presets[key].map(x=>g.gate(x))),s);
});
test('adjacent T powers reduce to Clifford or at most one T',()=>{for(const recipe of ['T² = S','T⁴ = Z','T⁸ = I','T then T†'])assert.equal(mergedTCount(presets[recipe]),0);assert.equal(mergedTCount(presets['H T H']),1);});
test('T on plus leaves the six pure stabilizer states but T² returns to one',()=>{for(const [recipe,expected] of [['T','No'],['T² = S','Yes'],['T⁸ = I','Yes']])assert.equal(last('clifford-t',{recipe,start:'+'}).rows!.find(r=>r.label.startsWith('One of the six'))!.value,expected);assert.equal(last('clifford-t',{recipe:'T',start:'0'}).rows!.find(r=>r.label.startsWith('One of the six'))!.value,'Yes');const a=q.matVec(q.T,q.plus());q.bloch(a).forEach((n,i)=>close(n,i<2?Math.SQRT1_2:0));});

test('all menus agree with independently derived closed-form phase powers and HTH; Guess',async()=>{
 const {lab}=await import('./clifford-t.ts');
 type C=readonly [number,number];
 const add=(a:C,b:C):C=>[a[0]+b[0],a[1]+b[1]];
 const scale=(a:C,k:number):C=>[a[0]*k,a[1]*k];
 const mul=(a:C,b:C):C=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
 const r=1/Math.sqrt(2),omega:C=[r,r],a=scale(add([1,0],omega),.5),b=scale(add([1,0],scale(omega,-1)),.5);
 const inputs:Record<string,[C,C]>={'+':[[r,0],[r,0]],'+i':[[r,0],[0,r]],'0':[[1,0],[0,0]],'1':[[0,0],[1,0]]};
 const recipes:Record<string,{factor:C;raw:number;merged:number;hth?:true}>={'T':{factor:omega,raw:1,merged:1},'T² = S':{factor:[0,1],raw:2,merged:0},'T⁴ = Z':{factor:[-1,0],raw:4,merged:0},'T⁸ = I':{factor:[1,0],raw:8,merged:0},'H T H':{factor:omega,raw:1,merged:1,hth:true},'T then T†':{factor:[1,0],raw:2,merged:0}};
 for(const [recipe,k] of Object.entries(recipes))for(const [start,[u,v]] of Object.entries(inputs)){
  const step=lab.run({recipe,start}).at(-1)!;
  const expected=k.hth?[add(mul(a,u),mul(b,v)),add(mul(b,u),mul(a,v))]:[u,mul(k.factor,v)];
  expected.forEach((z,i)=>{close(step.state![i].re,z[0]);close(step.state![i].im,z[1]);if(z[0]===0&&z[1]===0)assert.deepEqual(step.state![i],{re:0,im:0});});
  assert.equal(value(step,'T symbols'),k.raw);assert.equal(value(step,'T count after adjacent merging'),k.merged);
  const stabilizer=k.hth?start==='+':k.merged===0||start==='0'||start==='1';
  assert.equal(step.rows!.find(r=>r.label.startsWith('One of the six'))!.value,stabilizer?'Yes':'No');
 }
});

test('every row of every step, as the page shows it: rounded Bloch numbers marked, no −0',async()=>{
 const {lab}=await import('./clifford-t.ts');
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value).join(', ')]),[['Circuit','T, T² = S, T⁴ = Z, T⁸ = I, H T H, T then T†'],['Input','+, +i, 0, 1']]);
 const h='0.707107',pole:Record<string,string>={'0':'0, 0, 1','1':'0, 0, −1'};
 // T turns by 45° about z: eight places on the equator, |+⟩ at 0 and |+i⟩ at 2.
 const equator=['1, 0, 0','≈ '+h+', ≈ '+h+', 0','0, 1, 0','≈ −'+h+', ≈ '+h+', 0','−1, 0, 0','≈ −'+h+', ≈ −'+h+', 0','0, −1, 0','≈ '+h+', ≈ −'+h+', 0'];
 const turns:Record<string,number[]>={'T':[0,1],'T² = S':[0,1,2],'T⁴ = Z':[0,1,2,3,4],'T⁸ = I':[0,1,2,3,4,5,6,7,8],'T then T†':[0,1,0]};
 // H swaps x and z and flips y; T is the 45° turn about z.
 const hth:Record<string,string[]>={'+':['1, 0, 0','0, 0, 1','0, 0, 1','1, 0, 0'],'0':['0, 0, 1','1, 0, 0',equator[1],'0, ≈ −'+h+', ≈ '+h],'1':['0, 0, −1','−1, 0, 0',equator[5],'0, ≈ '+h+', ≈ −'+h],'+i':['0, 1, 0','0, −1, 0','≈ '+h+', ≈ −'+h+', 0','0, ≈ '+h+', ≈ '+h]};
 const counts:Record<string,string[]>={'T':['1','1','0'],'T² = S':['2','0','0'],'T⁴ = Z':['4','0','0'],'T⁸ = I':['8','0','0'],'H T H':['1','1','2'],'T then T†':['2','0','0']};
 const label='One of the six pure stabilizer states? (within numerical tolerance)';
 for(const recipe of Object.keys(counts))for(const start of ['+','+i','0','1']){
  const steps=lab.run({recipe,start});
  const want=recipe==='H T H'?hth[start]:turns[recipe].map(k=>pole[start]??equator[(k+(start==='+i'?2:0))%8]);
  assert.equal(steps.length,want.length);
  steps.forEach((s,i)=>{
   const rows=s.rows!.filter(r=>!r.label.startsWith('Matrix row')).map(r=>[r.label,shownRow(r.value)]);
   const end=i===steps.length-1?['T symbols','T count after adjacent merging','Other gates'].map((l,j)=>[l,counts[recipe][j]]):[];
   assert.deepEqual(rows,[['Bloch (x, y, z)',want[i]],[label,want[i].includes('≈')?'No':'Yes'],...end],recipe+' '+start+' '+i);
  });
  assert.ok(steps.at(-1)!.note.endsWith(': T changes a Clifford circuit into a potentially non-Clifford one; some repeated T sequences simplify.'));
 }
});
test('merged count: T, T, H, T keeps one T; T† and T cancel only side by side; odd runs keep one',()=>{
 for(const [gates,n] of [['T T H T',1],['T H T†',2],['T†',1],['T† T† T†',1],['T T† H T T',0],['H',0]] as const)assert.equal(mergedTCount(gates.split(' ')),n,gates);
});
test('Guess, every word',async()=>{
 const {guess}=await import('./clifford-t.ts');
 assert.deepEqual(guess,{question:'Start in |+⟩ and apply H, then T, then H. Is the final state one of the six one-qubit stabilizer states?',choices:['Yes','No'],answer:0,why:'H turns |+⟩ into |0⟩. T does not change |0⟩, and the second H gives |+⟩ back. One T does not always leave the six states. In the lab, set “Circuit” to H T H and “Input” to + and go to the last step.'});
});
