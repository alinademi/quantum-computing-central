import test from 'node:test';
import assert from 'node:assert/strict';
import { bothRead, mathLab, guess } from './unclonable-crypto.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, tolerance = 1e-12) =>
  assert.ok(Math.abs(got - want) <= tolerance, `${got} is not ${want}`);

// The one-qubit game with state vectors, independent of the model's formulas. The attacker applies an
// isometry from the qubit to two qubits (one for each helper) before knowing the basis; each helper then
// measures in a basis that may depend on the announced one.
type C = [number, number];
type V = C[];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const dot = (a: V, b: V): C => a.reduce<C>((s, x, i) => { const p = mul([x[0], -x[1]], b[i]); return [s[0] + p[0], s[1] + p[1]]; }, [0, 0]);
const abs2 = (a: C) => a[0] * a[0] + a[1] * a[1];
const real = (...xs: number[]): V => xs.map((x) => [x, 0]);
const h = Math.SQRT1_2;
const states = [[real(1, 0), real(0, 1)], [real(h, h), real(h, -h)]]; // [basis][bit]
type Basis = [V, V];
function win(isometry: [V, V], first: Basis[], second: Basis[]): number {
  let total = 0;
  for (const basis of [0, 1]) for (const bit of [0, 1]) {
    const psi = states[basis][bit];
    const out: V = [0, 1, 2, 3].map((i): C => {
      const a = mul(psi[0], isometry[0][i]), b = mul(psi[1], isometry[1][i]);
      return [a[0] + b[0], a[1] + b[1]];
    });
    const x = first[basis][bit], y = second[basis][bit];
    const both: V = [0, 1, 2, 3].map((i) => mul(x[i >> 1], y[i & 1]));
    total += abs2(dot(both, out)) / 4;
  }
  return total;
}
const Z: Basis = [real(1, 0), real(0, 1)], X: Basis = [real(h, h), real(h, -h)];
// Measure with basis (m0, m1) and hand the outcome to both helpers.
const measureAndTell = ([m0, m1]: Basis): [V, V] =>
  [0, 1].map((q): V => [[m0[q][0], -m0[q][1]], [0, 0], [0, 0], [m1[q][0], -m1[q][1]]]) as [V, V];
const between: Basis = [real(Math.cos(Math.PI / 8), Math.sin(Math.PI / 8)), real(-Math.sin(Math.PI / 8), Math.cos(Math.PI / 8))];

test('Given each attack, then the state vectors give the number the model uses', () => {
  near(win(measureAndTell(between), [Z, Z], [Z, Z]), bothRead('between', 1));
  near(win(measureAndTell(Z), [Z, Z], [Z, Z]), bothRead('computational', 1));
  // Hand the qubit to the first helper; the second gets a fixed 0 and can only guess it.
  const give: [V, V] = [real(1, 0, 0, 0), real(0, 0, 1, 0)];
  near(win(give, [Z, X], [Z, Z]), bothRead('give', 1));
  near(bothRead('between', 1), 0.5 + 1 / (2 * Math.SQRT2));
  near(bothRead('copy', 20), 1);
});

test('Given any split and any helpers, then one qubit is never read by both above the bound', () => {
  let seed = 11;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647 - 0.5;
  const vector = (n: number): V => Array.from({ length: n }, (): C => [random(), random()]);
  const unit = (v: V): V => { const n = Math.sqrt(dot(v, v)[0]); return v.map(([a, b]) => [a / n, b / n]); };
  const orthonormal = (n: number): [V, V] => {
    const a = unit(vector(n));
    const b = vector(n), overlap = dot(a, b);
    return [a, unit(b.map((x, i): C => { const p = mul(overlap, a[i]); return [x[0] - p[0], x[1] - p[1]]; }))];
  };
  const bound = 0.5 + 1 / (2 * Math.SQRT2);
  for (let trial = 0; trial < 3000; trial++)
    assert.ok(win(orthonormal(4), [orthonormal(2), orthonormal(2)], [orthonormal(2), orthonormal(2)]) <= bound + 1e-12);
});

test('Given more qubits, then each attack multiplies', () => {
  for (const [attack, one] of [['between', Math.cos(Math.PI / 8) ** 2], ['computational', 0.75], ['give', 0.5]] as const)
    for (const n of [1, 8, 20, 100]) near(bothRead(attack, n), one ** n, 1e-12 * one ** n + 1e-40);
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -1, 1.5, NaN, Infinity]) assert.throws(() => bothRead('between', bad), InputError);
  assert.throws(() => bothRead('other' as 'give', 1), InputError);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { attack: 'between', qubits: '1' });
  assert.ok(text({}).includes('85.4%'), text({}));
  assert.ok(text({ attack: 'computational', qubits: '8' }).includes('10%'), text({ attack: 'computational', qubits: '8' }));
  assert.ok(text({ attack: 'give', qubits: '100' }).includes('7.9e-31'));
  assert.ok(text({ attack: 'copy', qubits: '100' }).includes('100%'));
  for (const bad of [{ attack: 'none' }, { qubits: '3' }] as Record<string, string>[]) assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const attack of values('attack')) for (const qubits of values('qubits'))
    for (const row of runMathLab(mathLab, { attack, qubits })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given 20 qubits and the best attack, then both read all of them about 4 times in 100', () => {
  near(bothRead('between', 20), 0.0421, 0.0001);
  assert.equal(guess.choices[guess.answer], 'About 4 times in 100');
});
