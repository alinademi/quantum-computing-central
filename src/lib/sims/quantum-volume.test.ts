import test from 'node:test';
import assert from 'node:assert/strict';
import { WIDTHS, SHARES, COUNTS, applyTwo, circuits, probabilities, heavy, lowerBound, average, mathLab, guess } from './quantum-volume.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { basis, c, cnot, type C, type State } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);
const value = (width: string, share: string, count: string, start: string) =>
  runMathLab(mathLab, { width, share, count }).find((r) => r.label.startsWith(start))!.value;

// Independent of the sim's in-place update: the whole matrix of one layer, entry by entry.
type Layer = { a: number; b: number; u: C[][] }[];
function layerMatrix(m: number, layer: Layer): C[][] {
  const D = 2 ** m;
  const bit = (x: number, q: number) => (x >> (m - 1 - q)) & 1;
  return Array.from({ length: D }, (_, out) => Array.from({ length: D }, (_, start) => {
    let z = c(1);
    const used = new Set(layer.flatMap((g) => [g.a, g.b]));
    for (let q = 0; q < m; q++) if (!used.has(q) && bit(out, q) !== bit(start, q)) return c(0);
    for (const g of layer) {
      const e = g.u[2 * bit(out, g.a) + bit(out, g.b)][2 * bit(start, g.a) + bit(start, g.b)];
      z = c(z.re * e.re - z.im * e.im, z.re * e.im + z.im * e.re);
    }
    return z;
  }));
}

test('Given a CNOT matrix, then the two-qubit update matches the CNOT of the shared gate library', () => {
  const CNOT = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]].map((row) => row.map((x) => c(x)));
  for (let m = 2; m <= 4; m++) for (let i = 0; i < 1 << m; i++) for (let a = 0; a < m; a++) for (let b = 0; b < m; b++)
    if (a !== b) assert.deepEqual(applyTwo(basis(m, i), CNOT, a, b).map((z) => z.re), cnot(basis(m, i), a, b).map((z) => z.re));
});

test('Given the fixed circuits, then every gate is unitary and the states match layer matrices built entry by entry', () => {
  for (const m of WIDTHS) {
    const all = circuits(m);
    assert.equal(all.length, 100);
    for (const circuit of all) assert.equal(circuit.length, m);
    for (const circuit of all.slice(0, 20)) {
      let s: State = basis(m, 0);
      for (const layer of circuit) {
        assert.equal(layer.length, Math.floor(m / 2));
        for (const { u } of layer) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
          near(u.reduce((t, row) => t + row[i].re * row[j].re + row[i].im * row[j].im, 0), i === j ? 1 : 0, 1e-10);
          near(u.reduce((t, row) => t + row[i].re * row[j].im - row[i].im * row[j].re, 0), 0, 1e-10);
        }
        s = layerMatrix(m, layer).map((row) => row.reduce((z, e, k) => c(z.re + e.re * s[k].re - e.im * s[k].im, z.im + e.re * s[k].im + e.im * s[k].re), c(0)));
      }
      probabilities(m, circuit).forEach((p, x) => near(p, s[x].re ** 2 + s[x].im ** 2, 1e-10));
    }
  }
});

test('Given probabilities, then heavy means above the middle of the sorted list', () => {
  const h = heavy([0.4, 0.1, 0.3, 0.2]);
  near(h.median, 0.25);
  assert.deepEqual(h.outputs, [0, 2]);
  near(h.share, 0.7);
});

test('Given two qubits and many circuits, then the ideal average is the exact value for a random state, 1/2 + (1/3 + 1/4)/2', () => {
  // At width 2 the model circuit is one random gate applied twice on the same pair, so the state is uniformly random.
  near(average(2, 20000, 1), 0.5 + (1 / 3 + 1 / 4) / 2, 0.005);
});

test('Given the 100 fixed circuits, then the averages agree with a separate simulation with many more circuits', () => {
  // Separate Python program, 6,000 to 20,000 circuits for each width.
  [[2, 0.7925], [3, 0.8479], [4, 0.8401]].forEach(([m, expected]) => near(average(m), expected, 0.03));
});

test('Given the pass rule of the paper, then both ways of writing it agree and the shot count drops out', () => {
  for (const nc of [100, 1000, 5000]) for (const ns of [1, 100, 10000]) for (const h of [0.6, 0.68, 0.84]) {
    const nh = h * nc * ns;
    near((nh - 2 * Math.sqrt(nh * (ns - nh / nc))) / (nc * ns), lowerBound(h, nc), 1e-9);
  }
  near(lowerBound(0.68, 100), 0.5867, 5e-5);
  near(lowerBound(0.68, 5000), 0.6668, 5e-5);
  assert.ok(lowerBound(0.68, 100) < 2 / 3 && lowerBound(0.68, 5000) > 2 / 3);
});

test('Given the starting settings, then a perfect 4-qubit machine passes, and a half signal fails even on 5,000 circuits', () => {
  assert.deepEqual(defaults(mathLab), { width: '4', share: '1', count: '100' });
  assert.match(value('4', '1', '100', 'Verdict'), /^Passes/);
  assert.match(value('4', '0.5', '5000', 'Verdict'), /^Fails/);
});

test('Given noise, then the average is the mix of the ideal value and one half, and only the bound uses the count', () => {
  for (const m of WIDTHS) for (const f of SHARES) {
    const expected = f * average(m) + (1 - f) * 0.5;
    near(Number(value(String(m), String(f), '100', 'Average of the 100').split(' with this noise: ')[1]), expected, 5.1e-4);
    assert.equal(value(String(m), String(f), '100', 'Average of the 100'), value(String(m), String(f), '5000', 'Average of the 100'));
  }
});

test('Given every setting, then the lab gives rows, and an unlisted setting is refused', () => {
  for (const m of WIDTHS) for (const f of SHARES) for (const n of COUNTS)
    assert.equal(runMathLab(mathLab, { width: String(m), share: String(f), count: String(n) }).length, 7);
  assert.throws(() => runMathLab(mathLab, { width: '5', share: '1', count: '100' }), InputError);
  assert.throws(() => runMathLab(mathLab, { width: '4', share: '2', count: '100' }), InputError);
});

test('Given the Guess, then the answer is the ideal average at width 4, not 100 and not the pass mark', () => {
  assert.equal(guess.choices[guess.answer], 'About 84 in 100');
  assert.equal(Math.round(100 * average(4)), 84);
  assert.deepEqual(circuits(3), circuits(3)); // a fixed seed: the same circuits on every visit
});
