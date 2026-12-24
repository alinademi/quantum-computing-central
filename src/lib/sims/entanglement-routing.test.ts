import test from 'node:test';
import assert from 'node:assert/strict';
import { PATHS, fixedPath, chooseAfter, meanRounds, mathLab, guess, type Order } from './entanglement-routing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { rng } from '../quantum.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, a + ' is not ' + b);

test('Given the 2 by 3 grid, then corner to corner has paths of 3, 3, 3 and 5 links', () => {
  assert.deepEqual(PATHS.map((path) => path.length).sort(), [3, 3, 3, 5]);
});

test('Given one fixed 3-link path, then three links and two swaps must work', () => {
  close(fixedPath(0.6, 0.9), 0.6 ** 3 * 0.9 ** 2);
});

test('Given a choice made after hearing, then the chance is the hand inclusion-exclusion', () => {
  for (const [p, q] of [[0.6, 0.9], [0.3, 0.5], [0.9, 1]]) {
    // At least one 3-link path: 3 singles, minus the 3 pairs (5, 6 and 5 links), plus all three (7 links).
    const short = 3 * p ** 3 - (2 * p ** 5 + p ** 6) + p ** 7;
    // Only the 5-link path: its 5 links up, the two links it does not use down.
    const long = p ** 5 * (1 - p) ** 2;
    close(chooseAfter(p, q), short * q ** 2 + long * q ** 4);
  }
  assert.equal(chooseAfter(0.6, 0.9).toFixed(3), '0.392');
});

test('Given swaps that never fail and links that always work, then every round delivers', () => {
  close(chooseAfter(1, 1), 1);
  for (const order of ['left', 'right', 'soon'] as Order[]) close(meanRounds([1, 1, 1], 1, order), 1);
});

test('Given swaps that never fail, then the mean is the mean time until the slowest link, in any order', () => {
  // Three links at 1/2: E[max] = 3/(1/2) - 3/(3/4) + 1/(7/8) = 22/7.
  for (const order of ['left', 'right', 'soon'] as Order[]) close(meanRounds([0.5, 0.5, 0.5], 1, order), 22 / 7);
});

test('Given mirrored chains, then left first and right first trade places', () => {
  close(meanRounds([0.9, 0.9, 0.1], 0.5, 'left'), meanRounds([0.1, 0.9, 0.9], 0.5, 'right'));
  close(meanRounds([0.9, 0.9, 0.1], 0.5, 'right'), meanRounds([0.1, 0.9, 0.9], 0.5, 'left'));
});

// A second program for the same rules, written as a plain game: no states, no equations.
function play(p: number[], s: number, order: Order, trials: number): number {
  const rand = rng(7);
  let total = 0;
  for (let t = 0; t < trials; t++) {
    let a = false, b = false, c = false, ab = false, bc = false, done = false;
    while (!done) {
      total++;
      if (!a && !ab) a = rand() < p[0];
      if (!b && !ab && !bc) b = rand() < p[1];
      if (!c && !bc) c = rand() < p[2];
      if (!ab && !bc && a && b && order !== 'right') {
        a = b = false;
        ab = rand() < s;
      } else if (!ab && !bc && b && c && order !== 'left') {
        b = c = false;
        bc = rand() < s;
      }
      if (ab && c) { done = rand() < s; if (!done) ab = c = false; }
      else if (bc && a) { done = rand() < s; if (!done) bc = a = false; }
    }
  }
  return total / trials;
}

test('Given 200,000 played games, then each mean is within 1% of the exact one', () => {
  for (const p of [[0.9, 0.9, 0.1], [0.5, 0.5, 0.5]]) {
    for (const order of ['left', 'right', 'soon'] as Order[]) {
      const exact = meanRounds(p, 0.5, order);
      close(play(p, 0.5, order, 200_000), exact, exact / 100);
    }
  }
});

test('Given the chains on the page, then the means are the ones it states', () => {
  const at = (p: number[]) => (['left', 'right', 'soon'] as Order[]).map((o) => meanRounds(p, 0.5, o).toFixed(1));
  assert.deepEqual(at([0.9, 0.9, 0.1]), ['20.6', '40.1', '20.8']);
  assert.deepEqual(at([0.5, 0.5, 0.5]), ['11.2', '11.2', '10.3']);
});

test('Given the lab, then it answers for every setting and refuses unknown ones', () => {
  for (const p of mathLab.controls[0].options!)
    for (const q of mathLab.controls[1].options!)
      for (const chain of mathLab.controls[2].options!)
        assert.equal(runMathLab(mathLab, { p: p.value, q: q.value, chain: chain.value }).length, 5);
  assert.equal(runMathLab(mathLab, defaults(mathLab)).length, 5);
  for (const bad of [{ p: '0.61' }, { q: '' }, { chain: 'other' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then choosing after hearing gives about 0.4', () => {
  assert.equal(guess.choices[guess.answer], 'About 0.4');
});
