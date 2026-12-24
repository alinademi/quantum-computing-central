import test from 'node:test';
import assert from 'node:assert/strict';
import { gateNames, isClifford, sortCases } from './gottesman-knill.ts';

test('Given each gate, then H, S, X, CNOT and CZ are Clifford gates and T and Toffoli are not', () => {
  assert.deepEqual(gateNames.filter(isClifford), ['H', 'S', 'X', 'CNOT', 'CZ']);
  assert.deepEqual(gateNames, ['H', 'S', 'X', 'CNOT', 'CZ', 'T', 'Toffoli']);
  assert.throws(() => isClifford('Swap'), /Unknown gate/);
});

// Worked by hand from the conditions: stabilizer start, Clifford gates, Pauli measurements, fast feed-forward.
test('Given the six cases, then only the CNOT chain and the feed-forward circuit are covered', () => {
  assert.equal(sortCases.cards.length, 6);
  assert.deepEqual(sortCases.cards.map(card => card.answer), [0, 1, 0, 1, 1, 1]);
});

test('Given (X + Z)/√2 on |0⟩, then its expectation is (⟨X⟩ + ⟨Z⟩)/√2 and it squares to the identity', () => {
  const m = [[1, 1], [1, -1]].map(row => row.map(v => v * Math.SQRT1_2));
  const squared = m.map(row => [0, 1].map(j => row[0] * m[0][j] + row[1] * m[1][j]));
  squared.forEach((row, i) => row.forEach((v, j) => assert.ok(Math.abs(v - (i === j ? 1 : 0)) < 1e-12)));
  assert.ok(Math.abs(m[0][0] - (0 + 1) * Math.SQRT1_2) < 1e-12);
});

test('Given each card, then its message says whether the theorem covers it and why', () => {
  for (const card of sortCases.cards) {
    assert.match(card.reason, card.answer === 0 ? /^It is covered: / : /^It is not covered: /);
    assert.doesNotMatch(card.reason, /\bhard\b(?! this is)/);
  }
  assert.match(sortCases.cards[1].text, /^One qubit/);
  assert.match(sortCases.note, /says nothing about the other circuits/);
  assert.match(sortCases.bins[1], /does not say/);
});
