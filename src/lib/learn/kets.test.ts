import test from 'node:test';
import assert from 'node:assert/strict';
import { keepKets } from './kets.ts';

test('Given a text with kets, then each ket gets word joiners and nothing else changes', () => {
  assert.equal(keepKets('X|−⟩ = −|−⟩'), 'X|\u2060−\u2060⟩ = −\u2060|\u2060−\u2060⟩');
  assert.equal(keepKets('(|0⟩ + |+i⟩)/√2').replaceAll('\u2060', ''), '(|0⟩ + |+i⟩)/√2');
  assert.equal(keepKets('a | b'), 'a | b');
});
