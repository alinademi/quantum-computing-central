import test from 'node:test';
import assert from 'node:assert/strict';
import { draw, probs } from '../quantum.ts';
import { stepDistribution } from './gate-lab.ts';
import { guess } from './swap-test.ts';
import { checkLabs,close } from './gate-lab-checks.ts';

const {run,last}=await checkLabs(['swap-test']);
test('SWAP helper odds match independent geometric formula for every selected Bloch direction',()=>{
 const v:Record<string,number[]>={'0':[0,0,1],'1':[0,0,-1],'+':[1,0,0],'+i':[0,1,0]};
 for(const [a,r] of Object.entries(v))for(const theta of [0,30,45,60,90,120,180])for(const phi of [0,45,90,180,270]){
  const t=theta*Math.PI/180,f=phi*Math.PI/180,dot=r[0]*Math.sin(t)*Math.cos(f)+r[1]*Math.sin(t)*Math.sin(f)+r[2]*Math.cos(t);
  const s=run('swap-test',{a,theta:String(theta),phi:String(phi)}),end=s.at(-1)!;
  close(end.distribution!.p[0],(3+dot)/4,1e-12);close(end.distribution!.p[1],(1-dot)/4,1e-12);
  assert.deepEqual(end.estimate!.values,[1,-1]);
  assert.deepEqual(end.distribution!.p,stepDistribution(s.at(-2)!)!.p);
 }
});
test('identical states at the poles and equator have no forbidden sampled outcomes',()=>{
 for(const [a,theta,phi] of [['0','0','90'],['1','180','90'],['+','90','0'],['+i','90','90']]){
  const s=run('swap-test',{a,theta,phi});
  const p=stepDistribution(s.at(-2)!,true)!.p;
  assert.ok(p.slice(4).every(x=>x===0));
  assert.equal(s.at(-1)!.distribution!.p[1],0);
  if(a==='1'){
   assert.deepEqual(p,[0,0,0,1,0,0,0,0]);
   assert.equal(draw(p,()=>0),3);
  }
  if(a==='0')assert.equal(draw(p,()=>0),0);
 }
});
test('computed Guess: |⟨+|1⟩|² = 1/2 gives (1 + 1/2)/2, and orthogonal states give 1/2',()=>{
 assert.equal(guess.choices[guess.answer],'75%');
 for(const phi of ['0','45','90','180','270'])close(last('swap-test',{a:'+',theta:'180',phi}).distribution!.p[0],.75,1e-12);
 close(last('swap-test',{a:'0',theta:'180',phi:'0'}).distribution!.p[0],.5,1e-12);
});

// F = (1 + r·s)/2 for unit Bloch vectors. cos 30° = √3/2, cos 45° = sin 45° = √2/2.
import { lab } from './swap-test.ts';
test('Given each setting, then every title, note, start, label and row reads as worked out by hand',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['a','First pure state','0','1','+','+i'],['theta','Second polar angle (degrees)','90','0','30','45','60','120','180'],['phi','Second azimuth (degrees)','0','45','90','180','270']]);
 const cos:Record<string,number>={'0':1,'30':Math.sqrt(3)/2,'45':Math.SQRT1_2,'60':.5,'90':0,'120':-.5,'180':-1},sin:Record<string,number>={'0':0,'30':.5,'45':Math.SQRT1_2,'60':Math.sqrt(3)/2,'90':1,'120':Math.sqrt(3)/2,'180':0};
 const x:Record<string,number>={'0':1,'45':Math.SQRT1_2,'90':0,'180':-1,'270':0},y:Record<string,number>={'0':0,'45':Math.SQRT1_2,'90':1,'180':0,'270':-1};
 for(const a of ['0','1','+','+i'])for(const theta of Object.keys(cos))for(const phi of Object.keys(x)){
  const steps=run('swap-test',{a,theta,phi}),start='|0⟩ |'+a+'⟩ and second state at θ='+theta+'°, φ='+phi+'°',at=start;
  const F=(1+(a==='0'?cos[theta]:a==='1'?-cos[theta]:sin[theta]*(a==='+'?x:y)[phi]))/2,shown=String(Number(F.toPrecision(6)));
  assert.deepEqual(steps.map(s=>s.start),steps.map(()=>start),at);
  assert.deepEqual(steps.map(s=>s.title),['Start state','H on q0','Controlled SWAP on q0, q1, q2','H on q0','Measure only helper q0'],at);
  assert.equal(steps[3].note,'Started as '+start+', after H: Measure q0 only. Its chance of 0 minus its chance of 1 equals the squared overlap of the two states.');
  assert.deepEqual(steps[3].diagram!.measureWires,[0]);
  if(theta==='180')probs(steps[0].state!).forEach((p,i)=>close(p,i===(a==='1'?3:1)?(a==='0'||a==='1'?1:.5):i===3&&a[0]==='+'?.5:0));
  const end=steps[4];
  assert.equal(end.note,'Every shot starts from a fresh pair of states and a fresh helper. An estimate below 0 comes from the randomness of the shots. The exact squared overlap is never negative.');
  assert.deepEqual(end.rows!.map(r=>[r.label,r.value]),[['2 × chance of 0 − 1',shown],['Squared overlap, computed directly',shown]],at);
  assert.deepEqual([end.distribution!.labels,end.measuredWires,end.estimate!.label],[['0','1'],[0],'squared overlap']);
 }
});
test('Given the Guess, then its reason names the lab settings that show it',()=>{
 for(const c of lab.controls.slice(0,2))assert.ok(guess.why.includes('"'+c.label+'" to '),c.label);
 // (1 + 1/√2)/2 ≈ 0.854 is what comes out without the square.
 assert.deepEqual(guess.choices,['62.5%','75%','about 85%']);
 assert.equal(guess.question,'The two states are |+⟩ and |1⟩. What is the ideal chance that the helper gives 0?');
 assert.equal(guess.why,'The inner product of |+⟩ and |1⟩ is 1/√2, so the squared overlap is 1/2. The chance of 0 is (1 + 1/2)/2. If you forget the square, you get about 85%. In the lab, set "First pure state" to + and "Second polar angle (degrees)" to 180, and go to the last step.');
});
