import test from 'node:test';
import assert from 'node:assert/strict';
import { guess, continuedFraction, convergents, closestFraction, floorDiv, mathLab } from './continued-fractions.ts';
import { defaults, runMathLab } from './math-lab.ts';
import { orderOrbit } from './modular-arithmetic.ts';

const f = (numerator: bigint, denominator: bigint) => ({ numerator, denominator });
const abs = (n: bigint) => n < 0n ? -n : n;
function coprime(p: bigint, q: bigint) {
  for (let k = 2n; k <= q; k++) if (p % k === 0n && q % k === 0n) return false;
  return true;
}
function backward(a: bigint[]) {
  let n = a[a.length - 1], d = 1n;
  for (let k = a.length - 2; k >= 0; k--) [n, d] = [a[k] * n + d, n];
  return f(n, d);
}
function equal(n: bigint, d: bigint, p: bigint, q: bigint) { return n * q === p * d; }

test('worked fractions, negative floor, integer and zero cases, alternate ending', () => {
  assert.deepEqual(continuedFraction(7n, 3n), [2n, 3n]);
  assert.deepEqual(continuedFraction(-7n, 3n), [-3n, 1n, 2n]);
  assert.equal(floorDiv(-7n, 3n), -3n);
  assert.deepEqual(continuedFraction(21n, 7n), [3n]);
  assert.deepEqual(continuedFraction(0n, 123n), [0n]);
  assert.deepEqual(convergents([2n, 2n, 1n]).at(-1), f(7n, 3n));
  const c = continuedFraction(171n, 1024n);
  assert.deepEqual(c, [0n, 5n, 1n, 84n, 2n]);
  assert.deepEqual(convergents(c), [f(0n, 1n), f(1n, 5n), f(1n, 6n), f(85n, 509n), f(171n, 1024n)]);
  assert.equal(abs(171n * 6n - 1024n) * 3072n, 1024n * 6n);
  assert.deepEqual(continuedFraction(2n,7n), [0n,3n,2n]);
  assert.deepEqual(convergents([0n,3n,2n]), [f(0n,1n),f(1n,3n),f(2n,7n)]);
  assert.deepEqual(closestFraction(2n,7n,2n), f(1n,2n));
});

test('every prefix evaluated backwards, recurrence, determinant, reduced denominators, exact endpoint and approximation', () => {
  for (let n = -32n; n <= 32n; n++) for (let d = 1n; d <= 32n; d++) {
    const a = continuedFraction(n,d), c = convergents(a);
    assert.ok(a.slice(1).every(t => t > 0n));
    if (a.length > 1) assert.ok(a.at(-1)! >= 2n);
    const end = c.at(-1)!;
    assert.ok(equal(n,d,end.numerator,end.denominator));
    for (let k = 0; k < c.length; k++) {
      const { numerator:p, denominator:q } = c[k];
      assert.deepEqual(c[k], backward(a.slice(0,k+1)));
      const prev = k === 0 ? f(1n,0n) : c[k-1];
      assert.equal(p * prev.denominator - prev.numerator * q, k % 2 ? 1n : -1n);
      assert.ok(q > 0n && coprime(p,q));
      assert.ok(abs(n*q-p*d)*q < d); // |x-p/q| < 1/q^2
    }
  }
});

test('no fraction with a denominator up to q_k beats convergent k, for k at least 1', () => {
  for (let n = -40n; n <= 40n; n++) for (let d = 1n; d <= 40n; d++)
    convergents(continuedFraction(n,d)).slice(1).forEach(({ numerator:p, denominator:q }) => {
      for (let v = 1n; v <= q; v++) for (let u = n*v/d-2n; u <= n*v/d+2n; u++)
        assert.ok(abs(n*q-p*d)*v <= abs(n*v-u*d)*q);
    });
  // k = 0 can fail: 1/1 is closer to 2/3 than 0/1.
  assert.deepEqual(convergents(continuedFraction(2n,3n))[0], f(0n,1n));
  assert.ok(abs(2n-3n) < 2n);
});

test('strict Legendre condition for reduced nearby fractions and equality counterexample', () => {
  for (let n = -12n; n <= 12n; n++) for (let d = 1n; d <= 15n; d++) {
    const c = convergents(continuedFraction(n,d));
    for (let q = 1n; q <= 15n; q++) {
      // Search a full bracket around qx, independent of floorDiv.
      for (let p = n*q/d-2n; p <= n*q/d+2n; p++)
        if (coprime(p,q) && 2n * abs(n*q-p*d)*q < d) assert.ok(c.some(x=>equal(p,q,x.numerator,x.denominator)));
    }
  }
  assert.equal(2n * abs(1n-2n),2n);
  assert.ok(!convergents(continuedFraction(1n,2n)).some(x=>equal(1n,1n,x.numerator,x.denominator)));
});

test('nearest bounded fraction agrees with exhaustive independent search of many reduced candidates and both tie rules', () => {
  for (let n = -9n; n <= 9n; n++) for (let d = 1n; d <= 12n; d++) {
    for (let max = 1n; max <= 10n; max++) {
      const best = closestFraction(n,d,max);
      assert.ok(best.denominator>0n && best.denominator<=max && coprime(best.numerator,best.denominator));
      // Numerator range includes x*q plus at least one integer on either side.
      for (let q = 1n; q <= max; q++) for (let p = -10n*q; p <= 10n*q; p++) {
        if (!coprime(p,q)) continue;
        const lhs = abs(n*best.denominator-best.numerator*d)*q;
        const rhs = abs(n*q-p*d)*best.denominator;
        assert.ok(lhs <= rhs);
        if (lhs === rhs) {
          assert.ok(best.denominator <= q);
          if (best.denominator === q) assert.ok(best.numerator <= p);
        }
      }
    }
  }
  assert.deepEqual(closestFraction(1n,2n,1n),f(0n,1n));
  assert.deepEqual(closestFraction(-1n,2n,1n),f(-1n,1n));
  assert.deepEqual(closestFraction(1n,4n,2n),f(0n,1n));
});

test('Shor candidate: good sample with coprime numerator, bad reduced sample and nonminimal multiple', () => {
  const orbit = orderOrbit(2n,21n);
  assert.deepEqual(orbit,[1n,2n,4n,8n,16n,11n,1n]);
  assert.equal(orbit.length-1,6);
  assert.deepEqual(closestFraction(171n,1024n,21n),f(1n,6n));
  assert.ok(abs(171n*6n-1024n)*72n < 1024n*6n);
  const bad = closestFraction(341n,1024n,21n);
  assert.deepEqual(bad,f(1n,3n));
  assert.ok(equal(2n,6n,bad.numerator,bad.denominator));
  assert.equal(2n**bad.denominator%21n,8n);
  assert.equal(2n**12n%21n,1n); // successful check but not the least order
});

test('large exact integer arithmetic, default lab readouts, malformed and out-of-range input',()=>{
  const huge = 10n**38n+127n;
  const a = continuedFraction(-huge,137n);
  const c = convergents(a).at(-1)!;
  assert.ok(equal(-huge,137n,c.numerator,c.denominator));
  const rows=runMathLab(mathLab,defaults(mathLab)).map(row=>row.value);
  assert.deepEqual(rows,['171/1024','[0; 5, 1, 84, 2]','0/1 → 1/5 → 1/6 → 85/509 → 171/1024','1/6','1/3072','Yes']);
  assert.equal(runMathLab(mathLab,{num:'2',den:'7',limit:'2'}).at(-1)?.value,'No');
  assert.deepEqual(closestFraction(0n,1n,10_000n),f(0n,1n));
  assert.throws(()=>continuedFraction(1n,0n));
  assert.throws(()=>continuedFraction(1n,-1n));
  assert.throws(()=>convergents([]));
  assert.throws(()=>convergents([1n,0n]));
  assert.throws(()=>closestFraction(1n,2n,0n));
  assert.throws(()=>closestFraction(1n,2n,10_001n));
  for (const limit of ['0','10001','10,000','x']) assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),limit}),/1 to 10000/);
  const invalidValues: Record<string, string>[] = [{num:'1.5'}, {num:'1'.repeat(41)}, {den:'0'}, {limit:'-1'}, {limit:'10001'}];
  for (const bad of invalidValues)
    assert.throws(()=>runMathLab(mathLab,{...defaults(mathLab),...bad}));
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "1/6");
});

// Every readout, against values worked out by hand.
test('every lab readout for an unreduced negative input and for a nearest fraction that is not a convergent', () => {
  const values = (num: string, den: string, limit: string) => runMathLab(mathLab, { num, den, limit }).map(r => r.value);
  assert.deepEqual(values('-4','6','3'), ['-2/3','[-1; 3]','-1/1 → -2/3','-2/3','0','Yes']);
  assert.deepEqual(values('2','7','2'), ['2/7','[0; 3, 2]','0/1 → 1/3 → 2/7','1/2','3/14','No']);
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('one term, every label, and every message',()=>{
  assert.deepEqual(table({num:'21',den:'7',limit:'10'}),{'Exact input in lowest terms':'3/1','Canonical continued fraction':'[3]','Convergents in order':'3/1',
    'Closest fraction with denominator ≤ 10':'3/1','Exact absolute error':'0','Is the nearest fraction a convergent?':'Yes'});
  assert.deepEqual(controls(),[['Numerator of x','171','Signed integer, up to 40 digits.'],['Denominator of x','1024','Positive integer, up to 40 digits.'],['Largest allowed denominator','21','Whole number from 1 to 10000.']]);
  assert.equal(refusal({num:'9'.repeat(40),den:'9'.repeat(40)}),'no error');
  for(const bad of ['1'.repeat(41),'1.5']){
    assert.equal(refusal({num:bad}),'Numerator must be an integer of at most 40 digits.');
    assert.equal(refusal({den:bad}),'Denominator must be an integer of at most 40 digits.');
  }
  for(const den of ['0','-3'])assert.equal(refusal({den}),'The denominator must be positive.');
  for(const limit of ['0','10001','x'])assert.equal(refusal({limit}),'Largest allowed denominator must be a whole number from 1 to 10000.');
  assert.equal(table({limit:'10000'})['Closest fraction with denominator ≤ 10000'],'171/1024');
  for(const b of [0n,-1n])assert.equal(failure(()=>floorDiv(1n,b)),'The divisor must be positive.');
  for(const d of [0n,-1n]){
    assert.equal(failure(()=>continuedFraction(1n,d)),'The denominator must be positive.');
    assert.equal(failure(()=>closestFraction(1n,d,5n)),'The denominator must be positive.');
  }
  for(const a of [[],[1n,0n],[1n,-2n]])assert.equal(failure(()=>convergents(a)),'Give a first integer and then only positive integers.');
  for(const limit of [0n,10_001n])assert.equal(failure(()=>closestFraction(1n,2n,limit)),'The largest allowed denominator must be from 1 to 10000.');
  assert.deepEqual(guess,{question:'Which fraction is closest to 171/1024 among fractions with denominator at most 21?',choices:['1/6','1/5','3/17'],answer:0,
    why:'With the starting limit 21, 1/6 differs by only 1/3072. Any other fraction with denominator at most 21 is at least 1/126 away from 1/6, so it is farther from the target.'});
});
