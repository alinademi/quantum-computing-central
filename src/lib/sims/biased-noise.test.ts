import test from 'node:test';
import assert from 'node:assert/strict';
import { repetition, best, mathLab, guess } from './biased-noise.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1e-12 * Math.max(1, b), a + ' is not ' + b);

// Every error pattern one by one: bit i of z is a phase flip on qubit i, bit i of x a bit flip.
function count(pz: number, px: number, n: number): number {
  const ones = (v: number) => v.toString(2).replaceAll('0', '').length;
  let fail = 0;
  for (let z = 0; z < 2 ** n; z++)
    for (let x = 0; x < 2 ** n; x++)
      if (ones(z) > n / 2 || ones(x) % 2 === 1)
        fail += pz ** ones(z) * (1 - pz) ** (n - ones(z)) * px ** ones(x) * (1 - px) ** (n - ones(x));
  return fail;
}

test('Given every error pattern of 1, 3, 5 and 7 qubits, then the formula matches the count', () => {
  for (const n of [1, 3, 5, 7]) for (const [pz, ratio] of [[0.05, 1000], [0.1, 10], [0.01, 1]])
    close(repetition(pz, ratio, n).fail, count(pz, pz / ratio, n));
});

test('Given 5% and bit flips 1,000 times rarer, then 9 qubits beat both 7 and 11', () => {
  const at = (n: number) => (100 * repetition(0.05, 1000, n).fail).toFixed(3);
  assert.deepEqual([at(7), at(9), at(11)], ['0.054', '0.048', '0.056']);
  assert.equal(best(0.05, 1000), 9);
});

test('Given equal rates, then a longer code does not help', () => {
  assert.equal(best(0.05, 1), 1);
});

test('Given every setting, then the lab answers, and unknown settings are refused', () => {
  const [a, b, c] = mathLab.controls.map((control) => control.options!.map((o) => o.value));
  for (const phase of a) for (const rarer of b) for (const length of c)
    assert.equal(runMathLab(mathLab, { phase, rarer, length }).length, 4);
  for (const bad of [{ phase: '0.2' }, { rarer: '2' }, { length: '4' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then 11 qubits are worse than 9', () => {
  assert.equal(guess.choices[guess.answer], 'No, 11 fails more often');
});

// XZZX patch under phase flips only. Qubits (r,c) in a d by d square. The check with upper-left corner (a,b)
// reads X on (a,b) and (a+1,b+1) and Z on (a,b+1) and (a+1,b). Half of the two-qubit edge checks are kept.
function xParts(d: number): [number, number][][] {
  const checks: [number, number][][] = [];
  for (let a = -1; a < d; a++) for (let b = -1; b < d; b++) {
    const inside = [[a, b], [a, b + 1], [a + 1, b], [a + 1, b + 1]].filter(([r, c]) => r >= 0 && r < d && c >= 0 && c < d);
    const top = a === -1 || a === d - 1;
    if (inside.length === 4 || (inside.length === 2 && (Math.abs(a + b) % 2 === 0) === top))
      checks.push(inside.filter(([r, c]) => r - a === c - b) as [number, number][]);
  }
  return checks;
}

test('Given phase flips only on an XZZX patch, then one diagonal is a repetition code and all others are read exactly', () => {
  for (const d of [3, 5, 7, 9, 11]) {
    const checks = xParts(d);
    assert.equal(checks.length, d * d - 1);
    // A phase flip is seen by a check that reads X there, and each check reads X on one diagonal only.
    for (const seen of checks) assert.equal(new Set(seen.map(([r, c]) => r - c)).size <= 1, true);
    for (let k = -(d - 1); k < d; k++) {
      const onIt = checks.filter((seen) => seen.length && seen[0][0] - seen[0][1] === k).length;
      assert.equal(onIt, k === 0 ? d - 1 : d - Math.abs(k), d + ' ' + k);
    }
  }
});
