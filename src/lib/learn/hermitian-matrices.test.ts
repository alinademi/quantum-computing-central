import test from 'node:test';
import assert from 'node:assert/strict';
import { I, X, Y, Z, c, dagger, matMul, type Matrix } from '../quantum.ts';
import { breakClaim } from './hermitian-matrices.ts';

// Built here on its own, from the library matrices and three written out here.
const all: Record<string, Matrix> = {
  I, X, Y, Z,
  D: [[c(1), c(0)], [c(0), c(2)]],
  W: [[c(2), c(0, 1)], [c(0, -1), c(2)]],
  T: [[c(1), c(1)], [c(0), c(2)]],
};
const same = (a: Matrix, b: Matrix) => a.every((row, i) => row.every((v, j) => v.re === b[i][j].re && v.im === b[i][j].im));
const hermitian = (m: Matrix) => same(m, dagger(m));
const sum = (a: Matrix, b: Matrix) => a.map((row, i) => row.map((v, j) => c(v.re + b[i][j].re, v.im + b[i][j].im)));
const names = Object.keys(all).filter(name => hermitian(all[name]));
const [product, spectrum, total] = breakClaim.claims;
const pairs = names.flatMap(a => names.map(b => [a, b]));

test('Given the menu, then only T is not Hermitian, and T still has the real eigenvalues 1 and 2', () => {
  assert.deepEqual(names, ['I', 'X', 'Y', 'Z', 'D', 'W']);
  assert.deepEqual(breakClaim.matrices.map(m => m.name), Object.keys(all));
  // Its characteristic polynomial: t² − 3t + 2 = (t − 1)(t − 2).
  const [[a, b], [d, e]] = all.T;
  assert.deepEqual([a.re + e.re, a.re * e.re - b.re * d.re], [3, 2]);
});

test('Given claim 1, then 16 of the 36 pairs break it, exactly the pairs that do not commute', () => {
  const breaking = pairs.filter(([a, b]) => !hermitian(matMul(all[a], all[b])));
  assert.equal(breaking.length, 16);
  assert.deepEqual(breaking, pairs.filter(([a, b]) => !same(matMul(all[a], all[b]), matMul(all[b], all[a]))));
  assert.deepEqual(product.names, names);
  assert.equal(Object.keys(product.messages).length, 36);
  for (const [a, b] of pairs)
    assert.equal(product.messages[`${a},${b}`].startsWith('Yes,'), !hermitian(matMul(all[a], all[b])), `${a}${b}`);
  assert.match(product.messages['X,Z'], /rows \(0, −1\) and \(1, 0\)/);
  assert.match(product.none, /Try X and Z/);
});

test('Given claim 2, then only T breaks it and the hint fits the menu', () => {
  assert.deepEqual(spectrum.names, Object.keys(all));
  for (const name of spectrum.names) assert.equal(spectrum.messages[name].startsWith('Yes,'), name === 'T', name);
  assert.match(spectrum.none, /triangular matrix that is not diagonal/);
});

test('Given claim 3, then no pair breaks it, and only "no pair" is right', () => {
  assert.ok(pairs.every(([a, b]) => hermitian(sum(all[a], all[b]))));
  assert.equal(Object.keys(total.messages).length, 36);
  assert.ok(Object.values(total.messages).every(message => message.startsWith('This pair keeps it.')));
  assert.match(total.none, /^Yes:/);
});

test('Given the shown matrices, then their entries are the matrices checked here', () => {
  const shown = Object.fromEntries(breakClaim.matrices.map(m => [m.name, m.rows]));
  assert.deepEqual(shown.Y, [['0', '−i'], ['i', '0']]);
  assert.deepEqual(shown.W, [['2', 'i'], ['−i', '2']]);
  assert.deepEqual(shown.T, [['1', '1'], ['0', '2']]);
});
