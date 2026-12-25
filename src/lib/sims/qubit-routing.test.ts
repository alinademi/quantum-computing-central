import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { route, layoutTrace, placements } from './qubit-routing.ts';

import { checkLabs,state,matrix,all,value } from './gate-lab-checks.ts';
const {last}=await checkLabs(['qubit-routing']);
test('routing restores all logical wires and only uses nearest-neighbor gates',()=>{
 for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const ops=route(a,b);assert.ok(ops.every(o=>Math.abs(o.wires[0]-o.wires[1])===1));assert.equal(ops.length,2*(Math.abs(a-b)-1)+1);matrix(g.fullMatrix(4,ops),g.fullMatrix(4,[g.cx(a,b)]));}
});
test('physical mapping tracks each logical wire and places CNOT endpoints correctly',()=>{for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const r=layoutTrace(a,b);assert.deepEqual(r[0].sites,[0,1,2,3]);assert.deepEqual(r.at(-1)!.sites,[0,1,2,3]);for(const step of r){assert.deepEqual([...step.sites].sort(),[0,1,2,3]);if(step.name==='CNOT')assert.deepEqual(step.wires.map(w=>step.sites[w]),[a,b]);}}});
test('placement makes logical 0→3 adjacent and all routes restore the chosen layout',()=>{for(const sites of Object.values(placements))for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const trace=layoutTrace(a,b,sites);assert.deepEqual(trace[0].sites,sites);assert.deepEqual(trace.at(-1)!.sites,sites);assert.deepEqual(trace.find(x=>x.name==='CNOT')!.wires.map(w=>trace.find(x=>x.name==='CNOT')!.sites[w]),[a,b]);assert.equal(trace.filter(x=>x.name==='SWAP').length,2*(Math.abs(sites.indexOf(a)-sites.indexOf(b))-1));}const v={pair:'0→3',start:'1',q1:'0',q2:'1',q3:'0',layout:'Reordered [1,2,0,3]'};const result=last('qubit-routing',v);assert.equal(value(result,'SWAPs'),0);state(result.state!,q.basis(4,7));assert.equal(value(last('qubit-routing',{...v,layout:'Straight [0,1,2,3]'}),'SWAPs'),4);});

import { lab,guess } from './qubit-routing.ts';
test('all physical permutations and basis columns implement the stated XOR independently',()=>{
 const perms=(a:number[]):number[][]=>a.length?a.flatMap(x=>perms(a.filter(y=>x!==y)).map(p=>[x,...p])):[[]];
 for(const p of perms([0,1,2,3]))for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){
  const trace=layoutTrace(a,b,p);assert.deepEqual(trace.at(-1)!.sites,p);
  const ops=route(p.indexOf(a),p.indexOf(b));
  for(let u=0;u<16;u++){
   const input=u.toString(2).padStart(4,'0').split('').map(Number),out=[...input];out[p.indexOf(b)]^=out[p.indexOf(a)];
   let v=[...input];for(const {wires:[i,j],matrix:m} of ops){const col=2*v[i]+v[j];const k=m.findIndex(r=>Math.abs(r[col].re-1)<1e-12);assert.ok(k>=0);for(let r=0;r<4;r++)assert.deepEqual(m[r][col],q.c(+(r===k)));v[i]=k>>1;v[j]=k&1;}
   assert.deepEqual(v,out);
  }
 }
});
test('invalid physical endpoints and invalid layouts are rejected',()=>{
 for(const [a,b] of [[1,1],[Infinity,0],[-1,2],[0,4],[0,1.5]])assert.throws(()=>route(a,b),/distinct sites/);
 for(const p of [[0,1,2,2],[0,1,2],[0,1,2,4]])assert.throws(()=>layoutTrace(0,2,p),/permutation/);
 assert.throws(()=>lab.run({...g.defaults(lab),layout:'unknown'}),/permutation/);
});
test('all 240 menu combinations have the analytically expected direct logical CNOT output',()=>{
 const menu=lab.controls.reduce<Record<string,string>[]>((r,k)=>r.flatMap(v=>k.options.map(o=>({...v,[k.key]:o.value}))),[{}]);
 assert.equal(menu.length,240);
 for(const v of menu){const p=placements[v.layout],k=[v.start,v.q1,v.q2,v.q3],[a,b]=v.pair.split('→').map(Number),out=Array.from({length:16},()=>q.c(0));
  for(let i=0;i<16;i++){const bits=i.toString(2).padStart(4,'0').split('').map(Number),amp=bits.reduce((value,x,j)=>value*(k[p[j]]==='+'?Math.SQRT1_2:+(Number(k[p[j]])===x)),1);bits[p.indexOf(b)]^=bits[p.indexOf(a)];out[parseInt(bits.join(''),2)]=q.c(amp);}
  state(lab.run(v).at(-1)!.state!,out);
 }
});

test('menus, texts and counts for all 240 settings, and every word of the Guess',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['pair','Logical CNOT','0→3 | 3→0 | 0→2 | 1→2 | 2→0'],['layout','Initial placement','Straight [0,1,2,3] | Reordered [1,2,0,3]'],['start','Logical q0','1 | + | 0'],['q1','Logical q1','0 | 1'],['q2','Logical q2','1 | 0'],['q3','Logical q3','0 | 1']]);
 // SWAPs there and back, by hand: straight 0→3 and 3→0 are three links apart, 0→2 and 2→0 two, 1→2 one. Reordered makes all five neighbors.
 const swaps:Record<string,number>={'0→3':4,'3→0':4,'0→2':2,'2→0':2,'1→2':0};
 for(const [pair,k] of Object.entries(swaps))for(const layout of Object.keys(placements)){
  const n=layout.startsWith('Straight')?k:0;
  for(const start of ['1','+','0'])for(const q1 of ['0','1'])for(const q2 of ['1','0'])for(const q3 of ['0','1']){
   const steps=lab.run({pair,layout,start,q1,q2,q3}),end=steps.at(-1)!;
   assert.equal(steps.length,n+2);
   assert.deepEqual(end.rows,[{label:'SWAPs',value:String(n)},{label:'CNOTs if each SWAP costs 3',value:String(3*n+1)},{label:'Full matrix gap',value:'0'}]);
   assert.ok(end.note.endsWith(': The reverse SWAPs restore the original logical layout.'));
  }
 }
 // Settings an older page did not send fall back to the first menu values.
 assert.deepEqual(lab.run({pair:'0→3',layout:'Straight [0,1,2,3]',start:'1'}),lab.run({pair:'0→3',layout:'Straight [0,1,2,3]',start:'1',q1:'0',q2:'1',q3:'0'}));
 assert.deepEqual(layoutTrace(0,2).map(s=>[s.name,s.wires.join(),s.sites.join()]),[['Start','','0,1,2,3'],['SWAP','0,1','1,0,2,3'],['CNOT','1,2','1,0,2,3'],['SWAP','0,1','0,1,2,3']]);
 assert.deepEqual(guess,{question:'Four qubits stand in order on the line 0–1–2–3. The lab applies a CNOT from q0 to q2 and restores the order. How many CNOTs is that in total, if each SWAP costs three?',choices:['1','4','7'],answer:2,why:'One SWAP brings q0 next to q2, and one SWAP takes it back: six CNOTs, plus the CNOT itself. In the lab, set “Logical CNOT” to 0→2 and “Initial placement” to Straight [0,1,2,3], and read “CNOTs if each SWAP costs 3”.'});
});
test('the four neighbor CNOTs of the bridge on the page equal one CNOT from q0 to q2',()=>{
 matrix(g.fullMatrix(3,[g.cx(1,2),g.cx(0,1),g.cx(1,2),g.cx(0,1)]),g.fullMatrix(3,[g.cx(0,2)]));
});

test('wrong sites and wrong placements are refused with their own message',()=>{
 for(const [a,b] of [[1,1],[NaN,0],[-1,2],[0,4],[0,1.5]])assert.throws(()=>route(a,b),/^Error: Routing requires two distinct sites 0 through 3\.$/);
 for(const p of [[],[0,1,2],[0,1,2,2],[0,1,2,3,3],[0,1,2,4],[0,1,2,-1],[0,1,2,2.5],[0,1,2,3,4]])assert.throws(()=>layoutTrace(0,2,p),/^Error: Placement must be a permutation of 0 through 3\.$/,String(p));
});
