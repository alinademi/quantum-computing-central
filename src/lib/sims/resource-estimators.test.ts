import test from 'node:test';
import assert from 'node:assert/strict';
import { count, distance, CHEMISTRY, mathLab, guess } from './resource-estimators.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got / want - 1) < within, got + ' against ' + want);

test('Given the printed counts of the chemistry example, then the printed logical counts come out', () => {
  // arXiv:2211.07629v1, p. 34: Q = 2740, C = 4.10 x 10^11, M = 5.44 x 10^11.
  const c = count(CHEMISTRY, 0.01);
  assert.equal(c.logical, 2740);
  close(c.steps, 4.10e11, 0.005);
  close(c.tStates, 5.44e11, 0.003);
  assert.equal(c.each, 25);
});

test('Given 0.03 and the logical counts of the paper, then the distances of its Table IV come out', () => {
  assert.equal(distance(2740, 4.1e11, 0.01, 0.0001, 0.03), 17);
  assert.equal(distance(2740, 4.1e11, 0.01, 0.001, 0.03), 33);
  assert.equal(distance(25481, 1.2e10, 1 / 3, 0.001, 0.03), 27);
  assert.equal(distance(25481, 1.2e10, 1 / 3, 0.0001, 0.03), 13);
  assert.equal(distance(230, 1.5e5, 0.001, 0.001, 0.03), 19);
  assert.equal(distance(230, 1.5e5, 0.001, 0.0001, 0.03), 9);
});

test('Given the larger constant, then the distance stays for chemistry and grows by 2 for factoring', () => {
  assert.equal(distance(2740, 4.1e11, 0.01, 0.001, 0.1), 33);
  assert.equal(distance(25481, 1.2e10, 1 / 3, 0.001, 0.1), 29);
});

test('Given a chosen distance, then it fits its third of the budget and the next smaller does not', () => {
  for (const [q, steps, budget, p, a] of [[230, 1.5e5, 0.001, 0.001, 0.03], [2740, 4.1e11, 0.01, 0.0001, 0.1], [5, 10, 1 / 3, 0.001, 0.03]]) {
    const d = distance(q, steps, budget, p, a), fails = (at: number) => a * (p / 0.01) ** ((at + 1) / 2) * q * steps > budget / 3;
    assert.ok(!fails(d));
    assert.ok(d === 3 || fails(d - 2));
  }
});

test('Given no rotations, then no synthesis is counted', () => {
  const c = count({ qubits: 1, rotations: 0, layers: 0, tGates: 2, toffolis: 1, measurements: 3 }, 0.001);
  assert.deepEqual(c, { logical: 6, each: 0, steps: 8, tStates: 6 });
});

test('Given the lab, then it starts on the chemistry example and refuses counts that cannot be', () => {
  const start = defaults(mathLab);
  const rows = runMathLab(mathLab, start);
  assert.deepEqual(rows.map((r) => r.value), ['2,740', '25', '411,756,300,000', '545,205,300,000', '33']);
  assert.equal(runMathLab(mathLab, { ...start, rotations: '0', layers: '0' })[1].value, 'No rotations');
  const impossible: Record<string, string>[] = [{ qubits: '0' }, { tGates: '-1' }, { toffolis: '1.5' }, { measurements: '' },
    { rotations: '1e8' }, { layers: '0' }, { layers: '300000000' }, { qubits: '100000000000000' }, { budget: '5' }];
  for (const bad of impossible) {
    assert.throws(() => runMathLab(mathLab, { ...start, ...bad }), InputError, JSON.stringify(bad));
  }
});

test('Given the Guess, then the distance stays 33', () => {
  assert.equal(guess.choices[guess.answer], 'It stays 33');
});
