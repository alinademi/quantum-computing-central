import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entangled, floor, guess, mathLab, separate, threshold } from './heisenberg-limit.ts';
import { defaults, runMathLab } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} is not ${b}`);

// Density matrices as [re, im]. M is Hermitian.
type C = { re: number[][]; im: number[][] };
const zero = (d: number): C => ({ re: Array.from({ length: d }, () => new Array(d).fill(0)), im: Array.from({ length: d }, () => new Array(d).fill(0)) });
const mean = (rho: C, M: C) => rho.re.reduce((s, row, i) => s + row.reduce((t, x, j) => t + x * M.re[j][i] - rho.im[i][j] * M.im[j][i], 0), 0);
const square = (M: C): C => {
  const d = M.re.length, out = zero(d);
  for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) for (let k = 0; k < d; k++) {
    out.re[i][j] += M.re[i][k] * M.re[k][j] - M.im[i][k] * M.im[k][j];
    out.im[i][j] += M.re[i][k] * M.im[k][j] + M.im[i][k] * M.re[k][j];
  }
  return out;
};
/** Error of the phase from one observable: its spread over the slope of its mean. */
function error(state: (phi: number) => C, M: C, phi: number) {
  const h = 1e-5, rho = state(phi);
  const variance = mean(rho, square(M)) - mean(rho, M) ** 2;
  return Math.sqrt(variance) / Math.abs((mean(state(phi + h), M) - mean(state(phi - h), M)) / (2 * h));
}

const bits = (b: number) => b.toString(2).split('1').length - 1;
/** GHZ state of N qubits, each turned by phi, each dephased so that its off-diagonal keeps a share eta. */
const ghz = (N: number, eta: number) => (phi: number): C => {
  const d = 2 ** N, rho = zero(d);
  for (const [i, j] of [[0, 0], [0, d - 1], [d - 1, 0], [d - 1, d - 1]]) {
    const turn = (bits(i) - bits(j)) * phi, keep = 0.5 * eta ** bits(i ^ j);
    rho.re[i][j] = keep * Math.cos(turn);
    rho.im[i][j] = -keep * Math.sin(turn);
  }
  return rho;
};
const allX = (N: number): C => {
  const d = 2 ** N, M = zero(d);
  for (let i = 0; i < d; i++) M.re[i][d - 1 - i] = 1;
  return M;
};

test('GHZ parity on a dephased density matrix gives 1/(N η^N)', () => {
  for (const N of [1, 2, 3, 5])
    for (const eta of [1, 0.9, 0.6]) close(error(ghz(N, eta), allX(N), Math.PI / (2 * N)), entangled(N, eta === 1 ? 'none' : 'phase', eta), 1e-6);
});

/** NOON state of N photons after each photon is lost with chance 1 - eta, built from the loss operators of both arms. */
const noon = (N: number, eta: number) => (phi: number): C => {
  const s = N + 1, rho = zero(s * s), at = (a: number, b: number) => a * s + b;
  const amp = [[N, 0, Math.SQRT1_2, 0], [0, N, Math.SQRT1_2 * Math.cos(N * phi), Math.SQRT1_2 * Math.sin(N * phi)]];
  const choose = (n: number, k: number): number => (k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k);
  const kraus = (n: number, k: number) => Math.sqrt(choose(n, k) * eta ** (n - k) * (1 - eta) ** k);
  for (let k = 0; k <= N; k++) for (let l = 0; l <= N; l++) {
    const out = amp.filter(([a, b]) => a >= k && b >= l).map(([a, b, re, im]) => {
      const w = kraus(a, k) * kraus(b, l);
      return [at(a - k, b - l), w * re, w * im];
    });
    for (const [i, a, b] of out) for (const [j, c, e] of out) {
      rho.re[i][j] += a * c + b * e;
      rho.im[i][j] += b * c - a * e;
    }
  }
  return rho;
};

test('NOON after loss on both arms gives 1/(N η^(N/2))', () => {
  for (const N of [1, 2, 3, 4])
    for (const eta of [1, 0.8, 0.5]) {
      const s = N + 1, M = zero(s * s);
      M.re[N * s][N] = M.re[N][N * s] = 1;
      close(noon(N, eta)(0.3).re.reduce((t, row, i) => t + row[i], 0), 1);
      close(error(noon(N, eta), M, Math.PI / (2 * N)), entangled(N, eta === 1 ? 'none' : 'photon', eta), 1e-6);
    }
});

test('random observables on random 3-qubit states never do better than 1/N without noise', () => {
  let seed = 7;
  const random = () => ((seed = (seed * 48271) % 2147483647) / 2147483647) - 0.5;
  const N = 3, d = 8;
  for (let trial = 0; trial < 300; trial++) {
    const re = Array.from({ length: d }, random), im = Array.from({ length: d }, random);
    const n = Math.hypot(...re, ...im);
    const state = (phi: number): C => {
      const rho = zero(d);
      const a = re.map((x, i) => (x * Math.cos(bits(i) * phi) - im[i] * Math.sin(bits(i) * phi)) / n);
      const b = re.map((x, i) => (x * Math.sin(bits(i) * phi) + im[i] * Math.cos(bits(i) * phi)) / n);
      for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) { rho.re[i][j] = a[i] * a[j] + b[i] * b[j]; rho.im[i][j] = b[i] * a[j] - a[i] * b[j]; }
      return rho;
    };
    const M = zero(d);
    for (let i = 0; i < d; i++) for (let j = i; j < d; j++) {
      M.re[i][j] = M.re[j][i] = random();
      if (i !== j) { M.im[i][j] = random(); M.im[j][i] = -M.im[i][j]; }
    }
    assert.ok(error(state, M, random()) >= 1 / N - 1e-6);
  }
});

test('the threshold is where the two errors are equal', () => {
  for (const noise of ['phase', 'photon'] as const)
    for (const N of [2, 10, 100]) close(entangled(N, noise, threshold(N, noise)), separate(N, noise, threshold(N, noise)), 1e-12);
  assert.deepEqual([2, 10, 100].map((N) => threshold(N, 'phase').toFixed(3)), ['0.707', '0.880', '0.977']);
  assert.deepEqual([2, 10, 100].map((N) => threshold(N, 'photon').toFixed(3)), ['0.500', '0.774', '0.955']);
});

test('neither state goes below the reported floor', () => {
  for (const noise of ['phase', 'photon'] as const)
    for (const N of [1, 2, 10, 100, 1000])
      for (let k = 5; k <= 100; k++) {
        const eta = k / 100;
        assert.ok(Math.min(separate(N, noise, eta), entangled(N, noise, eta)) >= floor(N, noise, eta) - 1e-12, `${noise} ${N} ${eta}`);
      }
});

test('with a decay rate and the best wait time, both reach sqrt(2γe/(NT)), sqrt(e) above the limit sqrt(2γ/(NT))', () => {
  const gamma = 1.7, T = 500;
  for (const N of [1, 2, 10]) {
    const limit = Math.sqrt((2 * gamma) / (N * T)), both = Math.sqrt(Math.E) * limit;
    // Error in the frequency after T/t runs of length t, at the best t.
    for (const f of [separate, entangled]) {
      let low = Infinity;
      for (let k = 10; k < 20000; k++) low = Math.min(low, f(N, 'phase', Math.exp(-gamma * k * 1e-4)) / Math.sqrt(T * k * 1e-4));
      close(low / both, 1, 1e-6);
    }
    for (let t = 0.0005; t < 3; t += 0.001) assert.ok(floor(N, 'phase', Math.exp(-gamma * t)) / Math.sqrt(T * t) >= limit);
  }
});

test('the guess and the faster-fringes numbers', () => {
  assert.equal(separate(10, 'phase', 0.85).toFixed(3), '0.372');
  assert.equal(entangled(10, 'phase', 0.85).toFixed(3), '0.508');
  assert.equal(guess.choices[guess.answer], 'The ten separate probes');
  assert.equal(entangled(10, 'photon', 0.7).toFixed(3), '0.595');
  assert.equal(separate(10, 'photon', 0.7).toFixed(3), '0.378');
});

test('the lab at its start, at η = 1, and with bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['0.3162', '0.1', 'the GHZ state', 'no noise: it always wins', '0.1 (1/N)']);
  assert.equal(runMathLab(mathLab, { probes: '10', noise: 'photon', eta: '1' })[4].value, '0.1 (1/N: nothing is lost)');
  for (const probes of ['2', '10', '100'])
    for (const noise of ['none', 'phase', 'photon'])
      for (const eta of ['0.1', '0.5', '1'])
        for (const row of runMathLab(mathLab, { probes, noise, eta })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
  const cases: Record<string, string>[] = [{ probes: '3' }, { noise: 'both' }, { eta: '0' }, { eta: '1.2' }, { eta: 'x' }];
  for (const bad of cases) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), Error);
});
