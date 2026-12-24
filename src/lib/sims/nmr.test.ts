import test from 'node:test';
import assert from 'node:assert/strict';
import { bias, share, warren, proofLimit, catLimit, mathLab, guess } from './nmr.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number, what = '') => assert.ok(Math.abs(a - b) <= tolerance, `${what} ${a} is not within ${tolerance} of ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;
const t500 = bias(500);

/** Populations of n spins at thermal equilibrium, one per basis state. */
const populations = (n: number, t: number) => Array.from({ length: 2 ** n }, (_, i) =>
  Array.from({ length: n }, (_, j) => (1 + ((i >> j) & 1 ? -t : t)) / 2).reduce((a, b) => a * b, 1));

test('Given 500 MHz and 300 K, then spins along the field outnumber those against it by 4 in 100,000', () => {
  near(t500 * 100_000, 4.0, 0.001);
});

test('Given the populations, when all but the largest are averaged, then the rest is the share the lab gives', () => {
  for (const n of [1, 2, 3, 7]) for (const t of [t500, 0.2, 0.9]) {
    const sorted = populations(n, t).sort((a, b) => b - a);
    const rest = (1 - sorted[0]) / (2 ** n - 1);
    near(sorted[0] - rest, share(n, t), 1e-12, `n=${n}, t=${t}`);
    // Warren's signal limit is the largest minus the smallest population, and is never below the share.
    near(sorted[0] - sorted[sorted.length - 1], warren(n, t), 1e-12);
    assert.ok(warren(n, t) >= share(n, t) - 1e-15);
  }
});

test('Given a random mix of unitary steps, then no pure state gets a larger share than the limit', () => {
  // Any mix of permutations of the populations keeps the largest entry at or below the largest population.
  const start = populations(3, 0.6), top = Math.max(...start);
  let seed = 1;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  for (let trial = 0; trial < 200; trial++) {
    const mixed = Array(start.length).fill(0), weights = [random(), random(), random()], total = weights.reduce((a, b) => a + b);
    for (const w of weights) {
      const order = start.map((x) => [random(), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
      order.forEach((x, i) => { mixed[i] += (w / total) * x; });
    }
    assert.ok(Math.max(...mixed) <= top + 1e-15);
  }
});

test('Given a small bias, then the signal against one spin approaches n/(2^n - 1), and 1 to 12 spins falls 341 times', () => {
  for (const n of [2, 7, 12, 20]) near(share(n, t500) / share(1, t500) / (n / (2 ** n - 1)), 1, (n * t500) / 2 + 1e-12, `n=${n}`);
  near(share(2, t500) / share(1, t500), 2 / 3, 1e-4);
  near(share(7, t500) / share(1, t500), 7 / 127, 1e-5);
  near(share(1, t500) / share(12, t500), 341, 0.5);
  near(warren(7, t500) / t500, 7 / 64, 1e-6);
});

test('Given each magnet, then the separability proof covers up to 14, 12 and 11 spins and not one more', () => {
  for (const [mhz, last] of [[60, 14], [500, 12], [900, 11]]) {
    for (let n = 2; n <= 20; n++) assert.equal(share(n, bias(mhz)) <= proofLimit(n), n <= last, `${mhz} MHz, n=${n}`);
  }
  near(share(12, t500) / proofLimit(12), 0.983, 0.001); // close to the line
});

test('Given any listed setting, then the noisy cat state at that share is not entangled', () => {
  for (const mhz of [60, 500, 900]) for (let n = 2; n <= 20; n++) assert.ok(share(n, bias(mhz)) < catLimit(n));
  near(catLimit(2), 1 / 3, 1e-15);
});

test('lab: the start values, the line between 12 and 13 spins, and refused values', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'Spins along the field'), '4.00 more in every 100,000');
  assert.equal(row(start, 'Largest share'), '2.20 × 10⁻⁶');
  assert.equal(row(start, 'Signal compared with one spin'), '0.0551');
  assert.equal(row(start, 'Published limit'), '0.109');
  assert.equal(row({ ...start, spins: '2' }, 'Signal compared with one spin'), '0.667');
  assert.match(row({ ...start, spins: '12' }, 'Does a proof'), /^Yes/);
  assert.match(row({ ...start, spins: '13' }, 'Does a proof'), /silent.*not mean.*entangled/);
  assert.match(row({ ...start, spins: '20' }, 'Noisy cat state'), /^Not entangled/);
  for (const mhz of ['60', '500', '900']) for (let n = 2; n <= 20; n++) runMathLab(mathLab, { spins: String(n), magnet: mhz });
  for (const bad of [{ ...start, spins: '1' }, { ...start, spins: '21' }, { ...start, spins: '' }, { ...start, spins: '2.5' }, { ...start, magnet: '400' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: from 1 spin to 12 the signal falls more than 100 times', () => {
  assert.equal(guess.choices[guess.answer], 'It falls more than 100 times');
});
