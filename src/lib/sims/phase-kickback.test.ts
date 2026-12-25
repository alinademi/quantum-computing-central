import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { probability } from './gate-lab.ts';
import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run,last}=await checkLabs(['phase-kickback']);
test('X eigenstates acquire opposite phases; basis targets become entangled',()=>{
 for(const [target,expected] of [['−',1],['+',0],['0',.5],['1',.5]] as const){
  const steps=run('phase-kickback',{eigen:target});
  close(probability(steps[2].state!,0),expected);
  assert.equal(steps[1].rows!.find(r=>r.label==='Target eigenstate?')!.value,target==='−'||target==='+'?'Yes':'No');
 }
});
test('P kickback gives sin squared half-angle odds for every angle, with target |1⟩ intact',()=>{
 for(const angle of ['0','45','90','180']){
  const phi=+angle*Math.PI/180,steps=run('phase-kickback',{mode:'P',eigen:'1',angle});
  state(steps[1].state!,q.tensor([q.c(Math.SQRT1_2),q.scale(q.expi(phi),Math.SQRT1_2)],q.ket1()));
  close(probability(steps[2].state!,0),Math.sin(phi/2)**2);
  close(probability(last('phase-kickback',{mode:'P',eigen:'0',angle}).state!,0),0);
 }
});

test('general control X expectation includes its initial off-diagonal coherence',()=>{
 for(const control of [q.ket0(),q.plus(),q.fromBloch(.83,1.12)])for(const target of [q.ket0(),q.fromBloch(1.2,-.6)])for(const u of [q.I,q.X,q.P(.72),q.RY(.37)]){
  const [a,b]=control;
  const out=q.tensor(control,target);
  const transformed=out.slice(0,2).concat(q.matVec(u,out.slice(2)));
  const actual=q.inner(transformed,q.matVec(q.kron(q.X,q.I),transformed)).re;
  const overlap=q.inner(target,q.matVec(u,target));
  close(actual,2*q.mul(q.mul(q.conj(a),b),overlap).re);
  const afterH=q.matVec(q.kron(q.H,q.I),transformed);
  close(probability(afterH,0),(1-actual)/2);
 }
 const controlZero=q.tensor(q.ket0(),q.ket0());
 close(q.inner(controlZero,q.matVec(q.kron(q.X,q.I),controlZero)).re,0);
});

import { guess } from './phase-kickback.ts';
test('independent scalar amplitude and eigenphase checks for every menu setting',()=>{
 const r=Math.SQRT1_2;
 const named:Record<string,[number,number]>={'0':[1,0],'1':[0,1],'+':[r,r],'−':[r,-r]};
 for(const mode of ['X','P'])for(const [eigen,[u,v]] of Object.entries(named))for(const angle of ['0','45','90','180']){
  const phi=+angle*Math.PI/180;
  const [w0,w1]=mode==='X'?[v,u]:[u,v*Math.cos(phi)];
  const z=mode==='X'?0:v*Math.sin(phi);
  const steps=run('phase-kickback',{mode,eigen,angle});
  state(steps[1].state!,[q.c(r*u),q.c(r*v),q.c(r*w0),q.c(r*w1,r*z)]);
  state(steps[2].state!,[q.c((u+w0)/2),q.c((v+w1)/2,z/2),q.c((u-w0)/2),q.c((v-w1)/2,-z/2)]);
  const isEigen=mode==='X'?(eigen==='+'||eigen==='−'):(angle==='0'||eigen==='0'||eigen==='1');
  assert.equal(steps[1].rows!.find(row=>row.label==='Target eigenstate?')!.value,isEigen?'Yes':'No');
  const expected=((u-w0)**2+(v-w1)**2+z*z)/4;
  close(probability(steps[2].state!,0),expected);
  if(isEigen){
   const phase=mode==='X'?(eigen==='−'?180:0):eigen==='1'?+angle:0;
   assert.match(steps[1].rows!.find(row=>row.label==='Control before H')!.value,new RegExp('φ = '+phase+'°$'));
  }
 }
 assert.equal(guess.choices[guess.answer],'100%');
});

// Worked by hand: eigenvalue phase and odds of 1, from sin²(φ/2), or from (1 − Re⟨u|U|u⟩)/2 with no eigenstate.
const table:[string,string,string,string|null,string][]=[
 ['X','−','90','180','1'],['X','+','90','0','0'],['X','0','90',null,'0.5'],['X','1','90',null,'0.5'],
 ...['0','45','90','180'].map(a=>['P','0',a,'0','0'] as [string,string,string,string,string]),
 ['P','1','0','0','0'],['P','1','45','45','≈ 0.146447'],['P','1','90','90','0.5'],['P','1','180','180','1'],
 ...['+','−'].flatMap(t=>[['P',t,'0','0','0'],['P',t,'45',null,'≈ 0.0732233'],['P',t,'90',null,'0.25'],['P',t,'180',null,'0.5']] as [string,string,string,string|null,string][]),
];
test('Given each setting, then every title, note, start and row reads as worked out by hand',()=>{
 for(const [mode,eigen,angle,phi,odds] of table){
  const steps=run('phase-kickback',{mode,eigen,angle}),start='|+⟩ |'+eigen+'⟩',yes=phi===null?'No':'Yes',at=[mode,eigen,angle].join(' ');
  assert.deepEqual(steps.map(s=>s.title),['Start state','Controlled '+mode+' on q0, q1','H on q0'],at);
  assert.deepEqual(steps.map(s=>s.start),[start,start,start],at);
  assert.deepEqual(steps.map(s=>s.diagram!.measureWires),[[0],[0],[0]],at);
  assert.equal(steps[2].note,'Started as '+start+', after H: '+(phi===null?'The target is not an eigenstate: the control alone is mixed after the controlled gate.':'H converts the kicked-back relative phase into measurement odds.'),at);
  assert.deepEqual(steps[1].rows!.slice(4),[{label:'Target eigenstate?',value:yes},{label:'Control before H',value:phi===null?'Mixed; no single control ket':'(|0⟩ + exp(iφ)|1⟩)/√2; φ = '+phi+'°'}],at);
  assert.deepEqual(steps[2].rows!.slice(2),[{label:'Target eigenstate?',value:yes},{label:phi===null?'p(control = 1) = (1 − Re⟨u|U|u⟩)/2':'p(control = 1) = sin²(φ/2)',value:odds}],at);
 }
});
import { lab } from './phase-kickback.ts';
test('Given the controls, then the start is X on |−⟩ and the angle shows for P only',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['mode','Controlled gate','X','P'],['eigen','Target state','−','+','0','1'],['angle','P angle (degrees)','90','45','180','0']]);
 assert.equal(lab.controls[2].active!({mode:'P'}),true);assert.equal(lab.controls[2].active!({mode:'X'}),false);
});
test('Given the Guess, then its reason names the lab settings that show 100%, and the lab does not open on them',()=>{
 for(const c of lab.controls)assert.ok(guess.why.includes('"'+c.label+'" to '+({mode:'P',eigen:'1',angle:'180'} as Record<string,string>)[c.key]),c.label);
 assert.equal(guess.question,'The control starts in |+⟩ and the target in |1⟩. Apply a controlled P with angle 180°, then H on the control. P leaves |1⟩ the same up to a phase. What is the ideal chance that the control gives 1?');
 assert.equal(guess.why,'P(180°) multiplies |1⟩ by −1. The minus sign lands on the 1 part of the control, which turns |+⟩ into |−⟩, and H turns that into 1. In the lab, set "Controlled gate" to P, "Target state" to 1 and "P angle (degrees)" to 180, and go to the last step.');
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.notEqual(lab.controls[0].options[0].value,'P');
});
