import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './abelian-hsp.ts';

// Expected values by hand: H = multiples of d in Z_12, coset a + H, annihilator = y with y·d ≡ 0 (mod 12).
test('Given each subgroup step and offset, when the lab runs, then texts, rows and both distributions are exact',()=>{
 for(const d of [1,2,3,4,6,12])for(const a of [0,1,5]){
  const steps=lab.run({d:String(d),a:String(a)});
  assert.equal(steps.length,2);
  const H=[...Array(12).keys()].filter(x=>x%d===0),coset=H.map(h=>(h+a)%12),ann=[...Array(12).keys()].filter(y=>y*d%12===0);
  assert.equal(steps[0].title,'Coset input');assert.equal(steps[0].note,'Each element of the coset has the same chance.');
  assert.equal(steps[1].title,'Fourier sample');assert.equal(steps[1].note,'Only outcomes y whose character equals 1 on all of H are possible.');
  for(const s of steps){assert.equal(s.start,'equal amplitudes on coset '+a+'+H, step '+d);assert.deepEqual(s.distribution!.labels,[...Array(12).keys()].map(String));}
  assert.deepEqual(steps[0].rows,[{label:'Subgroup size',value:String(H.length)}]);
  assert.deepEqual(steps[1].rows,[{label:'Annihilator',value:ann.join(', ')}]);
  for(let y=0;y<12;y++){
   assert.equal(steps[0].distribution!.p[y],coset.includes(y)?1/H.length:0);
   assert.equal(steps[1].distribution!.p[y],ann.includes(y)?1/ann.length:0);
  }
  assert.equal(ann.length*H.length,12);
 }
});
test('Given the Guess, when step 4 and offset 1, then the multiples of 3 and not the coset itself',()=>{
 assert.equal(guess.question,'Subgroup step 4 and coset offset 1: the coset is 1, 5, 9. Which Fourier outcomes are possible?');
 assert.deepEqual(guess.choices,['1, 5, 9','0, 4, 8','0, 3, 6, 9']);
 assert.equal(guess.choices[guess.answer],[0,3,6,9].join(', '));
 assert.equal(guess.why,'Set Subgroup step d to 4 and Coset offset to 1. The possible outcomes are the multiples of 3, because 12/4 = 3; the offset changes only phases, not where the peaks are.');
});
test('Given hostile inputs, when the lab runs, then it refuses them; the menus are as shown',()=>{
 for(const [d,a] of [['','0'],['3',''],['5','0'],['3','2'],['1e1','0'],['3','0.0'],['NaN','0'],['3','-1']])assert.throws(()=>lab.run({d,a}),/^Error: Unsupported cyclic HSP lab input\.$/);
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value+'|'+o.label).join(' ')]),[['d','Subgroup step d','1|1 2|2 3|3 4|4 6|6 12|12'],['a','Coset offset','0|0 1|1 5|5']]);
});
