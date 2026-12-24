import test from 'node:test';
import assert from 'node:assert/strict';
import { apply, pairs, vectorBytes, mathLab, guess, type GateName } from './simulators.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const gates: Record<GateName, number[][]> = { X: [[0, 1], [1, 0]], H: [[1, 1], [1, -1]].map((r) => r.map((x) => x / Math.SQRT2)), Z: [[1, 0], [0, -1]] };
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

/** The whole 2^n by 2^n matrix as a Kronecker product, qubit 0 as the rightmost factor. */
function whole(n: number, k: number, gate: number[][]) {
  let m = [[1]];
  for (let q = n - 1; q >= 0; q--) {
    const factor = q === k ? gate : [[1, 0], [0, 1]];
    m = m.flatMap((r) => factor.map((s) => r.flatMap((x) => s.map((y) => x * y))));
  }
  return m;
}

test('Given up to 5 qubits, then updating pair by pair is the same as multiplying by the whole matrix', () => {
  for (let n = 1; n <= 5; n++) for (let k = 0; k < n; k++) for (const name of ['X', 'H', 'Z'] as GateName[]) {
    const state = Array.from({ length: 2 ** n }, (_, i) => (i + 1) * (i % 3 ? 1 : -1));
    const want = whole(n, k, gates[name]).map((r) => r.reduce((sum, x, i) => sum + x * state[i], 0));
    apply(state, k, name).forEach((x, i) => assert.ok(Math.abs(x - want[i]) < 1e-9, `${n} ${k} ${name} entry ${i}`));
  }
});

test('Given n qubits and target k, then 2^(n-1) pairs cover every entry once and partners are 2^k apart', () => {
  for (let n = 1; n <= 6; n++) for (let k = 0; k < n; k++) {
    const list = pairs(n, k);
    assert.equal(list.length, 2 ** (n - 1));
    assert.equal(new Set(list.flat()).size, 2 ** n);
    assert.ok(list.every(([a, b]) => b - a === 2 ** k));
  }
});

test('Given 16 bytes for each amplitude, then the vector sizes are exact', () => {
  assert.equal(vectorBytes(30), 16n * 1024n ** 3n);
  assert.equal(vectorBytes(40), 16n * 1024n ** 4n);
  assert.equal(vectorBytes(45), 512n * 1024n ** 4n);
  assert.equal(vectorBytes(47), 2n * 1024n ** 5n);
  assert.equal(vectorBytes(50), 16n * 1024n ** 5n);
  assert.equal(vectorBytes(31), 2n * vectorBytes(30));
});

test('lab: small and large registers, and refused values', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'Amplitudes stored'), '8');
  assert.equal(row(start, 'Pairs one gate updates'), '4');
  assert.equal(row(start, 'Distance between partners'), '1');
  assert.equal(row(start, 'The pairs'), '000 and 001\n010 and 011\n100 and 101\n110 and 111');
  const big = { ...start, qubits: '50', target: '49' };
  assert.equal(row(big, 'Amplitudes stored'), '1,125,899,906,842,624');
  assert.match(row(big, 'Memory for the list'), /^16 PiB/);
  assert.equal(row(big, 'Distance between partners'), '562,949,953,421,312');
  assert.match(row(big, 'The pairs'), /^Too many to list/);
  for (const bad of [{ ...start, qubits: '0' }, { ...start, qubits: '51' }, { ...start, target: '3' }, { ...start, target: '-1' }, { ...start, target: '1.5' }, { ...start, target: '' }, { ...start, gate: 'T' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: 50 qubits need about a million times the memory of 30', () => {
  assert.equal(guess.choices[guess.answer], 'About a million times');
  assert.equal(vectorBytes(50) / vectorBytes(30), 1_048_576n);
});
