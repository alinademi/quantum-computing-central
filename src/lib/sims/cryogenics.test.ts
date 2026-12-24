import test from 'node:test';
import assert from 'node:assert/strict';
import { cooling, coldest, photonKelvin, photons, mathLab, guess } from './cryogenics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance * Math.abs(b), `${a} != ${b}`);

test('Given incoming helium at the chamber temperature, then cooling is 84 × flow × T²', () => {
  near(cooling(600e-6, 0.02), 84 * 600e-6 * 0.02 ** 2);
  near(cooling(600e-6, 0.02), 20.16e-6);
  near(cooling(600e-6, 0.1), 504e-6);
  near(cooling(600e-6, 0.01), cooling(600e-6, 0.02) / 4);
});

test('Given warmer incoming helium, then there is less cooling, and none past sqrt(95/11) times the chamber temperature', () => {
  near(cooling(600e-6, 0.02, 0.05), 6.3e-6);
  assert.ok(cooling(600e-6, 0.02, 0.05) < cooling(600e-6, 0.02));
  near(cooling(600e-6, 0.02, 0.02 * Math.sqrt(95 / 11)) + 1, 1);
});

test('Given a heat load, then the coldest temperature is the one whose cooling equals it', () => {
  for (const load of [1e-6, 19e-6, 100e-6]) for (const flow of [100e-6, 1000e-6]) near(cooling(flow, coldest(load, flow)), load);
});

test('Given a 5 GHz photon, then its energy is that of about 0.24 K, and at 10 mK almost none are around', () => {
  near(photonKelvin(5e9), 0.23996, 1e-4);
  near(photons(5e9, 0.01), 3.79e-11, 1e-2);
  near(photons(6e9, 300) / 1e-3, 1.04e6, 1e-2); // the 60 dB of attenuation in Krinner, page 7
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [load, flow] = mathLab.controls;
  for (const a of load.options!) for (const b of flow.options!) {
    const rows = runMathLab(mathLab, { load: a.value, flow: b.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined/.test(x.value)), JSON.stringify(rows));
    assert.ok(coldest(Number(a.value) * 1e-6, Number(b.value) * 1e-6) < 0.12);
  }
  assert.deepEqual(runMathLab(mathLab, { load: '19', flow: '600' }).slice(0, 3).map((x) => x.value), ['19.4 mK', '20.2 µW', '5.04 µW']);
  assert.match(runMathLab(mathLab, defaults(mathLab))[3].value, /same temperature as the chamber/);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), load: '0' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), flow: 'constructor' }), InputError);
});

test('Guess: half the temperature at the same flow gives a quarter of the cooling', () => {
  assert.equal(guess.choices[guess.answer], 'A quarter');
});
