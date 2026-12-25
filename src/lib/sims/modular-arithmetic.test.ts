import test from 'node:test';
import assert from 'node:assert/strict';
import {guess, mod, gcd, euclid, orderOrbit, parseInteger, mathLab} from './modular-arithmetic.ts';
import {defaults, runMathLab} from './math-lab.ts';
const refMod=(a:bigint,N:bigint)=>((a%N)+N)%N;

test('worked examples and all boundary conventions',()=>{
  assert.equal(mod(7n,5n),2n);
  assert.equal(mod(-2n,5n),3n);
  assert.equal(gcd(48n,18n),6n);
  const steps=euclid(48n,18n).steps;
  assert.deepEqual(steps.map(s=>[s.dividend,s.divisor,s.quotient,s.remainder]),[[48n,18n,2n,12n],[18n,12n,1n,6n],[12n,6n,2n,0n]]);
  assert.deepEqual(orderOrbit(2n,21n),[1n,2n,4n,8n,16n,11n,1n]);
  assert.deepEqual([0n,1n,2n,3n,4n].map(x=>mod(2n**x,4n)),[1n,2n,0n,0n,0n]);
  assert.throws(()=>orderOrbit(2n,4n),/gcd/);
  assert.equal(gcd(0n,0n),0n);
  assert.equal(gcd(-21n,0n),21n);
  assert.equal(gcd(0n,-8n),8n);
  assert.deepEqual(orderOrbit(0n,1n),[0n,0n]);
  assert.throws(()=>mod(1n,0n),/positive/);
  assert.throws(()=>mod(1n,-2n),/positive/);
});

test('signed residues and gcd agree with independent small integer enumeration',()=>{
  for(let x=-24;x<=24;x++)for(let y=-24;y<=24;y++){
    let d=0;
    for(let j=1;j<=Math.max(Math.abs(x),Math.abs(y));j++)if(x%j===0&&y%j===0)d=j;
    const a=BigInt(x), b=BigInt(y);
    const data=euclid(a,b);
    assert.equal(data.gcd,BigInt(d));
    data.steps.forEach(({dividend,divisor,quotient,remainder})=>{
      assert.equal(dividend,quotient*divisor+remainder);
      assert.ok(remainder>=0n&&remainder<divisor);
    });
    for(let n=1;n<=16;n++){
      const N=BigInt(n), r=BigInt(x-n*Math.floor(x/n)), s=BigInt(y-n*Math.floor(y/n));
      assert.equal(mod(a,N),r);
      assert.equal(mod(a+b,N),refMod(r+s,N));
      assert.equal(mod(a*b,N),refMod(r*s,N));
    }
  }
});

test('first return exists exactly for units, checked by independently computing integer powers',()=>{
  for(let N=1n;N<=32n;N++)for(let a=-N;a<=N;a++){
    const isUnit=Array.from({length:Number(N)},(_,j)=>BigInt(j)).some(j=>refMod(a*j,N)===refMod(1n,N));
    assert.equal(gcd(a,N)===1n,isUnit);
    const powers=Array.from({length:Number(N)+1},(_,j)=>refMod(a**BigInt(j),N));
    const r=powers.findIndex((x,j)=>j>0&&x===powers[0]);
    assert.equal(r>0,isUnit);
    if(isUnit){
      const orbit=orderOrbit(a,N);
      assert.deepEqual(orbit,powers.slice(0,r+1));
      assert.equal(new Set(orbit.slice(0,-1)).size,r);
      for(let j=0n;j<3n;j++)assert.equal(mod(a**(j+BigInt(r)),N),refMod(a**j,N));
    }else assert.throws(()=>orderOrbit(a,N),/gcd/);
  }
});

test('integer values beyond Number safe range stay exact, and invalid inputs are rejected',()=>{
  const x=1234567890123456789012345678901234567890n;
  assert.equal(parseInteger(String(x),'x'),x);
  assert.equal(gcd(x*3n,x*7n),x);
  assert.equal(mod(-x,10n),0n);
  assert.equal(mod(-x-2n,10n),8n);
  assert.equal(mod(-x-2n,97n),refMod(-x-2n,97n));
  assert.throws(()=>parseInteger('1e9','x'),/integer/);
  assert.throws(()=>parseInteger('9'.repeat(41),'x'),/40/);
  const d=defaults(mathLab);
  assert.equal(runMathLab(mathLab,d)[7].value,'6');
  assert.equal(runMathLab(mathLab,{a:'-2',b:'0',N:'5'})[0].value,'3');
  assert.equal(runMathLab(mathLab,{a:'2',b:'0',N:'4'})[7].value,'Undefined: a and N are not coprime.');
  assert.throws(()=>runMathLab(mathLab,{...d,N:'0'}),/1 to 256/);
  for(const N of ['257','','x','1.5'])assert.throws(()=>runMathLab(mathLab,{...d,N}),/1 to 256/);
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "6");
});

// Every readout, against values worked out by hand.
test('every lab readout for a unit, a non-unit and the largest modulus',()=>{
  const values=(v:Record<string,string>)=>runMathLab(mathLab,v).map(r=>r.value);
  assert.deepEqual(values(defaults(mathLab)),['2','6','8','12','2 = 0 × 48 + 2; 48 = 24 × 2 + 0','2','1','6','1 → 2 → 4 → 8 → 16 → 11 → 1','Exact integers.']);
  assert.deepEqual(values({a:'-2',b:'0',N:'4'}),['2','0','2','0','No divisions needed.','2','2','Undefined: a and N are not coprime.','No return to the multiplicative identity.','Exact integers.']);
  assert.equal(values({a:'3',b:'0',N:'256'})[7],'64');
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('modulus 1, every label, and every message',()=>{
  assert.deepEqual(table({a:'7',b:'3',N:'1'}),{
    'a mod N':'0','b mod N':'0','(a + b) mod N':'0','ab mod N':'0',
    'Euclid’s divisions (using absolute values)':'7 = 2 × 3 + 1; 3 = 3 × 1 + 0',
    'gcd(a,b)':'1','gcd(a,N)':'1','Multiplicative order of a':'1','Powers from exponent 0 to first return':'0 → 0',
    'Arithmetic':'Exact integers. Modulus 1 has only residue 0, also its multiplicative identity.',
  });
  assert.deepEqual(controls(),[['Integer a','2','Try a negative number, such as -2.'],['Integer b','48','Used in the sum, product and gcd.'],['Modulus N','21','A whole number from 1 to 256.']]);
  for(const N of ['0','-1','-021','257','x','','1.5','1'+'0'.repeat(50)])assert.equal(refusal({N}),'Modulus N must be a whole number from 1 to 256.');
  assert.equal(table({N:'0'.repeat(45)+'21'})['a mod N'],'2');
  assert.equal(table({N:'+0256',a:'257'})['a mod N'],'1');
  for(const key of ['a','b']){
    assert.equal(refusal({[key]:'9'.repeat(40)}),'no error');
    for(const bad of ['9'.repeat(41),'1.5'])assert.equal(refusal({[key]:bad}),key+' must be an integer of at most 40 digits.');
  }
  assert.equal(failure(()=>mod(1n,0n)),'The modulus N must be positive.');
  assert.equal(failure(()=>orderOrbit(2n,4n)),'Multiplicative order needs gcd(a,N) = 1.');
  assert.deepEqual(guess,{question:'At a = 2 and N = 21, what is the multiplicative order?',choices:['6','3','21'],answer:0,
    why:'At the starting a and N, the residues of powers 1 through 6 are 2, 4, 8, 16, 11, 1; the first return to 1 is at 6.'});
});
