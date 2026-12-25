import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess, relationGrid } from './regev-factoring.ts';

// Expected values by hand with BigInt powers, not from the lab.
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
test('Given every setting, when the lab runs, then titles, notes and every row are exact',()=>{
 for(const N of [15,21,35])for(const bases of ['2,11','4,13','2,13'])for(const B of [4,8,12]){
  const [a,b]=bases.split(',').map(Number),rel:[number,number,number][]=[];
  for(let i=0;i<B;i++)for(let j=0;j<B;j++){const x=Number(BigInt(a)**BigInt(i)*BigInt(b)**BigInt(j)%BigInt(N));if((i||j)&&x*x%N===1)rel.push([i,j,x]);}
  const st=lab.run({N:String(N),bases,bound:String(B)});
  assert.equal(st[0].title,'Search a small exponent grid');assert.equal(st[0].note,'Products of powers are classically enumerated, not quantum Fourier samples.');
  assert.equal(st[1].title,'Use nontrivial roots');assert.equal(st[1].note,'Only residues other than ±1 split N by this method.');
  assert.deepEqual(st[0].rows,[{label:'Bases',value:bases},{label:'Exponent pairs',value:String(B*B)},{label:'Squared-residue relations',value:String(rel.length)},...rel.map(([i,j,x])=>({label:'('+i+', '+j+') → residue',value:String(x)}))]);
  assert.deepEqual(st[1].rows,rel.filter(([,,x])=>x!==1&&x!==N-1).map(([,,x])=>({label:'Root '+x+' gives gcds',value:gcd(x-1,N)+', '+gcd(x+1,N)})));
 }
});
test('Given the Guess, when N = 35 and bases 2, 13, then the root 29 gives 7 and 5',()=>{
 assert.equal(guess.question,'N = 35, bases 2 and 13: the pair (0, 2) gives 13² mod 35 = 29, and 29² ≡ 1 (mod 35). Which two numbers do gcd(29 − 1, 35) and gcd(29 + 1, 35) give?');
 assert.deepEqual(guess.choices,['28 and 30','7 and 5','1 and 35']);
 assert.equal(13*13%35,29);assert.equal(29*29%35,1);
 assert.equal(guess.choices[guess.answer],gcd(28,35)+' and '+gcd(30,35));
 assert.equal(guess.why,'Set Odd composite to 35 and Exponent bases to 2,13. The row for (0, 2) shows root 29 and the numbers 7 and 5: 28 = 4 · 7 and 30 = 6 · 5, and 7 · 5 = 35.');
 assert.deepEqual(relationGrid(35,2,13,4).find(z=>z.i===0&&z.j===2),{i:0,j:2,x:29,relation:true,useful:true,factors:[7,5]});
});
test('Given hostile inputs, when the lab runs, then it refuses them; the menus are as shown',()=>{
 for(const [N,bases,bound] of [['','2,11','4'],['15','','4'],['15','2,11',''],['16','2,11','4'],['15','3,11','4'],['15','2,11','5'],['15','2, 11','4'],['1e1','2,11','4']])assert.throws(()=>lab.run({N,bases,bound}),/^Error: Unsupported relation grid input\.$/);
 assert.deepEqual(lab.controls.map(c=>[c.key,c.label,c.options.map(o=>o.value+'|'+o.label).join(' ')]),[['N','Odd composite','15|15 21|21 35|35'],['bases','Exponent bases','2,11|2,11 4,13|4,13 2,13|2,13'],['bound','Grid side','4|4 8|8 12|12']]);
});
