import test from 'node:test';
import assert from 'node:assert/strict';
import { entropy, margin, keyLength, unlimited, smallest, mathLab, guess, type Run } from './qkd-security-proofs.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { rng } from '../quantum.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) <= within, got + ' against ' + want);
const run = (n: number, k: number, tolerated = 0.02, secrecy = 1e-10, correct = 1e-15): Run => ({ n, k, tolerated, secrecy, correct });

// The expected lengths were computed apart from this code, from Eq. (2) as printed, in Python.
test('Given fixed blocks, then the key lengths are those of the printed formula', () => {
  assert.equal(keyLength(run(1000, 1000)), 0);
  assert.equal(keyLength(run(10000, 10000)), 3966);
  assert.equal(keyLength(run(100000, 100000)), 59142);
  assert.equal(keyLength(run(1000000, 100000)), 618823);
  close(margin(run(10000, 10000)), 0.06987787418860057, 1e-15);
  assert.equal(smallest(0.01, 1e-10, 1e-15), 960);
});

test('Given ever larger blocks, then the length per bit nears 1 − 2.1 h(Q) from below', () => {
  let before = 0;
  for (const n of [1e4, 1e6, 1e8, 1e10]) {
    const per = keyLength(run(n, n)) / n;
    assert.ok(per > before && per < unlimited(0.02));
    before = per;
  }
  close(before, 1 - 2.1 * entropy(0.02), 1e-3);
});

test('Given the two thresholds, then 1 − 2h(Q) ends near 11% and the formula with its leak a little lower', () => {
  close(1 - 2 * entropy(0.11003), 0, 1e-4);
  assert.ok(unlimited(0.102) > 0 && unlimited(0.103) === 0);
});

test('Given any Bell-diagonal pair, then 1 − H(all four) is at least 1 − h(Qx) − h(Qz)', () => {
  const random = rng(7);
  for (let t = 0; t < 2000; t++) {
    const raw = [random(), random() * 0.2, random() * 0.2, random() * 0.2], sum = raw.reduce((a, b) => a + b);
    const [, x, y, z] = raw.map((v) => v / sum);
    const all = -raw.reduce((s, v) => (v > 0 ? s + (v / sum) * Math.log2(v / sum) : s), 0);
    assert.ok(1 - all >= 1 - entropy(z + y) - entropy(x + y) - 1e-12);
  }
});

test('Given more bits, less noise or a looser failure chance, then the key does not get shorter', () => {
  for (const tolerated of [0, 0.01, 0.05]) {
    assert.ok(keyLength(run(1e5, 1e4, tolerated)) <= keyLength(run(1e5, 1e5, tolerated)));
    assert.ok(keyLength(run(1e5, 1e5, tolerated + 0.01)) <= keyLength(run(1e5, 1e5, tolerated)));
    assert.ok(keyLength(run(1e5, 1e5, tolerated, 1e-14)) <= keyLength(run(1e5, 1e5, tolerated, 1e-6)));
  }
  assert.equal(keyLength(run(1000, 1000, 0.45)), 0);
});

test('Given the lab, then it stops above the tolerated error and refuses bad input', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.equal(rows({})[5], '3,966 bits');
  assert.match(rows({ seen: '2.1' })[0], /stops/);
  assert.equal(rows({ seen: '2.1' })[5], 'none');
  assert.equal(rows({ seen: '2' })[5], '3,966 bits');
  assert.equal(rows({ n: '1000', k: '1000' })[5], 'none');
  for (const n of ['1000', '10000000']) for (const k of ['1000', '10000000']) for (const tolerated of ['0', '15'])
    assert.ok(rows({ n, k, tolerated, seen: '0' }).every((v) => !/NaN|Infinity|undefined/.test(v)));
  const bad: [string, string][] = [['tolerated', '16'], ['seen', '-1'], ['tolerated', 'x'], ['seen', '']];
  for (const [key, value] of bad) assert.throws(() => rows({ [key]: value }), InputError);
});

test('Given the guess, then about a thousand is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], 'About 1,000');
});
