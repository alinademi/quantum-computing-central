import test from 'node:test';
import assert from 'node:assert/strict';
import { arriving, sameLossKm, LINKS, mathLab, guess } from './network-milestones.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance * Math.max(1, Math.abs(b)), `${a} != ${b}`);
const row = (link: string, start: string) => runMathLab(mathLab, { ...defaults(mathLab), link }).find((x) => x.label.startsWith(start))!.value;

test('Given a loss in dB, then the fraction that arrives follows the rule that 10 dB leaves a tenth', () => {
  near(arriving(0), 1);
  near(arriving(10), 0.1);
  near(arriving(10 * Math.log10(2)), 0.5);
  near(arriving(5.1) * arriving(11.9), arriving(17));
  for (const db of [5.1, 11.5, 17]) near(arriving(db), (10 ** (-1 / 10)) ** db);
});

test('Given the three links, then loss and real length are the papers\' numbers', () => {
  assert.deepEqual(Object.values(LINKS).map(({ km, db }) => [km, db]), [[10.2, 5.1], [19.6, 11.5], [35, 17]]);
  // Elliott and others give 24.3 km and 54.8 km of standard fiber at 0.21 dB/km for the two DARPA spans.
  assert.equal(sameLossKm(5.1).toFixed(1), '24.3');
  assert.equal(sameLossKm(11.5).toFixed(1), '54.8');
  assert.equal(sameLossKm(17).toFixed(0), '81');
});

test('the lab: each link shows its loss, share, and a length that is only a comparison', () => {
  assert.deepEqual(mathLab.controls[0].options!.map((o) => o.value), Object.keys(LINKS));
  assert.deepEqual(Object.keys(LINKS).map((k) => row(k, 'Light that comes out')), ['31%', '7.1%', '2%']);
  assert.deepEqual(Object.keys(LINKS).map((k) => row(k, 'On average')), ['1 photon in 3.2', '1 photon in 14', '1 photon in 50']);
  assert.deepEqual(Object.keys(LINKS).map((k) => row(k, 'Real length')), ['10.2 km', '19.6 km', '35 km']);
  for (const k of Object.keys(LINKS)) assert.match(row(k, 'Standard fiber with the same loss'), /^\d+ km: a comparison at 0\.21 dB per km, not the length of this link$/);
  assert.equal(row('boston', 'Standard fiber'), '81 km: a comparison at 0.21 dB per km, not the length of this link');
  assert.throws(() => row('paris', 'Loss'), InputError);
});

test('Guess: about 20 of 1,000 photons come out of the Boston loop', () => {
  assert.equal(guess.choices[guess.answer], 'About 20');
  near(1000 * arriving(17), 20, 0.01);
});
