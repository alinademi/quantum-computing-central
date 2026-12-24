import test from 'node:test';
import assert from 'node:assert/strict';
import { storeChance, nowChance, allChance, MEMORY, QUBITS, mathLab, guess } from './oblivious-transfer.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { rng } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) < tolerance, `${a} is not ${b}`);

// Real 2×2 matrices, built without the sim. The four BB84 states, by basis and bit.
type M = number[][];
const h = Math.SQRT1_2;
const SENT = [[[1, 0], [0, 1]], [[h, h], [h, -h]]];
const outer = (v: number[]): M => v.map((a) => v.map((b) => a * b));
const trace = (a: M, b: M) => a[0][0] * b[0][0] + a[0][1] * b[1][0] + a[1][0] * b[0][1] + a[1][1] * b[1][1];

test('Given a memory that keeps a qubit with chance r, then reading it later in the right basis is right with chance (1+r)/2', () => {
  for (const r of [0, 0.2, 0.4, 0.6, h, 0.8, 1]) {
    let right = 0;
    for (const basis of SENT) for (const v of basis) {
      const kept = outer(v).map((row, i) => row.map((x, j) => r * x + (i === j ? (1 - r) / 2 : 0)));
      right += trace(outer(v), kept) / 4;
    }
    near(right, (1 + r) / 2);
    near(storeChance(r), (1 + r) / 2);
  }
});

test('Given no memory, then the halfway basis is right with chance cos² 22.5° and no measurement does better', () => {
  near(nowChance(), Math.cos(Math.PI / 8) ** 2);
  const rand = rng(180);
  let best = 0;
  for (let i = 0; i < 4000; i++) {
    // A random measurement with four results (g0, g1): the guess to use if the basis turns out to be 0/1 or +/−.
    const v = [0, 1, 2, 3].map(() => [2 * rand() - 1, 2 * rand() - 1]);
    const s = v.reduce((t, a) => [[t[0][0] + a[0] * a[0], t[0][1] + a[0] * a[1]], [t[1][0] + a[1] * a[0], t[1][1] + a[1] * a[1]]], [[0, 0], [0, 0]]);
    // The inverse square root of the 2×2 sum, so that the four effects add up to the identity.
    const det = Math.sqrt(s[0][0] * s[1][1] - s[0][1] ** 2), norm = Math.sqrt(s[0][0] + s[1][1] + 2 * det) * det;
    const root = [[(s[1][1] + det) / norm, -s[0][1] / norm], [-s[0][1] / norm, (s[0][0] + det) / norm]];
    const effects = v.map((a) => outer([root[0][0] * a[0] + root[0][1] * a[1], root[1][0] * a[0] + root[1][1] * a[1]]));
    near(effects.reduce((t, e) => t + e[0][0] + e[1][1], 0), 2, 1e-6);
    let right = 0;
    effects.forEach((effect, k) => {
      for (let basis = 0; basis < 2; basis++) right += trace(effect, outer(SENT[basis][(k >> basis) & 1])) / 4;
    });
    assert.ok(right <= nowChance() + 1e-9);
    best = Math.max(best, right);
  }
  assert.ok(best > nowChance() - 0.01); // the search does get close to the bound
});

test('Given r = 1/√2, then both plans are equally good; below it measuring at once wins, above it storing', () => {
  near(storeChance(h), nowChance());
  assert.ok(storeChance(0.7) < nowChance() && storeChance(0.71) > nowChance());
});

test('Given n qubits each attacked alone, then the chance of all n bits is the n-th power', () => {
  near(allChance(nowChance(), 1), nowChance());
  near(allChance(nowChance(), 20), 0.0421, 1e-4);
  assert.equal(allChance(1, 100), 1);
});

const rows = (values: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...values });
const value = (values: Record<string, string>, label: string) => rows(values).find((row) => row.label.startsWith(label))!.value;

test('the lab: rows show both plans, the better one, all n bits, and what an honest Bob gets', () => {
  assert.equal(value({ memory: '0.6' }, 'Store'), '80%');
  assert.equal(value({ memory: '0.6' }, 'Measure at once'), '85.4%');
  assert.equal(value({ memory: '0.6' }, 'The better'), 'Measure at once');
  assert.equal(value({ memory: '0.8' }, 'The better'), 'Store');
  assert.equal(value({ memory: '1', qubits: '100' }, 'All'), '100%');
  assert.equal(value({ memory: '0', qubits: '20' }, 'All'), '4.21%');
  assert.equal(value({ memory: '0', qubits: '100' }, 'All'), 'under 0.0001%');
  assert.match(value({}, 'An honest Bob'), /every bit of the string he chose/);
  assert.throws(() => rows({ memory: '0.5' }), InputError);
  for (const memory of MEMORY) for (const qubits of QUBITS) for (const row of rows({ memory, qubits })) assert.doesNotMatch(row.value, /NaN|undefined|Infinity/);
});

test('Guess: with a memory that keeps 6 qubits in 10, measuring at once beats storing', () => {
  assert.equal(guess.choices[guess.answer], 'Measure at once: right about 85% of the time');
});
