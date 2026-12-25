import test from 'node:test';
import assert from 'node:assert/strict';
import { expect,lab } from './gottesman-knill.ts';
import { evolveGenerators,prep } from './stabilizer-states.ts';
import { defaults,runOps,product } from './gate-lab.ts';
import { pauli } from './pauli-strings.ts';
import { inner,matVec,add,scale,ket0,c,abs2,norm2,sub,rng } from '../quantum.ts';
test('signed expectations and the lab agree for all three cases',()=>{
 const gens=evolveGenerators(2,prep(2,'Signed example'));
 assert.equal(expect(gens,'ZI'),-1); assert.equal(expect(gens,'II'),1);assert.equal(expect(gens,'XI'),0);
 for(const mode of ['GHZ','Product plus','Signed example']){
  const s=runOps(product('0','0','0'),prep(3,mode)),g=evolveGenerators(3,prep(3,mode));
  for(const a of 'IXYZ')for(const b of 'IXYZ')for(const c of 'IXYZ'){
    const p=a+b+c;assert.ok(Math.abs(expect(g,p)-inner(s,matVec(pauli(p),s)).re)<1e-10);
  }
 }
 const d=lab.run({...defaults(lab),state:'Signed example',query:'Z on first'}).at(-1)!.distribution!;
 assert.deepEqual(d.p,[0,1]);
});

test('all preparation readouts name the actual input and prepared state',()=>{for(const state of ['GHZ','Product plus','Signed example']){const steps=lab.run({...defaults(lab),n:'64',state});for(const step of steps){assert.equal(step.start,'|0⟩^64');assert.match(step.note,/Started as/);assert.ok(step.rows!.some(r=>r.label==='Prepared state'&&r.value.length>0));}}});

test('the three-valued Pauli expectation rule does not extend to arbitrary binary observables',()=>{
 const gens=evolveGenerators(1,[]),psi=ket0();
 assert.equal(expect(gens,'X'),0);assert.equal(expect(gens,'Z'),1);
 const observable=pauli('X').map((r,i)=>r.map((x,j)=>scale(add(x,pauli('Z')[i][j]),1/Math.SQRT2)));
 assert.ok(Math.abs(inner(psi,matVec(observable,psi)).re-1/Math.SQRT2)<1e-12);
});

import { guess } from './gottesman-knill.ts';
test('invalid generator sets or observables cannot masquerade as valid stabilizers',()=>{
 assert.throws(()=>expect([{sign:-1,p:'I'}],'I'),/independent/);
 assert.throws(()=>expect([{sign:1,p:'Z'}],'XZ'),/Expected/);
 assert.throws(()=>expect([{sign:1,p:'XI'},{sign:1,p:'ZI'}],'II'),/commute/);
 assert.throws(()=>expect([{sign:1,p:'ZZ'},{sign:-1,p:'ZZ'}],'II'),/independent/);
 assert.throws(()=>expect([{sign:0,p:'Z'}],'Z'),/Expected/);
 assert.throws(()=>expect([{sign:1,p:'Z'}],'A'),/Expected/);
});
test('all 48 offered settings agree with analytically known Pauli expectations',()=>{
 const cases={'GHZ':[0,0,1,1],'Product plus':[0,1,0,1],'Signed example':[-1,0,0,0]};
 for(const n of [8,16,32,64])for(const [state,expected] of Object.entries(cases))for(const [i,query] of ['Z on first','X on first','Z on first two','All X'].entries()){
  const steps=lab.run({n:String(n),state,query});const e=expected[i];
  assert.deepEqual(steps.at(-1)!.distribution!.p,[(1+e)/2,(1-e)/2]);
  assert.equal(steps[0].rows!.find(r=>r.label==='Generators shown')!.value,'First 8 of '+n);
 }
});

test('menus, notes and every row of all 48 settings, and every word of the Guess',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['n','Qubits','8 | 16 | 32 | 64'],['state','Clifford preparation','GHZ | Product plus | Signed example'],['query','Measure Pauli','Z on first | X on first | Z on first two | All X']]);
 const dense:Record<number,string>={8:'256',16:'65536',32:'4294967296',64:'18446744073709551616'},bits:Record<number,string>={8:'128',16:'512',32:'2048',64:'8192'};
 const odds:Record<string,string[]>={'GHZ':['0','0','1','1'],'Product plus':['0','1','0','1'],'Signed example':['-1','0','0','0']};
 for(const n of [8,16,32,64])for(const state of Object.keys(odds))for(const [i,query] of ['Z on first','X on first','Z on first two','All X'].entries()){
  const [one,two,...rest]=lab.run({n:String(n),state,query});assert.equal(rest.length,0);
  const at=(k:number,letters:string)=>'I'.repeat(k)+letters+'I'.repeat(n-k-letters.length);
  const prepared=state==='GHZ'?'(|0…0⟩ + |1…1⟩)/√2':state==='Product plus'?'|+⟩^'+n:'|1⟩ |+i⟩ |0⟩^'+(n-2)+' (X on q0, H then S on q1)';
  const first=Array.from({length:8},(_,k)=>state==='GHZ'?(k?'+'+at(k-1,'ZZ'):'+'+'X'.repeat(n)):state==='Product plus'?'+'+at(k,'X'):k===0?'−'+at(0,'Z'):k===1?'+'+at(1,'Y'):'+'+at(k,'Z'));
  const begin='Started as |0⟩^'+n+', after the '+state+' preparation: ';
  assert.deepEqual([one.title,one.note,one.start],['Track generators, not amplitudes',begin+'each gate conjugates the signed Pauli generators. The browser never allocates a state vector here.','|0⟩^'+n]);
  assert.deepEqual(one.rows,[['Prepared state',prepared],['Qubits',String(n)],['Generator bits (x,z, before signs)',bits[n]],['Dense amplitude count',dense[n]],['Generators shown','First 8 of '+n],...first.map((x,k)=>['Generator '+k,x])].map(([label,value])=>({label,value})));
  assert.deepEqual([two.title,two.note,two.start,two.distribution!.labels],['Pauli measurement',begin+'the expectation is +1 if Q is in the group, −1 if −Q is in the group, and 0 (50/50) otherwise.','|0⟩^'+n,['+1','−1']]);
  assert.deepEqual(two.rows,[['Observable',[at(0,'Z'),at(0,'X'),at(0,'ZZ'),'X'.repeat(n)][i]],['Expectation',odds[state][i]],['Prepared state',prepared]].map(([label,value])=>({label,value})));
 }
 assert.deepEqual(guess,{question:'The GHZ state (|0…0⟩ + |1…1⟩)/√2 has the rules +XX…X (an X on every qubit) and +ZZ on each pair of neighbors. Measure X on the first qubit only. What is the chance of −1?',choices:['0%','50%','100%'],answer:1,why:'X on one qubit does not commute with the rule +ZZ on the first two qubits. So neither +X nor −X there is a product of rules, and each sign has equal chance. In the lab, set “Clifford preparation” to GHZ and “Measure Pauli” to X on first, and go to step 2.'});
});

test('expect() on 1300 random signed generator sets equals the dense state it describes; wrong sets are named',()=>{
 const anti=(a:string,b:string)=>[...a].filter((x,i)=>x!=='I'&&b[i]!=='I'&&x!==b[i]).length%2===1;
 const r=rng(661),letters=(n:number)=>Array.from({length:n},()=>'IXYZ'[Math.floor(4*r())]).join('');
 let random=0,plus=0,minus=0;
 // The state is found by projecting a random vector on +1 of each rule in turn.
 for(let k=0;k<1300;k++){
  const n=1+k%4,gens:{sign:number,p:string}[]=[];
  let s=Array.from({length:2**n},()=>c(r()-.5,r()-.5));
  while(gens.length<n){
   const p=letters(n),sign=r()<.5?-1:1;
   if(p==='I'.repeat(n)||gens.some(g=>anti(g.p,p)))continue;
   const moved=matVec(pauli(p),s),next=s.map((a,i)=>scale(add(a,scale(moved[i],sign)),.5));
   // A string that the earlier rules fix leaves s alone or gives zero: not independent, so skip it.
   const change=next.reduce((t,a,i)=>t+abs2(sub(a,s[i])),0)/norm2(s);
   if(change<1e-12||norm2(next)/norm2(s)<1e-12)continue;
   gens.push({sign,p});s=next;
  }
  const size=norm2(s);
  for(let j=0;j<8;j++){
   const query=letters(n),e=inner(s,matVec(pauli(query),s)).re/size;
   assert.ok(Math.abs(expect(gens,query)-e)<1e-9,JSON.stringify([gens,query]));
   if(Math.abs(e)<.5)random++;else if(e>0)plus++;else minus++;
  }
 }
 assert.ok(random>1000&&plus>1000&&minus>300,[random,plus,minus].join());
 const all=['I','X','Y','Z'].flatMap(a=>['I','X','Y','Z'].map(b=>a+b));
 for(const a of all)for(const b of all){
  // The clash sits at every pair of places among three generators: 0-1, 0-2 and 1-2.
  const clash=anti(a,b),run=()=>expect([{sign:1,p:a},{sign:1,p:b}],'II');
  if(clash){assert.throws(run,/^Error: Stabilizer generators must commute\.$/);
   for(const set of [[a+'I',b+'I','IIZ'],[a+'I','IIZ',b+'I'],['IIZ','I'+a,'I'+b].map((p,i)=>i?p:'ZII'),['ZII','I'+a,'I'+b]])assert.throws(()=>expect(set.map(p=>({sign:1,p})),'III'),/^Error: Stabilizer generators must commute\.$/,set.join());}
  else if(a===b||a==='II'||b==='II')assert.throws(run,/^Error: Stabilizer generators must be independent\.$/);
  else assert.equal(run(),1);
 }
 const bad=(gens:{sign:number,p:string}[],query:string)=>assert.throws(()=>expect(gens,query),/^Error: Expected n signed n-qubit Pauli generators and an n-qubit Pauli\.$/);
 bad([],'');bad([{sign:1,p:'Z'}],'');bad([{sign:1,p:'ZI'}],'Z');bad([{sign:1,p:'Q'}],'Z');bad([{sign:1,p:'Z'},{sign:1,p:'IZ'}],'ZZ');bad([{sign:2,p:'Z'}],'Z');bad([{sign:1,p:'Z'}],'z');
});
