import test from 'node:test';
import assert from 'node:assert/strict';
import { adjoint, g, multiply, type GMatrix } from './conjugate-transpose.ts';
import { guess, unitaryStudy, mathLab } from './unitary-matrices.ts';
import { runMathLab, defaults } from './math-lab.ts';
import * as quantum from '../quantum.ts';

const r = (rows: number[][]): GMatrix => rows.map(row => row.map(x => g(BigInt(x))));
const scale = (m: GMatrix, d: bigint): GMatrix => m.map(row => row.map(z => g(z.re * d, z.im * d)));
const numeric = (m: GMatrix): quantum.Matrix => m.map(row=>row.map(z=>quantum.c(Number(z.re),Number(z.im))));
const integers = (m: quantum.Matrix): GMatrix => m.map(row=>row.map(z=>g(BigInt(z.re),BigInt(z.im))));

test('Text worked example: complex phase gate preserves the lengths and inner product, and the dagger undoes it', () => {
  const u = [[g(1n), g(0n)], [g(0n), g(0n, 1n)]];
  const x = r([[3], [4]]), y = r([[1], [0]]);
  const s = unitaryStudy(u, 1n, x, y);
  assert.equal(s.unitary, true);
  assert.deepEqual(s.gram, r([[1, 0], [0, 1]]));
  assert.deepEqual(s.ax, [[g(3n)], [g(0n, 4n)]]);
  assert.deepEqual(s.restored, x);
  assert.equal(s.initialNorm2, 25n); assert.equal(s.outputNorm2Num, 25n);
  assert.deepEqual(s.initialInner, g(3n)); assert.deepEqual(s.outputInnerNum, g(3n));
});

test('Counterexamples: unit columns are not enough, and a rectangular isometry lacks a two-sided inverse', () => {
  const a = r([[1, 1], [0, 0]]), x = r([[1], [0]]), y = r([[0], [1]]);
  const s = unitaryStudy(a, 1n, x, y);
  assert.equal(s.unitary, false);
  assert.deepEqual(s.ax, s.ay);
  assert.equal(s.initialNorm2, 1n); assert.equal(s.outputNorm2Num, 1n);
  assert.deepEqual(s.initialInner, g(0n)); assert.deepEqual(s.outputInnerNum, g(1n));
  assert.deepEqual(s.gram, r([[1, 1], [1, 1]]));

  const b = r([[1], [0]]);
  assert.deepEqual(multiply(adjoint(b), b), r([[1]]));
  assert.deepEqual(multiply(b, adjoint(b)), r([[1, 0], [0, 0]]));
  assert.throws(() => unitaryStudy(b, 1n, x, y), RangeError);
});

test('Exact rational rotations and complex unitary permutations preserve arbitrary inner products and invert', () => {
  const random = quantum.rng(834);
  const sample = (): GMatrix => Array.from({ length: 2 }, () => [
    g(BigInt(Math.floor(random() * 21) - 10), BigInt(Math.floor(random() * 21) - 10)),
  ]);
  for (let i = 0; i < 200; i++) {
    const phases = [g(1n), g(-1n), g(0n, 1n), g(0n, -1n)];
    const p = phases[i % phases.length], q = phases[Math.floor(i / 4) % phases.length];
    const diag = [[p, g(0n)], [g(0n), q]];
    const a = integers(quantum.matMul(numeric(r([[3, -4], [4, 3]])), numeric(diag)));
    const x = sample(), y = sample(), s = unitaryStudy(a, 5n, x, y);
    const A = numeric(a), X = numeric(x), Y = numeric(y), AH = quantum.dagger(A);
    const AX = quantum.matMul(A, X), AY = quantum.matMul(A, Y);
    // All intermediate integers are small enough to be represented exactly as numbers.
    assert.deepEqual(s.gram, integers(quantum.matMul(AH, A)));
    assert.deepEqual(s.ax, integers(AX)); assert.deepEqual(s.ay, integers(AY));
    assert.deepEqual(s.restored, integers(quantum.matMul(AH, AX)));
    assert.deepEqual(s.outputInnerNum, integers(quantum.matMul(quantum.dagger(AX), AY))[0][0]);
    assert.equal(s.unitary, true);
    assert.deepEqual(s.gram, r([[25, 0], [0, 25]]));
    assert.deepEqual(multiply(a, adjoint(a)), s.gram);
    assert.deepEqual(s.restored, scale(x, 25n));
    assert.equal(s.outputNorm2Num, 25n * s.initialNorm2);
    assert.deepEqual(s.outputInnerNum, g(25n * s.initialInner.re, 25n * s.initialInner.im));
  }
});

test('independent exact complex rational unitary and nonunitary literal outputs', () => {
  const a = [[g(3n), g(0n,4n)], [g(0n,4n), g(3n)]];
  const x = [[g(1n)], [g(0n,1n)]], y = r([[1],[0]]);
  const s = unitaryStudy(a, 5n, x, y);
  assert.equal(s.unitary,true);
  assert.deepEqual(s.gram,r([[25,0],[0,25]]));
  assert.deepEqual(s.ax,[[g(-1n)],[g(0n,7n)]]);
  assert.deepEqual(s.restored,[[g(25n)],[g(0n,25n)]]);
  assert.equal(s.outputNorm2Num,50n); assert.deepEqual(s.outputInnerNum,g(25n));
  const stretch=unitaryStudy(r([[2,0],[0,1]]),1n,y,y);
  assert.equal(stretch.unitary,false); assert.equal(stretch.outputNorm2Num,4n);
  assert.deepEqual(stretch.restored,r([[4],[0]]));
});

test('Controls accept varied sizes and zero vectors, reject bad denominators and shapes', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 10);
  assert.match(rows[2].value, /^Yes/);
  assert.match(runMathLab(mathLab, { a: '0', d: '1', x: '0', y: '1' })[2].value, /^No/);
  assert.match(runMathLab(mathLab, { a: '1 0 0;0 1 0;0 0 1', d: '1', x: '0;0;0', y: '1;2;3' })[2].value, /^Yes/);
  for (const d of ['', '0', '-1', '1.5', '1001'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), d }), RangeError);
  for (const a of ['1 1', '1 2; 3', 'a'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), a }));
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), x: '1 2' }), RangeError);
});

test('unitary lab reduces common integer factors in matrices and vectors', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.find(r => r.label==='U†U')?.value,'[1, 0] [0, 1]');
  assert.equal(rows.find(r => r.label==='U†Ux')?.value,'[3] [4]');
});
// Expected rows and messages: a separate exact calculation, not this lab's code.
test('Every row, label and alternate text on uneven inputs', () => {
  const cases: [Record<string, string>, [string, string][]][] = [
    [{ a: '1+2i 2; 2 -1+2i', d: '3', x: '1-i; 2i', y: '3; 1+i' }, [
      ['U = A/d', '([1+2i, 2] [2, -1+2i]) / 3'],
      ['U†U', '[1, 0] [0, 1]'],
      ['Unitary?', 'Yes: U†U is the identity.'],
      ['Ux', '([3+5i] [-2-4i]) / 3'],
      ['U†Ux', '[1-i] [2i]'],
      ['Squared length of x', '6'],
      ['Squared length after U', '6'],
      ['Inner product ⟨x|y⟩', '5+i'],
      ['Inner product ⟨Ux|Uy⟩', '5+i'],
      ['Arithmetic', 'Exact integer and rational arithmetic.'],
    ]],
    [{ a: '2+i 4; 2 2-i', d: '2', x: '1-i; 3', y: '2; -1+4i' }, [
      ['U = A/d', '([2+i, 4] [2, 2-i]) / 2'],
      ['U†U', '([9, 12-6i] [12+6i, 21]) / 4'],
      ['Unitary?', 'No: U†U is not the identity.'],
      ['Ux', '([15-i] [8-5i]) / 2'],
      ['U†Ux', '([45-27i] [81-6i]) / 4'],
      ['Squared length of x', '11'],
      ['Squared length after U', '315/4'],
      ['Inner product ⟨x|y⟩', '-1+14i'],
      ['Inner product ⟨Ux|Uy⟩', '(-15+372i)/4'],
      ['Arithmetic', 'Exact integer and rational arithmetic.'],
    ]],
    [{ a: '1 2i 0; 3 1-i 1; 0 -1 2', d: '1000', x: '1; i; -2', y: '0; 1; 1+i' }, [
      ['U = A/d', '([1, 2i, 0] [3, 1-i, 1] [0, -1, 2]) / 1000'],
      ['U†U', '([10, 3-i, 3] [3+i, 7, -1+i] [3, -1-i, 5]) / 1000000'],
      ['Unitary?', 'No: U†U is not the identity.'],
      ['Ux', '([-1] [2+i] [-4-i]) / 1000'],
      ['U†Ux', '([5+3i] [5+6i] [-6-i]) / 1000000'],
      ['Squared length of x', '6'],
      ['Squared length after U', '23/1000000'],
      ['Inner product ⟨x|y⟩', '-2-3i'],
      ['Inner product ⟨Ux|Uy⟩', '(-2-11i)/1000000'],
      ['Arithmetic', 'Exact integer and rational arithmetic.'],
    ]],
    [{ a: '2i', d: '2', x: '3', y: '1-i' }, [
      ['U = A/d', '[i]'],
      ['U†U', '[1]'],
      ['Unitary?', 'Yes: U†U is the identity.'],
      ['Ux', '[3i]'],
      ['U†Ux', '[3]'],
      ['Squared length of x', '9'],
      ['Squared length after U', '9'],
      ['Inner product ⟨x|y⟩', '3-3i'],
      ['Inner product ⟨Ux|Uy⟩', '3-3i'],
      ['Arithmetic', 'Exact integer and rational arithmetic.'],
    ]],
  ];
  for (const [input, rows] of cases) assert.deepEqual(runMathLab(mathLab, input).map(r => [r.label, r.value]), rows);
});

test('Each refused input gets its own message, with the true limit', () => {
  const cases: [Record<string, string>, string][] = [
    [{ a: '3 -4; 4 3', d: '0', x: '3; 4', y: '1; 0' }, 'Enter a whole denominator from 1 to 1000.'],
    [{ a: '3 -4; 4 3', d: '1001', x: '3; 4', y: '1; 0' }, 'Enter a whole denominator from 1 to 1000.'],
    [{ a: '3 -4; 4 3', d: '-1', x: '3; 4', y: '1; 0' }, 'Enter a whole denominator from 1 to 1000.'],
    [{ a: '3 -4; 4 3', d: '2.5', x: '3; 4', y: '1; 0' }, 'Enter a whole denominator from 1 to 1000.'],
    [{ a: '3 -4; 4 3', d: '', x: '3; 4', y: '1; 0' }, 'Enter a whole denominator from 1 to 1000.'],
    [{ a: '1 0', d: '5', x: '3; 4', y: '1; 0' }, 'Matrix U must be square.'],
    [{ a: '1 0; x 1', d: '5', x: '3; 4', y: '1; 0' }, 'Numerator matrix A, row 2, column 1: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: '3 -4; 4 3', d: '5', x: 'x; 1', y: '1; 0' }, 'Vector x, row 1, column 1: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: '3 -4; 4 3', d: '5', x: '3; 4', y: '1; x' }, 'Vector y, row 2, column 1: enter whole-number coordinates such as 3, i or 3-2i (parts from -1000 to 1000).'],
    [{ a: '3 -4; 4 3', d: '5', x: '1', y: '1; 0' }, 'Enter each vector as a column with the same number of rows as U.'],
    [{ a: '3 -4; 4 3', d: '5', x: '1 2', y: '1; 0' }, 'Vector x: use at most 3 rows and 1 column.'],
    [{ a: '3 -4; 4 3', d: '5', x: '3; 4', y: '1' }, 'Enter each vector as a column with the same number of rows as U.'],
    [{ a: '3 -4; 4 3', d: '5', x: '3; 4', y: '1 2' }, 'Vector y: use at most 3 rows and 1 column.'],
  ];
  for (const [input, message] of cases) assert.throws(() => runMathLab(mathLab, input), { name: 'InputError', message });
});

test('guess agrees with the independently calculated starting example', () => {
  assert.equal(guess.choices[guess.answer], "25");
});

test('Given a unitary and a non-unitary complex matrix, when the lab runs, then every shown row matches the hand calculation', () => {
  const shown = (a: string, d: string, x: string, y: string) => runMathLab(mathLab, { a, d, x, y }).slice(0, 9).map(r => r.value);
  assert.deepEqual(shown('3 4i; 4i 3', '5', '1; i', 'i; -2-i'), ['([3, 4i] [4i, 3]) / 5', '[1, 0] [0, 1]', 'Yes: U†U is the identity.',
    '([-1] [7i]) / 5', '[1] [i]', '2', '2', '-1+3i', '-1+3i']);
  // U = (1/2)[[1, i], [0, 0]]: the off-diagonal entries of U†U are purely imaginary, so a real-part check alone would miss them.
  assert.deepEqual(shown('1 i; 0 0', '2', '1; 0', '0; 1'), ['([1, i] [0, 0]) / 2', '([1, i] [-i, 1]) / 4', 'No: U†U is not the identity.',
    '([1] [0]) / 2', '([1] [-i]) / 4', '1', '1/4', '0', 'i/4']);
  assert.match(shown('1 i; 0 0', '1', '1; 0', '0; 1')[2], /^No/);
});
