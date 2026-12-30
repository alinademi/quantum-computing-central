import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { checkLabs,state,phase } from './gate-lab-checks.ts';
const {last,labs,run}=await checkLabs(['universal']);
test('each live decomposition matches the independent target with its stated phase',()=>{
 for(const target of ['Hadamard','CZ','Phase π/4']){
  const u=target==='Hadamard'?q.kron(q.H,q.I):target==='CZ'?g.control(q.Z):q.kron(q.T,q.I);
  const phi=target==='Hadamard'?Math.PI/2:target==='CZ'?0:Math.PI/8;
  for(const a of ['+','0','1','+i'])for(const b of ['0','1','+']){
   const step=last('universal',{target,a,b});state(step.state!.map(z=>q.mul(q.expi(phi),z)),q.matVec(u,g.product(a,b)));
   assert.equal(step.rows!.find(r=>r.label==='Comparison phase (multiplied into built matrix)')!.value,phi===0?'1':phi===Math.PI/2?'exp(iπ/2)':'exp(iπ/8)');
  }
 }
});

test('Given every menu setting, then titles, notes, start states and rows are right',()=>{
 const [T,A,B]=labs.universal.controls;
 assert.deepEqual([T,A,B].map(c=>[c.key,c.label,c.options.map(o=>o.value),c.options.map(o=>o.label)]),[['target','Build gate',['Hadamard','CZ','Phase π/4'],['Hadamard','CZ','Phase π/4']],['a','q0',['+','0','1','+i'],['+','0','1','+i']],['b','q1',['0','1','+'],['0','1','+']]]);
 // By hand: RY(90°)RZ(180°) = −iH, so i times it is H; RZ(45°) = exp(−iπ/8) T; H CNOT H on the target is CZ with no phase.
 const want:Record<string,[string[],string,string]>={
  'Hadamard':[['RZ(180°) on q0','RY(90°) on q0'],'Two rotations produce H up to phase.','exp(iπ/2)'],
  'CZ':[['H on q1','CNOT on q0, q1','H on q1'],'H on the target before and after CNOT produces CZ.','1'],
  'Phase π/4':[['RZ(45°) on q0'],'RZ(45°) produces T up to global phase.','exp(iπ/8)']};
 for(const t of T.options)for(const a of A.options)for(const b of B.options){
  const steps=run('universal',{target:t.value,a:a.value,b:b.value}),end=steps.at(-1)!,[titles,note,phase]=want[t.value];
  assert.deepEqual(steps.map(s=>s.title),['Start state',...titles]);
  assert.ok(steps.every(s=>s.start==='|'+a.value+'⟩ |'+b.value+'⟩'));
  assert.ok(end.note.endsWith(': '+note),end.note);
  assert.deepEqual(end.rows,[{label:'Comparison phase (multiplied into built matrix)',value:phase},{label:'Global-phase adjusted matrix error',value:'0'}]);
 }
});

test('Given the Guesses, then H on 0 reads 1 half of the time and no short list beats doing nothing for 17° about y',async()=>{
 const {guess}=await import('./universal.ts'),{searchGuess}=await import('./universal-search-guess.ts');
 assert.equal(guess.question,'Build Hadamard on |00⟩. What is the chance of reading 1 on q0?');
 assert.deepEqual(guess.choices,['0%','50%','100%']);assert.equal(guess.choices[guess.answer],'50%');
 assert.equal(guess.why,'The two rotations make H up to a global phase, and H turns |0⟩ into equal amplitudes for 0 and 1. In the lab, set "Build gate" to Hadamard and "q0" to 0, and go to the last step.');
 // All lists of at most four gates, from the matrices: the trace overlap |tr(A†B)|/2 is largest for the closest gate.
 const target=q.RY(17*Math.PI/180),gates=[q.H,q.T,q.dagger(q.T)],overlap=(m:q.Matrix)=>{const t=q.matMul(q.dagger(m),target);return q.abs(q.add(t[0][0],t[1][1]))/2;};
 let words=[q.I];const nothing=overlap(q.I);
 for(let n=1;n<=4;n++){words=words.flatMap(w=>gates.map(g=>q.matMul(g,w)));for(const w of words)assert.ok(overlap(w)<nothing-.005||Math.abs(overlap(w)-nothing)<1e-12&&2-q.abs(q.add(w[0][0],w[1][1]))<1e-12);}
 assert.equal(searchGuess.question,'You want a turn of 17° about the y axis and may use at most four gates from H, T and T†. What comes nearest?');
 assert.deepEqual(searchGuess.choices,['No gate at all','One T gate','Four gates that do not cancel']);assert.equal(searchGuess.answer,0);
 assert.equal(searchGuess.why,'Doing nothing is wrong by only 17°. T turns by 45° and H by 180°, so short lists of them miss by more. In the lab, set "Target axis" to Y, "Target angle" to 17 and "Gate budget" to 4: the best word is the identity. Longer lists give small turns, so 28 gates come much nearer.');
});
