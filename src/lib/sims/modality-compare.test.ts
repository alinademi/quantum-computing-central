import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EXPERIMENTS, cleanChance, duration, mathLab, guess } from './modality-compare.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

test('Given independent gate errors, then the chance of no error matches listing every outcome', () => {
  for (const e of [8.4e-5, 0.0049, 0.2]) for (const gates of [0, 1, 3, 8]) {
    let clean = 0;
    for (let failed = 0; failed < 2 ** gates; failed++) {
      let weight = 1;
      for (let g = 0; g < gates; g++) weight *= (failed >> g) & 1 ? e : 1 - e;
      if (!failed) clean += weight;
    }
    near(cleanChance(e, gates), clean);
  }
});

test('Given the five experiments, then times and errors are the published ones', () => {
  assert.deepEqual(EXPERIMENTS.map((x) => duration(x.time)), ['33 ns', '70 µs', '226 µs', '264 ns', '103 ns']);
  // Atom gate time is derived: (Ω T / 2π) divided by the drive frequency Ω / 2π in hertz.
  near(EXPERIMENTS[3].time, 1.215 / 4.6e6);
  const fidelity = [0.9993, 1 - 7.9e-4, 1 - 8.4e-5, 0.9952, 0.9951];
  EXPERIMENTS.forEach((x, i) => near(x.error, 1 - fidelity[i]));
});

test('Given more gates in a row, then the time grows in proportion', () => {
  assert.equal(duration(1000 * EXPERIMENTS[0].time), '33 µs');
  assert.equal(duration(10000 * EXPERIMENTS[1].time), '700 ms');
  assert.equal(duration(10000 * EXPERIMENTS[2].time), '2.26 s');
  assert.equal(duration(0), '0 ns');
});

test('Given any experiment, then the lesson names its year and links its source', () => {
  const lesson = readFileSync(new URL('../../content/stops/modality-compare.mdx', import.meta.url), 'utf8');
  for (const x of EXPERIMENTS) {
    assert.ok(x.type && x.device && x.year >= 2020, x.type);
    assert.ok(lesson.includes(x.source), x.source);
    assert.ok(lesson.includes(String(x.year)), String(x.year));
  }
});

test('the lab: rows stay in the same order at every setting and photons are listed last', () => {
  const [gates] = mathLab.controls;
  const order = (rows: { label: string }[]) => rows.map((r) => r.label.split(':')[0]);
  const first = order(runMathLab(mathLab, defaults(mathLab)));
  assert.equal(first.length, 6);
  assert.equal(first.at(-1), 'Photons');
  for (const option of gates.options!) {
    const rows = runMathLab(mathLab, { gates: option.value });
    assert.deepEqual(order(rows), first);
    assert.ok(rows.every((r) => !/NaN|Infinity|undefined/.test(r.value)), JSON.stringify(rows));
  }
  assert.equal(runMathLab(mathLab, { gates: '100' })[0].value, '3.3 µs; chance of no gate error 93.24%');
  assert.equal(runMathLab(mathLab, { gates: '10000' })[4].value, '1.03 ms; chance of no gate error below 0.01%');
  assert.throws(() => runMathLab(mathLab, { gates: '0' }), InputError);
  assert.throws(() => runMathLab(mathLab, { gates: 'toString' }), InputError);
});

test('Guess: about 2,100 superconducting gates fit in one ion gate', () => {
  near(EXPERIMENTS[1].time / EXPERIMENTS[0].time, 2121.2121212, 1e-6);
  assert.equal(guess.choices[guess.answer], '2,100');
});
