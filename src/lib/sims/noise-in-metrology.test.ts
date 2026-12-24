import test from 'node:test';
import assert from 'node:assert/strict';
import { separateError, ghzError, ghzGain, bestGain, PROBES, KEPT, mathLab, guess } from './noise-in-metrology.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { c, add, mul, scale, conj, expi, kron, matMul, dagger, I, Z, H, RZ, rng, type Matrix, type State } from '../quantum.ts';

// Built from gates: every qubit gets the signal turn, then a Z with chance (1 - eta) / 2.
const on = (m: Matrix, q: number, n: number) => Array.from({ length: n }, (_, i) => (i === q ? m : I)).reduce(kron);
const plusM = (a: Matrix, b: Matrix) => a.map((row, i) => row.map((v, j) => add(v, b[i][j])));
const times = (a: Matrix, k: number) => a.map((row) => row.map((v) => scale(v, k)));
const pure = (s: State): Matrix => s.map((x) => s.map((y) => mul(x, conj(y))));
const sandwich = (u: Matrix, r: Matrix) => matMul(matMul(u, r), dagger(u));
function noisy(state: State, phi: number, eta: number): Matrix {
  const n = Math.log2(state.length), p = (1 - eta) / 2;
  let r = pure(state);
  for (let q = 0; q < n; q++) {
    r = sandwich(on(RZ(phi), q, n), r);
    r = plusM(times(r, 1 - p), times(sandwich(on(Z, q, n), r), p));
  }
  return r;
}
/** Classical Fisher information of reading X on every qubit, by a small finite difference. */
function readX(state: State, phi: number, eta: number): number {
  const n = Math.log2(state.length), h = Array.from({ length: n }, () => H).reduce(kron), d = 1e-5;
  const chances = (x: number) => sandwich(h, noisy(state, x, eta)).map((row, i) => row[i].re);
  const [low, mid, high] = [phi - d, phi, phi + d].map(chances);
  return mid.reduce((sum, p, i) => sum + (p > 1e-12 ? ((high[i] - low[i]) / (2 * d)) ** 2 / p : 0), 0);
}
const uniform = (n: number): State => Array.from({ length: 2 ** n }, () => c(2 ** (-n / 2)));
const ghz = (n: number): State => Array.from({ length: 2 ** n }, (_, i) => c(i === 0 || i === 2 ** n - 1 ? Math.SQRT1_2 : 0));
const close = (a: number, b: number, tol: number, what = '') => assert.ok(Math.abs(a - b) <= tol, what + ' ' + a + ' is not ' + b);

test('Given 1 to 3 noisy probes built from gates, then reading them gives the errors the formulas state', () => {
  for (const n of [1, 2, 3]) for (const eta of [0.7, 0.9, 1]) {
    close(1 / Math.sqrt(readX(uniform(n), Math.PI / 2, eta)), separateError(n, eta), 1e-4, 'separate ' + n + ' ' + eta);
    close(1 / Math.sqrt(readX(ghz(n), Math.PI / (2 * n), eta)), ghzError(n, eta), 1e-4, 'ghz ' + n + ' ' + eta);
  }
});

/** Solve A x = b by Gaussian elimination over complex numbers. */
function solve(a: ReturnType<typeof c>[][], b: ReturnType<typeof c>[]) {
  const m = a.map((row, i) => [...row, b[i]]), n = b.length;
  const inverse = (z: ReturnType<typeof c>) => scale(conj(z), 1 / (z.re * z.re + z.im * z.im));
  for (let k = 0; k < n; k++) {
    let top = k;
    for (let i = k + 1; i < n; i++) if (Math.hypot(m[i][k].re, m[i][k].im) > Math.hypot(m[top][k].re, m[top][k].im)) top = i;
    [m[k], m[top]] = [m[top], m[k]];
    const inv = inverse(m[k][k]);
    m[k] = m[k].map((v) => mul(v, inv));
    for (let i = 0; i < n; i++) {
      if (i === k) continue;
      const f = m[i][k];
      m[i] = m[i].map((v, j) => add(v, scale(mul(f, m[k][j]), -1)));
    }
  }
  return m.map((row) => row[n]);
}
/** Quantum Fisher information: solve (L rho + rho L) / 2 = d rho for L, then take tr(L d rho). Needs rho of full rank. */
function quantumInfo(state: State, eta: number): number {
  const d = 1e-5, rho = noisy(state, 0.3, eta), size = rho.length;
  const [low, high] = [0.3 - d, 0.3 + d].map((x) => noisy(state, x, eta));
  const slope = rho.map((row, i) => row.map((_, j) => scale(add(high[i][j], scale(low[i][j], -1)), 1 / (2 * d))));
  const system = Array.from({ length: size * size }, (_, row) => Array.from({ length: size * size }, (_, col) => {
    // The coefficient of L[k][l] in entry (i, j) of (L rho + rho L) / 2.
    const [i, j, k, l] = [Math.floor(row / size), row % size, Math.floor(col / size), col % size];
    return scale(add(k === i ? rho[l][j] : c(0), l === j ? rho[i][k] : c(0)), 0.5);
  }));
  const L = solve(system, slope.flat());
  return slope.reduce((sum, row, i) => sum + row.reduce((t, v, j) => t + mul(L[j * size + i], v).re, 0), 0);
}
const randomState = (n: number, rand: () => number): State => {
  const s = Array.from({ length: 2 ** n }, () => c(rand() - 0.5, rand() - 0.5));
  const length = Math.sqrt(s.reduce((t, a) => t + a.re ** 2 + a.im ** 2, 0));
  return s.map((a) => scale(a, 1 / length));
};

test('Given random states of 1 and 2 probes, then none has more information than the proved ceiling', () => {
  const rand = rng(7);
  for (const n of [1, 2]) for (const eta of [0.7, 0.9]) {
    const ceiling = (n * n * eta * eta) / (eta * eta + n * (1 - eta * eta));
    for (let i = 0; i < 40; i++) assert.ok(quantumInfo(randomState(n, rand), eta) <= ceiling + 1e-4, n + ' ' + eta);
    // The ceiling implies both limits the page states.
    assert.ok(ceiling <= (n * eta * eta) / (1 - eta * eta) && Math.sqrt(ceiling / (n * eta * eta)) <= bestGain(n, eta) + 1e-12);
  }
  close(quantumInfo(uniform(1), 0.9), 0.81, 1e-6, 'one probe');
});

test('Given the two-turn noise model, then it matches the noisy probe in value and slope', () => {
  for (const eta of [0.7, 0.9, 0.99]) {
    const turn = Math.acos(eta), phi0 = 0.4, d = 1e-5, state: State = [c(0.6), c(0, 0.8)];
    const coins = (x: number) => {
      const q = 0.5 + (eta * (x - phi0)) / (2 * Math.sin(turn));
      return plusM(times(sandwich(RZ(phi0 + turn), pure(state)), q), times(sandwich(RZ(phi0 - turn), pure(state)), 1 - q));
    };
    for (const [i, j] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
      for (const part of ['re', 'im'] as const) {
        close(coins(phi0)[i][j][part], noisy(state, phi0, eta)[i][j][part], 1e-12, 'value');
        close((coins(phi0 + d)[i][j][part] - coins(phi0 - d)[i][j][part]) / (2 * d),
          (noisy(state, phi0 + d, eta)[i][j][part] - noisy(state, phi0 - d, eta)[i][j][part]) / (2 * d), 1e-8, 'slope');
      }
    }
  }
});

test('Given 90% contrast, then the GHZ state wins for 2 to 13 probes and loses from 14', () => {
  for (let n = 2; n <= 13; n++) assert.ok(ghzGain(n, 0.9) > 1, String(n));
  for (let n = 14; n <= 200; n++) assert.ok(ghzGain(n, 0.9) < 1, String(n));
});

test('Given more probes, then the best gain stops at 1 / sqrt(1 - eta^2), and with no noise it is sqrt(N)', () => {
  close(bestGain(100, 0.9), 1 / Math.sqrt(0.19), 1e-12);
  assert.equal(bestGain(1000000, 0.9), bestGain(100, 0.9));
  assert.equal(bestGain(2, 0.99), Math.SQRT2);
  assert.equal(bestGain(10000, 1), 100);
  for (const n of PROBES) for (const eta of KEPT) assert.ok(ghzGain(n, eta) <= bestGain(n, eta) + 1e-9, n + ' ' + eta);
});

test('Given every setting, then each row is a plain number or sentence', () => {
  for (const n of PROBES) for (const eta of KEPT) {
    const rows = runMathLab(mathLab, { probes: String(n), kept: String(eta) });
    assert.equal(rows.length, 6);
    assert.match(rows[0].value, /^at most /);
    for (const row of rows) assert.doesNotMatch(row.value, /NaN|Infinity|undefined/, n + ' ' + eta);
  }
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, 'at most 2.29 times');
  assert.throws(() => runMathLab(mathLab, { probes: '3', kept: '0.9' }), InputError);
  assert.throws(() => runMathLab(mathLab, { probes: '100', kept: '0' }), InputError);
});

test('Given the guess, then the best gain at 90% stays about 2.3 however many probes there are', () => {
  assert.equal(guess.choices[guess.answer], 'Stays about 2.3 times');
});
