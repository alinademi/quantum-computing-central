import test from 'node:test';
import assert from 'node:assert/strict';
import { NOTE_STATES, COPIER, measureCopy, optimalCopy, learnByReturns, probeRun, strictSurvive, mathLab, guess } from './quantum-money.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, what = '') => assert.ok(Math.abs(a - b) < 1e-9, `${what} ${a} ${b}`);
const rows = (values: Record<string, string> = {}) => Object.fromEntries(
  runMathLab(mathLab, { ...defaults(mathLab), ...values }).map((r) => [r.label, r.value]));
const BOTH = 'Chance the forger ends with two notes that both pass', ONE = 'Chance that one chosen note of the two passes', CHECKS = 'Times a note goes to the bank, if the forger is never caught';

test('Given any measuring angle, then both copies pass with 5/8 and one of them with 3/4 per qubit', () => {
  for (const angle of [0, 10, 22.5, 45, 67.5, 90, 123]) {
    near(measureCopy(angle).both, 5 / 8, `${angle}`);
    near(measureCopy(angle).one, 3 / 4, `${angle}`);
  }
});

test('Given the optimal copier, then it is a channel, both copies pass with 3/4 and either alone with 5/6', () => {
  for (const i of [0, 1]) for (const j of [0, 1])
    near(COPIER.reduce((s, K) => s + K.reduce((t, row) => t + row[i] * row[j], 0), 0), Number(i === j), `${i}${j}`);
  near(optimalCopy().both, 3 / 4);
  near(optimalCopy().first, 5 / 6);
  near(optimalCopy().second, 5 / 6);
});

test('Given a bank that returns every note, then n checks reveal every note of n qubits', () => {
  for (let n = 1; n <= 3; n++) for (let code = 0; code < 4 ** n; code++) {
    const note = Array.from({ length: n }, (_, i) => Math.floor(code / 4 ** i) % 4);
    const found = learnByReturns(note);
    assert.deepEqual(found.note, note);
    assert.equal(found.checks, n);
  }
});

test('Given a strict bank, then the probe stays safe on + and − and tells them apart, and risks 0 and 1', () => {
  assert.equal(NOTE_STATES.length, 4);
  const [zero, one, plus, minus] = NOTE_STATES;
  for (const N of [10, 100]) {
    const c = Math.cos(Math.PI / (2 * N)) ** (2 * N);
    for (const [state, sign, survive, flipped] of [[plus, 1, 1, 1], [minus, -1, 1, 1], [minus, 1, 1, 0], [plus, -1, 1, 0], [zero, 1, c, 0], [one, 1, c, 0], [zero, -1, c, 0], [one, -1, c, 0]] as const) {
      const run = probeRun(state, sign, N);
      near(run.survive, survive, `${state} ${sign} ${N}`);
      near(run.flipped, flipped, `${state} ${sign} ${N} probe`);
    }
  }
});

test('Given two runs of N checks per qubit over random notes, then the forger is never caught with ((1 + c²)/2)^n', () => {
  for (const N of [10, 100, 1000]) {
    const c = Math.cos(Math.PI / (2 * N)) ** (2 * N);
    for (const n of [1, 4, 20]) near(strictSurvive(n, N), ((1 + c * c) / 2) ** n, `${n} ${N}`);
  }
  assert.deepEqual([10, 100, 1000].map((N) => (100 * strictSurvive(20, N)).toFixed(1)), ['1.3', '61.4', '95.2']);
});

test('Given the lab, then each attack shows its chances and its bank checks', () => {
  assert.deepEqual([rows()[BOTH], rows()[CHECKS]], ['62.5%', '0']);
  const twenty = (attack: string) => rows({ attack, qubits: '20' });
  assert.deepEqual([twenty('measure0')[BOTH], twenty('measure45')[BOTH]], ['0.0083%', '0.0083%']);
  assert.deepEqual([twenty('copier')[BOTH], twenty('copier')[ONE]], ['0.32%', '2.6%']);
  assert.deepEqual([twenty('returns')[BOTH], twenty('returns')[CHECKS]], ['100%', '20']);
  const strict = rows({ attack: 'strict', qubits: '20', steps: '100' });
  assert.deepEqual([strict[BOTH], strict[CHECKS]], ['61.4%', '4,000']);
  assert.equal(rows({ attack: 'measure0', qubits: '100' })[BOTH], 'about 1 in 2.6 × 10²⁰');
});

test('Given a value that is not in a menu, then the lab refuses it', () => {
  const refused: Record<string, string>[] = [{ attack: 'guess' }, { qubits: '3' }, { steps: '11' }];
  for (const bad of refused) assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then its answer comes from the model', () => {
  assert.equal(guess.choices[guess.answer], '5 in 8');
});
