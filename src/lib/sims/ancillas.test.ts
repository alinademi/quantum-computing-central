import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,state,close,value } from './gate-lab-checks.ts';
import {borrowedOps} from './ancillas.ts';
const {last}=await checkLabs(['ancillas']);
test('borrowed operation acts as CCCX on all basis inputs and preserves external entanglement',()=>{for(let i=0;i<32;i++)state(g.runOps(q.basis(5,i),borrowedOps),q.basis(5,i>=28?i^1:i));const start=g.runOps(g.product('+','1','1','0','0','0'),[g.gate('H',3),g.cx(3,5)]);const ideal=g.op('CCCX',g.control(q.X,3),0,1,2,4);state(g.runOps(start,borrowedOps),g.apply(start,ideal));});

test('the Bell-paired dirty helper and its reference are restored only by the complete protocol',()=>{const complete=last('ancillas',{scratch:'Bell pair with q5',mode:'All four Toffolis',data:'1',target:'0'}),incomplete=last('ancillas',{scratch:'Bell pair with q5',mode:'First three only (clean-helper circuit)',data:'1',target:'0'});close(value(complete,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),1);close(value(complete,'Whole-state fidelity to ideal CCCX |⟨ψ|φ⟩|²'),1);close(value(incomplete,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),.5);close(value(incomplete,'Whole-state fidelity to ideal CCCX |⟨ψ|φ⟩|²'),.25);});

test('any zero control prevents a target flip, including a dirty Bell helper',()=>{for(const [data,b,c] of [['0','1','1'],['1','0','1'],['1','1','0']]){const s=last('ancillas',{data,b,c,target:'0',scratch:'Bell pair with q5'});close(g.probability(s.state!,4),0);close(value(s,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),1);}});

test('a clean zero helper needs only the first three Toffolis for any data and target',()=>{
 for(let i=0;i<32;i++)if(!(i&2))state(g.runOps(q.basis(5,i),borrowedOps.slice(0,3)),q.basis(5,i>=28?i^1:i));
 for(const data of ['0','1','+'])for(const b of ['0','1','+'])for(const c of ['0','1','+'])for(const target of ['0','1']){
  const s=last('ancillas',{scratch:'0',data,b,c,target,mode:'First three only (clean-helper circuit)'});
  close(value(s,'Whole-state fidelity to ideal CCCX |⟨ψ|φ⟩|²'),1);close(value(s,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),1);
  assert.match(s.note,/clean.*three Toffolis already give CCCX/);
 }
});

test('all legal dirty helpers and data controls: exact state and independently derived overlap rows',async()=>{
 const {guess}=await import('./ancillas.ts');
 for(const scratch of ['0','1','+','+i','Bell pair with q5'])
 for(const data of ['0','1','+'])for(const b of ['0','1','+'])for(const c of ['0','1','+'])
 for(const target of ['0','1'])for(const mode of ['All four Toffolis','First three only (clean-helper circuit)']){
  const bell=scratch==='Bell pair with q5', n=bell?6:5;
  const controls=[data,b,c], complete=mode==='All four Toffolis';
  const expected=Array.from({length:2**n},()=>q.c(0));
  const amplitude=2**(-(controls.filter(v=>v==='+').length+(scratch==='0'||scratch==='1'?0:1))/2);
  for(let i=0;i<8;i++){
   const a=i>>2,b1=(i>>1)&1,c1=i&1;
   if([a,b1,c1].some((v,j)=>controls[j]!=='+'&&+controls[j]!==v))continue;
   for(const d of [0,1]){
    if((scratch==='0'||scratch==='1')&&+scratch!==d)continue;
    const t=+target^(a&b1&c1)^(complete?0:d&c1);
    const index=4*i+2*d+t; // five-wire data bits, helper bit, target bit
    const at=bell?2*index+d:index;
    expected[at]=scratch==='+i'&&d===1?q.c(0,amplitude):q.c(amplitude);
   }
  }
  const s=last('ancillas',{scratch,data,b,c,target,mode});
  state(s.state!,expected);
  const pc=c==='+'?.5:+c,pd=scratch==='0'?0:scratch==='1'?1:.5;
  const reduced=complete?1:1-2*pc*pd*(1-pd), full=complete?1:(1-pc*pd)**2;
  close(value(s,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),reduced);
  close(value(s,'Whole-state fidelity to ideal CCCX |⟨ψ|φ⟩|²'),full);
 }
 assert.deepEqual(guess.choices,['0 every time','0 or 1 with equal chance','1 every time']);
 assert.equal(guess.choices[guess.answer],'0 every time');
 assert.equal(guess.question,'All three controls are 1 and the target is 0, so a correct circuit ends with target 1. You run only the first three gates, but the helper starts at 1 instead of 0. What does the target read?');
 assert.equal(guess.why,'The first gate turns the helper from 1 to 0, so the second gate does not flip the target. The third gate only restores the helper. In the lab, set "Borrowed q3 start" to 1, "First control q0" to 1 and "Protocol" to First three only (clean-helper circuit), and compare it with All four Toffolis.');
});

test('menus, start values and every note of the helper lab, step by step',async()=>{
 const {lab}=await import('./ancillas.ts');
 assert.deepEqual(lab.controls.map(c=>[c.label,c.options.map(o=>o.label)]),[
  ['Borrowed q3 start',['+','0','1','+i','Bell pair with q5']],['First control q0',['+','0','1']],['Second control q1',['1','0','+']],['Third control q2',['1','0','+']],['Target q4',['0','1']],['Protocol',['All four Toffolis','First three only (clean-helper circuit)']]]);
 for(const scratch of ['+','0','1','+i','Bell pair with q5'])for(const data of ['+','0','1'])for(const b of ['1','0','+'])for(const c of ['1','0','+'])for(const target of ['0','1'])for(const mode of ['All four Toffolis','First three only (clean-helper circuit)']){
  const steps=lab.run(Object.fromEntries([scratch,data,b,c,target,mode].map((x,i)=>[lab.controls[i].key,x]))),four=mode==='All four Toffolis';
  const start=`Started as |${data}⟩|${b}⟩|${c}⟩, target |${target}⟩, borrowed q3 ${scratch==='Bell pair with q5'?'in Bell pair with q5':'|'+scratch+'⟩'}`;
  const end=four?'The triple-controlled flip is correct and the borrowed register is restored.':scratch==='0'?'With a clean |0⟩ helper these three Toffolis already give CCCX (compute, use, uncompute). The fourth is the price of an unknown borrowed helper.':'Without the fourth Toffoli the target receives an extra flip controlled by the original helper and third control. It can give a wrong answer or alter correlations.';
  assert.deepEqual(steps.map(s=>s.title),['Start state','Toffoli on q0, q1, q3','Toffoli on q3, q2, q4','Toffoli on q0, q1, q3','Toffoli on q3, q2, q4'].slice(0,four?5:4));
  assert.deepEqual(steps.map(s=>s.note),steps.map((_,i)=>i===0?start+'. Qubit 0 is on the left.':start+', after Toffoli: '+(i===steps.length-1?end:'the state below is before measurement.')));
  // Follow every path by hand: helper amplitude, bits after each gate, overlap with the finished ideal and with the start helper.
  const on=(v:string)=>v==='+'?[0,1]:[+v],bell=scratch==='Bell pair with q5';
  const helper=(scratch==='0'?[[0,1,0]]:scratch==='1'?[[1,1,0]]:[[0,Math.SQRT1_2,0],scratch==='+i'?[1,0,Math.SQRT1_2]:[1,Math.SQRT1_2,0]]).map(([d,re,im])=>({d,h:q.c(re,im)}));
  const w=1/Math.sqrt(on(data).length*on(b).length*on(c).length);
  steps.forEach((s,i)=>{
   const now=new Map<string,q.C>(),ideal=new Map<string,q.C>(),put=(m:Map<string,q.C>,k:string,z:q.C)=>m.set(k,q.add(m.get(k)??q.c(0),z));
   for(const x of on(data))for(const y of on(b))for(const z of on(c))for(const {d,h} of helper){
    const r=bell?d:0,flips=(i>1?z&(d^(x&y)):0)^(i>3?z&d:0);
    put(now,[x,y,z,+target^flips,d^(i===1||i===2?x&y:0),r].join(''),q.scale(h,w));
    put(ideal,[x,y,z,+target^(x&y&z),d,r].join(''),q.scale(h,w));
   }
   let full=q.c(0);for(const [k,z] of ideal)full=q.add(full,q.mul(q.conj(z),now.get(k)??q.c(0)));
   let kept=0;for(let rest=0;rest<16;rest++){let z=q.c(0);for(const {d,h} of helper)z=q.add(z,q.mul(q.conj(h),now.get(rest.toString(2).padStart(4,'0')+d+(bell?d:0))??q.c(0)));kept+=q.abs2(z);}
   close(value(s,'Whole-state fidelity to ideal CCCX |⟨ψ|φ⟩|²'),q.abs2(full),1e-6);
   close(value(s,'Borrowed register overlap with original (squared fidelity ⟨h|ρ|h⟩)'),kept,1e-6);
  });
 }
});
