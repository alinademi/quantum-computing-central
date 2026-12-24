import test from 'node:test';
import assert from 'node:assert/strict';
import { c, H, X, Z, apply1, cnot, tensor, type State, type Matrix } from '../quantum.ts';
import { swapPairs, agreement, entangled, mathLab, guess } from './entanglement-swapping.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h = Math.SQRT1_2;
const bell = [c(h), c(0), c(0), c(h)];
const results = ['00', '01', '10', '11'];
const qualities = [1, 0.9, 0.5];
function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`); }
function same(a: Matrix, b: Matrix) {
  assert.equal(a.length, b.length);
  a.forEach((row, i) => row.forEach((z, j) => { near(z.re, b[i][j].re); near(z.im, b[i][j].im); }));
}
const pure = (s: State): Matrix => s.map((a) => s.map((b) => c(a.re * b.re + a.im * b.im, a.im * b.re - a.re * b.im)));
// p |Φ+><Φ+| + (1 − p) I/4, written out entry by entry.
const noisy = (p: number): Matrix => [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) =>
  c(p * ((i === 0 || i === 3) && (j === 0 || j === 3) ? 0.5 : 0) + (i === j ? (1 - p) / 4 : 0))));
const quarter = noisy(0);
// The Bell state Charlie's result ab names: X^b Z^a on the second qubit of Φ+.
function named(bits: string): State {
  let s: State = bell;
  if (bits[0] === '1') s = apply1(s, Z, 1);
  if (bits[1] === '1') s = apply1(s, X, 1);
  return s;
}

test('Given two pairs, the joint state is the sum over Charlie’s four Bell states of the same state for Alice and Bob', () => {
  const start = tensor(bell, bell); // order q0 q1 q2 q3
  const sum = Array.from({ length: 16 }, () => c(0));
  for (const bits of results) {
    const pair = named(bits);
    for (let i = 0; i < 16; i++) {
      const outer = ((i >> 3) << 1) | (i & 1), middle = (i >> 1) & 3;
      const x = pair[middle], y = pair[outer];
      sum[i] = c(sum[i].re + (x.re * y.re - x.im * y.im) / 2, sum[i].im);
    }
  }
  start.forEach((z, i) => near(z.re, sum[i].re));
});

test('Given perfect pairs, when Charlie gets each result, then chance 1/4, a known Bell state, and Φ+ after Bob’s fix', () => {
  const { branches } = swapPairs(1, 'bell');
  assert.deepEqual(branches.map((b) => b.bits), results);
  for (const b of branches) {
    near(b.chance, 0.25);
    same(b.raw, pure(named(b.bits)));
    same(b.fixed, pure(bell));
    assert.equal(entangled(b.raw), true);
    // The circuit of the page, built from the shared gates: CNOT q1 to q2, H on q1, read q1 q2.
    const after = apply1(cnot(tensor(bell, bell), 1, 2), H, 1);
    const k = parseInt(b.bits, 2);
    const slice = [0, 1, 2, 3].map((m) => after[((m >> 1) << 3) | (k << 1) | (m & 1)]);
    same(b.raw, pure(slice.map((z) => c(2 * z.re, 2 * z.im))));
  }
});

test('Given no result yet, then Alice and Bob hold I/4 whatever Charlie did, and so before he did anything', () => {
  for (const p of qualities) for (const charlie of ['bell', 'separate'] as const) {
    const { before } = swapPairs(p, charlie);
    same(before, quarter);
    assert.equal(entangled(before), false);
    near(agreement(before, 'z'), 0.5);
    near(agreement(before, 'x'), 0.5);
  }
});

test('Given each result, the equal-result odds of the raw pair follow its Bell state', () => {
  const branches = swapPairs(1, 'bell').branches;
  assert.deepEqual(branches.map((b) => Math.round(agreement(b.raw, 'z'))), [1, 0, 1, 0]);
  assert.deepEqual(branches.map((b) => Math.round(agreement(b.raw, 'x'))), [1, 1, 0, 0]);
});

test('Given Charlie reads each qubit alone in 0/1, then every branch is a product state and there is no fix', () => {
  for (const p of qualities) for (const b of swapPairs(p, 'separate').branches) {
    near(b.chance, 0.25);
    const one = (bit: string) => [(1 + (bit === '0' ? p : -p)) / 2, (1 + (bit === '1' ? p : -p)) / 2];
    const a = one(b.bits[0]), d = one(b.bits[1]);
    same(b.raw, [0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => c(i === j ? a[i >> 1] * d[i & 1] : 0))));
    same(b.fixed, b.raw);
    assert.equal(entangled(b.raw), false);
  }
});

test('Given noisy pairs of quality p, then the fixed pair has quality p², fidelity (1 + 3p²)/4, and is entangled only above 1/3', () => {
  for (const p of [...qualities, 0.7, 0.2, 0]) for (const b of swapPairs(p, 'bell').branches) {
    near(b.chance, 0.25);
    same(b.fixed, noisy(p * p));
    // Fidelity as the chance that the two Pauli errors cancel.
    const none = ((1 + 3 * p) / 4) ** 2 + 3 * ((1 - p) / 4) ** 2;
    near((b.fixed[0][0].re + b.fixed[3][3].re) / 2 + b.fixed[0][3].re, none);
    near(none, (1 + 3 * p * p) / 4);
    assert.equal(entangled(b.fixed), p * p > 1 / 3);
  }
  assert.equal(entangled(swapPairs(Math.sqrt(1 / 3), 'bell').branches[0].fixed), false);
  assert.equal(entangled(swapPairs(Math.sqrt(0.34), 'bell').branches[0].fixed), true);
});

test('all 24 lab settings run, and the rows a reader needs are right', () => {
  assert.deepEqual(mathLab.controls.map((x) => x.options!.map((o) => o.value)), [['bell', 'separate'], results, ['1', '0.9', '0.5']]);
  let count = 0;
  for (const charlie of ['bell', 'separate']) for (const bits of results) for (const quality of ['1', '0.9', '0.5']) {
    const rows = runMathLab(mathLab, { charlie, bits, quality });
    const find = (start: string) => rows.find((r) => r.label.startsWith(start))!.value;
    assert.equal(find('Chance of Charlie’s result'), '0.25');
    assert.equal(find('Equal 0/1 results, not sorted'), '0.5');
    assert.equal(find('Equal +/− results, not sorted'), '0.5');
    assert.equal(find('Entangled for this result'), charlie === 'bell' && quality !== '0.5' ? 'yes' : 'no');
    if (charlie === 'bell') assert.equal(find('Fidelity'), String((1 + 3 * Number(quality) ** 2) / 4));
    count++;
  }
  assert.equal(count, 24);
});

test('the worked example of the page: result 10 gives (|00⟩ − |11⟩)/√2 and Bob applies Z', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(defaults(mathLab), { charlie: 'bell', bits: '10', quality: '1' });
  assert.equal(rows.find((r) => r.label === 'Bob’s fix')!.value, 'Z');
  same(swapPairs(1, 'bell').branches[2].raw, pure([c(h), c(0), c(0), c(-h)]));
});

test('Guess, input errors and invalid arguments', () => {
  assert.equal(guess.choices[guess.answer], 'Fully random, with no link between them');
  const d = defaults(mathLab);
  for (const v of [{ ...d, charlie: 'x' }, { ...d, bits: '2' }, { ...d, quality: '0.7' }, { charlie: 'bell' }, { ...d, extra: '1' }])
    assert.throws(() => runMathLab(mathLab, v), InputError);
  for (const p of [-0.1, 1.1, NaN, Infinity]) assert.throws(() => swapPairs(p, 'bell'), InputError);
  assert.throws(() => swapPairs(1, 'other' as 'bell'), InputError);
});
