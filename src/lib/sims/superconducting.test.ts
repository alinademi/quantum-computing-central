import test from 'node:test';
import assert from 'node:assert/strict';
import { levels, steps, swing, mathLab, guess } from './superconducting.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number, what = '') => assert.ok(Math.abs(a - b) <= tolerance, `${what} ${a} is not within ${tolerance} of ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

test('Given almost no Josephson energy, then the levels are those of bare charge: 4(n - ng) squared', () => {
  const at = (ng: number) => levels(1e-9, ng);
  [0, 4, 4].forEach((e, i) => near(at(0)[i], e, 1e-6));
  [0.25, 2.25, 6.25].forEach((e, i) => near(at(0.25)[i], e, 1e-6));
  [1, 1, 9].forEach((e, i) => near(at(0.5)[i], e, 1e-6));
});

test('Given a charge basis twice as large, then no level moves: the truncation has converged', () => {
  for (const ratio of [1, 5, 20, 50, 100]) for (const ng of [0, 0.25, 0.5]) {
    const small = levels(ratio, ng), large = levels(ratio, ng, 60);
    small.forEach((e, i) => near(e, large[i], 1e-9, `ratio ${ratio}, charge ${ng}, level ${i}`));
  }
});

test('Given charge ng, then 1 - ng and ng + 1 give the same levels', () => {
  const a = levels(5, 0.2);
  for (const other of [levels(5, 0.8), levels(5, 1.2)]) a.forEach((e, i) => near(e, other[i], 1e-9));
});

test('Given a large ratio, then the exact values approach the formulas of Koch and others (2007)', () => {
  // Their charge dispersion of level m (equation 2.5, where m! is 1 for m = 0 and 1); the two lowest add up in the qubit step.
  const eps = (m: number, r: number) => 2 ** (4 * m + 5) * Math.sqrt(2 / Math.PI) * (r / 2) ** (m / 2 + 0.75) * Math.exp(-Math.sqrt(8 * r));
  const off = (r: number) => Math.abs((eps(0, r) + eps(1, r)) / swing(r) - 1);
  assert.ok(off(100) < off(50) && off(50) < off(20), 'the dispersion formula gets better as the ratio grows');
  assert.ok(off(100) < 0.15);
  const { first, second } = steps(1000, 0, 60);
  near(first / (Math.sqrt(8000) - 1), 1, 1e-3);
  near(second - first, -1, 0.05);
});

test('Given a charge energy of 200 MHz and ratio 50, then the lesson’s numbers hold at every charge', () => {
  for (const ng of [0, 0.25, 0.5]) {
    const { first, second } = steps(50, ng);
    near(first * 200, 3788, 0.5);
    near((second - first) * 200, -230, 0.5);
  }
  near(swing(50) * 200_000, 7.9, 0.05); // kHz
});

test('Given ratio 5, then the qubit step depends on the charge: 1129 MHz at 0, 914 MHz at 0.5', () => {
  near(steps(5, 0).first * 200, 1129, 0.5);
  near(steps(5, 0.25).first * 200, 1001, 0.5);
  near(steps(5, 0.5).first * 200, 914, 0.5);
  near(swing(5) * 200, 215, 0.5);
  near(swing(5) / swing(50), 27_083, 30);
});

test('Given ratio 20, then the second step is 291 MHz smaller at charge 0 and 230 MHz smaller at charge 0.5', () => {
  const gap = (ng: number) => { const s = steps(20, ng); return (s.second - s.first) * 200; };
  near(gap(0), -291, 0.5);
  near(gap(0.25), -262, 0.5);
  near(gap(0.5), -230, 0.5);
});

test('Model check: the two measured qubits of Bahrami and others, with their ratio and charge energy', () => {
  const kHz = (ratio: number, ecMHz: number) => swing(ratio) * ecMHz * 1000;
  near(kHz(36, 92), 48, 0.5); // measured 52
  near(kHz(36.5, 92), 44, 0.5);
  near(kHz(35.5, 92), 53, 0.5);
  near(kHz(49, 90), 4.2, 0.05); // measured 6.8, which the rounding of 49 does not explain
  assert.ok(kHz(48.5, 90) < 4.7 && kHz(49.5, 90) > 3.8);
});

test('lab: every value that depends on charge says the charge, and anything else is refused', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'Stray charge used'), '0 electron pairs');
  assert.equal(row(start, 'Step from level 0 to 1'), '3.788 GHz');
  assert.equal(row(start, 'Second step minus first'), '−230 MHz (−6.1% of the first)');
  assert.equal(row(start, 'Move of the qubit step'), '7.9 kHz');
  const five = { ...start, ratio: '5' };
  assert.equal(row(five, 'Step from level 0 to 1'), '1.129 GHz');
  assert.equal(row({ ...five, charge: '0.5' }, 'Step from level 0 to 1'), '0.914 GHz');
  assert.equal(row({ ...five, charge: '0.5' }, 'Stray charge used'), '0.5 electron pairs');
  assert.equal(row(five, 'Move of the qubit step'), '215 MHz');
  for (const ratio of ['1', '2.5', '33', '100']) for (const charge of ['0', '0.25', '0.5']) runMathLab(mathLab, { ratio, charge });
  for (const bad of [{ ...start, ratio: '0' }, { ...start, ratio: '101' }, { ...start, ratio: '' }, { ...start, ratio: 'ten' }, { ...start, charge: '1' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: from ratio 5 to 50 the move falls more than 10,000 times', () => {
  assert.equal(guess.choices[guess.answer], 'More than 10,000 times smaller');
});
