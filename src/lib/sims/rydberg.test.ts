import test from 'node:test';
import assert from 'node:assert/strict';
import { outcome, mathLab, guess } from './rydberg.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
const row = (v: string, start: string) => runMathLab(mathLab, { ...defaults(mathLab), ratio: v }).find((x) => x.label.startsWith(start))!.value;

/**
 * Two atoms with levels 0, 1 and r, in units where the drive rate is 1. Each pulse drives 1↔r of one atom, and
 * the interaction v is on all the time when both are in r. Small steps: half the interaction, the drive, half again.
 */
function pulses(a: number, b: number, v: number, steps = 4000) {
  const re = new Array(9).fill(0), im = new Array(9).fill(0);
  re[3 * a + b] = 1;
  const interaction = (dt: number) => {
    const x = re[8], y = im[8], c = Math.cos(v * dt), s = Math.sin(v * dt);
    re[8] = x * c + y * s; im[8] = y * c - x * s;
  };
  for (const [atom, area] of [[0, Math.PI], [1, 2 * Math.PI], [0, Math.PI]]) {
    const dt = area / steps, c = Math.cos(dt / 2), s = Math.sin(dt / 2);
    for (let n = 0; n < steps; n++) {
      interaction(dt / 2);
      for (let other = 0; other < 3; other++) {
        const [p, q] = atom === 0 ? [3 + other, 6 + other] : [3 * other + 1, 3 * other + 2];
        const [pr, pi, qr, qi] = [re[p], im[p], re[q], im[q]];
        re[p] = c * pr + s * qi; im[p] = c * pi - s * qr;
        re[q] = c * qr + s * pi; im[q] = c * qi - s * pr;
      }
      interaction(dt / 2);
    }
  }
  const prob = (i: number) => re[i] ** 2 + im[i] ** 2;
  const inRydberg = [2, 5, 6, 7, 8].reduce((sum, i) => sum + prob(i), 0);
  return { re: re[3 * a + b], im: im[3 * a + b], inRydberg, leftTarget: prob(5), leftBoth: prob(8) };
}

test('Given the inputs where at most one atom is driven, then the interaction changes nothing', () => {
  for (const v of [0, 1, 3, 30]) for (const [a, b, sign] of [[0, 0, 1], [0, 1, -1], [1, 0, -1]]) {
    const out = pulses(a, b, v);
    near(out.re, sign, 1e-6); near(out.im, 0, 1e-6); near(out.inRydberg, 0, 1e-9);
  }
});

test('Given input 11, then the returned amplitude and what stays in Rydberg states are the ones of the two atoms', () => {
  for (const v of [0, 1, 3, 10, 30]) {
    const sim = pulses(1, 1, v), got = outcome(v);
    // The amplitude on 11 is minus the one the formula returns.
    near(sim.re, -got.re, 1e-5); near(sim.im, -got.im, 1e-5);
    near(sim.inRydberg, got.left, 1e-5);
    near(sim.re ** 2 + sim.im ** 2 + sim.inRydberg, 1, 1e-9);
  }
  // The last pulse also acts under the interaction, so what is left is split between "target only" and "both".
  const low = pulses(1, 1, 1);
  assert.ok(low.leftTarget > 0.01 && low.leftBoth > 0.01);
  near(low.leftTarget + low.leftBoth, low.inRydberg, 1e-9);
});

test('Given a strong interaction, then the gate angle nears 180 degrees as 90/v and the leftover stays below 1/(1+v²)', () => {
  for (const v of [30, 100, 1000]) near(outcome(v).angle - 180, 90 / v, 90 / v ** 3 + 1e-9);
  for (let v = 0; v <= 40; v += 0.01) assert.ok(outcome(v).left <= 1 / (1 + v * v) + 1e-12);
});

test('Given one-qubit phase turns before or after, then the entangling angle does not change', () => {
  // d00·d11/(d01·d10) of a diagonal gate, with each atom turned by its own phases.
  const d = [0, Math.PI, Math.PI, 0.7];
  const angle = (x: number[]) => x[0] + x[3] - x[1] - x[2];
  for (const [p0, p1, q0, q1] of [[0.3, 1.1, -0.4, 2], [1, 1, 1, 1]])
    near(angle(d.map((v, i) => v + (i < 2 ? p0 : p1) + (i % 2 ? q1 : q0))), angle(d), 1e-12);
});

test('the lab: every setting runs and shows finite values', () => {
  const ratios = mathLab.controls[0].options!.map((o) => o.value);
  assert.deepEqual(ratios, ['0', '1', '3', '10', '30']);
  assert.deepEqual(ratios.map((v) => row(v, 'Extra phase')), ['180°', '68.7°', '27.9°', '8.9°', '3°']);
  assert.deepEqual(ratios.map((v) => row(v, 'Gate angle')), ['0° (no entangling)', '248.7°', '207.9°', '188.9°', '183°']);
  assert.deepEqual(ratios.map((v) => row(v, 'Chance that any atom')), ['0%', '46.5%', '2.38%', '0.0241%', '0.000304%']);
  assert.throws(() => row('2', 'Extra'), InputError);
});

test('Guess: with no interaction the three pulses do not entangle', () => {
  assert.equal(guess.choices[guess.answer], 'No, not at all');
  const d = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => pulses(a, b, 0).re);
  near((d[0] * d[3]) / (d[1] * d[2]), 1, 1e-5);
});
