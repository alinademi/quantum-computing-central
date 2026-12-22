import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRow } from './gate-lab-checks.ts';

for (const label of ['Braid relation gap', 'Maximum entry difference', 'Gap PQ vs ±QP'])
  test('Given the matrix equality row "' + label + '", when it is not zero, then the check fails', () => {
    checkRow({ label, value: '0' });
    assert.throws(() => checkRow({ label, value: '0.5' }));
  });
