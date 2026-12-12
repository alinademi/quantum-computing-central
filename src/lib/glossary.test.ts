import test from 'node:test';
import assert from 'node:assert/strict';
import { fold, termKey, extrasToShow, glossaryEntries } from './glossary.ts';
import { stops, extraWords, notWords } from './curriculum.ts';

// Behaviour: an extra word that names the same thing as a stop (same words, singular or plural) shows once, as the stop.

test('singular and plural of one term share a key', () => {
  for (const [a, b] of [
    ['Density matrices', 'density matrix'],
    ['Controlled gates', 'controlled gate'],
    ['Observables', 'observable'],
    ['Expectation values', 'expectation value'],
    ['Tensor product', 'tensor product'],
    ['Threshold', 'threshold'],
  ]) assert.equal(termKey(a), termKey(b), `${a} / ${b}`);
});

test('different terms never share a key, even when one contains the other', () => {
  for (const [a, b] of [
    ['Ancilla qubits', 'ancilla'],
    ['Unitary matrices', 'unitary'],
    ['Shots and counts', 'shot'],
    ['Phase gates', 'Phase'],
    ['Hadamard test', 'Hadamard'],
    ['Bits and binary', 'Bits and coins'],
    ['Bra-ket notation', 'ket (bra-ket notation)'],
  ]) assert.notEqual(termKey(a), termKey(b), `${a} / ${b}`);
});

test('an extra word that matches a stop is dropped; the others stay, in order', () => {
  assert.deepEqual(extrasToShow(['Density matrices', 'Hadamard'], ['gate', 'density matrix', 'shot', 'Hadamard']), ['gate', 'shot']);
});

test('an extra word listed twice shows once', () => {
  assert.deepEqual(extrasToShow([], ['gate', 'Gates', 'shot']), ['gate', 'shot']);
});

test('search ignores case and accents', () => {
  assert.equal(fold('Schrödinger and Heisenberg pictures'), 'schrodinger and heisenberg pictures');
  assert.equal(fold('GHZ'), 'ghz');
});

test('on the real curriculum, exactly these seven extra words are dropped and each shows once, as its stop', () => {
  const entries = glossaryEntries(stops.values(), extraWords, notWords);
  const plain = entries.filter((e) => !e.stop).map((e) => e.name);
  const dropped = extraWords.filter((w) => !plain.includes(w[0].toUpperCase() + w.slice(1)));
  // Hand-checked against the stop titles: Clifford gates, Controlled gates, Density matrices, Expectation values, Observables, Tensor product, Threshold.
  assert.deepEqual(dropped, ['Clifford gates', 'controlled gate', 'density matrix', 'expectation value', 'observable', 'tensor product', 'threshold']);
  for (const name of ['Clifford gates', 'Controlled gates', 'Density matrices', 'Expectation values', 'Observables', 'Tensor product', 'Threshold']) {
    const same = entries.filter((e) => e.name === name);
    assert.equal(same.length, 1, name);
    assert(same[0].stop, `${name} links to its stop`);
  }
  assert.equal(entries.filter((e) => e.name.toLowerCase().startsWith('density matri')).length, 1);
});

test('no two terms on the real glossary share a key', () => {
  const names = glossaryEntries(stops.values(), extraWords, notWords).map((e) => termKey(e.name));
  assert.deepEqual(names.filter((k, i) => names.indexOf(k) !== i), []);
});
