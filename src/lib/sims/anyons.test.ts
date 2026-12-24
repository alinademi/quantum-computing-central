import test from 'node:test';
import assert from 'node:assert/strict';
import { loop, mathLab, guess } from './anyons.ts';
import { apply1, basis, abs2, H, P } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, `${a} != ${b}`);
const row = (kind: string, inside: string, start: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), kind, inside }).find((x) => x.label.startsWith(start))!.value;

/** Exchange angle of each kind, written out here: boson 0, fermion π, the ν = 1/3 quasiparticle π/3. */
const EXCHANGE: Record<string, number> = { boson: 0, fermion: Math.PI, third: Math.PI / 3 };

/** Two paths: split, give one path the phase of the loop, join, and look at the first output. */
const output = (phase: number) => abs2(apply1(apply1(apply1(basis(1, 0), H, 0), P(phase), 0), H, 0)[0]);

test('Given a loop around n particles, then it is 2n exchanges, and the interferometer output follows', () => {
  for (const [kind, theta] of Object.entries(EXCHANGE)) for (let n = 0; n <= 3; n++) {
    let re = 1, im = 0;
    for (let i = 0; i < 2 * n; i++) [re, im] = [re * Math.cos(theta) - im * Math.sin(theta), re * Math.sin(theta) + im * Math.cos(theta)];
    const got = loop(kind, n);
    near(Math.cos((got.phase * Math.PI) / 180), re); near(Math.sin((got.phase * Math.PI) / 180), im);
    near(got.output, output(2 * theta * n));
    assert.ok(got.phase >= 0 && got.phase < 360);
  }
});

test('Given bosons or fermions, then a loop changes nothing, whatever is inside', () => {
  for (const kind of ['boson', 'fermion']) for (let n = 0; n <= 3; n++) {
    assert.equal(loop(kind, n).phase, 0); near(loop(kind, n).output, 1);
  }
});

test('the lab: every setting runs and shows finite values', () => {
  assert.deepEqual(mathLab.controls[0].options!.map((o) => o.value), ['boson', 'fermion', 'third']);
  assert.deepEqual(mathLab.controls[1].options!.map((o) => o.value), ['0', '1', '2', '3']);
  for (const kind of Object.keys(EXCHANGE)) for (const n of ['0', '1', '2', '3']) {
    assert.match(row(kind, n, 'Phase from the loop'), /^\d+°$/);
    assert.match(row(kind, n, 'Chance'), /^\d+%$/);
    assert.match(row(kind, n, 'Shape of the loop'), /statistics phase/);
  }
  assert.deepEqual(['0', '1', '2', '3'].map((n) => row('third', n, 'Phase from the loop')), ['0°', '120°', '240°', '0°']);
  assert.deepEqual(['0', '1', '2', '3'].map((n) => row('third', n, 'Chance')), ['100%', '25%', '25%', '100%']);
  assert.throws(() => row('third', '4', 'Chance'), InputError);
  assert.throws(() => row('quark', '1', 'Chance'), InputError);
});

test('Guess: a loop around three π/3 quasiparticles looks like a loop around none', () => {
  assert.equal(guess.choices[guess.answer], 'The same as with nothing inside');
  near(output(2 * EXCHANGE.third * 3), output(0));
});
