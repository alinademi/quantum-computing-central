import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { overlap, counts, afterLoss, kind, meanPhotons, lossTime, parityTime, mathLab, guess } from './cat-qubits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const sizes = [1, 1.5, 2, 4, 8, 11.3];
const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);

/** Amplitudes of a coherent state with real amplitude x in the photon number basis, built here. */
const coherent = (x: number, top = 80) => {
  const out = [Math.exp(-x * x / 2)];
  for (let k = 1; k <= top; k++) out.push(out[k - 1] * x / Math.sqrt(k));
  return out;
};
const lower = (v: number[]) => v.slice(1).map((amp, k) => Math.sqrt(k + 1) * amp);
const dot = (a: number[], b: number[]) => a.slice(0, Math.min(a.length, b.length)).reduce((sum, x, k) => sum + x * b[k], 0);
const unit = (v: number[]) => v.map((x) => x / Math.sqrt(dot(v, v)));
const cat = (n: number, sign: number) => {
  const plus = coherent(Math.sqrt(n)), minus = coherent(-Math.sqrt(n));
  return unit(plus.map((x, k) => x + sign * minus[k]));
};

test('Given the two coherent states, then their overlap is exp(-2n) and the two cats share none', () => {
  for (const n of sizes) {
    close(dot(coherent(-Math.sqrt(n)), coherent(Math.sqrt(n))), overlap(n));
    close(dot(cat(n, 1), cat(n, -1)), 0);
  }
});

test('Given the exact 0 and 1 built from the cats, then they sit close to the coherent states', () => {
  for (const n of sizes) {
    const zero = cat(n, 1).map((x, k) => (x + cat(n, -1)[k]) / Math.SQRT2);
    const one = cat(n, 1).map((x, k) => (x - cat(n, -1)[k]) / Math.SQRT2);
    close(dot(zero, one), 0);
    close(dot(zero, coherent(Math.sqrt(n))) ** 2, (1 + Math.sqrt(1 - Math.exp(-4 * n))) / 2);
  }
});

test('Given an even or odd cat, then the counts and the average match the state', () => {
  for (const n of sizes) {
    for (const [name, sign] of [['even', 1], ['odd', -1]] as const) {
      const state = cat(n, sign);
      counts(n, name).forEach((p, k) => close(p, state[k] ** 2));
      close(counts(n, name).reduce((sum, p) => sum + p, 0), 1);
      close(dot(lower(state), lower(state)), meanPhotons(n, name), 1e-8);
    }
  }
});

test('Given one lost photon, then even becomes odd and odd becomes even', () => {
  for (const n of sizes) {
    afterLoss(counts(n, 'even')).forEach((p, k) => close(p, counts(n, 'odd')[k]));
    assert.equal(kind(afterLoss(counts(n, 'even'))), 'odd');
    assert.equal(kind(afterLoss(counts(n, 'odd'))), 'even');
    close(Math.abs(dot(unit(lower(cat(n, 1))), cat(n, -1))), 1, 1e-8);
  }
});

test('Given a few photon operators between the two states, then the factor exp(-2n) stays', () => {
  for (const n of [1, 2, 4]) {
    const x = Math.sqrt(n);
    for (let m = 0; m <= 3; m++) {
      for (let k = 0; k <= 3; k++) {
        let left = coherent(-x), right = coherent(x);
        for (let i = 0; i < m; i++) left = lower(left);
        for (let i = 0; i < k; i++) right = lower(right);
        close(dot(left, right), (-x) ** m * x ** k * Math.exp(-2 * n), 1e-8);
      }
    }
  }
});

test('Given losses that swap the cats, then the average settles to 1/cosh(2n) with the stated time', () => {
  for (const n of [1, 2, 4]) {
    const life = 17, up = meanPhotons(n, 'even') / life, down = meanPhotons(n, 'odd') / life;
    const tau = parityTime(life, n), steps = 200000, dt = tau / steps;
    let p = 1; // chance of being even
    for (let i = 0; i < steps; i++) p += dt * (-up * p + down * (1 - p));
    const settled = 1 / Math.cosh(2 * n);
    close(2 * p - 1, settled + (1 - settled) / Math.E, 1e-4);
    close((down - up) / (down + up), settled);
  }
  close(parityTime(17, 11.3), 17 / (2 * 11.3), 1e-6);
  close(lossTime(17, 11.3, 'even'), 17 / 11.3, 1e-6);
});

test('the lab: it reports the worked example and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['0.0183', '1.93', '0: 26.6%, 2: 53.2%, 4: 17.7%', 'odd cat', '8.82', '4.25']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), cat: 'odd' }).slice(1, 4).map((r) => r.value), ['2.07', '1: 55.1%, 3: 36.8%, 5: 7.4%', 'even cat']);
  assert.equal(runMathLab(mathLab, { ...defaults(mathLab), n: '11.3' })[5].value, '0.752');
  for (const bad of [{ n: '3' }, { cat: 'both' }, { life: '0' }, { life: '' }, { life: '1e3' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], 'An odd cat');
});

test('Given the page, then every number has its setting and both meanings of flip time', () => {
  const page = readFileSync(new URL('../../content/stops/cat-qubits.mdx', import.meta.url), 'utf8');
  for (const text of ['26 July 2019', '31 May 2024', '23 March 2025', 'should not be ranked', 'twice the time constant', 'up to $|\\alpha|^2 \\approx 3.5$', '| 11.3 | 15 s | 490 ns |', 'at its best photon number, $|\\alpha|^2 = 1$', 'at $|\\alpha|^2 = 1.5$', '0.99992', '1.93 and 2.07']) assert.ok(page.includes(text), text);
});
