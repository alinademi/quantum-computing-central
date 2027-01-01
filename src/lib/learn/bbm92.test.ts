import test from 'node:test';
import assert from 'node:assert/strict';
import { H, c, kron, matVec, type State } from '../quantum.ts';
import { START, START_JARS, TOTAL, fillings, fooled, meters, move, report, reports, type Jars } from './bbm92.ts';

// Independent of the model: the four Bell states as vectors, the errors from their amplitudes, and the spy's knowledge
// as the Holevo quantity of the states she is left with, from the eigenvalues of her density matrices.
const s = Math.SQRT1_2;
const BELL: State[] = [[s, 0, 0, s], [s, 0, 0, -s], [0, s, s, 0], [0, s, -s, 0]].map((v) => v.map((x) => c(x)));
const differ = (v: State) => v[1].re ** 2 + v[2].re ** 2;
const inX = BELL.map((v) => matVec(kron(H, H), v));

/** Eigenvalues of a real symmetric matrix, by Jacobi turns. */
function eigen(m: number[][]): number[] {
  const a = m.map((row) => [...row]), n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (Math.abs(a[p][q]) < 1e-15) continue;
    const t = Math.atan2(2 * a[p][q], a[q][q] - a[p][p]) / 2, co = Math.cos(t), si = Math.sin(t);
    for (const row of a) [row[p], row[q]] = [co * row[p] - si * row[q], si * row[p] + co * row[q]];
    [a[p], a[q]] = [a[p].map((x, k) => co * x - si * a[q][k]), a[p].map((x, k) => si * x + co * a[q][k])];
  }
  return a.map((row, i) => row[i]);
}
const entropy = (m: number[][]) => eigen(m).reduce((h, l) => (l > 1e-12 ? h - l * Math.log2(l) : h), 0);
/** ψ(a, b, e) = √λ_e Bell_e(a, b): the spy's matrix for Alice's result a, not yet normalised. */
const spyState = (jars: Jars, a: number) => jars.map((n, e) => jars.map((m, f) =>
  [0, 1].reduce((sum, b) => sum + Math.sqrt((n / TOTAL) * (m / TOTAL)) * BELL[e][2 * a + b].re * BELL[f][2 * a + b].re, 0)));

test('errors and the spy’s knowledge match the state vectors at every filling', () => {
  assert.equal(fillings().length, 165);
  for (const jars of fillings()) {
    const share = (f: (v: number) => number) => jars.reduce((sum, n, i) => sum + (n / TOTAL) * f(i), 0);
    const got = meters(jars);
    assert(Math.abs(got.z - share((i) => differ(BELL[i]))) < 1e-12, `${jars}`);
    assert(Math.abs(got.x - share((i) => differ(inX[i]))) < 1e-12, `${jars}`);
    const both = [0, 1].map((a) => spyState(jars, a)), whole = both[0].map((row, i) => row.map((x, j) => x + both[1][i][j]));
    const given = both.reduce((sum, m) => { const p = m.reduce((t, row, i) => t + row[i], 0); return sum + p * entropy(m.map((row) => row.map((x) => x / p))); }, 0);
    assert(Math.abs(got.knows - (entropy(whole) - given)) < 1e-9, `${jars} ${got.knows} ${entropy(whole) - given}`);
  }
});
test('the worked values', () => {
  assert.deepEqual(meters([8, 0, 0, 0]), { z: 0, x: 0, knows: 0 });
  assert.deepEqual(meters([4, 4, 0, 0]), { z: 0, x: 0.5, knows: 1 });
  assert.deepEqual(meters([6, 0, 0, 2]), { z: 0.25, x: 0.25, knows: 0 });
  assert(Math.abs(meters([4, 2, 2, 0]).knows - 0.6887) < 1e-4);
});
test('only one filling meets goal 1, and only all Φ+ has no errors in both', () => {
  assert.deepEqual(fillings().filter(fooled), [[4, 4, 0, 0]]);
  assert.deepEqual(fillings().filter((j) => !meters(j).z && !meters(j).x), [START_JARS]);
});
test('a pair moves between a jar and the first one, and never below nothing', () => {
  assert.deepEqual(move(START_JARS, 1, 1), [7, 1, 0, 0]);
  assert.deepEqual(move(START_JARS, 1, -1), START_JARS);
  assert.deepEqual(move([0, 8, 0, 0], 2, 1), [0, 8, 0, 0]);
  assert.deepEqual(move([0, 8, 0, 0], 1, -1), [1, 7, 0, 0]);
});
test('every report matches its filling', () => {
  for (const jars of fillings()) for (const done of [false, true]) {
    const { z, x } = meters(jars), words = report(jars, done), one = fooled(jars);
    assert.equal(/Now look at X/.test(words), one, words);
    assert.equal(/Only one source/.test(words), !one && done && !z && !x, words);
    assert.equal(words === START, !done && jars[0] === TOTAL, words);
    assert.equal(/^Errors in Z/.test(words), !done && !one && jars[0] !== TOTAL, words);
    if (!one && done && (z || x)) assert(words.startsWith(`Errors show in ${z && x ? 'Z and X' : z ? 'Z' : 'X'}.`), words);
  }
  assert.doesNotMatch(START, /X|nothing/);
  assert(reports().includes(report([4, 4, 0, 0], true)));
});
