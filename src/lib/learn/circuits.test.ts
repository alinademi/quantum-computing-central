import test from 'node:test';
import assert from 'node:assert/strict';
import { H, I, X, kron, matMul, type Matrix } from '../quantum.ts';
import { TARGETS, columns, first, matches, report, rows, written, type Gate } from './circuits.ts';

// Independent: whole matrices, the later gate on the left. CNOT = |0⟩⟨0| ⊗ I + |1⟩⟨1| ⊗ X.
const part = (k: number): Matrix => I.map((r, i) => r.map((z, j) => (i === k && j === k ? z : { re: 0, im: 0 })));
const sum = (a: Matrix, b: Matrix): Matrix => a.map((r, i) => r.map((z, j) => ({ re: z.re + b[i][j].re, im: z.im + b[i][j].im })));
const M: Record<Gate, Matrix> = { h0: kron(H, I), h1: kron(I, H), cx: sum(kron(part(0), I), kron(part(1), X)) };
const matrix = (gates: readonly Gate[]) => gates.reduce((m, g) => matMul(M[g], m), kron(I, I));
const same = (a: readonly Gate[], b: readonly Gate[]) => matrix(a).every((r, i) => r.every((z, j) => Math.abs(z.re - matrix(b)[i][j].re) < 1e-9));

test('each column is the column of the matrix product, for every row of up to four gates', () => {
  assert.equal(rows().length, 1 + 3 + 9 + 27 + 81);
  for (const r of rows()) { const m = matrix(r); columns(r).forEach((c, j) => c.forEach((v, i) => assert(Math.abs(v - m[i][j].re) < 1e-12 && Math.abs(m[i][j].im) < 1e-12))); }
});
test('the two tables: the lesson\'s matrix and the other order', () => {
  assert.deepEqual(columns(TARGETS[0]).map(written), ['0.71|00⟩ + 0.71|11⟩', '0.71|01⟩ + 0.71|10⟩', '0.71|00⟩ − 0.71|11⟩', '0.71|01⟩ − 0.71|10⟩']);
  assert.deepEqual(columns(TARGETS[1]).map(written), ['0.71|00⟩ + 0.71|10⟩', '0.71|01⟩ + 0.71|11⟩', '0.71|01⟩ − 0.71|11⟩', '0.71|00⟩ − 0.71|10⟩']);
  assert(!same(TARGETS[0], TARGETS[1]));
});
test('"is made" stands exactly at the circuits with that matrix; with two gates there is one way', () => {
  for (const t of [0, 1]) {
    for (const r of rows()) {
      const equal = same(r, TARGETS[t]);
      assert.equal(/ is made/.test(report(r, t, [false, false])), equal, r.join());
      assert.equal(matches(r, t).every(Boolean), equal);
      assert.equal(/The order matters/.test(report(r, t, [true, true])), equal && r.length === 2);
      assert.equal(/take one back/.test(report(r, t, [false, false])), !equal && r.length === 4);
    }
    assert.deepEqual(rows().filter((r) => r.length <= 2 && same(r, TARGETS[t])), [[...TARGETS[t]]]);
  }
});
test('the words', () => {
  assert.equal(first(), 'Table 1: the start 00 should become 0.71|00⟩ + 0.71|11⟩. Your circuit has no gates yet.');
  assert.equal(report([], 0, [false, false]), first());
  assert.match(report(['h0', 'cx'], 1, [true, false]), /The two gates of the other table are enough\.$/);
  assert.doesNotMatch(report(['cx', 'h0'], 0, [false, false]), /other table/);
  assert.equal(report(['h0'], 0, [false, false]), 'Table 1: 0 of 4 columns fit. The start 00 should become 0.71|00⟩ + 0.71|11⟩.');
  assert.equal(report(['h0', 'cx'], 0, [true, false]), 'Table 1 is made: H on q0, then CNOT. Now make table 2.');
  assert.equal(report(['cx', 'h0'], 1, [false, true]), 'Table 2 is made: CNOT, then H on q0. Now make table 1.');
  assert.match(report(['h0', 'h0', 'h0', 'cx'], 0, [false, false]), /with 4 gates\. Two are enough/);
});
