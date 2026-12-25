import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, counts, parseSize, mathLab } from './big-o.ts';
import { defaults,runMathLab } from './math-lab.ts';
import * as q from '../quantum.ts';

test('text examples: count every card, ordered pair and subset independently',()=>{
  for(const n of [4,8,10]){
    const cards=Array.from({length:n},(_,j)=>j);
    let pairs=0;
    for(const _ of cards)for(const __ of cards)pairs++;
    let subsets:number[][]=[[]];
    for(const c of cards)subsets=[...subsets,...subsets.map(s=>[...s,c])];
    assert.deepEqual(counts(BigInt(n)),{linear:BigInt(cards.length),quadratic:BigInt(pairs),exponential:BigInt(subsets.length),linearWithFactor:100n*BigInt(n)});
  }
  assert.deepEqual(counts(4n),{linear:4n,quadratic:16n,exponential:16n,linearWithFactor:400n});
  assert.deepEqual(counts(8n),{linear:8n,quadratic:64n,exponential:256n,linearWithFactor:800n});
  assert.equal(counts(10n).quadratic,100n);
  assert.equal(counts(10n).linearWithFactor,1000n);
});
test('growth identities and finite inequalities used in the asymptotic proof',()=>{
  const random=q.rng(324);
  for(let i=0;i<100;i++){
    const n=BigInt(1+Math.floor(random()*128));
    const a=counts(n),b=counts(2n*n);
    assert.equal(b.linear,2n*a.linear);
    assert.equal(b.quadratic,4n*a.quadratic);
    assert.equal(b.exponential,a.exponential*a.exponential);
    assert.ok(3n*n+5n<=8n*n);
    assert.ok(a.linear<=a.quadratic);
    assert.equal(BigInt(a.exponential.toString(2).length-1),n);
    const k=BigInt(Math.floor(random()*10));
    // The ratio for fixed k is computed independently from consecutive counts.
    const repeated=(x:bigint,e:bigint)=>{let p=1n;for(let j=0n;j<e;j++)p*=x;return p;};
    const rnNum=a.exponential,rnDen=repeated(n,k);
    const rn1Num=counts(n+1n).exponential,rn1Den=repeated(n+1n,k);
    assert.equal(rn1Num*rnDen*(n+1n)**k,rn1Den*rnNum*2n*n**k);
    // At n >= 4k the eventual ratio is already >= 3/2.
    if(n>=4n*k)assert.ok(2n*rn1Num*rnDen>=3n*rn1Den*rnNum);
    if(n>=2n)assert.ok(n**n>=a.exponential);
  }
});
test('all size settings exact, bounded and validated',()=>{
  for(let n=1;n<=128;n++){
    const out=runMathLab(mathLab,{n:String(n)});
    assert.equal(out[0].value,n+'; '+2*n);
    assert.equal(out[3].value.replace(/ \(\d+ digits\)/g,''),(1n<<BigInt(n))+'; '+(1n<<BigInt(2*n)));
  }
  assert.equal(runMathLab(mathLab,defaults(mathLab))[3].value,'256; 65536');
  assert.equal(parseSize('128'),128n);
  for(const n of ['0','129','-1','2.5','bad',''])assert.throws(()=>parseSize(n));
  assert.throws(()=>counts(257n));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "64; 256");
});

test('every readout for every size matches counts built by adding and doubling',()=>{
  const digits=(x:bigint)=>{const s=String(x);return s.length>15?s+' ('+s.length+' digits)':s;};
  for(let n=1;n<=128;n++){
    let square=0,squareTwice=0,strings=1n,stringsTwice=1n;
    for(let odd=1;odd<2*n;odd+=2)square+=odd;       // the first n odd numbers sum to n²
    for(let odd=1;odd<4*n;odd+=2)squareTwice+=odd;
    for(let bit=0;bit<n;bit++)strings+=strings;
    for(let bit=0;bit<2*n;bit++)stringsTwice+=stringsTwice;
    assert.deepEqual(runMathLab(mathLab,{n:String(n)}).slice(0,5).map(row=>row.value),[
      n+'; '+(n+n), n+'; '+(n+n), square+'; '+squareTwice, digits(strings)+'; '+digits(stringsTwice), n+'00; '+(n+n)+'00',
    ]);
  }
  assert.equal(runMathLab(mathLab,{n:'50'})[3].value,'1125899906842624 (16 digits); 1267650600228229401496703205376 (31 digits)');
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('every label and every message',()=>{
  assert.deepEqual(table({}),{'Input size n; then 2n':'8; 16','Linear n; then 2n':'8; 16','Quadratic n²; then (2n)²':'64; 256','Exponential 2ⁿ; then 2²ⁿ':'256; 65536',
    'Linear with factor 100n; then 200n':'800; 1600','Precision':'Exact counts, not measured time or a prediction for a real algorithm.'});
  assert.deepEqual(controls(),[['Input size n (bits)','8','Whole number from 1 to 128 (up to three digits).']]);
  for(const n of ['0','129'])assert.equal(refusal({n}),'Enter a whole number of bits from 1 to 128.');
  for(const n of ['','-1','2.5','0128'])assert.equal(refusal({n}),'Enter a whole number of bits from 1 to 128 (up to three digits).');
  assert.equal(refusal({n:' 128 '}),'no error');
  for(const n of [0n,257n])assert.equal(failure(()=>counts(n)),'Input size must be from 1 to 256 bits.');
  // 2^49 has 15 digits and is shown alone; 2^50 has 16.
  assert.match(table({n:'49'})['Exponential 2ⁿ; then 2²ⁿ'],/^562949953421312; /);
  assert.deepEqual(guess,{question:'At n = 8, what are the exact quadratic counts n² and (2n)²?',choices:['8; 16','64; 256','64; 128'],answer:1,why:'With the starting n = 8, doubling n multiplies its square by four.'});
});
