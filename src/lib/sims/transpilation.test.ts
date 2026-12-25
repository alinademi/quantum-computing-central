import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,value } from './gate-lab-checks.ts';
const {labs,last}=await checkLabs(['transpilation']);

test('placing interacting logical qubits next to each other avoids swaps and preserves their logical operation',()=>{
 const straight=last('transpilation',{placement:'q0 q1 q2'}),near=last('transpilation',{placement:'q0 q2 q1'});
 assert.equal(value(straight,'Inserted SWAPs'),2);
 assert.equal(value(near,'Inserted SWAPs'),0);
 assert.equal(value(near,'Native operations'),10);
 assert.equal(value(last('transpilation',{placement:'q0 q2 q1',opt:'No'}),'Native operations'),24);
});

test('routed lab identifies physical sites and tracks each SWAP without changing the logical output',()=>{
 for(const placement of ['q0 q1 q2','q0 q2 q1']){
  const steps=labs.transpilation.run({...g.defaults(labs.transpilation),placement,start:'0'});
  const routed=steps.filter(s=>s.state);
  const near=placement==='q0 q2 q1';
  const expected=q.basis(3,0).map((_,i)=>q.c(i===0||i===(near?6:5)?Math.SQRT1_2:0));
  const actual=routed.at(-1)!.state!;
  actual.forEach((a,i)=>assert.ok(q.abs(q.sub(a,expected[i]))<1e-10));
  assert.match(routed[0].note,/physical sites/);
  const firstCX=routed.find(s=>s.title.startsWith('CNOT'))!;
  assert.equal(firstCX.title,near?'CNOT on site 0, site 1':'CNOT on site 1, site 2');
  assert.equal(firstCX.rows!.find(r=>r.label==='Site 1 currently holds')!.value,near?'Logical q2':'Logical q0');
 }
});

test('all layouts, opt flags and inputs: independent resource table, basis signs, and schedule legality',async()=>{
 const {lab,guess}=await import('./transpilation.ts');
 for(const [placement,opt,routed,swaps,cnots,native,depth] of [
  ['q0 q1 q2','Yes',4,2,7,52,31],['q0 q1 q2','No',6,2,9,66,42],
  ['q0 q2 q1','Yes',2,0,1,10,7],['q0 q2 q1','No',4,0,3,24,21]
 ] as const)for(const start of ['0','1','+']){
  const steps=lab.run({placement,opt,start}),summary=steps.at(-1)!;
  for(const [label,n] of [['Original logical gates',4],['Inserted SWAPs',swaps],['Routed gates',routed],['CNOTs after SWAP decomposition',cnots],['Native operations',native],['Native depth',depth]] as const)assert.equal(value(summary,label),n);
  // Both circuits are exact, so a computed remainder is named as rounding and never printed as a number.
  assert.deepEqual(summary.rows!.slice(-2).map(r=>r.label),['Largest matrix difference after routing','Largest matrix difference after translation, apart from the global phase']);
  for(const r of summary.rows!.slice(-2))assert.match(r.value,/^0(, apart from computer rounding below 10⁻¹²)?$/);
  // The rounded native products leave a remainder, so a plain 0 there means that nothing was compared.
  assert.equal(summary.rows!.at(-1)!.value,'0, apart from computer rounding below 10⁻¹²');
  const actual=steps.filter(s=>s.state).at(-1)!.state!,index=placement==='q0 q1 q2'?5:6;
  actual.forEach((a,i)=>{const expected=start==='+'?(i===0?1:0):i===0?Math.SQRT1_2:i===index?(start==='1'?-Math.SQRT1_2:Math.SQRT1_2):0;assert.ok(Math.hypot(a.re-expected,a.im)<1e-10);if(expected===0)assert.equal(q.abs2(a),0);});
  const translated=steps.find(s=>s.title==='Translate')!.rows!;
  assert.equal(translated.length,native);
  const previous=[0,0,0];
  for(const item of translated){const m=item.value.match(/ on ([0-2](?:, [0-2])?); layer (\d+)$/)!;assert.ok(m);const wires=m[1].split(', ').map(Number),layer=Number(m[2]);assert.ok(wires.length===1||Math.abs(wires[0]-wires[1])===1);for(const w of wires){assert.ok(layer>previous[w]);previous[w]=layer;}}
  assert.equal(Math.max(...previous),depth);
 }
 // Two SWAPs of three CNOTs and the CNOT itself.
 assert.deepEqual(guess.choices,['3','5','7']);
 assert.equal(Number(guess.choices[guess.answer]),2*3+1);
 assert.equal(guess.question,'One CNOT joins q0 and q2, but q1 sits between them. The lab routes it and puts all qubits back. How many CNOTs does that take in all, if every SWAP is written as CNOTs?');
 assert.equal(guess.why,'Set Cancel adjacent pairs? to Yes and Initial placement to q0 q1 q2, then go to the last step: 7. Two SWAPs of three CNOTs each, and the CNOT itself.');
});

test('lab texts for all settings: program, placement, sites, routing and the closing note',async()=>{
 const {lab}=await import('./transpilation.ts');
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join('|')]),[['opt','Cancel adjacent pairs?','Yes|No'],['start','Input q0','0|1|+'],['placement','Initial placement','q0 q1 q2|q0 q2 q1']]);
 const program=['H on 0','CNOT on 0, 2','CNOT on 1, 2','CNOT on 1, 2'],listed=(a:string[])=>a.map((v,i)=>['Gate '+(i+1),v]);
 const rows=(s:g.Step)=>s.rows!.map(r=>[r.label,r.value]);
 for(const opt of ['Yes','No'])for(const start of ['0','1','+'])for(const near of [false,true]){
  const s=lab.run({opt,start,placement:near?'q0 q2 q1':'q0 q1 q2'});
  assert.deepEqual([s[0].title,s[0].note,rows(s[0])],['Logical circuit','Input program; distant wires may interact.',listed(program)]);
  assert.deepEqual([s[1].title,s[1].note,rows(s[1])],['Optimize','Cancel identical adjacent CNOTs if requested.',[['Canceled logical gates',opt==='Yes'?'2':'0'],...listed(opt==='Yes'?program.slice(0,2):program)]]);
  assert.deepEqual([s[2].title,s[2].note,rows(s[2])],['Place logical qubits','Choose the initial map to physical sites before inserting any routing gates.',(near?[0,2,1]:[0,1,2]).map((x,i)=>['Logical q'+i,'Site '+x])]);
  const extra=near?'CNOT on site 2, site 1':'CNOT on site 1, site 2',routed=s.filter(x=>x.state);
  const titles=['Start state','H on site 0',...(near?['CNOT on site 0, site 1']:['SWAP on site 0, site 1','CNOT on site 1, site 2','SWAP on site 0, site 1']),...(opt==='No'?[extra,extra]:[])];
  assert.deepEqual(routed.map(x=>x.title),titles);
  const home=near?[0,2,1]:[0,1,2];
  routed.forEach((x,i)=>{
   const away=!near&&(i===2||i===3);
   assert.deepEqual(rows(x).slice(-3),(away?[1,0,2]:home).map((q,k)=>['Site '+k+' currently holds','Logical q'+q]));
   assert.ok(x.note.endsWith(' Diagram labels q0, q1, q2 denote physical sites here, not logical qubits.'));
  });
  assert.equal(routed[0].start,'physical sites |'+start+'⟩ |0⟩ |0⟩; '+home.map((q,k)=>'site '+k+' holds logical q'+q).join('; '));
  assert.ok(routed.at(-1)!.note.includes(!near&&opt==='Yes'?': SWAPs restore the chosen layout. ':': Routing is complete in the chosen layout. '));
  const [translate,check]=s.slice(-2);
  assert.deepEqual([translate.title,translate.note],['Translate','The listed wire numbers now denote physical sites. Expand SWAPs into CNOTs, then translate into the example RZ, SX, CZ basis.']);
  assert.deepEqual([check.title,check.note],['Schedule and verify','Count ideal layers on disjoint wires. The global phase of the native decomposition is accounted for.']);
  // Rebuild the listed native gates and compare with the program on the chosen sites.
  const ops=translate.rows!.map((r,i)=>{
   assert.equal(r.label,'Gate '+(i+1));
   const m=r.value.match(/^(RZ\(90°\)|SX|CZ) on (\d)(?:, (\d))?; layer \d+$/)!;
   return m[1]==='CZ'?g.op('CZ',g.control(q.Z),+m[2],+m[3]):m[1]==='SX'?g.gate('SX',+m[2]):g.rotation('Z',90,+m[2]);
  });
  const want=g.fullMatrix(3,[g.gate('H',home.indexOf(0)),g.cx(home.indexOf(0),home.indexOf(2)),g.cx(home.indexOf(1),home.indexOf(2)),g.cx(home.indexOf(1),home.indexOf(2))]);
  const got=g.fullMatrix(3,ops),turn=q.mul(want[0][0],q.conj(got[0][0]));
  const unit=q.scale(turn,1/q.abs(turn));
  assert.ok(g.matrixGap(want,got.map(r=>r.map(x=>q.mul(unit,x))))<1e-12);
 }
});

test('the four-CNOT route between the ends of the line, and a SWAP as three CNOTs',()=>{
 assert.equal(g.matrixGap(g.fullMatrix(3,[g.cx(0,1),g.cx(1,2),g.cx(0,1),g.cx(1,2)]),g.fullMatrix(3,[g.cx(0,2)])),0);
 assert.equal(g.matrixGap(g.fullMatrix(2,[g.cx(0,1),g.cx(1,0),g.cx(0,1)]),g.SWAP),0);
});
