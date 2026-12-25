import test from 'node:test';
import assert from 'node:assert/strict';
import { guess } from './circuit-cost-guess.ts';
import { lab, recipes } from './circuit-cost.ts';
import { defaults } from './gate-lab.ts';

test('Guess: the SWAP and phase circuit needs 3 layers, by trying every legal schedule', () => {
  // The circuit as the question tells it, written out here and not read from the lab.
  const wires = [[0, 1], [0, 1], [0, 1], [2], [2]];
  const clash = (a: number, b: number) => wires[a].some((w) => wires[b].includes(w));
  const fits = (depth: number): boolean => {
    for (let code = 0; code < depth ** 5; code++) {
      const at = wires.map((_, i) => Math.floor(code / depth ** i) % depth);
      if (at.every((l, i) => at.slice(0, i).every((k, j) => !clash(i, j) || k < l))) return true;
    }
    return false;
  };
  assert.deepEqual([1, 2, 3].map(fits), [false, false, true]);
  assert.deepEqual(guess.choices, ['2', '3', '5']);
  assert.equal(guess.choices[guess.answer], '3');
  assert.deepEqual(recipes['SWAP and phase'].map((o) => o.wires.toSorted()), wires);
  assert.deepEqual(recipes['SWAP and phase'].map((o) => o.name), ['CNOT', 'CNOT', 'CNOT', 'T', 'T†']);
});

test('Guess: the lab does not open on its answer, and the reason names real settings', () => {
  assert.notEqual(defaults(lab).recipe, 'SWAP and phase');
  assert.equal(guess.question, 'Three CNOTs, all on q0 and q1, then T and T† on q2: five gates. What is the smallest number of layers, if the order on each wire stays the same?');
  assert.equal(guess.why, 'Set Circuit to SWAP and phase and Schedule to Parallel on disjoint wires: 3 layers. The three CNOTs share wires, so they need three layers. T and T† are on another wire and fit into the first two.');
});
