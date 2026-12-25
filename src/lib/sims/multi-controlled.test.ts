import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { noScratch,cleanScratch,phaseSequence,costRows,guess } from './multi-controlled.ts';

import { checkLabs,state,matrix,close } from './gate-lab-checks.ts';
const {labs,run,last}=await checkLabs(['multi-controlled']);
test('multi-controlled scratch ladder acts correctly on definite and coherent controls and cleans scratch',()=>{
 for(const count of ['2','3','4'])for(const pattern of ['All 1','First 0','First +'])for(const target of ['0','1']){
  const direct=last('multi-controlled',{count,pattern,target,mode:'Direct gate'}).state!;
  const decomposed=last('multi-controlled',{count,pattern,target,mode:'Clean scratch'}).state!;
  state(decomposed,q.tensor(direct,q.basis(+count-2,0)));
  state(last('multi-controlled',{count,pattern,target,mode:'No scratch (phase ladder)'}).state!,direct);
 }
});
test('no-scratch multi-controlled X is exact on every basis input',()=>{
 for(let n=2;n<=4;n++)matrix(g.fullMatrix(n+1,noScratch(Array.from({length:n},(_,i)=>i),n)),g.control(q.X,n));
});
test('ladder cost is 2k-3 Toffolis and no-scratch parity has 2^(k+1)-1 phases',()=>{for(const k of [2,3,4]){const rows=last('multi-controlled',{count:String(k)}).rows!;assert.equal(Number(rows.find(r=>r.label==='Toffoli count')!.value),2*k-3);assert.equal(Number(rows.find(r=>r.label.startsWith('CNOTs'))!.value),6*(2*k-3));}});

test('cost comparison counts both real circuits for the selected number of controls',()=>{for(const k of [2,3,4]){const rows=run('multi-controlled',{count:String(k)})[0].rows!,get=(label:string)=>Number(rows.find(r=>r.label===label)!.value),m=k+1;assert.equal(get('Shown phase ladder: CNOTs'),(m-2)*2**m+2);assert.equal(get('Shown phase ladder: phase gates'),2**m-1);assert.equal(get('Clean ladder: CNOTs at 6 per Toffoli'),6*(2*k-3));}});

test('phase ladder includes the two local H gates in addition to phase and CNOT gates',()=>{const steps=run('multi-controlled',{count:'4',mode:'No scratch (phase ladder)'});const rows=steps.at(-1)!.rows!,get=(k:string)=>Number(rows.find(r=>r.label===k)!.value);assert.equal(steps.length-1,get('CNOT count')+get('Phase gates')+get('H gates'));assert.equal(get('H gates'),2);});

test('clean ladder matches literal Boolean map on every clean-input basis column, including complex reference',()=>{
 for(const k of [2,3,4]){
  const scratch=k-2, n=k+1+scratch,ops=cleanScratch(k);
  assert.equal(ops.length,2*k-3);
  assert.ok(ops.every(o=>o.name==='Toffoli'));
  for(const o of ops)matrix(q.matMul(q.dagger(o.matrix),o.matrix),g.eye(8));
  for(let i=0;i<2**(k+1);i++){
   const j=(i>>1)===(2**k-1)?i^1:i;
   state(g.runOps(q.basis(n,i<<scratch),ops),q.basis(n,j<<scratch));
  }
 }
 const s=q.basis(6,0).map((z,i)=>q.c(i===0b111001?Math.SQRT1_2:0,i===0b011000?Math.SQRT1_2:0));
 const expected=q.basis(6,0).map((z,i)=>q.c(i===0b111101?Math.SQRT1_2:0,i===0b011000?Math.SQRT1_2:0));
 state(g.runOps(s,cleanScratch(3)),expected);
 close(q.norm2(expected),1);
});
test('phase ladder evaluates actual gate sequence and preserves exact forbidden support for all basis inputs',()=>{
 for(const k of [2,3,4]){
  const n=k+1,controls=Array.from({length:k},(_,i)=>i),ops=noScratch(controls,k);
  for(let i=0;i<2**n;i++){
   const s=q.basis(n,i),j=(i>>1)===(2**k-1)?i^1:i,steps=phaseSequence(s,controls,k);
   let ordinary=s;
   ops.forEach((o,l)=>{ordinary=g.apply(ordinary,o);state(steps[l+1].state!,ordinary)});
   const actual=steps.at(-1)!.state!;
   state(actual,q.basis(n,j));
   const p=q.probs(actual);
   p.forEach((v,l)=>{if(l!==j)assert.equal(v,0);else close(v,1)});
   assert.equal(q.draw(p,()=>0),j);
  }
 }
 for(const k of [2,3,4])for(const target of ['0','1']){
  const p=q.probs(last('multi-controlled',{count:String(k),mode:'No scratch (phase ladder)',pattern:'First +',target}).state!);
  const allowed=[(2**(k-1)-1)*2+Number(target),2**(k+1)-1-Number(target)];
  p.forEach((v,i)=>{if(allowed.includes(i))close(v,.5);else assert.equal(v,0)});
  assert.equal(q.draw(p,()=>0),allowed[0]);
 }
 // Small nonzero amplitudes are physical, not numerical residue to be clipped.
 const tiny=1e-9, input=q.basis(3,0).map((_z,i)=>q.c(i===1?tiny:i===6?Math.sqrt(1-tiny*tiny):0));
 const p=q.probs(phaseSequence(input,[0,1],2).at(-1)!.state!);
 assert.ok(p[1]>0);assert.ok(Math.abs(p[1]/(tiny*tiny)-1)<1e-12);assert.equal(q.draw(p,()=>0),1);
 assert.throws(()=>costRows(1),RangeError);
 assert.throws(()=>cleanScratch(0),RangeError);
 // Subsets of m wires with s members cost 2(s-1) CNOTs: 34 for m=4 and 98 for m=5.
 assert.equal(guess.choices[guess.answer],'64 more: almost three times as many');
});
test('the start screen and the Guess: the question states two counts that the lab shows, and no choice is ruled out there',()=>{
 const first=run('multi-controlled',{count:'3'})[0].rows!,next=run('multi-controlled',{count:'4'})[0].rows!;
 const get=(rows:g.Row[],k:string)=>rows.find(r=>r.label===k)!.value;
 assert.deepEqual(first.map(r=>[r.label,r.value]),[['Clean ladder: helper qubits','1'],['Clean ladder: Toffolis','3'],['Clean ladder: CNOTs at 6 per Toffoli','18'],['Shown phase ladder: helper qubits','0'],['Shown phase ladder: CNOTs','34'],['Shown phase ladder: phase gates','15'],['Shown phase ladder: H gates','2']]);
 assert.deepEqual([get(next,'Clean ladder: CNOTs at 6 per Toffoli'),get(next,'Shown phase ladder: CNOTs'),get(next,'Shown phase ladder: phase gates')],['30','98','31']);
 for(const r of first)assert.ok(!r.value.includes('64')&&!r.value.includes('98'));
});
test('step 1 names the role of every wire, and the last step says what happened to the helpers',()=>{
 const roles:Record<string,string>={2:'Controls: q0 to q1. Target: q2. No helper.',3:'Controls: q0 to q2. Target: q3. Helper: q4, starting at 0.',4:'Controls: q0 to q3. Target: q4. Helpers: q5 and q6, starting at 0.'};
 for(const count of ['2','3','4'])for(const mode of ['Clean scratch','No scratch (phase ladder)','Direct gate']){
  const steps=run('multi-controlled',{count,mode,pattern:'All 1',target:'0'}),wires=Math.log2(steps[0].state!.length);
  const want=mode==='Clean scratch'?roles[count]:roles[count].replace(/Helper.*$/,'No helper.');
  assert.ok(steps[0].note.includes(' '+want+' Compare CNOT counts, not total hardware cost.'),steps[0].note);
  assert.equal(wires,+count+1+(mode==='Clean scratch'?+count-2:0));
  const end=steps.at(-1)!.note;
  if(mode==='Clean scratch')assert.ok(end.endsWith(count==='2'?': Two controls need no helper.':': Every helper is back at 0.'),end);
 }
});
test('every control label, start state, step title, note and row of the lab, against literal values',()=>{
 const d=labs['multi-controlled'];
 assert.deepEqual(d.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label)]),[['count','Number of controls',['3','2','4']],['mode','Implementation',['Clean ladder','Phase ladder','Direct gate']],['pattern','Control preparation',['All 1','First 0','First +']],['target','Target',['0','1']]]);
 const h=Math.SQRT1_2,cost:Record<string,string[]>={2:['0','1','6','0','10','7','2'],3:['1','3','18','0','34','15','2'],4:['2','5','30','0','98','31','2']};
 for(const count of ['2','3','4'])for(const [pattern,ket,firsts] of [['All 1','1',[1]],['First 0','0',[0]],['First +','+',[0,1]]] as const)for(const target of ['0','1'])for(const mode of ['Clean scratch','No scratch (phase ladder)','Direct gate']){
  const k=+count,steps=run('multi-controlled',{count,mode,pattern,target}),end=steps.at(-1)!,spare=mode==='Clean scratch'?k-2:0;
  const at=(first:number,t:number)=>(((first*2**(k-1)+2**(k-1)-1)*2+t)<<spare);
  const amp=(list:number[])=>q.basis(k+1+spare,0).map((_z,i)=>q.c(list.includes(i)?(list.length===2?h:1):0));
  state(steps[0].state!,amp(firsts.map(f=>at(f,+target))));
  state(end.state!,amp(firsts.map(f=>at(f,f?1-+target:+target))));
  assert.deepEqual(steps[0].rows!.map(r=>r.value),cost[count]);
  const started='Started as |'+ket+'⟩ '+'|1⟩ '.repeat(k-1)+'|'+target+'⟩'+' |0⟩'.repeat(spare);
  assert.ok(steps[0].note.startsWith(started+'. Qubit 0 is on the left. Controls:'),steps[0].note);
  assert.ok(steps[0].note.endsWith('Compare CNOT counts, not total hardware cost. The clean ladder also uses one-qubit gates inside each Toffoli, and other circuits can cost less.'));
  if(mode==='Direct gate'){
   assert.equal(end.title,'Multi-controlled X on '+Array.from({length:k+1},(_,i)=>'q'+i).join(', '));
   assert.ok(end.note.endsWith(': This counts as one gate here. Its cost on a real machine is not shown.'));
  }else if(mode==='Clean scratch')assert.deepEqual(end.rows!.map(r=>[r.label,r.value]),[['Helper qubits',cost[count][0]],['Toffoli count',cost[count][1]],['CNOTs if each Toffoli uses 6',cost[count][2]]]);
  else{
   assert.deepEqual(end.rows!.map(r=>[r.label,r.value]),[['Helper qubits','0'],['CNOT count',cost[count][4]],['Phase gates',cost[count][5]],['H gates','2']]);
   assert.ok(end.note.endsWith(': The phase gates together multiply the part with all wires at 1 by −1. The two H gates on the target turn that sign into a flip. No helper is used.'));
   assert.ok(steps.every(s=>!s.title.includes('†')));
   const turn={2:'0.25',3:'0.125',4:'0.0625'}[count]!;
   assert.deepEqual([...new Set(steps.filter(s=>s.title.startsWith('P(')).map(s=>s.title.split(' on ')[0]))].sort(),['P(-'+turn+'π)','P('+turn+'π)']);
  }
 }
});
test('wrong sizes and wires are refused',()=>{
 for(const k of [1,5,2.5,NaN])assert.throws(()=>costRows(k),{name:'RangeError',message:'the lab supports 2, 3 or 4 controls'});
 for(const [controls,target] of [[[0,1],1],[[0,1],3],[[0,3],2],[[0,.5],2],[[-1,0],1]] as [number[],number][])assert.throws(()=>noScratch(controls,target),{message:'invalid wires'});
 assert.throws(()=>phaseSequence(q.basis(2,0),[0,1],2),{message:'invalid phase-ladder state'});
});
test('Guess words, and the setting values that the lab compares with',()=>{
 assert.deepEqual(labs['multi-controlled'].controls[1].options.map(o=>o.value),['Clean scratch','No scratch (phase ladder)','Direct gate']);
 assert.equal(guess.question,'Go from three controls to four. The clean ladder needs 12 more CNOTs. The shown phase ladder has 34 CNOTs with three controls. How many more does it need?');
 assert.deepEqual(guess.choices,['12 more, like the clean ladder','34 more: twice as many','64 more: almost three times as many','102 more: four times as many']);
 assert.equal(guess.why,'Set Number of controls to 3 and then 4, and read the row Shown phase ladder: CNOTs in step 1. It goes from 34 to 98. A fourth control takes the phase gates from 15 to 31, and longer parities need more CNOTs each.');
});
