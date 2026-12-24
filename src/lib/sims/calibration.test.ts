import test from 'node:test';
import assert from 'node:assert/strict';
import { RX, RZ, apply1, basis, abs2 } from '../quantum.ts';
import { wrong, mathLab, guess } from './calibration.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, { ...defaults(mathLab), ...values }).find((x) => x.label.startsWith(start))!.value;
/**
 * Chance of reading 0 after n flat pulses back to back, built from gates: each 20 ns pulse is cut into small
 * steps of turning about x (the drive) between two half steps about z (the frequency offset).
 */
function fromGates(strength: number, offsetMHz: number, n: number, steps = 1000): number {
  const angle = (Math.PI * (1 + strength / 100)) / steps, phase = (2 * Math.PI * offsetMHz * 1e6 * 20e-9) / steps;
  let s = basis(1, 0);
  for (let i = 0; i < n * steps; i++) s = apply1(apply1(apply1(s, RZ(phase / 2), 0), RX(angle), 0), RZ(phase / 2), 0);
  return abs2(s[0]);
}

test('Given an ideal pulse, then every odd number of pulses gives 1', () => {
  for (const n of [1, 5, 11, 25]) near(wrong(0, 0, n), 0, 1e-12);
});

test('Given a strength error, an offset and a number of pulses, then the wrong answers are what the gates give', () => {
  const [strength, offset, pulses] = mathLab.controls.map((c) => c.options!.map((o) => Number(o.value)));
  for (const e of strength) for (const f of offset) for (const n of pulses) near(wrong(e, f, n), fromGates(e, f, n), 1e-5);
});

test('Given only a strength error, then the angle errors add up', () => {
  for (const e of [0.5, 1, 2]) for (const n of [1, 5, 11, 25]) near(wrong(e, 0, n), Math.sin((n * e * Math.PI) / 200) ** 2, 1e-12);
  // Small errors: about the square of the number of pulses times one pulse.
  near(wrong(1, 0, 1) * 625, 0.154, 5e-4);
  near(wrong(1, 0, 25), 0.146, 5e-4);
});

test('the lab: every setting runs, and the rows are the ones in the text', () => {
  const [strength, offset, pulses] = mathLab.controls;
  for (const e of strength.options!) for (const f of offset.options!) for (const n of pulses.options!) {
    assert.equal(Number(n.value) % 2, 1);
    const rows = runMathLab(mathLab, { strength: e.value, offset: f.value, pulses: n.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|e-\d|undefined/.test(x.value)), JSON.stringify(rows));
  }
  assert.equal(row({ pulses: '1' }, 'Wrong answers after your pulses'), '0.0247%');
  assert.equal(row({}, 'Wrong answers after your pulses'), '14.6%');
  assert.equal(row({}, 'Wrong answers after one pulse'), '0.0247%');
  assert.equal(row({ strength: '0', offset: '5' }, 'Wrong answers after your pulses'), '51.2%');
  assert.equal(row({ strength: '0' }, 'Wrong answers after your pulses'), '0%');
  assert.throws(() => row({ pulses: '2' }, 'Wrong'), InputError);
  assert.throws(() => row({ strength: '3' }, 'Wrong'), InputError);
});

test('Guess: a 1% error after 25 pulses gives about 15% wrong answers', () => {
  assert.equal(guess.choices[guess.answer], 'About 15%');
  near(fromGates(1, 0, 25), 0.146, 1e-3);
  assert.match(guess.why, /625/);
});
