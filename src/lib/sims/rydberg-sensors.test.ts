import test from 'node:test';
import assert from 'node:assert/strict';
import { RESULTS, smallest, fieldFromSplit, mathLab, guess } from './rydberg-sensors.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance * Math.abs(b), `${a} != ${b}`);

test('Given white noise, then the smallest field grows with the square root of the bandwidth', () => {
  near(smallest(55e-9, 1), 55e-9);
  near(smallest(55e-9, 100), 550e-9);
  near(smallest(55e-9, 1e6), 55e-6);
});

test('Given a 1 MHz split, then the field follows from h, the dipole moment and, for a scanned probe, the wavelength ratio', () => {
  const dipole = 1.37e-26, h = 6.62607015e-34;
  near(fieldFromSplit(1e6, dipole), (h * 1e6) / dipole);
  near(fieldFromSplit(1e6, dipole, 780 / 480), ((h * 1e6) / dipole) * 1.625);
  near(fieldFromSplit(1e6, dipole, 780 / 480), 0.0786, 1e-3); // V/m, the worked example on the page
});

test('Given moving atoms resonant with a scanned probe, then the two-photon detuning is the probe detuning × λp/λc', () => {
  const kp = 2 * Math.PI / 780e-9, kc = 2 * Math.PI / 480e-9;
  for (const detuning of [1e6, -7e6]) {
    const v = detuning / kp; // the atoms the probe talks to
    near(detuning - kp * v + kc * v, detuning * (780 / 480));
  }
});

test('Given the cavity result, then its number is the spread of 5 µs readings times the square root of 5 µs', () => {
  near(smallest(1.19e-6, 5e-6), 2.66e-9, 2e-3);
  near(smallest(22.5e-6, 5e-6), 50.3e-9, 2e-3);
});

test('every row has a frequency, a sensitivity and a source; bandwidth and limit are given or missing, never guessed', () => {
  for (const r of Object.values(RESULTS)) {
    assert.ok(r.sensitivity > 0 && r.frequency > 0 && /arXiv \d{4}\.\d{4,5}/.test(r.source), r.label);
    assert.ok(r.bandwidth === null || r.bandwidth > 0);
    assert.ok(r.limit === null || r.limit.length > 0);
  }
});

const rows = (result: string, band: string) => Object.fromEntries(runMathLab(mathLab, { result, band }).map((x) => [x.label, x.value]));

test('the lab: every setting runs; a bandwidth above the reported one, or above the frequency, gives no number', () => {
  const [result, band] = mathLab.controls;
  for (const a of result.options!) for (const b of band.options!) {
    const out = rows(a.value, b.value);
    assert.ok(Object.values(out).every((v) => !/NaN|Infinity|∞|undefined/.test(v)), JSON.stringify(out));
  }
  const field = 'Smallest field at signal-to-noise 1, white noise';
  assert.equal(rows('2020', '1')[field], '55 nV/cm');
  assert.equal(rows('2020', '10000')[field], '5.5 µV/cm');
  assert.equal(rows('2012', '100000000')[field], '300 mV/cm');
  assert.match(rows('2025', '100000000')[field], /^No number: .*above the reported 76\.8 MHz/);
  assert.match(rows('2025', '1000000')[field], /µV\/cm$/);
  assert.match(rows('2026', '10000')[field], /^No number: .*wider than the signal frequency/);
  assert.match(rows('2025cavity', '1')['Kind of number'], /^Equivalent/);
  assert.match(rows('2020', '1')['Bandwidth check'], /not given/);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), result: 'toString' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), band: '7' }), InputError);
});

test('Guess: a 100 times wider band raises the smallest field 10 times', () => {
  assert.equal(guess.choices[guess.answer], '10 times larger');
});
