import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { guess } from './circuits.ts';

import { checkLabs,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['cnot', 'circuits']);
test('CNOT creates a Bell pair and the order of a circuit matters',()=>{
 const bell=[q.c(Math.SQRT1_2),q.c(0),q.c(0),q.c(Math.SQRT1_2)];
 state(run('cnot')[1].state!,bell);state(last('circuits').state!,bell);
 state(last('circuits',{order:'CNOT then H'}).state!,g.product('+','0'));
});
test('whole circuit readout uses independent product in reverse order',()=>{const target=q.matMul(g.control(q.X),q.kron(q.H,q.I));const rows=last('circuits').rows!.filter(r=>r.label.startsWith('Whole circuit'));assert.deepEqual(rows.map(r=>r.value),g.matrixRows(target).map(r=>r.value));});

test('all offered circuit products match their explicit matrix equations',()=>{const cx=g.control(q.X),h=q.kron(q.H,q.I),rz=q.kron(q.RZ(Math.PI/2),q.I);for(const [order,target] of [['H then CNOT',q.matMul(cx,h)],['CNOT then H',q.matMul(h,cx)],['H then RZ then CNOT',q.matMul(cx,q.matMul(rz,h))]] as const){const rows=last('circuits',{order}).rows!.filter(r=>r.label.startsWith('Whole circuit'));assert.deepEqual(rows.map(r=>r.value),g.matrixRows(target).map(r=>r.value));for(const input of g.bits(2))state(last('circuits',{order,start:input}).state!,q.matVec(target,g.bstate(input)));}});

test('circuit endpoints have separately derived amplitudes and Guess answer',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(const order of ['H then CNOT','CNOT then H','H then RZ then CNOT']){
  const expected=Array.from({length:4},()=>q.c(0));
  for(let j=0;j<2;j++){
   const sign=a&&j?-1:1, index=2*j+(order==='CNOT then H'?(a^b):(b^j));
   expected[index]=order==='H then RZ then CNOT'?q.c(sign/2,sign*(2*j-1)/2):q.c(sign*Math.SQRT1_2);
  }
  const result=last('circuits',{start:String(a)+String(b),order}).state!;
  state(result,expected);
  result.forEach((z,i)=>{if(expected[i].re===0&&expected[i].im===0)assert.equal(q.abs2(z),0);});
 }
 assert.equal(guess.choices[guess.answer],'01 or 11');
});

import { lab } from './circuits.ts';
test('circuits lab texts, whole-circuit numbers and Guess, every word',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.value)]),[['Input bits',['00','01','10','11']],['Circuit',['H then CNOT','CNOT then H','H then RZ then CNOT']]]);
 const end=' this is the output before measuring. The columns of the whole-circuit matrix are for the starts 00, 01, 10 and 11.';
 const r='0.707107',m='0.5 − 0.5i',p='0.5 + 0.5i',n='-0.5 − 0.5i';
 for(const [order,after,rows] of [
  ['H then CNOT','CNOT',[[r,0,r,0],[0,r,0,r],[0,r,0,'-'+r],[r,0,'-'+r,0]]],
  ['CNOT then H','H',[[r,0,0,r],[0,r,r,0],[r,0,0,'-'+r],[0,r,'-'+r,0]]],
  ['H then RZ then CNOT','CNOT',[[m,0,m,0],[0,m,0,m],[0,p,0,n],[p,0,n,0]]],
 ] as const){
  const s=last('circuits',{order});
  assert.equal(s.note,'Started as |00⟩, after '+after+':'+end);
  assert.deepEqual(s.rows!.slice(-4),rows.map((x,i)=>({label:'Whole circuit, row |'+['00','01','10','11'][i]+'⟩',value:x.join('  ')})));
 }
 assert.deepEqual(guess,{question:'Start with 10. Apply CNOT, then H on the first qubit. Which results can a measurement give?',choices:['00 or 11','01 or 11','10 or 11'],answer:1,
  why:'CNOT turns 10 into 11. H then gives the first qubit equal chances of 0 and 1, and the second qubit stays 1. In the lab, set Input bits to 10 and Circuit to CNOT then H, and go to step 3.'});
 // By hand: 10 goes to 11, and H on the first 1 gives (|01⟩ − |11⟩)/√2.
 state(last('circuits',{start:'10',order:'CNOT then H'}).state!,[q.c(0),q.c(Math.SQRT1_2),q.c(0),q.c(-Math.SQRT1_2)]);
});
