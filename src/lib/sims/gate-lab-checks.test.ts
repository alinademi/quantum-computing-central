import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRow } from './gate-lab-checks.ts';

for (const label of ['Braid relation gap', 'Maximum entry difference', 'Gap PQ vs ±QP, with the sign from the count'])
  test('Given the matrix equality row "' + label + '", when it is not zero, then the check fails', () => {
    checkRow({ label, value: '0' });
    assert.throws(() => checkRow({ label, value: '0.5' }));
  });

for (const value of ['NaN', '-Infinity', 'NaN%', 'NaN + NaNi', '0 + NaNi', '1.000NaNi', 'NaNNaNi', 'NaN°', 'error Infinity at step 2', 'NaNdB', 'InfinityHz', 'xNaN'])
  test('Given the row value "' + value + '", when checked, then it fails', () => {
    assert.throws(() => checkRow({ label: 'Result', value }));
  });

test('Given ordinary words and rows that may differ, when checked, then they pass', () => {
  for (const value of ['Yes', 'Not Pauli', 'Nanowire', 'infinite', 'PQ = −QP', '0, 4, 8'])
    checkRow({ label: 'Result', value });
  for (const label of ['Counterexample difference', 'PQ vs QP: largest entry gap', 'Reverse-order matrix gap'])
    checkRow({ label, value: '2' });
});
