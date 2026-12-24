import test from 'node:test';
import assert from 'node:assert/strict';
import { positions, modes, lineLimit, sideways, closestGap, lengthUnit, mathLab, guess } from './trapped-ions.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance: number, what = '') => assert.ok(Math.abs(a - b) <= tolerance, `${what} ${a} is not within ${tolerance} of ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

// James (1998), Table 1: scaled positions, the right half of each chain.
const JAMES_POSITIONS: Record<number, number[]> = {
  2: [0.62996], 3: [0, 1.0772], 4: [0.45438, 1.4368], 5: [0, 0.8221, 1.7429], 6: [0.36992, 1.1361, 2.0123],
  7: [0, 0.68694, 1.4129, 2.2545], 8: [0.31802, 0.96701, 1.6621, 2.4758], 9: [0, 0.59958, 1.2195, 1.8897, 2.6803], 10: [0.2821, 0.85378, 1.4504, 2.10003, 2.8708],
};
// James (1998), Table 2: eigenvalues.
const JAMES_EIGENVALUES: Record<number, number[]> = {
  2: [1, 3], 3: [1, 3, 5.8], 4: [1, 3, 5.81, 9.308], 5: [1, 3, 5.818, 9.332, 13.47], 6: [1, 3, 5.824, 9.352, 13.51, 18.27],
  7: [1, 3, 5.829, 9.369, 13.55, 18.32, 23.66], 8: [1, 3, 5.834, 9.383, 13.58, 18.37, 23.73, 29.63],
  9: [1, 3, 5.838, 9.396, 13.6, 18.41, 23.79, 29.71, 36.16], 10: [1, 3, 5.841, 9.408, 13.63, 18.45, 23.85, 29.79, 36.26, 43.24],
};

test('Given 2 to 10 ions, then positions and eigenvalues match the tables of James (1998)', () => {
  for (let n = 2; n <= 10; n++) {
    const right = positions(n).slice(Math.floor(n / 2));
    JAMES_POSITIONS[n].forEach((u, i) => near(right[i], u, 1e-4, `position, ${n} ions`));
    modes(n).forEach((m, i) => near(m.value, JAMES_EIGENVALUES[n][i], 6e-3, `eigenvalue ${i + 1}, ${n} ions`));
  }
});

test('Given any chain up to 20 ions, then forces balance, each mode solves the matrix equation, and the two slowest are 1 and 3', () => {
  for (let n = 2; n <= 20; n++) {
    const u = positions(n);
    for (let j = 0; j < n; j++) near(u[j] - u.reduce((sum, v, k) => sum + (k === j ? 0 : Math.sign(u[j] - v) / (u[j] - v) ** 2), 0), 0, 1e-9, `force on ion ${j}, ${n} ions`);
    const all = modes(n);
    assert.equal(all.length, n);
    near(all[0].value, 1, 1e-9);
    near(all[1].value, 3, 1e-9);
    for (const { value, vector } of all) {
      for (let j = 0; j < n; j++) {
        let product = vector[j];
        for (let k = 0; k < n; k++) if (k !== j) product += 2 / Math.abs(u[j] - u[k]) ** 3 * (vector[j] - vector[k]);
        near(product, value * vector[j], 1e-8, `mode, ${n} ions`);
      }
    }
  }
});

test('Given the energy of the chain, then pushing the ions into a zigzag lowers it only below the line limit', () => {
  // Independent of the mode matrices: the trap and Coulomb energy with a small sideways push.
  const energy = (n: number, ratio: number, step: number) => {
    const u = positions(n);
    const shape = modes(n)[n - 1].vector;
    const y = shape.map((v) => v * step);
    let total = 0;
    for (let i = 0; i < n; i++) {
      total += (u[i] ** 2 + ratio ** 2 * y[i] ** 2) / 2;
      for (let j = i + 1; j < n; j++) total += 1 / Math.hypot(u[i] - u[j], y[i] - y[j]);
    }
    return total;
  };
  for (const n of [2, 5, 10, 20]) {
    const limit = lineLimit(n);
    assert.ok(energy(n, limit * 0.98, 1e-3) < energy(n, limit * 0.98, 0), `${n} ions bend below the limit`);
    assert.ok(energy(n, limit * 1.02, 1e-3) > energy(n, limit * 1.02, 0), `${n} ions stay above the limit`);
  }
});

test('Given two and ten ions, then the line limits are 1 and 4.596', () => {
  near(lineLimit(2), 1, 1e-9);
  near(lineLimit(10), 4.596, 5e-4);
  assert.equal(sideways(2, 1), null);
  assert.equal(sideways(10, 4.5), null);
  assert.equal(sideways(10, 4.7)!.length, 10);
});

test('Given 1.5 times the line limit, then the closest sideways pair differs by 25.5% for 2 ions and 0.32% for 20', () => {
  near(100 * closestGap(2, 1.5 * lineLimit(2)), 25.5, 0.05);
  near(100 * closestGap(20, 1.5 * lineLimit(20)), 0.32, 0.005);
  // Zhu, Monroe and Duan (2006), p. 2: with a ratio of 10 and ten ions the top two differ by about 0.05.
  const top = sideways(10, 10)!;
  near(top[0] - top[1], 0.05, 0.001);
});

test('Given ytterbium-171 ions and a 1 MHz lengthwise trap, then two ions sit 3.45 micrometres apart', () => {
  near(lengthUnit(170.936, 1e6) * 1e6, 2.74, 0.005);
  const [a, b] = positions(2);
  near((b - a) * lengthUnit(170.936, 1e6) * 1e6, 3.45, 0.005);
});

test('lab: it shows the modes of a straight line, says when the line bends, and refuses anything else', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'Does the line stay straight?'), 'Yes');
  assert.equal(row(start, 'Frequencies of the motions along the line'), '1.000, 1.732, 2.412, 3.055, 3.671');
  assert.equal(row(start, 'How each ion moves'), '+1.00, +1.00, +1.00, +1.00, +1.00');
  assert.equal(row({ ...start, motion: 'second' }, 'How each ion moves'), '−1.00, −0.47, 0.00, +0.47, +1.00');
  const bent = { ...start, ions: '10', ratio: '4' };
  assert.match(row(bent, 'Does the line stay straight?'), /^No/);
  assert.match(row(bent, 'Frequencies of the sideways motions'), /^Not shown/);
  assert.match(row(bent, 'Closest two sideways motions'), /^Not shown/);
  assert.equal(row({ ...start, ions: '10' }, 'Frequencies of the motions along the line').split(', ')[0], '1.000');
  for (const ions of ['2', '20']) for (const motion of ['slowest', 'second', 'fastest']) runMathLab(mathLab, { ...start, ions, motion, ratio: '50' });
  for (const bad of [{ ...start, ions: '1' }, { ...start, ions: '21' }, { ...start, ratio: '0.5' }, { ...start, ratio: '51' }, { ...start, ratio: '' }, { ...start, ratio: 'ten' }, { ...start, motion: 'all' }, { ...start, ions: '2', motion: 'third' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: the slowest motion along the line does not change from 2 ions to 10', () => {
  assert.equal(guess.choices[guess.answer], 'It stays exactly the same');
});
