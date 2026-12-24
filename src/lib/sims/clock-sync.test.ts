import test from 'node:test';
import assert from 'node:assert/strict';
import { PERIOD, odds, reading, twoWay, mathLab, guess } from './clock-sync.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} is not ${b}`);

// An independent two-qubit calculation, starting from the pair state (e^{id}|01> - |10>)/sqrt 2.
// Alice measures x at time 0 and gets +. Bob's qubit then turns for time t (its |1> gains e^{iwt}).
type C = [number, number];
const phase = (a: number): C => [Math.cos(a), Math.sin(a)];
const times = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c];
function byStates(t: number, degrees: number, axis: 'x' | 'y'): number {
  const r = Math.SQRT1_2;
  // pair[alice][bob]; Alice's + adds her two rows with weight 1/sqrt 2.
  const pair: C[][] = [[[0, 0], times(phase((degrees * Math.PI) / 180), [r, 0])], [[-r, 0], [0, 0]]];
  const bob = [0, 1].map((b): C => [r * (pair[0][b][0] + pair[1][b][0]), r * (pair[0][b][1] + pair[1][b][1])]);
  const norm = bob.reduce((s, [a, b]) => s + a * a + b * b, 0); // the chance Alice got +
  bob[1] = times(bob[1], phase((2 * Math.PI * t) / PERIOD));
  const bra: C = axis === 'x' ? [1, 0] : [0, -1]; // <+x| = (1, 1)/sqrt 2, <+y| = (1, -i)/sqrt 2
  const one = times(bra, bob[1]);
  return (((bob[0][0] + one[0]) * r) ** 2 + ((bob[0][1] + one[1]) * r) ** 2) / norm;
}

test('Given any offset and phase, then the formulas agree with the two-qubit calculation', () => {
  for (const t of [0, 7, 30, 54.4, 100]) for (const d of [0, 45, 90, 180, 271]) {
    close(odds(t, d).x, byStates(t, d, 'x'));
    close(odds(t, d).y, byStates(t, d, 'y'));
  }
});

test('Given a clock at 9,192,631,770 Hz, then one period is 108.8 ps and one degree is 0.302 ps', () => {
  close(PERIOD, 108.7827757, 1e-6);
  close(PERIOD / 360, 0.3022, 1e-4);
});

test('Given a phase d, then the odds equal those of an offset larger by d degrees of a period', () => {
  for (const t of [0, 30, 90]) for (const d of [1, 90, 200]) {
    const a = odds(t, d), b = odds(t + (d / 360) * PERIOD, 0);
    close(a.x, b.x); close(a.y, b.y);
  }
});

test('Given no phase, then Bob reads the true offset within one period, also past half a period', () => {
  for (const t of [0, 10, 30, 54.4, 80, 108, 150]) close(reading(odds(t, 0)), t % PERIOD, 1e-6);
});

test('Given one measuring axis only, then an offset and its mirror image look the same; the second axis separates them', () => {
  const a = odds(30, 0), b = odds(PERIOD - 30, 0);
  close(a.x, b.x);
  assert.ok(Math.abs(a.y - b.y) > 0.5);
});

test('Given equal trips, then the two-way exchange finds the offset; unequal trips err by half the difference', () => {
  assert.equal(twoWay(0, 13, 20, 27), 3); // Bob 3 ahead, 10 each way
  assert.equal(twoWay(0, 13, 20, 31), 1); // the trip back takes 14
  assert.equal(twoWay(0, 13, 20, 31) - 3, (10 - 14) / 2);
});

test('the lab: defaults, a zero phase, a full turn, and bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab)).map((x) => x.value);
  assert.deepEqual(rows, ['0.993', '0.581', '57.2 ps', '30.0 ps', '27.2 ps']);
  assert.equal(runMathLab(mathLab, { t: '30', d: '0' }).at(-1)!.value, '0.0 ps');
  assert.equal(runMathLab(mathLab, { t: '30', d: '360' }).at(-1)!.value, '0.0 ps');
  assert.equal(runMathLab(mathLab, { t: '30', d: '270' }).at(-1)!.value, '−27.2 ps');
  for (const bad of [{ t: '-1', d: '0' }, { t: '201', d: '0' }, { t: '1', d: '361' }, { t: '', d: '0' }, { t: '1', d: 'constructor' }])
    assert.throws(() => runMathLab(mathLab, bad), InputError);
});

test('the guess: the answer is no', () => {
  assert.equal(guess.choices[guess.answer], 'No');
});
