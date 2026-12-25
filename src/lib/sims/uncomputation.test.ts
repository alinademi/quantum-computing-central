import test from 'node:test';
import assert from 'node:assert/strict';
import {sample,rng} from '../quantum.ts';

import { checkLabs,close } from './gate-lab-checks.ts';
import { stepDistribution } from './gate-lab.ts';
import {interference} from './uncomputation.ts';
const {last,labs,run}=await checkLabs(['uncomputation']);
test('junk record spoils interference: 5/8 instead of 1, with residual outcomes equally likely',()=>{interference(true).forEach((x,i)=>close(x,i===0?1:0));interference(false).forEach((x,i)=>close(x,i===0?5/8:1/8));close(last('uncomputation',{clear:'Yes'}).distribution!.p[0],1);close(last('uncomputation',{clear:'No'}).distribution!.p[0],5/8);});

test('both direct tool distributions can be sampled by the validated core',()=>{for(const clear of [true,false]){const got=sample(interference(clear),400,rng(42));assert.equal(got.reduce((a,b)=>a+b,0),400);if(clear)assert.deepEqual(got,[400,0,0,0]);}});

// Expected values from a count by hand: the four inputs split into groups with the same record,
// and a group with share p of the inputs gives 00 with chance p². AND gives the shares 3/4 and 1/4.
test('Given each setting, then only a circuit without any record of AND gives 00 every time',()=>{
 for(const clear of ['Yes','No'])for(const answer of ['−','0']){
  const kept=clear==='No'||answer==='0',p=kept?[5/8,1/8,1/8,1/8]:[1,0,0,0];
  interference(clear==='Yes',answer).forEach((x,i)=>close(x,p[i]));
  const steps=run('uncomputation',{clear,answer}),end=steps.at(-1)!;
  assert.deepEqual(end.distribution!.labels,['00','01','10','11']);end.distribution!.p.forEach((x,i)=>close(x,p[i]));
  assert.deepEqual(end.rows,[{label:'Probability of 00',value:kept?'0.625':'1'}]);
  assert.deepEqual(end.measuredWires,[0,1]);
  for(const s of steps.slice(0,-1))assert.deepEqual(s.diagram!.measureWires,[0,1],s.title);
  stepDistribution(steps.at(-2)!)!.p.forEach((x,i)=>close(x,p[i]));
  assert.ok(steps.every(s=>s.start==='|+⟩ |+⟩ |0⟩ |'+answer+'⟩'));
  assert.deepEqual(steps.map(s=>s.title),['Start state','Toffoli on q0, q1, q2','CNOT on q2, q3',...(clear==='Yes'?['Toffoli on q0, q1, q2']:[]),'CZ on q0, q1','H on q0','H on q1','Measure data only']);
  const note={'Yes−':'The helper is back at 0 and q3 holds no record, so all four inputs interfere again.','No−':'The helper still holds the AND of the inputs. Inputs with different records do not interfere.','Yes0':'The helper is back at 0, but q3 keeps a copy of the AND. This copy is a record too.','No0':'The helper and q3 both hold the AND of the inputs.'}[clear+answer]!;
  assert.equal(end.note,note);assert.ok(steps.at(-2)!.note.endsWith(', after H: '+note));
 }
});

test('Given the lab, then its two controls and the undone helper with sign only come first',()=>{
 assert.deepEqual(labs.uncomputation.controls.map(c=>[c.key,c.label,c.options.map(o=>o.label)]),[['clear','Undo the helper?',['Yes','No']],['answer','Answer wire q3 starts in',['−','0']]]);
});

test('Given the Guesses, then both answers are (3/4)² + (1/4)² and each reason names its control',async()=>{
 const {guess,circuitGuess,idealPercent}=await import('./uncomputation.ts');
 for(const g of [guess,circuitGuess]){assert.deepEqual(g.choices,['100%','75%','62.5%','25%']);assert.equal(g.choices[g.answer],'62.5%');}
 assert.equal(guess.question,'The helper keeps a AND b and is not undone. How often do both data wires read 0?');
 assert.equal(guess.why,'Three of the four inputs leave the record 0 and one leaves the record 1. The chance is (3/4)² + (1/4)² = 9/16 + 1/16 = 10/16. Press "Run 400 fresh shots in each experiment" and look at "Helper left".');
 assert.equal(circuitGuess.question,'Now the answer wire q3 starts at 0, so the CNOT writes a copy of a AND b into it. The helper is undone. How often do both data wires read 0?');
 assert.equal(circuitGuess.why,'The copy in q3 splits the inputs into the same two groups as a helper that is left. Clearing the helper cannot clear the copy. In the lab, set "Answer wire q3 starts in" to 0, keep "Undo the helper?" at Yes, go to the last step and read "Probability of 00".');
 assert.equal(idealPercent(1),'100%');assert.equal(idealPercent(5/8),'62.5%');assert.equal(idealPercent(1/3),'33.3333%');
});
