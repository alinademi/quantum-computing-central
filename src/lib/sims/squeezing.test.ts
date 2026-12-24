import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ATOMS, guess, mathLab, squeezing, twisted } from './squeezing.ts';
import { defaults, runMathLab } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-9) => assert.ok(Math.abs(a - b) < tol, `${a} is not ${b}`);

// Kitagawa and Ueda, Eqs. 1 and 4, with S = N/2: a second route to the same numbers.
const eq1 = (N: number, mu: number) => (N / 2) * Math.cos(mu / 2) ** (N - 1);
function eq4(N: number, mu: number) {
  const A = 1 - Math.cos(mu) ** (N - 2), B = 4 * Math.sin(mu / 2) * Math.cos(mu / 2) ** (N - 2);
  const k = (N - 1) / 4;
  return [(N / 4) * (1 + k * (A - Math.hypot(A, B))), (N / 4) * (1 + k * (A + Math.hypot(A, B)))];
}

test('given no twist, each variance across the arrow is N/4 and ξ² is 1', () => {
  for (const N of ATOMS) {
    const s = squeezing(N, 0);
    close(s.arrow, N / 2); close(s.low, N / 4); close(s.high, N / 4); close(s.xi2!, 1);
  }
});

test('the evolved state stays normalised', () => {
  for (const N of ATOMS) {
    const { re, im } = twisted(N, 1.3);
    close(re.reduce((sum, x, k) => sum + x * x + im[k] * im[k], 0), 1);
  }
});

test('the evolved state gives Kitagawa and Ueda Eqs. 1 and 4', () => {
  for (const N of [2, 3, 4, 10, 20, 100])
    for (const mu of [0.01, 0.1, 0.4, 0.8, 1.7, 3]) {
      const s = squeezing(N, mu), [low, high] = eq4(N, mu);
      close(s.arrow, eq1(N, mu)); close(s.low, low); close(s.high, high);
    }
});

test('the symmetric amplitudes agree with a state vector of N separate spins', () => {
  for (const [N, mu] of [[3, 0.9], [4, 0.4], [6, 1.6]]) {
    const dim = 2 ** N, ups = (b: number) => N - b.toString(2).split('1').length + 1;
    const re: number[] = [], im: number[] = [];
    for (let b = 0; b < dim; b++) {
      const m = ups(b) - N / 2;
      re.push(Math.cos((mu * m * m) / 2) / Math.sqrt(dim));
      im.push(-Math.sin((mu * m * m) / 2) / Math.sqrt(dim));
    }
    // Apply J_y or J_z to a state, spin by spin. σ_y|0> = i|1>, σ_y|1> = -i|0>.
    const jz = ([r, i]: number[][]) => [r.map((v, b) => (ups(b) - N / 2) * v), i.map((v, b) => (ups(b) - N / 2) * v)];
    const jy = ([r, i]: number[][]) => {
      const R = new Array(dim).fill(0), I = new Array(dim).fill(0);
      for (let b = 0; b < dim; b++)
        for (let q = 0; q < N; q++) {
          const to = b ^ (1 << q), sign = b & (1 << q) ? -1 : 1;
          R[to] += (-sign * i[b]) / 2;
          I[to] += (sign * r[b]) / 2;
        }
      return [R, I];
    };
    const dot = (a: number[][], b: number[][]) => a[0].reduce((s, v, k) => s + v * b[0][k] + a[1][k] * b[1][k], 0);
    const y = jy([re, im]), z = jz([re, im]);
    const yy = dot(y, y), zz = dot(z, z), cov = dot(y, z);
    const half = (yy + zz) / 2, gap = Math.hypot((yy - zz) / 2, cov);
    close(squeezing(N, mu).low, half - gap);
    close(squeezing(N, mu).high, half + gap);
  }
});

test('ξ² never goes below 1/N, and here never below the reported 2/(N+2)', () => {
  for (const N of ATOMS)
    for (let mu = 0; mu <= 3; mu += 0.005) {
      const { xi2 } = squeezing(N, mu);
      if (xi2 === null) continue;
      assert.ok(xi2 >= 1 / N, `${N} ${mu}`);
      assert.ok(xi2 >= 2 / (N + 2) - 1e-9, `${N} ${mu}`);
    }
});

test('0.4 is about the best twist for 10 atoms, and 0.8 is worse than none', () => {
  let best = 9, at = 0;
  for (let mu = 0; mu <= 3; mu += 0.001) { const v = squeezing(10, mu).xi2 ?? 9; if (v < best) { best = v; at = mu; } }
  close(at, 0.4, 0.01);
  assert.ok(squeezing(10, 0.8).xi2! > 1.4);
  assert.equal(guess.choices[guess.answer], 'It ends up worse than with no twist at all');
});

test('light in one port and squeezed vacuum in the other: the formula equals sums over photon numbers', () => {
  const size = 90;
  const coherent = (a: number) => {
    const c = [Math.exp((-a * a) / 2)];
    for (let n = 1; n < size; n++) c.push((c[n - 1] * a) / Math.sqrt(n));
    return c;
  };
  // Squeezed vacuum with <b²> = +sinh r cosh r: only even photon numbers.
  const vacuum = (r: number) => {
    const c = new Array(size).fill(0);
    c[0] = 1 / Math.sqrt(Math.cosh(r));
    for (let n = 2; n < size; n += 2) c[n] = c[n - 2] * Math.tanh(r) * Math.sqrt((n - 1) / n);
    return c;
  };
  const moments = (c: number[]) => ({
    n: c.reduce((s, x, k) => s + k * x * x, 0),
    aa: c.reduce((s, x, k) => s + (k + 2 < size ? x * c[k + 2] * Math.sqrt((k + 1) * (k + 2)) : 0), 0),
  });
  for (const [alpha, r] of [[2, 0.5], [3, 1], [2, 0]]) {
    const a = moments(coherent(alpha)), b = moments(vacuum(r));
    // D = i(b†a - a†b) at mid fringe: <D> = 0, slope -<a†a - b†b>.
    const variance = a.n * (b.n + 1) + (a.n + 1) * b.n - 2 * a.aa * b.aa;
    const slope = a.n - b.n;
    close(variance / slope ** 2, (alpha ** 2 * Math.exp(-2 * r) + Math.sinh(r) ** 2) / (alpha ** 2 - Math.sinh(r) ** 2) ** 2, 1e-8);
  }
  // At 10 dB the squeezed vacuum holds about 2 photons, and the two variances are 0.1 and 10.
  close(Math.sinh(Math.log(10) / 2) ** 2, 2.025);
});

test('the GEO600 worked number: 10 dB in, efficiency 0.62, about 3.5 dB out', () => {
  close(-10 * Math.log10(0.62 * 0.1 + 0.38), 3.55, 0.005);
});

test('the lab at its start', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['4.171', '0.5391', '9.884', '0.3099', '5.09', '0.176', '0.3162']);
});

test('every setting gives a number or says there is none, and bad input is refused', () => {
  for (const atoms of ATOMS)
    for (const twist of ['0', '0.000001', '0.1', '1.5', '3']) {
      const rows = runMathLab(mathLab, { atoms: String(atoms), twist });
      for (const row of rows) assert.ok(/^-?\d|^no value/.test(row.value) && !/NaN|Infinity/.test(row.value), row.value);
    }
  assert.equal(runMathLab(mathLab, { atoms: '100', twist: '3' })[3].value, 'no value: the arrow is too short');
  const cases: Record<string, string>[] = [{ atoms: '11' }, { twist: '-0.1' }, { twist: '3.5' }, { twist: 'a' }];
  for (const bad of cases) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), Error);
});
