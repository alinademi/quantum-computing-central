import test from 'node:test';
import assert from 'node:assert/strict';
import { arriving, rates, mathLab, guess } from './cv-qkd.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not within ${tolerance} of ${b}`);
/** Entropy in bits of a thermal mode with mean photon number n, summed state by state. */
const thermal = (n: number) => {
  let sum = 0;
  for (let k = 0, p = 1 / (n + 1); p > 1e-18; k++, p *= n / (n + 1)) sum -= p * Math.log2(p);
  return sum;
};

test('Given a beam splitter with vacuum on the spare port, then the formula matches the covariances worked out from it', () => {
  for (const [km, v, beta] of [[100, 4, 0.95], [50, 4, 0.95], [1, 20, 1], [200, 1, 0.9], [25, 0.1, 0.5]]) {
    const eta = arriving(km);
    // Quadratures of Bob (B) and the spy (E), vacuum variance 1.
    const b = eta * (v + 1) + (1 - eta), e = (1 - eta) * (v + 1) + eta, be = Math.sqrt(eta * (1 - eta)) * v;
    const eGivenB = e - be * be / b;
    const chi = thermal((1 - eta) * v / 2) - thermal((Math.sqrt(eGivenB * e) - 1) / 2);
    const iAB = 0.5 * Math.log2(b / (b - eta * v));
    const r = rates(km, v, beta);
    near(r.iAB, iAB, 1e-9);
    near(r.chi, chi, 1e-9);
    near(r.key, beta * iAB - chi, 1e-9);
  }
});

test('Given 100 km and signal strength 4, then 95% gives a key and 80% does not', () => {
  near(arriving(100), 0.01, 1e-15);
  near(rates(100, 4, 0.95).key, 0.00406, 5e-6);
  near(rates(100, 4, 0.8).key, -0.000182, 5e-6);
  near(rates(50, 4, 0.95).key, 0.04463, 5e-6);
  near(rates(50, 4, 0.95).iAB, 0.243, 5e-4);
  near(rates(50, 4, 0.95).chi, 0.186, 5e-4);
  near(rates(100, 1.2, 0.8).key, 0.00185, 5e-6);
});

test('Given any setting in the lab range, then the rate stays below the limit for every protocol', () => {
  for (const km of [1, 2, 10, 15, 50, 100, 200, 300])
    for (const v of [0.1, 0.5, 1, 4, 20, 100])
      for (const beta of [0.5, 0.8, 0.95, 1]) {
        const r = rates(km, v, beta);
        assert.ok(r.key < r.limit, `${km} km, ${v}, ${beta}`);
        assert.ok(r.chi >= 0 && r.iAB > 0);
      }
});

test('Given perfect error correction and very strong signals, then the rate approaches half the limit', () => {
  for (const km of [1, 15, 100, 200]) {
    const eta = arriving(km), half = -0.5 * Math.log2(1 - eta);
    near(rates(km, 1e9, 1).key / half, 1, 1e-3);
    assert.ok(rates(km, 100, 1).key < half);
    assert.ok(rates(km, 100, 1).key > 0);
  }
});

test('Given the lab defaults, then the rows show the worked example', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.map((r) => r.value), ['0.0100', '0.0283', '0.0228', '0.00406 bit per pulse', '0.0145 bit per pulse']);
  const low = runMathLab(mathLab, { ...defaults(mathLab), beta: '80' });
  assert.equal(low[3].value, 'no key: the formula gives −0.000182');
  assert.match(runMathLab(mathLab, { ...defaults(mathLab), km: '300' })[0].value, /^1\.00 × 10\^-6$/);
});

test('Given a setting outside the range, then the lab says so', () => {
  for (const bad of [{ km: '0' }, { km: '301' }, { km: 'x' }, { v: '0' }, { v: '101' }, { beta: '49' }, { beta: '101' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then the computed answer is a key at 95% only', () => {
  assert.equal(guess.choices[guess.answer], 'A key at 95% only');
});
