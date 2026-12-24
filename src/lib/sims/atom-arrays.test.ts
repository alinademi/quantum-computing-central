import test from 'node:test';
import assert from 'node:assert/strict';
import { TRAPS, LOADING, SURVIVAL, TARGET, atLeast, rowChances, mathLab, guess } from './atom-arrays.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);
// Independent: add one trap at a time and keep the chance of every atom count.
function counts(traps: number, p: number): number[] {
  let dist = [1];
  for (let t = 0; t < traps; t++) {
    const next = Array<number>(dist.length + 1).fill(0);
    dist.forEach((chance, n) => { next[n] += chance * (1 - p); next[n + 1] += chance * p; });
    dist = next;
  }
  return dist;
}
const tail = (traps: number, p: number, need: number) => counts(traps, p).slice(need).reduce((a, b) => a + b, 0);
const value = (traps: number, loading: string, survival: string, start: string) =>
  runMathLab(mathLab, { traps: String(traps), loading, survival }).find((r) => r.label.startsWith(start))!.value;

test('Given every possible filling of 12 traps, then the chance of at least 6 atoms is the sum of those fillings', () => {
  for (const p of [0.5, 0.6, 0.84]) {
    let sum = 0;
    for (let filled = 0; filled < 2 ** 12; filled++) {
      const atoms = filled.toString(2).replaceAll('0', '').length;
      if (atoms >= 6) sum += p ** atoms * (1 - p) ** (12 - atoms);
    }
    near(atLeast(12, p, 6), sum);
  }
});

test('Given 40 half-filled traps and a row of 20, then the chance is one half plus half the middle term', () => {
  let middle = 1n;
  for (let i = 1n; i <= 20n; i++) middle = (middle * (20n + i)) / i; // C(40, 20)
  assert.equal(middle, 137846528820n);
  near(atLeast(40, 0.5, 20), 0.5 + Number(middle) / 2 ** 41);
  near(atLeast(40, 0.5, 20), 0.5626853438, 1e-10);
});

test('Given no atoms needed or too few traps, then the chance is 1 or 0', () => {
  near(atLeast(20, 0.5, 0), 1);
  assert.equal(atLeast(19, 0.84, 20), 0);
  near(atLeast(20, 0.5, 20), 1 / 2 ** 20);
});

test('Given every setting, then the three chances match the one-trap-at-a-time count and behave', () => {
  for (const traps of TRAPS) for (const loading of LOADING) for (const survival of SURVIVAL) {
    const p = loading / 100, s = survival / 1000, r = rowChances(traps, loading, survival);
    near(r.unsorted, p ** TARGET);
    near(r.enough, tail(traps, p, TARGET));
    near(r.perfect, r.enough * s ** TARGET);
    assert.ok(r.unsorted <= r.enough + 1e-12 && r.perfect <= r.enough);
    if (survival === 1000) near(r.perfect, r.enough);
    if (traps > TRAPS[0]) assert.ok(r.enough >= rowChances(traps - 10, loading, survival).enough);
  }
});

test('Given the starting settings, then the lab shows 1 in 1,048,576 unsorted and 56.3% with sorting', () => {
  assert.deepEqual(defaults(mathLab), { traps: '40', loading: '50', survival: '1000' });
  assert.equal(value(40, '50', '1000', 'Without sorting'), 'about 1 in 1,048,576');
  assert.equal(value(40, '50', '1000', 'Enough atoms'), '56.3%');
  assert.equal(value(40, '50', '1000', 'Full row after sorting'), '56.3%');
  assert.equal(value(40, '50', '999', 'Full row after sorting'), '55.2%');
  assert.equal(value(60, '84', '1000', 'Enough atoms'), 'more than 99.99%');
});

test('Given a setting that is not listed, then the lab refuses it', () => {
  for (const bad of [{ traps: '41', loading: '50', survival: '1000' }, { traps: '40', loading: '55', survival: '1000' },
    { traps: '40', loading: '50', survival: '100' }])
    assert.throws(() => runMathLab(mathLab, bad), InputError);
});

test('Given the Guess, then the answer is the chance for 40 traps and the starting loading chance', () => {
  assert.equal(guess.choices[guess.answer], 'About 56 in 100');
  assert.equal(Math.round(100 * tail(40, 0.5, TARGET)), 56);
  assert.match(guess.question, /40 traps/);
});
