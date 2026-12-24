import test from 'node:test';
import assert from 'node:assert/strict';
import { lossDb, share, bound, show, wait, mathLab, guess, PHOTONS_PER_SECOND, LOSSES } from './fiber-loss.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, relative = 1e-9) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${a} is not ${b}`);
const run = (km: string, perKm: string) => Object.fromEntries(runMathLab(mathLab, { km, perKm }).map((r) => [r.label, r.value]));

test('Given 50 km at 0.2 dB/km, then the loss is 10 dB and one photon in ten arrives', () => {
  near(lossDb(50, 0.2), 10);
  near(share(50, 0.2), 0.1);
  assert.deepEqual(defaults(mathLab), { km: '50', perKm: '0.2' });
  assert.equal(run('50', '0.2')['Photons sent for each one that arrives, on average'], '10');
});

test('Given two pieces of fiber in a row, then the shares multiply, so loss is exponential in length', () => {
  for (const { value } of LOSSES) for (const [a, b] of [[1, 1], [15, 35], [500, 502]])
    near(share(a + b, Number(value)), share(a, Number(value)) * share(b, Number(value)));
});

test('Given 500 and 1000 km at 0.2 dB/km, then the worked waiting times hold', () => {
  near(1 / (share(500, 0.2) * PHOTONS_PER_SECOND), 10);
  assert.equal(run('500', '0.2')['Time between arrivals at 1 billion photons a second, on average'], '10 seconds');
  const years = 1 / (share(1000, 0.2) * PHOTONS_PER_SECOND) / (365.25 * 86400);
  assert.ok(years > 3100 && years < 3200, String(years));
  assert.equal(run('1000', '0.2')['Share of the photons that arrives'], '1 × 10^−20');
});

test('Given high loss, then the bound is about 1.44 times the share and stays above zero', () => {
  near(bound(0.5), 1);
  near(bound(1e-6), 1e-6 / Math.LN2, 1e-5);
  assert.ok(bound(share(1002, 0.2)) > 0);
  assert.ok(bound(share(1002, 2)) > 0);
  // The measured record: 9.53e-12 bits per pulse at 156.5 dB is about 30,000 times the bound.
  const ratio = 9.53e-12 / bound(10 ** -15.65);
  assert.ok(ratio > 29000 && ratio < 30000, String(ratio));
});

test('Given the hollow-core loss beyond its measured 15 km, then the lab says it only supposes it', () => {
  assert.equal(run('15', '0.091').Careful, undefined);
  assert.match(run('16', '0.091').Careful, /measured over 15 km/);
  assert.equal(run('100', '0.2').Careful, undefined);
});

test('Given a length outside 1 to 1002 km, a word, or an unlisted loss, then the lab refuses it', () => {
  for (const km of ['0', '0.999', '1002.1', '-5', '', 'far', '1e3']) assert.throws(() => run(km, '0.2'), InputError, km);
  assert.throws(() => run('50', '0.1'), InputError);
  assert.doesNotThrow(() => run('1', '2'));
  assert.doesNotThrow(() => run('1002', '2'));
});

test('Given small and huge numbers, then they are shown plainly', () => {
  assert.equal(show(0.1), '0.1');
  assert.equal(show(100), '100');
  assert.equal(show(1e20), '1 × 10^20');
  assert.equal(wait(10), '10 seconds');
  assert.equal(wait(3 * 3600), '3 hours');
});

test('Given the Guess, then the right choice is 1 in 100', () => {
  assert.equal(guess.answer, 1);
});
