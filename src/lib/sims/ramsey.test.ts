import test from 'node:test';
import assert from 'node:assert/strict';
import { c, basis, apply1, abs2, type Matrix, type State } from '../quantum.ts';
import { chanceTwo, chanceOne, widthTwo, widthOne, mathLab, guess } from './ramsey.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
/** exp(−i · (w X + d Z) · t / 2): a two-level atom driven at strength w, with the drive off the atom by d (rad/s). */
const turn = (w: number, d: number, t: number): Matrix => {
  const size = Math.hypot(w, d), half = (size * t) / 2, s = size ? Math.sin(half) / size : 0;
  return [[c(Math.cos(half), -s * d), c(0, -s * w)], [c(0, -s * w), c(Math.cos(half), s * d)]];
};
const flip = (...steps: Matrix[]) => abs2(steps.reduce((state: State, m) => apply1(state, m, 0), basis(1, 0))[1]);
/** Two pulses of length tau, each a quarter turn on resonance, around a wait T. The offset stays on during the pulses. */
const two = (f: number, T: number, tau: number) => {
  const d = 2 * Math.PI * f, pulse = turn(Math.PI / 2 / tau, d, tau);
  return flip(pulse, turn(0, d, T), pulse);
};
/** One pulse of length T, a half turn on resonance, built from 4,000 small steps of drive and offset in turn. */
const one = (f: number, T: number) => {
  const d = 2 * Math.PI * f, n = 4000, dt = T / n;
  const step = [turn(0, d, dt / 2), turn(Math.PI / T, 0, dt), turn(0, d, dt / 2)];
  return flip(...Array.from({ length: n }, () => step).flat());
};
/** Full width at half height, in hertz, by walking out from the middle and bisecting. */
function width(chance: (f: number) => number, T: number): number {
  let lo = 0, hi = 0.01 / T;
  while (chance(hi) > 0.5) { lo = hi; hi += 0.01 / T; }
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (chance(mid) > 0.5) lo = mid; else hi = mid; }
  return 2 * lo;
}

test('Given two very short pulses, then the chance of a flip is the one an evolved atom gives', () => {
  for (const T of [0.001, 0.1, 1]) for (const x of [0, 0.1, 0.25, 0.5, 1, 1.7, 3]) near(chanceTwo(x / T, T), two(x / T, T, T * 1e-7), 1e-5);
  near(chanceTwo(0, 1), 1);
  near(chanceTwo(0.5, 1), 0);
});

test('Given one long pulse, then the chance of a flip is the one an evolved atom gives', () => {
  for (const T of [0.001, 0.1, 1]) for (const x of [0, 0.3, 0.8, 1.5, 4]) near(chanceOne(x / T, T), one(x / T, T), 1e-5);
  near(chanceOne(0, 1), 1);
});

test('Given pulses that are not short, or an offset too large for them, then the simple formula fails', () => {
  assert.ok(Math.abs(two(0.25, 1, 0.5) - chanceTwo(0.25, 1)) > 0.05);
  assert.ok(Math.abs(two(200, 1, 0.001) - chanceTwo(200, 1)) > 0.05);
});

test('Given the same time T, then the widths found on the evolved atom match, and two pulses are narrower', () => {
  for (const T of [0.001, 0.1, 1]) {
    near(width((f) => two(f, T, T * 1e-7), T) * T, widthTwo(T) * T, 1e-5);
    near(width((f) => one(f, T), T) * T, widthOne(T) * T, 1e-5);
    near(widthTwo(T) * T, 0.5);
    near(widthOne(T) * T, 0.7987, 5e-5);
    near(widthTwo(T) / widthOne(T), 0.626, 5e-4);
  }
});

test('Given a longer offset, then the two-pulse pattern repeats every 1/T hertz', () => {
  for (const T of [0.01, 1]) for (const x of [0, 0.2, 0.7]) near(chanceTwo((x + 1) / T, T), chanceTwo(x / T, T));
});

test('Given N independent atoms and only their own spread, then the error of the angular frequency is 1/(T √N) at any slope', () => {
  for (const T of [0.1, 2]) for (const N of [1, 100, 10000]) for (const f of [0.1 / T, 0.25 / T, 0.4 / T]) {
    const p = chanceTwo(f, T), h = 1e-6 / T;
    const slope = (chanceTwo(f + h, T) - chanceTwo(f - h, T)) / (4 * Math.PI * h); // per rad/s
    near((Math.sqrt((p * (1 - p)) / N) / Math.abs(slope)) * T * Math.sqrt(N), 1, 1e-5);
  }
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [wait, offset] = mathLab.controls;
  let count = 0;
  for (const w of wait.options!) for (const o of offset.options!) {
    const rows = runMathLab(mathLab, { wait: w.value, offset: o.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined|-0%/.test(x.value)), JSON.stringify(rows));
    count++;
  }
  assert.equal(count, wait.options!.length * offset.options!.length);
  const rows = runMathLab(mathLab, { wait: '100', offset: '2.5' });
  assert.deepEqual(rows.slice(0, 4).map((x) => x.value), [
    (100 * chanceTwo(2.5, 0.1)).toFixed(1).replace(/\.0$/, '') + '%',
    (100 * chanceOne(2.5, 0.1)).toFixed(1).replace(/\.0$/, '') + '%',
    '5 Hz', '7.99 Hz',
  ]);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), wait: '3' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), offset: 'constructor' }), InputError);
});

test('Guess: with the same total time, two short pulses give the narrower peak', () => {
  assert.match(guess.choices[guess.answer], /^The two short pulses/);
});
