import test from 'node:test';
import assert from 'node:assert/strict';
import { BOXES, MAX, STEP, both, chanceA, first, report, reports, type Box } from './superposition.ts';
import { abs2, apply1, basis, H, plus, minus, RY, type State } from '../quantum.ts';

// Independent: turn the state back by the question's angle (RY takes twice the flat angle) and read it the usual way.
const states: Record<Box, State[]> = { plus: [plus()], minus: [minus()], coin: [basis(1, 0), basis(1, 1)] };
const read = (box: Box, q: number) => states[box].reduce((s, v) => s + abs2(apply1(v, RY((-2 * q * Math.PI) / 180), 0)[0]), 0) / states[box].length;
const turns = Array.from({ length: MAX / STEP + 1 }, (_, i) => i * STEP);

test('the chance of answer A matches the state vector, at every turn and in every box', () => {
  for (const box of BOXES) for (const q of turns) assert(Math.abs(chanceA(box, q) - read(box, q)) < 1e-8, `${box} ${q}`);
});
test('each superposition has one turn for each sure answer; the coin has none', () => {
  const sure = (box: Box, p: number) => turns.filter((q) => chanceA(box, q) === p);
  assert.deepEqual([sure('plus', 1), sure('plus', 0), sure('minus', 1), sure('minus', 0)], [[45], [135], [135], [45]]);
  assert.deepEqual(turns.filter((q) => Math.abs(chanceA('coin', q) - 0.5) > 1e-9), []);
  // A Hadamard gate asks the question turned by 45°: |+⟩ then always reads 0, |−⟩ always 1.
  assert(Math.abs(abs2(apply1(plus(), H, 0)[0]) - 1) < 1e-12 && Math.abs(abs2(apply1(minus(), H, 0)[1]) - 1) < 1e-12);
});
test('at 0 or 1 all three boxes look alike', () => {
  for (const box of BOXES) assert.deepEqual(both(box, 0), ['50%', '50%']);
  assert.deepEqual(both('plus', 15), ['75%', '25%']);
});
test('each verdict stands exactly where it is true: "every time" at a sure answer, the coin verdict after four turns', () => {
  for (const box of BOXES) for (const q of turns) for (const tries of [0, 3, 4]) {
    const p = read(box, q), words = report(box, q, tries);
    assert.equal(/answer A every time/.test(words), p > 1 - 1e-9, `${box} ${q}`);
    assert.equal(/answer B every time/.test(words), p < 1e-9, `${box} ${q}`);
    assert.equal(/No question gets a sure answer/.test(words), box === 'coin' && tries === 4);
  }
});
test('the reports', () => {
  assert.match(first(), /^Each qubit is \|\+⟩.*Turn the question/);
  assert.match(report('plus', 45), /answer A every time, so this was never a hidden 0 or 1\. Now try \|−⟩\.$/);
  assert.match(report('minus', 45), /answer B every time.*The minus sign moves the sure answer\.$/);
  assert.match(report('plus', 20), /A 8[0-9]%, B 1[0-9]%\. Not sure yet/);
  assert.match(report('coin', 90, 1), /Half of these qubits are 0 and half are 1/);
  assert.match(report('coin', 90), /as at every turn\. No question gets a sure answer/);
  assert.match(report('coin', 45), /A 50%, B 50%, as at every turn\. No question gets a sure answer from this box\.$/);
  assert.equal(reports().length, 1 + BOXES.length * turns.length);
});
