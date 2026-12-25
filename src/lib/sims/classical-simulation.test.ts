import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { storage,mpsSlots,formatBytes } from './classical-simulation.ts';

import { checkLabs,state } from './gate-lab-checks.ts';
const {last}=await checkLabs(['classical-simulation']);
test('dense storage is exact integer arithmetic; 30 qubits needs 16 GiB',()=>assert.equal(storage(30),16n*1024n**3n));
test('open-boundary MPS slot count and example amplitudes',()=>{for(const n of [10,20,30,40,50]){assert.equal(mpsSlots(n,'Product'),2*n);assert.equal(mpsSlots(n,'GHZ'),4+8*(n-2)+4);}state(last('classical-simulation',{shape:'Product'}).state!,Array(16).fill(q.c(.25)));state(last('classical-simulation',{shape:'GHZ'}).state!,Array.from({length:16},(_,i)=>q.c(i===0||i===15?Math.SQRT1_2:0)));});

test('crossed Bell pairs have exponential middle cut rank in fixed order; T product has dimension one',async()=>{const {memory,bondDimension}=await import('./classical-simulation.ts');assert.equal(bondDimension(10,5,'Crossed Bell pairs'),32);assert.equal(mpsSlots(4,'Crossed Bell pairs'),40);assert.equal(memory(50,'T product').bond,1);assert.equal(memory(50,'T product').stabilizer,false);state(last('classical-simulation',{shape:'Crossed Bell pairs'}).state!,Array.from({length:16},(_,i)=>q.c([0,5,10,15].includes(i)?.5:0)));});

test('permuting the Bell pairs from crossed to neighboring reduces their exact bond dimensions',async()=>{const {memory,bondDimension,sampleState}=await import('./classical-simulation.ts');assert.equal(memory(50,'Neighbor Bell pairs').mps,16n*200n);assert.equal(memory(50,'Crossed Bell pairs').generatorBytes,632);for(let k=1;k<50;k++)assert.equal(bondDimension(50,k,'Neighbor Bell pairs'),k%2?2:1);state(sampleState('Neighbor Bell pairs','Z'),Array.from({length:16},(_,i)=>q.c([0,3,12,15].includes(i)?.5:0)));state(sampleState('Product','X'),q.basis(4,0));assert.ok(q.probs(sampleState('T product','X'))[0]<.6);});

test('memory labels retain exact byte counts and use binary units',()=>{
 assert.equal(formatBytes(storage(30)),'16 GiB (17,179,869,184 bytes)');
 assert.equal(formatBytes(storage(50)),'16 PiB (18,014,398,509,481,984 bytes)');
 assert.equal(formatBytes(3200n),'3.125 KiB (3,200 bytes)');
 assert.equal(formatBytes(632n),'632 bytes');
});

test('all memory menus match independent crossing count and reject invalid requests',async()=>{
 const {memory,shapes,bondDimension,sampleState}=await import('./classical-simulation.ts');
 for(const n of [10,20,30,40,50])for(const shape of shapes){
  const pairs=shape==='Crossed Bell pairs'?Array.from({length:n/2},(_,i)=>[i,i+n/2]):shape==='Neighbor Bell pairs'?Array.from({length:n/2},(_,i)=>[2*i,2*i+1]):[];
  const ranks=Array.from({length:n+1},(_,k)=>shape==='GHZ'&&k>0&&k<n?2n:2n**BigInt(pairs.filter(([a,b])=>a<k&&b>=k).length));
  assert.equal(memory(n,shape).mps,Array.from({length:n},(_,k)=>32n*ranks[k]*ranks[k+1]).reduce((a,b)=>a+b,0n));
  assert.equal(memory(n,shape).bond,Number(ranks[n/2]));
 }
 assert.throws(()=>bondDimension(3,1,'Crossed Bell pairs'));assert.throws(()=>bondDimension(4,5,'GHZ'));assert.throws(()=>memory(4,'Unknown'));assert.throws(()=>sampleState('GHZ','Y'));
});

test('sizes in every unit, limits of the domain and the rows of the memory step',async()=>{
 const {bondDimension,memory,sampleState,lab}=await import('./classical-simulation.ts');
 const units=['bytes','KiB','MiB','GiB','TiB','PiB'];
 for(let i=1;i<6;i++){const b=1024n**BigInt(i);assert.equal(formatBytes(b).split(' (')[0],'1 '+units[i]);assert.ok(formatBytes(b-1n).split(' (')[0].endsWith(units[i-1]));}
 assert.equal(formatBytes(44739200n),'42.667 MiB (44,739,200 bytes)');
 assert.equal(storage(1),32n);for(const n of [0,-1,51,1.5,NaN])assert.throws(()=>storage(n),/Use 1–50 qubits/);
 for(const k of [-1,1.5,11,NaN])assert.throws(()=>bondDimension(10,k,'GHZ'),/Invalid cut or paired qubit count/);
 assert.throws(()=>bondDimension(3,1,'Neighbor Bell pairs'),/Invalid cut or paired qubit count/);assert.equal(bondDimension(3,1,'GHZ'),2);
 assert.throws(()=>memory(4,'Unknown'),/Unknown state pattern/);assert.throws(()=>sampleState('GHZ','Y'),/Unknown basis/);
 state(sampleState('Product','Z'),Array(16).fill(q.c(.25)));
 // X basis: GHZ keeps even parity; Z basis: the four crossed strings.
 const p=q.probs(sampleState('GHZ','X'));for(let i=0;i<16;i++)assert.ok(Math.abs(p[i]-([...i.toString(2)].filter(x=>x==='1').length%2?0:.125))<1e-12);
 assert.deepEqual(lab.controls.map(c=>c.label),['Number of qubits','Example on four qubits']);
 const first=(n:string,shape:string)=>lab.run({n,shape})[0];
 assert.deepEqual(first('10','Crossed Bell pairs').rows!.map(r=>r.label+': '+r.value),['Complex amplitudes: 1024','Memory: 16 KiB (16,384 bytes)','If a stabilizer state: generator entries: 200 binary positions + 10 signs (n generators)','Crossed Bell pairs MPS bond dimension: 32','Crossed Bell pairs MPS complex slots (including zeros): 2728']);
 assert.equal(first('20','T product').rows![2].value,'Not a stabilizer state');
 assert.equal(first('10','GHZ').title,'Dense storage');assert.equal(first('10','GHZ').note,'Assuming two 64-bit floats per complex amplitude. This is a calculated memory cost, not a measured machine limit.');
 assert.match(lab.run({n:'10',shape:'GHZ'}).at(-1)!.note,/The four-qubit example uses the same state pattern; memory is calculated for the selected qubit count\.$/);
});
