import test from 'node:test';
import assert from 'node:assert/strict';
import { findStep } from './phase-kickback.ts';

// Built here on its own, with real numbers: two wires, the control first.
const zero = [1, 0], one = [0, 1], half = Math.SQRT1_2;
const plus = [half, half], minus = [half, -half];
const flip = (v: number[]) => [v[1], v[0]];
const scale = (k: number, v: number[]) => v.map(x => k * x);
const pair = (a: number[], b: number[]) => a.flatMap(x => b.map(y => x * y));
const sum = (a: number[], b: number[]) => a.map((x, i) => x + b[i]);
const controlled = (v: number[]) => [v[0], v[1], v[3], v[2]];
const overlap = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const same = (a: number[], b: number[]) => a.every((x, i) => Math.abs(x - b[i]) < 1e-12);
const split = (low: number[], high: number[]) => scale(half, sum(pair(zero, low), pair(one, high)));

// What each line writes down, and what it must equal by the step it names.
const start = pair(plus, minus);
const written = [split(minus, minus), split(minus, flip(minus)), split(minus, scale(-1, minus)), split(minus, minus), start];
const must = [start, controlled(written[0]), written[1], written[2], written[3]];

test('Given the five lines, then line 4 is the only one that does not follow', () => {
  assert.equal(findStep.lines.length, 5);
  assert.deepEqual(written.map((v, i) => same(v, must[i])), [true, true, true, false, true]);
  assert.equal(findStep.answer, 3);
});

test('Given line 4, then dropping the sign is more than a global phase, and the true state is |−⟩|−⟩', () => {
  assert.ok(Math.abs(overlap(written[2], written[3])) < 1e-12);
  assert.ok(same(controlled(start), pair(minus, minus)));
  assert.ok(same(written[2], pair(minus, minus)));
});

test('Given each line, then it has one message, and only the wrong line gets a yes', () => {
  assert.equal(findStep.messages.length, 5);
  findStep.messages.forEach((message, i) => assert.equal(message.startsWith('Yes,'), i === 3, `line ${i + 1}: ${message}`));
  assert.match(findStep.messages[3], /\|−⟩\|−⟩/);
});

test('Given the lines, then they write the states that are checked here', () => {
  assert.deepEqual(findStep.lines, [
    '|+⟩|−⟩ = (|0⟩|−⟩ + |1⟩|−⟩)/√2',
    'Apply the CNOT: (|0⟩|−⟩ + |1⟩ X|−⟩)/√2',
    'Since X|−⟩ = −|−⟩, this is (|0⟩|−⟩ + |1⟩(−|−⟩))/√2',
    'The −1 is a global phase, so drop it: (|0⟩|−⟩ + |1⟩|−⟩)/√2',
    'This is |+⟩|−⟩, so the CNOT changed nothing.',
  ]);
});
