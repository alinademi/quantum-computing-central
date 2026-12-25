import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './non-abelian-hsp.ts';

// Expected values: a separate calculation, not this lab's code.
const cases: [string, number[], string[][]][] = [
  ["Identity only", [0.16666666666666666, 0.16666666666666666, 0.6666666666666666], [["Group size", "6"], ["Subgroup size", "1"], ["Cosets", "6"], ["Selected subgroup", "Identity only"]]],
  ["Reflection 0", [0.3333333333333333, 0.0, 0.6666666666666666], [["Group size", "6"], ["Subgroup size", "2"], ["Cosets", "3"], ["Selected subgroup", "Reflection 0"]]],
  ["Reflection 1", [0.3333333333333333, 0.0, 0.6666666666666666], [["Group size", "6"], ["Subgroup size", "2"], ["Cosets", "3"], ["Selected subgroup", "Reflection 1"]]],
  ["Reflection 2", [0.3333333333333333, 0.0, 0.6666666666666666], [["Group size", "6"], ["Subgroup size", "2"], ["Cosets", "3"], ["Selected subgroup", "Reflection 2"]]],
];
test('Every subgroup: labels, chances from the characters of S3, rows and start text', () => {
  for (const [H, p, rows] of cases) {
    const [step] = lab.run({ H });
    assert.deepEqual(step.distribution!.labels, ['Trivial', 'Sign', 'Standard (dimension 2)']);
    step.distribution!.p.forEach((x, i) => assert.ok(Math.abs(x - p[i]) < 1e-14));
    assert.deepEqual(step.rows!.map(r => [r.label, r.value]), rows);
    assert.equal(step.start, 'uniform coset state for subgroup ' + H);
    assert.equal(step.title, 'Weak Fourier measurement');
  }
  assert.throws(() => lab.run({ H: 'Reflection 3' }), /Unsupported S3 subgroup/);
  assert.equal(guess.choices[guess.answer], '0%');
});
