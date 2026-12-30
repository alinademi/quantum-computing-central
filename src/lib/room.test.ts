import { test } from 'node:test';
import assert from 'node:assert/strict';
import { room } from './room.ts';

// Given a lab's reports, then its kept room is as long as the longest, masked by width, and says none of its words or numbers.
test('the kept room has the shape of the longest report and none of its words', () => {
  assert.equal(room(['No.', 'Half: 50% of |ψ⟩ is 1,000.']), 'Nnlr: 00% nr |ψ⟩ ln 0,000.');
  assert.equal(room([]), '');
});
