import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './discrete-log.ts';

// Expected values come from the rule su + v ≡ 0 (mod r), worked out by hand, not from the lab.
const inv=(u:number,r:number)=>{for(let x=1;x<r;x++)if(u*x%r===1)return x;throw Error('no inverse');};
test('Given each prime order and secret, when the lab runs, then the texts, rows and support follow su + v = 0 mod r',()=>{
 for(const r of [3,5,7])for(const s of [0,1,2]){
  const steps=lab.run({r:String(r),s:String(s)});
  assert.equal(steps.length,1);
  const [st]=steps;
  assert.equal(st.title,'Fourier sample of kernel coset');
  assert.equal(st.note,'For a nonzero u, invert u modulo the prime r and solve su+v≡0 (mod r). This toy uses the zero coset; other cosets have the same odds.');
  assert.equal(st.start,'uniform superposition on the zero kernel coset of the selected prime-order group');
  assert.deepEqual(st.rows,[{label:'Group order',value:String(r)},{label:'Secret exponent',value:String(s)},{label:'Chance that u is not 0',value:(r-1)+'/'+r}]);
  const d=st.distribution!;
  assert.equal(d.labels.length,r*r);
  for(let u=0;u<r;u++)for(let v=0;v<r;v++){
   const i=u*r+v,allowed=v===((r-s*u%r)%r);
   assert.equal(d.labels[i],u+', '+v);
   assert.equal(d.p[i],allowed?1/r:0);
   if(allowed&&u)assert.equal((r-v)*inv(u,r)%r,s);
  }
 }
});
test('Given the Guess at order 7 and secret 2, when u = 3, then v = 1 and the reason names the controls',()=>{
 assert.equal(guess.question,'With prime group order 7 and secret exponent 2, a sample has first coordinate 3. What is its second coordinate v?');
 assert.deepEqual(guess.choices,['3','6','1']);
 assert.equal(guess.choices[guess.answer],String((7-2*3%7)%7));
 assert.equal(guess.why,'Choose Prime group order 7 and Secret exponent 2. The rule su + v ≡ 0 (mod 7) gives v ≡ −6 ≡ 1. The pair 3, 6 has chance 0: the sign matters.');
});
test('Given hostile inputs, when the lab runs, then it refuses them',()=>{
 for(const [r,s] of [['','0'],['3',''],['4','1'],['2','0'],['7','3'],['1e1','0'],['3','0.5'],['3',' 1x'],['NaN','0']])assert.throws(()=>lab.run({r,s}),/^Error: Unsupported discrete log lab input\.$/);
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value+'|'+o.label).join(' ')]),[['r','Prime group order','3|3 5|5 7|7'],['s','Secret exponent','0|0 1|1 2|2']]);
});
