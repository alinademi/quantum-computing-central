import test from 'node:test';
import assert from 'node:assert/strict';
import { lines, heat, mathLab, guess } from './control-electronics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given 50 qubits read in groups of 7, then the layout takes the 124 lines of Krinner and others', () => {
  assert.equal(lines(50, 7), 124); // 50 drive + 50 flux + 8 groups x 3
  assert.equal(lines(50, 7, false), 74);
});

test('Given groups of one, then each qubit takes five lines; given a million qubits, then about 2.4 million', () => {
  assert.equal(lines(50, 1), 250);
  assert.equal(lines(1_000_000, 7), 2_428_574);
});

test('Given more qubits, then never fewer lines, and always at least two per qubit with flux lines', () => {
  for (const M of [1, 7, 10]) {
    for (let N = 2; N <= 300; N++) {
      assert.ok(lines(N, M) >= lines(N - 1, M));
      assert.ok(lines(N, M) >= 2 * N);
    }
  }
});

test('Given 23 mW per qubit, then a million qubits make 23 kW', () => {
  assert.equal(Math.round(heat(1_000_000)), 23_000);
});

test('Given no qubits, a part of a qubit or an empty group, then the input is refused', () => {
  for (const [N, M] of [[0, 7], [-1, 7], [1.5, 7], [50, 0], [NaN, 7], [Infinity, 7]]) assert.throws(() => lines(N, M), InputError);
  for (const [key, value] of [['qubits', '51'], ['group', '6'], ['flux', 'constructor']]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [key]: value }), InputError);
  }
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [qubits, group, flux] = mathLab.controls;
  for (const a of qubits.options!) for (const b of group.options!) for (const c of flux.options!) {
    const rows = runMathLab(mathLab, { qubits: a.value, group: b.value, flux: c.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined/.test(x.value)), JSON.stringify(rows));
  }
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((x) => x.value).slice(0, 3), ['124', '2.48', '1']);
});

test('the lab: the cooling row is scaled only for the wiring the paper measured', () => {
  const cooling = (qubits: string, group: string, flux: string) => runMathLab(mathLab, { qubits, group, flux })[3].value;
  assert.match(cooling('50', '7', 'yes'), /^about 30%/);
  assert.match(cooling('150', '7', 'yes'), /^about 90%/);
  assert.match(cooling('1000000', '7', 'yes'), /^about 600,000%/);
  assert.match(cooling('50', '1', 'yes'), /^not worked out/);
  assert.match(cooling('50', '7', 'no'), /^not worked out/);
});

test('Guess: a million qubits in this layout need about 2.4 million lines', () => {
  assert.equal(guess.choices[guess.answer], 'About 2.4 million');
});
