import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { unitaryError } from './gates.ts';
import { twoLevel,parameterBound } from './decomposition.ts';

import { checkLabs,close,matrix } from './gate-lab-checks.ts';
await checkLabs(['decomposition']);
test('complex Givens decomposition reconstructs arbitrary example matrices with phases',()=>{
 for(let k=0;k<8;k++){const target=g.fullMatrix(2,[g.rotation('Y',23+k*15,0),g.rotation('X',71-k*8,1),g.cx(1,0),g.rotation('Z',17*k,0),g.cx(0,1)]);
  const dec=twoLevel(target);assert.ok(dec.length<=7);for(const f of dec)close(unitaryError(f.matrix),0);matrix(g.fullMatrix(2,dec),target);}
});
test('Givens factors are identity outside two basis states and parameter lower bound grows exponentially',()=>{const u=q.kron(q.H,q.H);for(const f of twoLevel(u).slice(1)){const changed=f.matrix.filter((r,i)=>r.some((z,j)=>q.abs(q.sub(z,q.c(+(i===j))))>1e-10));assert.equal(changed.length,2);}assert.equal(parameterBound(2),1);assert.ok(parameterBound(8)>4000);});

test('elementary synthesis reconstructs full complex matrices using only one-wire gates and CNOTs',async()=>{const {elementary}=await import('./decomposition.ts');for(let k=0;k<10;k++){const u=g.fullMatrix(2,[g.rotation('Y',31+k*17),g.rotation('X',17+k*11,1),g.cx(1,0),g.rotation('Z',77-k*9),g.rotation('Y',43,1),g.cx(0,1)]);const ops=elementary(twoLevel(u));assert.ok(ops.every(o=>o.wires.length===1||o.name.startsWith('CNOT')));matrix(g.fullMatrix(2,ops),u);}matrix(g.fullMatrix(2,elementary(twoLevel(g.SWAP))),g.SWAP);});

test('displayed exact bound and constructive counts retain precision and omit identity gates',async()=>{const {elementary,lab}=await import('./decomposition.ts');const ops=elementary(twoLevel(g.SWAP));assert.ok(ops.every(o=>g.matrixGap(o.matrix,g.eye(o.matrix.length))>1e-12));matrix(g.fullMatrix(2,ops),g.SWAP);const s=lab.run({example:'SWAP',mode:'Elementary gates',a:'0',b:'1'}).at(-1)!;assert.equal(s.rows!.find(r=>r.label==='Almost every 12-qubit unitary needs at least')!.value,'1,118,481 one- or two-qubit gates');assert.equal(s.rows!.find(r=>r.label==='Given target CNOT count')!.value,'3');assert.equal(+s.rows!.find(r=>r.label==='Constructive elementary gate count')!.value,ops.length);});

test('neighboring phase gates on one wire are merged without changing the full matrix',async()=>{
 const {elementary}=await import('./decomposition.ts');
 const u=g.fullMatrix(2,[g.rotation('Z',45,0),g.rotation('Z',90,1),g.cx(0,1),g.rotation('Y',67,1)]);
 const ops=elementary(twoLevel(u));
 assert.ok(ops.every((o,i)=>i===0||!o.name.startsWith('P(')||!ops[i-1].name.startsWith('P(')||o.wires[0]!==ops[i-1].wires[0]));
 matrix(g.fullMatrix(2,ops),u);
});

test('finite-menu certified support preserves nonzero weights and exact final states',async()=>{
 const {lab,elementary}=await import('./decomposition.ts');
 const reference:Record<string,g.Op[]>={'H, CNOT, RZ':[g.gate('H'),g.cx(0,1),g.rotation('Z',45,1)],'Rotations and CNOT':[g.rotation('Y',60),g.rotation('X',90,1),g.cx(0,1),g.rotation('Z',30)],'SWAP':[g.cx(0,1),g.cx(1,0),g.cx(0,1)]};
 for(const [example,target] of Object.entries(reference))for(const mode of ['Elementary gates','Two-level factors'])for(const a of ['0','1','+','+i'])for(const b of ['0','1','+']){
  const steps=lab.run({example,mode,a,b}),factors=twoLevel(g.fullMatrix(2,target));
  const raw=g.sequence(g.product(a,b),mode==='Elementary gates'?elementary(factors):factors);
  for(const [i,s] of steps.entries())for(const [j,z] of s.state!.entries()){
   const p=q.abs2(z);assert.ok(p===0||p>1e-24,'spurious tiny positive');if(p>0)assert.deepEqual(z,raw[i].state![j]);else assert.ok(q.abs(raw[i].state![j])<=1e-12);
  }
  const expected=g.runOps(g.product(a,b),target);
  assert.ok(steps.at(-1)!.state!.every((z,j)=>q.abs(q.sub(z,expected[j]))<1e-10));
 }
 const s=lab.run({example:'H, CNOT, RZ',mode:'Elementary gates',a:'1',b:'+'})[21];
 assert.equal(q.abs2(s.state![0]),0);assert.equal(q.sample(q.probs(s.state!),1,()=>0)[0],0);
 assert.throws(()=>twoLevel(g.eye(2)));assert.throws(()=>twoLevel(Array.from({length:4},()=>Array(4).fill(q.c(0)))));assert.throws(()=>elementary([]));assert.throws(()=>parameterBound(0));
});

// The gate lists were rebuilt from their printed names with separate code (docs/audits/stops/decomposition.md, Lab).
test('every row of the last step, for each target and factor size',async()=>{
 const {lab,guess}=await import('./decomposition.ts');
 assert.deepEqual(lab.controls.map(c=>c.label),['Target unitary','Factor size','Start q0','Start q1']);
 const want={'H, CNOT, RZ':[5,3,1,46,16],'Rotations and CNOT':[6,4,1,58,18],'SWAP':[1,3,3,15,6]};
 for(const [example,[two,given,givenCx,small,cnots]] of Object.entries(want))for(const mode of ['Elementary gates','Two-level factors']){
  const steps=lab.run({example,mode,a:'0',b:'0'}),last=steps.at(-1)!,drawn=last.diagram!.ops;
  assert.deepEqual(last.rows!.map(r=>r.label+': '+r.value),['Two-level factors, besides the diagonal phases: '+two,'Given target gate count: '+given,'Given target CNOT count: '+givenCx,'Constructive elementary gate count: '+small,'Constructive CNOT count: '+cnots,'KAK upper bound on CNOT count: 3',
   'Almost every 2-qubit unitary needs at least: 1 one- or two-qubit gate','Almost every 4-qubit unitary needs at least: 17 one- or two-qubit gates','Almost every 8-qubit unitary needs at least: 4,369 one- or two-qubit gates','Almost every 12-qubit unitary needs at least: 1,118,481 one- or two-qubit gates','Largest error in the rebuilt matrix: 0 up to rounding (below 10⁻¹²)']);
  assert.equal(drawn.length,mode==='Elementary gates'?small:two+1);assert.equal(steps.length,drawn.length+1);
  if(mode==='Elementary gates')assert.equal(drawn.filter(o=>o.name==='CNOT').length,cnots);
  assert.match(last.note,/: This constructive factorization is not an optimizer\. Compare it with the given target circuit, or the three-CNOT upper bound for a different synthesis method\.$/);
 }
 assert.equal(guess.question,'Count free parameters. At least how many one- and two-qubit gates does almost every four-qubit unitary need?');
 assert.deepEqual(guess.choices,['15','17','255']);assert.equal(guess.answer,1);
 assert.equal(guess.why,'Without the global phase there are 4⁴ − 1 = 255 real parameters, and one gate supplies at most 15: 255 ÷ 15 = 17. Move “Step” to the end and read the row “Almost every 4-qubit unitary needs at least”.');
});
test('a rounding gap is not printed as a real one, a real gap keeps its size, long angles are marked as rounded',async()=>{
 const {gapText,lab}=await import('./decomposition.ts');
 assert.deepEqual([0,5.117875e-16,9e-13,1e-12,.03125,1.4142].map(gapText),['0 up to rounding (below 10⁻¹²)','0 up to rounding (below 10⁻¹²)','0 up to rounding (below 10⁻¹²)','≈ 1.00e-12','≈ 3.13e-2','≈ 1.41e+0']);
 const steps=lab.run({example:'Rotations and CNOT',mode:'Elementary gates',a:'0',b:'0'});
 // By hand: the two angles are θ/2 with cos θ = 1/5 and cos θ = −1/4.
 const half=(x:number)=>(Math.acos(x)*90/Math.PI).toFixed(2);
 assert.equal(steps[18].title,'RY(≈ -'+half(1/5)+'°) on q0');assert.equal(steps[28].title,'RY(≈ -'+half(-1/4)+'°) on q1');assert.match(steps[18].note,/after RY\(≈ -39\.23°\): /);
 for(const s of steps){assert.doesNotMatch(s.title+s.note,/\d\.\d{5}/);for(const o of s.diagram!.ops)assert.doesNotMatch(o.name,/\d\.\d{5}/);}
 assert.equal(steps[2].title,'P(90°) on q1');
});
test('unequal diagonal phases, permutations and mixed products rebuild; matrices that are not unitary are refused',async()=>{
 const {elementary}=await import('./decomposition.ts');
 const d=(t:number[])=>t.map((a,i)=>t.map((_,j)=>i===j?q.expi(a):q.c(0)));
 const cases=[g.eye(4),d([.3,1.1,-2,2.9]),d([0,0,0,1]),d([1,0,0,0]),d([0,2,0,0]),g.permutation(4,x=>x^3),g.permutation(4,x=>(x+1)%4)];
 for(let k=0;k<40;k++)cases.push(q.matMul(d([k*.7,k*1.3,-k*.4,k*.9]),g.fullMatrix(2,[g.rotation('Y',k*37),g.rotation('X',k*53,1),g.cx(k%2,1-k%2),g.rotation('Z',k*29,1),g.rotation('Y',k*71,1),g.cx(1-k%2,k%2),g.rotation('X',k*13)])));
 for(const u of cases){const f=twoLevel(u);assert.ok(f.length<=7);matrix(g.fullMatrix(2,f),u);matrix(g.fullMatrix(2,elementary(f)),u);}
 assert.equal(elementary(twoLevel(g.eye(4))).length,0);
 const bad=(m:(i:number,j:number)=>q.C)=>assert.throws(()=>twoLevel(g.eye(4).map((r,i)=>r.map((_,j)=>m(i,j)))),/^Error: Expected a finite 4×4 unitary$/);
 bad(()=>q.c(1e200,-1e200));bad((i,j)=>q.c(+(i===j)*1.001));bad((i,j)=>q.c(+(i===j&&i!==2)));bad((i,j)=>q.c(+(i===j),i?0:NaN));bad((i,j)=>q.c(i===j?Infinity:0));
 const D=g.op('Diagonal phases',g.eye(4),0,1),say=/^Error: Expected diagonal and 4×4 unitary two-level factors$/;
 assert.throws(()=>elementary([g.op('x',g.SWAP,0,1)]),say);assert.throws(()=>elementary([D,g.op('x',g.SWAP,1,0)]),say);assert.throws(()=>elementary([D,g.op('x',g.eye(4).map(r=>r.map(()=>q.c(1e200,1e200))),0,1)]),say);assert.throws(()=>elementary([D,g.gate('X')]),say);
 const E=g.eye(4);for(const m of [[],E.slice(1),E.map(r=>r.slice(1)),[...E,E[0]],E.map(r=>[...r,q.c(0)])]){assert.throws(()=>twoLevel(m),/^Error: Expected a finite 4×4 unitary$/);assert.throws(()=>elementary([D,{...D,matrix:m}]),say);}
 assert.throws(()=>elementary([]),say);
 assert.throws(()=>elementary([D,g.op('x',g.permutation(4,x=>x^3),0,1)]),/expected a two-level factor/);
 assert.equal(elementary([D,D]).length,0);
 for(const n of [0,-1,27,1.5])assert.throws(()=>parameterBound(n),/^Error: Use 1–26 qubits$/);assert.equal(parameterBound(26),Number((4n**26n-1n)/15n));assert.equal(parameterBound(1),.2);
});
