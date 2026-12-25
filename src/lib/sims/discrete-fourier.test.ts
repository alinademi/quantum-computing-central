import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs, sub, inner, norm2, rng, matVec, type C } from '../quantum.ts';
import { guess, directDFT, radixTwoFFT, isPowerOfTwo, maxDifference, mathLab } from './discrete-fourier.ts';
import { runMathLab, defaults } from './math-lab.ts';
import { zadd, zmul, type ZComplex } from './vectors.ts';
import { qftOps } from './algorithm-fourier.ts';
import { fullMatrix } from './gate-lab.ts';

const close = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) <= 1e-8, `${actual} != ${expected}`);
const zclose = (actual: C, expected: C) => close(abs(sub(actual, expected)), 0);
const vclose = (a: C[], b: C[]) => {
  assert.equal(a.length, b.length); a.forEach((z, j) => zclose(z, b[j]));
};

// Independently compute the exact four-point DFT numerator by powers of the Gaussian integer i.
function fourNumerators(x: ZComplex[], inverse = false): ZComplex[] {
  const i: ZComplex[] = [[1n, 0n], [0n, 1n], [-1n, 0n], [0n, -1n]];
  return [0, 1, 2, 3].map(k => x.map((z, j) => zmul(z, i[((inverse ? -k*j : k*j) % 4 + 4) % 4])).reduce(zadd));
}

test('Worked examples and myth checked by exact Gaussian arithmetic; FFT and DFT give those values', () => {
  const alternating: ZComplex[] = [[1n,0n],[-1n,0n],[1n,0n],[-1n,0n]];
  const impulse: ZComplex[] = [[1n,0n],[0n,0n],[0n,0n],[0n,0n]];
  const alt = fourNumerators(alternating);
  assert.deepEqual(alt, [[0n,0n],[0n,0n],[4n,0n],[0n,0n]]);
  const imp = fourNumerators(impulse);
  assert.deepEqual(imp, [[1n,0n],[1n,0n],[1n,0n],[1n,0n]]);
  const exactNorm = (v: ZComplex[]) => v.reduce((s,[a,b]) => s+a*a+b*b, 0n);
  assert.equal(exactNorm(alternating), 4n); assert.equal(exactNorm(alt), 4n*4n);
  assert.equal(exactNorm(impulse), 1n); assert.equal(exactNorm(imp), 4n);
  for (const [input, output] of [[alternating, alt], [impulse, imp]]) {
    const x = input.map(([re, im]) => c(Number(re), Number(im)));
    const y = output.map(([re, im]) => c(Number(re)/2, Number(im)/2));
    vclose(directDFT(x).values, y); vclose(radixTwoFFT(x).values, y);
    vclose(directDFT(y, true).values, x); vclose(radixTwoFFT(y, true).values, x);
    close(norm2(y), norm2(x));
  }
  // An off-origin impulse distinguishes the sign, unlike the alternating example.
  vclose(directDFT([c(0),c(1),c(0),c(0)]).values, [c(.5),c(0,.5),c(-.5),c(0,-.5)]);
  vclose(directDFT([c(0),c(1),c(0),c(0)], true).values, [c(.5),c(0,-.5),c(-.5),c(0,.5)]);
  // Off-origin three-point impulse: omega=-1/2+i√3/2, scaled by 1/√3.
  const a=1/Math.sqrt(3);
  vclose(directDFT([c(0),c(1),c(0)]).values,[c(a),c(-a/2,.5),c(-a/2,-.5)]);
  vclose(directDFT([c(0),c(1),c(0)],true).values,[c(a),c(-a/2,-.5),c(-a/2,.5)]);
  vclose(directDFT([c(5,-3)]).values, [c(5,-3)]);
  vclose(radixTwoFFT([c(5,-3)]).values, [c(5,-3)]);
});

test('All legal lengths have orthonormal inverse-basis columns, inverse, norm preservation and inner-product coefficients', () => {
  const random = rng(921);
  const sample = () => c(Math.floor(random()*201)-100, Math.floor(random()*201)-100);
  for (let n = 1; n <= 16; n++) {
    const bs = Array.from({ length: n }, (_, k) => directDFT(Array.from({ length:n }, (_,j) => c(j === k ? 1 : 0)), true).values);
    for (let k = 0; k < n; k++) for (let l = 0; l < n; l++)
      zclose(inner(bs[k], bs[l]), c(k === l ? 1 : 0));
    const cases = [Array.from({ length:n }, () => c(0)), Array.from({ length:n }, () => c(100,100)),
      ...Array.from({ length:20 }, () => Array.from({ length:n }, sample))];
    for (const x of cases) {
      const d = directDFT(x);
      close(norm2(d.values), norm2(x));
      vclose(directDFT(d.values, true).values, x);
      vclose(d.values, bs.map(b => inner(b, x)));
      assert.equal(d.multiplies, n*n); assert.equal(d.adds, n*(n-1)); assert.equal(d.normalization,n);
      if (isPowerOfTwo(n)) {
        for (const inverse of [false, true]) {
          const fast = radixTwoFFT(x, inverse);
          vclose(fast.values, directDFT(x, inverse).values);
          close(norm2(fast.values), norm2(x));
          vclose(radixTwoFFT(fast.values, !inverse).values, x);
          assert.equal(fast.multiplies,n/2*Math.log2(n));
          assert.equal(fast.adds,n*Math.log2(n)); assert.equal(fast.normalization,n);
        }
      }
    }
  }
});

test('Positive and negative transforms match existing independent QFT gate decomposition', () => {
  for (let wires = 1; wires <= 4; wires++) {
    const n = 2**wires;
    for (const inv of [false, true]) {
      const matrix = fullMatrix(wires, qftOps(wires, inv));
      for (let k = 0; k < n; k++) {
        const x = Array.from({ length:n }, (_,j) => c(j === k ? 1 : 0));
        vclose(directDFT(x, inv).values, matVec(matrix, x));
      }
    }
  }
});

test('Lab exact and approximate output and operation counts; nonpower lengths; invalid input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const read = (label: string) => rows.find(row => row.label === label)?.value;
  assert.equal(read('Input squared length (exact)'), '4');
  assert.equal(read('Direct DFT complex multiplications'),'16');
  assert.equal(read('Direct DFT complex additions'),'12');
  assert.equal(read('FFT complex multiplications'),'4');
  assert.equal(read('FFT complex additions or subtractions'),'8');
  assert.equal(read('Scalar normalization multiplications per transform'),'4');
  assert.ok(read('DFT squared length')?.startsWith('≈'));
  assert.ok(runMathLab(mathLab,{ x:'1,2,3' }).some(row=>row.value.includes('No zero padding')));
  assert.equal(runMathLab(mathLab,{ x:'-100+100i' })[3].value,'20000');
  assert.throws(() => radixTwoFFT([c(1),c(2),c(3)]), RangeError);
  assert.throws(() => directDFT([]), RangeError);
  assert.throws(() => directDFT([c(Infinity)]), RangeError);
  for (const x of ['', '1,,2', '1/2', '100+101i', '1e3', Array(17).fill('0').join(',')])
    assert.throws(() => runMathLab(mathLab, { x }));
});

test('power-of-two predicate is exact for safe integers; overflowing transforms reject',()=>{
  assert.equal(isPowerOfTwo(2**52),true);
  assert.equal(isPowerOfTwo(2**53-1),false);
  assert.equal(isPowerOfTwo(2**53),false);
  const oversized=[c(1e308),c(1e308)];
  assert.throws(()=>directDFT(oversized),/numerical range/);
  assert.throws(()=>radixTwoFFT(oversized),/numerical range/);
});
test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "≈ 4");
});

const labRows = (x: string) => Object.fromEntries(runMathLab(mathLab, { x }).map(row => [row.label, row.value]));

test('small coefficients print as plain decimals at the stated tolerance, without rounding noise', () => {
  // Coefficient 1 has real part (-79 + 78 cos(pi/8) + 32 cos(pi/4) - 41 cos(3pi/8))/4 = -0.0000000483.
  const small = labRows('-79,78,32,-41' + ',0'.repeat(12));
  assert.ok(small['Direct DFT coefficients (positive exponent)'].startsWith('≈ [-2.5 + 0i, -0.00000005 + 3.64941597i, '));
  assert.ok(small['FFT coefficients'].startsWith('≈ [-2.5 + 0i, -0.00000005 + 3.64941597i, '));
  assert.equal(labRows('1,1,1,1,1,1')['Input squared length (exact)'], '6');
  // Integer inputs have an integer squared length, also after the transform.
  const random = rng(648);
  for (let trial = 0; trial < 300; trial++) {
    const parts = Array.from({ length: 1 + Math.floor(random() * 16) }, () => [Math.floor(random() * 201) - 100, Math.floor(random() * 201) - 100]);
    const rows = labRows(parts.map(([a, b]) => a + (b < 0 ? '' : '+') + b + 'i').join(','));
    const total = parts.reduce((sum, [a, b]) => sum + a * a + b * b, 0);
    assert.equal(rows['Input squared length (exact)'], String(total));
    assert.equal(rows['DFT squared length'], '≈ ' + total);
    assert.doesNotMatch(Object.values(rows).join(' '), /\de-\d/);
  }
});

test('input errors name the entry and the limits of this lab', () => {
  assert.throws(() => labRows('1,101'), /Entry 2: use real and imaginary parts from -100 to 100/);
  assert.throws(() => labRows('1/2'), /Entry 1: .*parts from -100 to 100/);
});

test('every readout matches values worked out by hand for lists with no symmetry', () => {
  // Rows of F4 by hand: (2+i)/2, (1-4i)/2, (-6-i)/2, (7+4i)/2. Squared lengths 1+4+9+17 = 31.
  assert.deepEqual(labRows('1, 2i, -3, 4-i'), {
    'Transform length N': '4',
    'Direct DFT coefficients (positive exponent)': '≈ [1 + 0.5i, 0.5 - 2i, -3 - 0.5i, 3.5 + 2i]',
    'Inverse DFT of the coefficients (recovers input)': '≈ [1 + 0i, 0 + 2i, -3 + 0i, 4 - 1i]',
    'Input squared length (exact)': '31',
    'DFT squared length': '≈ 31',
    'Largest inverse reconstruction error': '≈ 0',
    'Direct DFT complex multiplications': '16',
    'Direct DFT complex additions': '12',
    'FFT coefficients': '≈ [1 + 0.5i, 0.5 - 2i, -3 - 0.5i, 3.5 + 2i]',
    'Largest DFT versus FFT error': '≈ 0',
    'FFT complex multiplications': '4',
    'FFT complex additions or subtractions': '8',
    'Scalar normalization multiplications per transform': '4',
    'Numerical precision': 'Rounded to 8 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).',
  });
  // N = 3: 1/√3 = 0.57735027, half of it 0.28867513, and no FFT rows.
  const three = labRows('0,1,0');
  assert.equal(three['Direct DFT coefficients (positive exponent)'], '≈ [0.57735027 + 0i, -0.28867513 + 0.5i, -0.28867513 - 0.5i]');
  assert.equal(three['Inverse DFT of the coefficients (recovers input)'], '≈ [0 + 0i, 1 + 0i, 0 + 0i]');
  assert.equal(three['Direct DFT complex multiplications'], '9');
  assert.equal(three['Direct DFT complex additions'], '6');
  assert.ok(!('FFT coefficients' in three));
  // N = 1: the identity, with no FFT step.
  const one = labRows('5-3i');
  assert.equal(one['Direct DFT coefficients (positive exponent)'], '≈ [5 - 3i]');
  assert.equal(one['FFT complex multiplications'], '0');
  assert.equal(one['FFT complex additions or subtractions'], '0');
});

// The whole text of every label, hint, error message and row that a reader can see.
const failure=(f:()=>unknown):string=>{try{f();}catch(e){return (e as Error).message;}return 'no error';};
const refusal=(v:Record<string,string>)=>failure(()=>runMathLab(mathLab,{...defaults(mathLab),...v}));
const table=(v:Record<string,string>)=>Object.fromEntries(runMathLab(mathLab,{...defaults(mathLab),...v}).map(r=>[r.label,r.value]));
const controls=()=>mathLab.controls.map(({label,initial,hint})=>[label,initial,hint]);

test('every row for a length that is not a power of two, every label, and every message', () => {
  assert.deepEqual(table({ x: '0,1,0' }), {
    'Transform length N': '3',
    'Direct DFT coefficients (positive exponent)': '≈ [0.57735027 + 0i, -0.28867513 + 0.5i, -0.28867513 - 0.5i]',
    'Inverse DFT of the coefficients (recovers input)': '≈ [0 + 0i, 1 + 0i, 0 + 0i]',
    'Input squared length (exact)': '1', 'DFT squared length': '≈ 1', 'Largest inverse reconstruction error': '≈ 0',
    'Direct DFT complex multiplications': '9', 'Direct DFT complex additions': '6',
    'Radix-two FFT': 'Not used: this length is not a power of two. No zero padding.',
    'Scalar normalization multiplications per transform': '3',
    'Numerical precision': 'Rounded to 8 decimal places; tested absolute tolerance 0.00000001 (runtime-dependent).',
  });
  const five = table({ x: '1,1,1,1,1' });
  assert.equal(five['Input squared length (exact)'], '5');
  assert.equal(five['DFT squared length'], '≈ 5');
  assert.equal(Object.keys(table({})).at(-1), 'Numerical precision');
  // A single entry is its own transform. Rounding noise of either sign prints as 0, not as -0 or - 0i.
  assert.equal(table({ x: '-2i' })['Direct DFT coefficients (positive exponent)'], '≈ [0 - 2i]');
  for (const x of ['1,1,1', '-1,-1,-1'])
    assert.match(table({ x })['Direct DFT coefficients (positive exponent)'], /^≈ \[-?1\.73205081 \+ 0i, 0 \+ 0i, 0 \+ 0i\]$/);
  assert.equal(maxDifference([c(1), c(0, 3), c(2)], [c(1), c(4), c(1)]), 5);
  assert.deepEqual(controls(), [['Input list', '1, -1, 1, -1', '1 to 16 comma-separated entries such as 3 or 1-2i. Whole-number real and imaginary parts between −100 and 100.']]);
  assert.equal(table({ x: Array(16).fill('0').join(',') })['Transform length N'], '16');
  assert.equal(refusal({ x: Array(17).fill('0').join(',') }), 'Enter at most 16 entries separated by commas.');
  assert.equal(refusal({ x: '100-100i,-100+100i' }), 'no error');
  for (const x of ['1,101', '1,-101', '1,101i', '1,-101i']) assert.equal(refusal({ x }), 'Entry 2: use real and imaginary parts from -100 to 100.');
  assert.equal(refusal({ x: '' }), 'Entry 1: enter whole-number coordinates such as 3, i or 3-2i (parts from -100 to 100).');
  for (const f of [directDFT, radixTwoFFT]) {
    for (const n of [0, 17]) assert.equal(failure(() => f(Array(n).fill(c(0)))), 'The list must have from 1 to 16 entries.');
    for (const z of [c(NaN), c(0, NaN)]) assert.equal(failure(() => f([z])), 'All parts must be finite numbers.');
    for (const big of [c(1e308), c(0, 1e308)]) assert.equal(failure(() => f([big, big])), 'The transform exceeded the numerical range.');
  }
  assert.equal(failure(() => radixTwoFFT([c(1), c(2), c(3)])), 'The radix-two FFT needs a power-of-two length.');
  for (const n of [0, -4, 1.5]) assert.equal(isPowerOfTwo(n), false);
  assert.deepEqual(guess, { question: 'What is the sum of squared magnitudes of the unitary DFT of (1, −1, 1, −1)?', choices: ['≈ 16', '≈ 1', '≈ 4'], answer: 2,
    why: 'With the starting alternating input, the unitary DFT preserves squared length 1 + 1 + 1 + 1.' });
});
