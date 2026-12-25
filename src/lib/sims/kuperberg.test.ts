import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './kuperberg.ts';

// Expected texts and labels by hand: CNOT then result 0 keeps k + l, result 1 keeps k − l (mod 16).
test('Given every setting, when the lab runs, then titles, notes, rows, conditions and start text are exact',()=>{
 for(const s of [0,1,3,7])for(const k of [1,3,5,7])for(const l of [1,3,5,7]){
  const st=lab.run({s:String(s),k:String(k),l:String(l)});
  assert.deepEqual(st.map(x=>x.title),['Two phase states','Apply CNOT','Measure second qubit','If result 0','If result 1']);
  assert.deepEqual(st.map(x=>x.note),['Labels are known; the multiplier of the hidden shift is encoded as relative phase.','Measure the second qubit next.','Both branches have probability one half.','The first qubit holds the new phase label up to a global phase.','The first qubit holds the new phase label up to a global phase.']);
  for(const x of st)assert.equal(x.start,'two phase states with labels '+k+' and '+l+' and hidden shift '+s);
  assert.deepEqual(st[2].distribution!.labels,['0 (sum)','1 (difference)']);
  assert.deepEqual(st[3].rows,[{label:'New label mod 16',value:String((k+l)%16)}]);
  assert.deepEqual(st[4].rows,[{label:'New label mod 16',value:String((k-l+16)%16)}]);
  assert.equal(st[3].condition!.outcome,'second bit = 0');assert.equal(st[4].condition!.outcome,'second bit = 1');
  for(const x of [st[0],st[1],st[2]])assert.equal(x.rows,undefined);
 }
});
test('Given the Guess, when labels 7 and 5, then the sum 12 has more zeros than the difference 2',()=>{
 assert.equal(guess.question,'First label 7, second label 5: which result gives a new label with more zeros at the end in binary?');
 assert.deepEqual(guess.choices,['Result 0 (sum)','Result 1 (difference)','Both give the same number of zeros']);
 assert.equal(guess.choices[guess.answer],'Result 0 (sum)');
 assert.equal((12).toString(2),'1100');assert.equal((2).toString(2),'10');
 for(const k of [1,3,5,7])for(const l of [1,3,5,7])if(k!==l)assert.equal((k-l)%4===0,(k+l)%4!==0);
 assert.equal(guess.why,'Choose First label 7 and Second label 5, then read New label mod 16 at If result 0 and If result 1: 7 + 5 = 12 is 1100 in binary, two zeros at the end; 7 − 5 = 2 is 0010, one zero. For odd labels the difference wins only if the last two bits agree.');
});
test('Given hostile inputs, when the lab runs, then it refuses them; the menus are as shown',()=>{
 for(const [s,k,l] of [['','1','1'],['0','','1'],['0','1',''],['2','1','1'],['0','2','1'],['0','1','9'],['0','abc','1'],['1e0','1','1'],['0','1','-1']])assert.throws(()=>lab.run({s,k,l}),/^Error: Unsupported Kuperberg lab input\.$/);
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value+'|'+o.label).join(' ')]),[['s','Hidden shift','0|0 1|1 3|3 7|7'],['k','First label','1|1 3|3 5|5 7|7'],['l','Second label','1|1 3|3 5|5 7|7']]);
});
