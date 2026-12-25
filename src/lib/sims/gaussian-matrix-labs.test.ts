import test from 'node:test';
import assert from 'node:assert/strict';
import { defaults, runMathLab, type MathLab } from './math-lab.ts';
import { mathLab as conjugateTranspose } from './conjugate-transpose.ts';
import { mathLab as unitaryMatrices } from './unitary-matrices.ts';
import { mathLab as projectors } from './projectors.ts';
import { mathLab as commutators } from './commutators.ts';
import { mathLab as tensorProduct } from './tensor-product.ts';
import { mathLab as trace } from './trace.ts';
import { mathLab as hermitianMatrices } from './hermitian-matrices.ts';
import { mathLab as eigen } from './eigen.ts';
import { mathLab as spectralTheorem } from './spectral-theorem.ts';
import { mathLab as matrixFunctions } from './matrix-functions.ts';
import { mathLab as positiveMatrices } from './positive-matrices.ts';
import { mathLab as svdPolar } from './svd-polar.ts';
import { mathLab as matrixNorms } from './matrix-norms.ts';

// Every matrix or vector input read by parseGaussianMatrix: lab, control, largest part, most rows, most columns.
const inputs: [string, MathLab, string, number, number, number][] = [
  ['conjugate-transpose', conjugateTranspose, 'a', 1000, 3, 3], ['conjugate-transpose', conjugateTranspose, 'b', 1000, 3, 3],
  ['unitary-matrices', unitaryMatrices, 'a', 1000, 3, 3], ['unitary-matrices', unitaryMatrices, 'x', 1000, 3, 1], ['unitary-matrices', unitaryMatrices, 'y', 1000, 3, 1],
  ['projectors', projectors, 'v', 1000, 3, 1], ['projectors', projectors, 'x', 1000, 3, 1],
  ['commutators', commutators, 'a', 1000, 3, 3], ['commutators', commutators, 'b', 1000, 3, 3], ['commutators', commutators, 'v', 1000, 3, 1],
  ['tensor-product', tensorProduct, 'u', 1000, 3, 1], ['tensor-product', tensorProduct, 'v', 1000, 3, 1],
  ['tensor-product', tensorProduct, 'a', 1000, 3, 3], ['tensor-product', tensorProduct, 'b', 1000, 3, 3],
  ['trace', trace, 'a', 1000, 2, 2], ['trace', trace, 'b', 1000, 2, 2],
  ['hermitian-matrices', hermitianMatrices, 'a', 1000, 2, 2],
  ['spectral-theorem', spectralTheorem, 'a', 100, 2, 2], ['matrix-functions', matrixFunctions, 'h', 100, 2, 2],
  ['positive-matrices', positiveMatrices, 'a', 100, 2, 2], ['positive-matrices', positiveMatrices, 'v', 1000, 1, 2],
  ['svd-polar', svdPolar, 'a', 100, 2, 2], ['matrix-norms', matrixNorms, 'a', 100, 3, 3],
];
const message = (lab: MathLab, key: string, value: string): string => {
  try { runMathLab(lab, { ...defaults(lab), [key]: value }); }
  catch (error) { assert.equal((error as Error).name, 'InputError'); return (error as Error).message; }
  return assert.fail(key + ' accepted ' + JSON.stringify(value));
};

test('Given a comma in a matrix or vector, then every lab refuses it and says how to separate entries', () => {
  for (const [name, lab, key] of [...inputs, ['svd-polar', svdPolar, 'a'] as const])
    for (const value of ['1,1', '1,0;0,1', '1, 0; 0, 1'])
      assert.match(message(lab, key, value), /do not use a comma\. Put a space between entries in a row and a semicolon between rows\. Write a complex number as 1\+2i\./, name + ' ' + key);
  assert.match(message(eigen, 'a', '2,1;1,2'), /with a space between entries/);
});

test('Given a refused comma in a column, when a semicolon replaces it as the message says, then the lab runs', () => {
  for (const [name, lab, key] of inputs.filter(row => row[5] === 1)) {
    assert.match(message(lab, key, '1,1'), /semicolon between rows/, name + ' ' + key);
    assert.ok(runMathLab(lab, { ...defaults(lab), [key]: '1;1' }).length > 0);
  }
  const kept = runMathLab(projectors, { v: '1;1', x: '3;1' }).find(row => row.label === 'Kept part Px');
  assert.equal(kept?.value, '[2] ; [2]');
});

test('Given a wrong part or size, then the message names the limits of that lab', () => {
  const count = (n: number, word: string) => n + ' ' + word + (n === 1 ? '' : 's');
  for (const [name, lab, key, part, rows, columns] of inputs) {
    const where = name + ' ' + key;
    for (const value of [String(part + 1), 'i ' + (-part - 1) + 'i', 'x'])
      assert.ok(message(lab, key, value).includes('parts from -' + part + ' to ' + part), where + ': ' + message(lab, key, value));
    const size = 'use at most ' + count(rows, 'row') + ' and ' + count(columns, 'column') + '.';
    for (const value of [Array(rows + 1).fill('1').join(';'), Array(columns + 1).fill('1').join(' ')])
      assert.ok(message(lab, key, value).endsWith(size), where + ': ' + message(lab, key, value));
    assert.match(message(lab, key, '1' + ' '.repeat(200) + '1'), /use at most 200 characters/, where);
  }
});
