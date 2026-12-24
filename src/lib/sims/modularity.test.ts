import test from 'node:test';
import assert from 'node:assert/strict';
import { area, allPass, errorAllowed, pairRate, mathLab, guess } from './modularity.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, a + ' is not ' + b);

test('Given two-qubit chips, then the area formula matches counting chips until one is good', () => {
  // p = 0.5, chips of 1 qubit: two tries per good chip on average, so 4 chips of area 1 for 2 qubits.
  close(area(2, 0.5, 2), 4, 1e-12);
  // One chip of 2 qubits: good with chance 1/4, so 4 tries of area 2.
  close(area(2, 0.5, 1), 8, 1e-12);
});

test('Given 1000 qubits at 99.9%, then one chip costs 2720 and ten chips 1105', () => {
  close(area(1000, 0.999, 1), 2720, 1);
  close(area(1000, 0.999, 10), 1105, 1);
  close(area(1000, 0.999, 1) / area(1000, 0.999, 10), 2.46, 0.005);
  close(area(1000, 1, 10), 1000, 1e-9);
});

test('Given independent uses, then the allowed error meets the target exactly and m e is close', () => {
  close(allPass(2, 0.1), 0.81, 1e-12);
  for (const m of [1, 2, 1000, 1e9]) close(allPass(m, errorAllowed(m, 0.1)), 0.9, 1e-6);
  close(errorAllowed(1000, 0.1), 1.0536e-4, 1e-7);
  assert.equal(allPass(1000, 0), 1);
});

test('Given 25 pairs each microsecond round, then 25 million a second are needed', () => {
  close(pairRate(25, 1e-6), 25e6, 1e-3);
});

test('Given the lab, then the start values show six rows and bad values are refused', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.map((r) => r.value), ['2,720', '1,105', '2.461', 'less than 0.01%', '0.01054%', '2.50e+7']);
  const refused: Record<string, string>[] = [{ chips: '3' }, { good: '98' }, { qubits: '10.5' }, { error: '60' }, { uses: '0' }, { round: '0' }, { pairs: '10001' }];
  for (const bad of refused)
    assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
  const edges: Record<string, string>[] = [{ qubits: '9999', good: '99', chips: '1', uses: '1000000000', error: '50' }, { good: '100', error: '0' }];
  for (const good of edges)
    assert.ok(runMathLab(mathLab, { ...defaults(mathLab), ...good }).every((r) => !/NaN|Infinity|undefined/.test(r.value)));
});

test('Given the guess, then about 2.5 times is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], 'About 2.5 times');
});
