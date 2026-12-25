import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { cartan,generalOps,canonicalCX } from './two-qubit-synthesis.ts';

import { checkLabs,state,matrix,phase } from './gate-lab-checks.ts';
const {last}=await checkLabs(['two-qubit-synthesis']);
test('two-qubit Cartan canonical SWAP and ZZ match exact decompositions',()=>{
 matrix(cartan(Math.PI/4,Math.PI/4,Math.PI/4),phase(g.SWAP,-Math.PI/4));
 matrix(cartan(0,0,.23),g.fullMatrix(2,[g.cx(0,1),g.rotation('Z',.46*180/Math.PI,1),g.cx(0,1)]));
});
test('general three-CNOT form matches independent commuting Pauli exponentials',()=>{const r=q.rng(239);for(let i=0;i<40;i++){const a=r()*3-1.5,b=r()*3-1.5,c=r()*3-1.5;const ops=generalOps(a,b,c);assert.equal(ops.filter(o=>o.name==='CNOT').length,3);matrix(phase(g.fullMatrix(2,ops),-Math.PI/4),cartan(a,b,c));}});
test('canonical CNOT and local tensor target on arbitrary product inputs',()=>{matrix(canonicalCX(),g.control(q.X));for(const a of g.kets)for(const b of g.kets){state(last('two-qubit-synthesis',{family:'Local only (0 CNOTs)',start:a,b}).state!,q.tensor(q.matVec(q.H,g.ket(a)),q.matVec(q.T,g.ket(b))));}});

test('all displayed Cartan coefficient triples and product inputs agree with independent Bell-spectrum formula',()=>{
 const bell=[[1,0,0,1],[1,0,0,-1],[0,1,1,0],[0,1,-1,0]];
 const eig=[[1,-1,1],[-1,1,1],[1,1,-1],[-1,-1,-1]];
 const k:Record<string,q.State>={'0':[{re:1,im:0},{re:0,im:0}],'1':[{re:0,im:0},{re:1,im:0}],'+':[{re:Math.SQRT1_2,im:0},{re:Math.SQRT1_2,im:0}],'+i':[{re:Math.SQRT1_2,im:0},{re:0,im:Math.SQRT1_2}]};
 for(const a of [25,0,45])for(const b of [15,0,45])for(const c of [5,0,45])for(const x of Object.keys(k))for(const y of ['0','1','+']){
  const input=q.tensor(k[x],k[y]); const expected=Array.from({length:4},(_,j)=>bell.reduce((sum,v,i)=>{
   const angle=(45-a*eig[i][0]-b*eig[i][1]-c*eig[i][2])*Math.PI/180;
   const overlap=input.reduce((z,t,r)=>q.add(z,q.scale(t,v[r]/2)),q.c(0));
   return q.add(sum,q.scale(q.mul(overlap,q.c(Math.cos(angle),Math.sin(angle))),v[j]));
  },q.c(0)));
  state(last('two-qubit-synthesis',{family:'General (a,b,c)',a:String(a),beta:String(b),c:String(c),start:x,b:y}).state!,expected);
 }
});

// Fewest CNOTs, worked out apart from the lab: 0 or 1 from the number and sizes of the product terms, 2 or 3 from
// whether tr(MᵀM) is real in the magic basis (determinant 1). Order: a = 25, 0, 45; inside it b = 15, 0, 45; inside it c = 5, 0, 45.
const least='323 222 323 222 201 212 323 212 323'.replaceAll(' ','');
test('every family and angle: gates, notes, rows and menus, every word',async()=>{
 const {lab,guess,fewest}=await import('./two-qubit-synthesis.ts');
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['family','Interaction example','General (a,b,c) | SWAP (3 CNOTs) | ZZ rotation (2 CNOTs) | CNOT (1 CNOT) | Local only (0 CNOTs)'],['a','General a (degrees)','25 | 0 | 45'],['beta','General b (degrees)','15 | 0 | 45'],['c','General c (degrees)','5 | 0 | 45'],['start','Start q0','0 | 1 | + | +i'],['b','Start q1','1 | 0 | +']]);
 for(const c of lab.controls.slice(1,4)){assert.equal(c.active!({family:'General (a,b,c)'}),true);assert.equal(c.active!({family:'SWAP (3 CNOTs)'}),false);}
 const short='This circuit always uses three CNOTs. With these angles the target needs fewer; the rows below give both counts.';
 const full='The circuit equals the target up to the phase below. Local gates before and after it need no further CNOTs.';
 const check=(v:Record<string,string>,titles:string[],cnots:string,few:string,phase:string,note:string)=>{
  const steps=lab.run({start:'0',b:'1',...v}),end=steps.at(-1)!;
  assert.deepEqual(steps.slice(1).map(s=>s.title),titles);assert.ok(end.note.endsWith(': '+note),end.note);
  assert.deepEqual(end.rows!.slice(0,3),[{label:'CNOT count',value:cnots},{label:'Fewest CNOTs possible for this target',value:few},{label:'Global phase applied to circuit',value:phase}]);
  assert.equal(end.rows![3].label,'Matrix gap between target and circuit, after that phase');assert.ok(Number(end.rows![3].value)<1e-15);assert.equal(end.rows!.length,4);
  return Number(end.rows![3].value);
 };
 let i=0;
 for(const a of ['25','0','45'])for(const beta of ['15','0','45'])for(const c of ['5','0','45']){
  const few=least[i++];
  const gap=check({family:'General (a,b,c)',a,beta,c},['RZ(90°) on q1','CNOT on q1, q0',`RZ(${2*+c-90}°) on q0`,`RY(${2*+a-90}°) on q1`,'CNOT on q0, q1',`RY(${90-2*+beta}°) on q1`,'CNOT on q1, q0','RZ(-90°) on q0'],'3',few,'exp(−iπ/4)',few==='3'?full:short);
  // Two separate calculations: their rounding differs, so the gap is tiny but not computed from one matrix twice.
  if(i===1)assert.ok(gap>0);
 }
 const old={a:'0',beta:'0',c:'0'};
 check({family:'SWAP (3 CNOTs)',...old},['CNOT on q0, q1','CNOT on q1, q0','CNOT on q0, q1'],'3','3','exp(−iπ/4)',full);
 check({family:'ZZ rotation (2 CNOTs)',...old},['CNOT on q0, q1','RZ(60°) on q1','CNOT on q0, q1'],'2','2','1',full);
 check({family:'CNOT (1 CNOT)',...old},['CNOT on q0, q1'],'1','1','1',full);
 check({family:'Local only (0 CNOTs)',...old},['H on q0','T on q1'],'0','0','1',full);
 // Outside the menu: 90° steps are local, and 135° counts like 45°.
 assert.deepEqual([[90,-90,180],[90,0,135],[-45,0,0],[30,0,0],[30,90,45],[-15,45,60]].map(x=>fewest(...x)),[0,1,1,2,2,3]);
 assert.deepEqual(guess,{question:'Take the interaction with a = 25°, b = 15° and c = 0°. What is the smallest number of CNOTs that can build it, with free one-qubit gates?',choices:['1','2','3'],answer:1,why:'One angle is zero, so two CNOTs are enough. One is not: for one, two of the angles must be zero and the third 45° (or these plus multiples of 90°). In the lab, keep “General (a,b,c)”, set “General c (degrees)” to 0, go to the last step and read “Fewest CNOTs possible for this target”.'});
});
test('the four fixed examples give the right state for every start',()=>{
 for(const [family,m] of [['SWAP (3 CNOTs)',g.SWAP],['ZZ rotation (2 CNOTs)',cartan(0,0,Math.PI/6)],['CNOT (1 CNOT)',g.control(q.X)]] as const)
  for(const a of ['0','1','+','+i'])for(const b of ['1','0','+'])state(last('two-qubit-synthesis',{family,start:a,b}).state!,q.matVec(m,q.tensor(g.ket(a),g.ket(b))));
});
