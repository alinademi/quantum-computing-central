import test from 'node:test';
import assert from 'node:assert/strict';
import { TARGETS, MAX_T, search, mathLab, guess } from './gate-synthesis.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { H, S, T, X, I, c, conj, mul, add, sub, abs, abs2, matMul, controlled, apply1, basis, type Matrix, type State } from '../quantum.ts';

const turn = (value: string) => TARGETS.find((t) => t.value === value)!.angle;
// Another formula for the same distance: sqrt(2 - |tr(U† V)|), the operator norm after the best global phase.
const distance = (angle: number, v: Matrix) => {
  const u: Matrix = [[c(1), c(0)], [c(0), c(Math.cos(angle), Math.sin(angle))]];
  let trace = c(0);
  for (const i of [0, 1]) for (const k of [0, 1]) trace = add(trace, mul(conj(u[k][i]), v[k][i]));
  return Math.sqrt(Math.max(0, 2 - abs(trace)));
};
// Gates are listed in the order applied, so each one multiplies on the left.
const build = (gates: string[]) => gates.reduce((m, g) => matMul({ H, S, T }[g as 'H' | 'S' | 'T'], m), I);

test('Given a T budget k, then 24(3·2^k − 2) different one-qubit operators are tried', () => {
  for (let k = 0; k <= 6; k++) assert.equal(search(turn('pi/8'), k).tried, 24 * (3 * 2 ** k - 2));
});

test('Given a 45 degree turn, then it is exact with one T and not with none', () => {
  assert.ok(search(turn('pi/4'), 0).error > 0.3);
  const best = search(turn('pi/4'), 1);
  assert.ok(best.error < 1e-12);
  assert.equal(best.tCount, 1);
});

test('Given no T gates and a small turn, then doing nothing has error 2 sin(angle/4)', () => {
  for (const { angle, value } of TARGETS)
    assert.ok(Math.abs(search(angle, 0).nothing - 2 * Math.sin(angle / 4)) < 1e-12, value);
});

// Worked out before the model was written, by a separate Python enumeration.
test('Given each target and budget, then the best error matches the separate enumeration', () => {
  const expected: Record<string, [number, number][]> = {
    'pi/8': [[0, 0.1960], [4, 0.1582], [7, 0.0562], [10, 0.0562]],
    'pi/3': [[0, 0.2611], [1, 0.1308], [7, 0.0888], [8, 0.0768], [10, 0.0402]],
    '0.1': [[0, 0.0500], [10, 0.0500]],
    '1': [[0, 0.2844], [1, 0.1072], [8, 0.0733], [9, 0.0711], [10, 0.0430]],
  };
  for (const [value, rows] of Object.entries(expected)) for (const [k, error] of rows)
    assert.ok(Math.abs(search(turn(value), k).error - error) < 5e-5, `${value} at ${k}`);
});

test('Given a returned circuit, then its gates rebuild it with the stated error and T count', () => {
  for (const { angle, value } of TARGETS) {
    let before = Infinity;
    for (let k = 0; k <= 8; k++) {
      const best = search(angle, k);
      assert.ok(Math.abs(distance(angle, build(best.gates)) - best.error) < 1e-6, `${value} at ${k}`);
      assert.equal(best.gates.filter((g) => g === 'T').length, best.tCount);
      assert.ok(best.tCount <= k && best.error <= before + 1e-12);
      before = best.error;
    }
  }
});

test('Given a budget that is not a whole number from 0 to 10, then it is refused', () => {
  for (const k of [-1, 1.5, MAX_T + 1, Number.NaN]) assert.throws(() => search(1, k), RangeError);
});

// The lesson's example of a turn that measuring makes exact: two ancillas, two Toffolis and an S.
test('Given both ancillas read 0, then the data gets diag(1, (3+4i)/5), with chance 5/8, else a Z', () => {
  const toffoli = (s: State) => controlled(s, X, [0, 1], 2);
  const run = (data: State) => {
    let s: State = [...data, ...Array(6).fill(c(0))]; // ancillas are q0, q1; data is q2
    s = apply1(apply1(s, H, 0), H, 1);
    s = toffoli(apply1(toffoli(s), S, 2));
    return apply1(apply1(s, H, 0), H, 1);
  };
  for (const start of [0, 1]) {
    const out = run([c(start ? 0 : 1), c(start ? 1 : 0)]);
    const good = out.slice(0, 2), phase = c(3 / Math.sqrt(10), 1 / Math.sqrt(10));
    const factor = start ? c(3 / 5, 4 / 5) : c(1);
    const want = mul(c(Math.sqrt(5 / 8)), mul(phase, factor));
    assert.ok(abs(sub(good[start], want)) < 1e-12 && abs(good[1 - start]) < 1e-12);
    for (let m = 1; m < 4; m++) {
      const bad = out.slice(2 * m, 2 * m + 2);
      assert.ok(Math.abs(abs2(bad[0]) + abs2(bad[1]) - 1 / 8) < 1e-12);
    }
  }
  // Every failing outcome is Z: the same number on |0> as on |1>, with the sign changed.
  const zero = run(basis(1, 0)), one = run(basis(1, 1));
  for (let m = 1; m < 4; m++) assert.ok(abs(add(zero[2 * m], one[2 * m + 1])) < 1e-12);
});

const value = (settings: Record<string, string>, label: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).find((row) => row.label === label)!.value;

test('the lab: rows say what was searched, and whether an exact circuit exists', () => {
  assert.equal(value({ target: 'pi/4', budget: '1' }, 'Best error'), '0 (exact, to rounding)');
  assert.equal(value({ target: '0.1', budget: '10' }, 'Gates of the best circuit, in order'), 'none (do nothing)');
  assert.equal(value({ target: '0.1', budget: '10' }, 'Best error'), '0.0500');
  assert.match(value({ target: 'pi/8', budget: '7' }, 'Best means best among'), /one qubit, at most 7 T gates, no ancillas, no measurement/);
  assert.match(value({ target: 'pi/8' }, 'Can any T budget make it exact?'), /^No.*ancillas/);
  assert.match(value({ target: 'pi/4' }, 'Can any T budget make it exact?'), /^Yes/);
  for (const { value: target } of TARGETS) for (let k = 0; k <= MAX_T; k++)
    for (const row of runMathLab(mathLab, { target, budget: String(k) })) assert.doesNotMatch(row.value, /NaN|undefined/);
  assert.throws(() => value({ budget: '11' }, 'Best error'), InputError);
});

test('Guess: with up to 10 T gates the best circuit for 0.1 radians is doing nothing', () => {
  assert.equal(guess.choices[guess.answer], 'Doing nothing at all');
});
