import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, lab } from './bell-states.ts';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {last,run}=await checkLabs(['bell-states']);
test('the four Bell labels produce the four orthonormal Bell states and decode',()=>{
 const states=g.bits(2).map(s=>{
  const a=+s[0],b=+s[1],expected=q.basis(2,b).map((x,i)=>q.add(q.scale(x,Math.SQRT1_2),q.c(i===3-b?(a?-1:1)*Math.SQRT1_2:0)));
  const st=last('bell-states',{start:s,decode:'Prepare only'}).state!;state(st,expected);
  state(last('bell-states',{start:s}).state!,g.bstate(s));return st;
 });
 states.forEach((a,i)=>states.forEach((b,j)=>close(q.abs(q.inner(a,b)),+(i===j))));
});

test('Bell correlations depend on basis: Z agreement depends on b, X on a',()=>{for(const start of g.bits(2))for(const basis of ['Z','X']){const s=last('bell-states',{start,decode:'Prepare only',basis});assert.deepEqual(s.rows!.at(-1),{label:'Chance that the two outcomes agree in '+basis,value:start[basis==='Z'?1:0]==='0'?'100%':'0%'});const p=q.probs(s.state!);close(p[0]+p[1],.5);close(p[0]+p[2],.5);}});

test('Bell X readout amplitude signs are independently derived for each label',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  const expected=Array.from({length:4},(_,i)=>q.c(Math.SQRT1_2/2*((-1)**(b*(i&1))+(-1)**(a+(i>>1)+(1-b)*(i&1)))));
  const s=last('bell-states',{start:String(a)+String(b),decode:'Prepare only',basis:'X'}).state!;
  state(s,expected);
  s.forEach((z,i)=>{if(expected[i].re===0)assert.equal(q.abs2(z),0);});
 }
});

test('every setting: titles, notes and rows of every step, written out by hand',()=>{
 const h=['0.707107  0.707107','0.707107  -0.707107'],cx=['1  0  0  0','0  1  0  0','0  0  0  1','0  0  1  0'];
 const m=(r:string[])=>r.map((value,i)=>({label:'Matrix row '+i,value}));
 const bell:Record<string,[string,string]>={'00':['Φ+','(|00⟩ + |11⟩)/√2'],'01':['Ψ+','(|01⟩ + |10⟩)/√2'],'10':['Φ−','(|00⟩ − |11⟩)/√2'],'11':['Ψ−','(|01⟩ − |10⟩)/√2']};
 const agree:Record<string,Record<string,string>>={'00':{Z:'100%',X:'100%'},'01':{Z:'0%',X:'100%'},'10':{Z:'100%',X:'0%'},'11':{Z:'0%',X:'0%'}};
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value).join(' | ')]),[['start','Bell label (start bits)','00 | 01 | 10 | 11'],['decode','Circuit','Prepare and decode | Prepare only'],['basis','Measurement basis','Z | X']]);
 assert.equal(lab.controls[2].active!({decode:'Prepare only'}),true);assert.equal(lab.controls[2].active!({decode:'Prepare and decode'}),false);
 for(const start of Object.keys(bell))for(const [decode,basis] of [['Prepare and decode','Z'],['Prepare and decode','X'],['Prepare only','Z'],['Prepare only','X']]){
  const [name,ket]=bell[start],from='Started as |'+start+'⟩',plain=': the state below is before measurement.',only=decode==='Prepare only';
  const odds={label:'Chance that the two outcomes agree in '+basis,value:agree[start][basis]};
  const pair=[...m(cx),{label:'Bell state',value:name},{label:name+' in |0⟩ and |1⟩',value:ket},{label:'Chance of 1 on q0 alone',value:'50%'},{label:'Chance of 1 on q1 alone',value:'50%'}];
  const want:unknown[]=[['Start state',from+'. Qubit 0 is on the left.',undefined],['H on q0',from+', after H'+plain,m(h)],['CNOT on q0, q1',from+': H then CNOT gives '+name+'.',only&&basis==='Z'?[...pair,odds]:pair]];
  if(!only)want.push(['CNOT on q0, q1',from+', after CNOT'+plain,m(cx)],['H on q0',from+', after H: The circuit ran backwards, and the start bits are back.',m(h)]);
  else if(basis==='X')want.push(['H on q0',from+', after H'+plain,m(h)],['H on q1',from+', after H: H on each qubit is done. A 0/1 measurement now gives the result of an X measurement on the Bell state.',[...m(h),odds]]);
  assert.deepEqual(run('bell-states',{start,decode,basis}).map(s=>[s.title,s.note,s.rows]),want);
 }
});
test('Guess: Ψ+ always agrees in X, the start screen does not show it, and the reason names the controls',()=>{
 assert.equal(guess.choices[guess.answer],'100%');
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.equal(guess.question,'Prepare the Bell state with label 01. In Z its two outcomes always disagree. Measure both qubits in X instead. What is the ideal chance that the outcomes agree?');
 assert.equal(guess.why,'Label 01 is Ψ+, and H on each qubit turns it into Φ−, whose outcomes agree. In the lab, set "Bell label (start bits)" to 01, "Circuit" to Prepare only and "Measurement basis" to X, and go to the last step.');
 assert.deepEqual(run('bell-states')[0].state,q.basis(2,0));
});
