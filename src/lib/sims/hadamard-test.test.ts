import test from 'node:test';
import assert from 'node:assert/strict';
import { draw } from '../quantum.ts';
import { stepDistribution } from './gate-lab.ts';
import { guess } from './hadamard-test.ts';
import { checkLabs,close } from './gate-lab-checks.ts';

const {run,last}=await checkLabs(['hadamard-test']);
test('Hadamard test matches independent signed scalar expectations for every setting',()=>{
 const directions:Record<string,[number,number]>={'+':[1,0],'+i':[0,0],'0':[0,1],'1':[0,-1],'−':[-1,0]};
 for(const [state,[x,z]] of Object.entries(directions))for(const unitary of ['P','X','Z'])for(const angle of [90,45,180,0])for(const part of ['Real','Imaginary']){
  const a=angle*Math.PI/180,p=(1-z)/2;
  const re=unitary==='P'?1-p+p*Math.cos(a):unitary==='X'?x:z,im=unitary==='P'?p*Math.sin(a):0;
  const E=part==='Real'?re:im,v={state,unitary,angle:String(angle),part};
  const s=run('hadamard-test',v),r=s.at(-1)!;
  close(r.distribution!.p[0],(1+E)/2,1e-12);close(r.distribution!.p[1],(1-E)/2,1e-12);
  assert.deepEqual(r.estimate!.values,[1,-1]);
  assert.deepEqual(r.distribution!.p,stepDistribution(s.at(-2)!)!.p);
 }
});
test('cardinal phase test has exact forbidden outcomes in all-wire and helper sampling',()=>{
 const s=run('hadamard-test',{state:'1',unitary:'P',angle:'180',part:'Real'});
 assert.deepEqual(stepDistribution(s.at(-2)!,true)!.p,[0,0,0,1]);
 assert.equal(draw(stepDistribution(s.at(-2)!,true)!.p,()=>0),3);
 assert.deepEqual(s.at(-1)!.distribution!.p,[0,1]);
 const w=run('hadamard-test',{state:'1',unitary:'P',angle:'90',part:'Imaginary'});
 assert.deepEqual(stepDistribution(w.at(-2)!,true)!.p,[0,1,0,0]);
 assert.deepEqual(w.at(-1)!.distribution!.p,[1,0]);
 assert.equal(draw(w.at(-1)!.distribution!.p,()=>0),0);
});
test('computed Guess: ⟨−|X|−⟩ = −1 has imaginary part 0',()=>{
 assert.equal(guess.choices[guess.answer],'50%');
 close(last('hadamard-test',{state:'1',unitary:'P',angle:'90',part:'Imaginary'}).distribution!.p[0],1,1e-12);
});

// ⟨ψ|U|ψ⟩ worked by hand for the menu states. P(φ) gives p₀ + p₁e^(iφ), X gives 2 Re(a₀* a₁), Z gives p₀ − p₁.
import { lab } from './hadamard-test.ts';
test('Given each setting, then every title, note, label and row reads as worked out by hand',()=>{
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['state','Data state','+','+i','0','1','−'],['unitary','U','P','X','Z'],['angle','P angle (degrees)','90','45','180','0'],['part','Estimate','Real','Imaginary']]);
 const split:Record<string,[string,string]>={'90':['0.5','0.5'],'45':['0.853553','0.353553'],'180':['0','0'],'0':['1','0']};
 const one:Record<string,[string,string]>={'90':['0','1'],'45':['0.707107','0.707107'],'180':['-1','0'],'0':['1','0']};
 for(const state of ['+','+i','0','1','−'])for(const unitary of ['P','X','Z'])for(const angle of ['90','45','180','0'])for(const part of ['Real','Imaginary']){
  assert.equal(lab.controls[2].active!({state,unitary,angle,part}),unitary==='P');
  const k=part==='Real'?0:1,at=[state,unitary,angle,part].join(' '),steps=run('hadamard-test',{state,unitary,angle,part}),start='|0⟩ |'+state+'⟩';
  const X:Record<string,string>={'+':'1','−':'-1'},Z:Record<string,string>={'0':'1','1':'-1'};
  const want=unitary==='P'?(state==='0'?['1','0']:state==='1'?one[angle]:split[angle])[k]:k?'0':(unitary==='X'?X:Z)[state]??'0';
  assert.deepEqual(steps.map(s=>s.start),steps.map(()=>start),at);
  assert.deepEqual(steps.map(s=>s.title),['Start state','H on q0','Controlled U on q0, q1',...(k?['S† on q0']:[]),'H on q0','Measure only helper q0'],at);
  assert.equal(steps.at(-2)!.note,'Started as '+start+', after H: Read only the helper q0. Count 0 as +1 and 1 as −1.');
  assert.deepEqual(steps.at(-2)!.diagram!.measureWires,[0]);
  const end=steps.at(-1)!;
  assert.equal(end.note,'Each shot gives one result: 0 counts as +1 and 1 as −1. The average of many shots estimates the '+(k?'imaginary':'real')+' part of ⟨ψ|U|ψ⟩.');
  assert.deepEqual(end.rows!.map(r=>[r.label,r.value]),[['Chance of 0 minus chance of 1',want],[part+' part of ⟨ψ|U|ψ⟩, computed directly',want]],at);
  assert.deepEqual([end.distribution!.labels,end.measuredWires,end.estimate!.label],[['0','1'],[0],(k?'imaginary':'real')+' part']);
 }
});
test('Given the Guess, then its reason names the lab settings and both chances are the lab\'s',()=>{
 for(const label of ['Data state','U','Estimate'])assert.ok(guess.why.includes('"'+label+'" to '),label);
 assert.deepEqual(guess.choices,['0%','50%','100%']);
 assert.equal(guess.question,'The data state is |−⟩ and the gate is X. You run the test for the imaginary part. What is the ideal chance that the helper gives 0?');
 assert.equal(guess.why,'X turns |−⟩ into −|−⟩, so the overlap is −1. That is a real number. Its imaginary part is 0, so the helper gives 0 and 1 equally often. In the lab, set "Data state" to −, "U" to X and "Estimate" to Imaginary, and go to the last step. With Real, the chance of 0 is 0%.');
 assert.equal(last('hadamard-test',{state:'−',unitary:'X',part:'Real'}).distribution!.p[0],0);
 close(last('hadamard-test',{state:'−',unitary:'X',part:'Imaginary'}).distribution!.p[0],.5,1e-12);
});
