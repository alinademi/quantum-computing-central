import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as g from './gate-lab.ts';
import { landauer,guess } from './reversible.ts';

import { checkLabs,close,state } from './gate-lab-checks.ts';
const {run}=await checkLabs(['reversible']);
test('Landauer bound uses exact SI Boltzmann constant and scales linearly with temperature',()=>{
 for(const [T,J] of [[300,2.870978885078724e-21],[77,7.368845805035391e-22],[4,3.8279718467716317e-23],[1,9.569929616929079e-24]])close(landauer(T)/J,1,1e-12);
 for(const t of [-1,0,Infinity,NaN])assert.throws(()=>landauer(t),RangeError);
});
test('Toffoli lab preserves both inputs and flips target only for 11',()=>{for(const input of g.bits(3)){const first=run('reversible',{input})[2].state!;const i=parseInt(input,2);state(first,q.basis(3,i>=6?i^1:i));}});

test('Fredkin preserves all information and computes AND into a zero target',()=>{for(const input of g.bits(3)){const steps=run('reversible',{input,gate:'Fredkin'});const [a,b,t]=[...input].map(Number);state(steps[2].state!,q.basis(3,4*a+2*(a?t:b)+(a?b:t)));state(steps[3].state!,g.bstate(input));}});

test('classical NAND, AND and NOT outputs are available with constant inputs',()=>{for(const a of [0,1])for(const b of [0,1]){const t=run('reversible',{input:''+a+b+1,gate:'Toffoli'})[2];close(g.probability(t.state!,2),1-a*b);const f=run('reversible',{input:''+a+b+0,gate:'Fredkin'})[2];close(g.probability(f.state!,2),a*b);}for(const a of [0,1]){const f=run('reversible',{input:''+a+'01',gate:'Fredkin'})[2];close(g.probability(f.state!,2),1-a);}});

test('uniform-input AND loses conditional entropy; reversible gates have no logical erasure',()=>{
 for(const gate of ['Toffoli','Fredkin'])for(const input of g.bits(3))for(const [temp,J] of [['300',2.870978885078724e-21],['77',7.368845805035391e-22],['4',3.8279718467716317e-23],['1',9.569929616929079e-24]] as const){
  const steps=run('reversible',{input,gate,temp});
  const lost=steps[0].rows!.find(r=>r.label==='Bits lost on average, for fair independent inputs')!;
  close(Number(lost.value),.75*Math.log2(3),1e-5);
  const heat=steps[0].rows!.find(r=>r.label==='Lower limit on the average heat, one fair bit (J)')!;
  close(Number(heat.value)/J,1,5e-5);
  assert.match(steps[0].note,/not heat per AND gate/);
  for(const s of steps.slice(2))assert.equal(s.rows!.find(r=>r.label==='Information lost')?.value,'0 bits lost, so the bound sets no smallest heat. Real hardware can still give off heat.');
 }
});

test('computed Guess: Fredkin swaps the last two bits of 110',()=>assert.equal(guess.choices[guess.answer],'101'));

// Truth tables written out by hand, inputs 000 to 111.
import { lab } from './reversible.ts';
test('Given each setting, then every title, note, label and row reads as worked out by hand',()=>{
 const inputs=['000','001','010','011','100','101','110','111'];
 const out:Record<string,string[]>={Toffoli:['000','001','010','011','100','101','111','110'],Fredkin:['000','001','010','011','100','110','101','111']};
 const both='1 for every a, because b and target are both 1',AND='AND(a,b)',NAND='NAND(a,b)';
 const third:Record<string,string[]>={Toffoli:[AND,NAND,AND,NAND,AND,NAND,AND,NAND],Fredkin:[AND,'NOT a',AND,both,AND,'NOT a',AND,both]};
 const heat:Record<string,string>={'300':'2.8710e-21','77':'7.3688e-22','4':'3.8280e-23','1':'9.5699e-24'};
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,...c.options.map(o=>o.value)]),[['input','a,b,target','110','000','001','010','011','100','101','111'],['gate','Reversible gate','Toffoli','Fredkin'],['temp','Erasure temperature (K)','300','77','4','1']]);
 for(const [i,input] of inputs.entries())for(const gate of ['Toffoli','Fredkin'])for(const temp of ['300','77','4','1']){
  const steps=run('reversible',{input,gate,temp}),name=(gate==='Toffoli'?'Toffoli':'Controlled SWAP')+' on q0, q1, q2',info=['Information lost','0 bits lost, so the bound sets no smallest heat. Real hardware can still give off heat.'];
  assert.deepEqual(steps.map(s=>s.title),['Irreversible AND','Start state',name,name]);
  assert.equal(steps[0].note,'Keep only a AND b, and throw a and b away. Two fair, independent input bits hold 2 bits of information, and their AND holds about 0.811 bits. So on average about 1.189 bits are lost. The heat row is a lower limit on the average heat of resetting one fair bit to 0, with a heat bath that was not linked to the bit before. It is not heat per AND gate.');
  assert.ok(steps[3].note.endsWith(': The second use undoes the first. The input is back.'));
  assert.deepEqual(steps.map(s=>s.rows?.map(r=>[r.label,r.value])),[[['a AND b for this input',i>=6?'1':'0'],['Bits lost on average, for fair independent inputs','1.18872'],['Lower limit on the average heat, one fair bit (J)',heat[temp]]],undefined,[['Output bits',out[gate][i]],['Third bit logic',third[gate][i]],info],[info]]);
  state(steps[1].state!,q.basis(3,i));state(steps[2].state!,q.basis(3,parseInt(out[gate][i],2)));state(steps[3].state!,q.basis(3,i));
 }
});
test('Given the Guess, then its reason names the lab settings and the row that shows it',()=>{
 for(const label of ['a,b,target','Reversible gate'])assert.ok(guess.why.includes('"'+label+'" to '),label);
 assert.ok(guess.why.includes('read "Output bits" in step 3'));
 assert.deepEqual(guess.choices,['001','111','101']);
 assert.equal(guess.question,'Put 110 through the Fredkin gate once. What comes out?');
 assert.equal(guess.why,'The first bit is 1, so the gate swaps the last two bits, 1 and 0. The third bit is now a AND b. The bit b has moved, but nothing is lost: a second use brings 110 back. In the lab, set "a,b,target" to 110 and "Reversible gate" to Fredkin, and read "Output bits" in step 3.');
});
