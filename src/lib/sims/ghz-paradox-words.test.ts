import test from 'node:test';
import assert from 'node:assert/strict';
import { planOf, type Plan, type Round } from './ghz-paradox.ts';
import { guess, scoreLine, expectLine, onesLine, readout } from './ghz-paradox-words.ts';

test('the lines beside the teams: score, expected wins and how often each player answered 1', () => {
  assert.equal(scoreLine(1, false), 'Your plan wins 1 of 4.'); // at the start: nothing that rules out an answer to the Guess
  assert.equal(scoreLine(3, true), 'Your plan wins 3 of 4. Every plan loses 1 or 3 of them.');
  assert.equal(expectLine(0, 3), 'its plan wins 3 of 4 questions');
  assert.equal(expectLine(1, 1), 'its plan wins 1 of 4 questions, so expect about 0.3');
  assert.equal(expectLine(50, 3), 'its plan wins 3 of 4 questions, so expect about 37.5');
  assert.equal(expectLine(200, 1), 'its plan wins 1 of 4 questions, so expect about 50');
  const n0 = { n: 0, classical: 0, quantum: 0, perQuestion: [0, 0, 0, 0] };
  assert.equal(onesLine({ ...n0, ones: [0, 0, 0] }), 'none yet');
  assert.equal(onesLine({ ...n0, n: 8, ones: [4, 2, 8] }), 'Alice 50%, Bob 25%, Charlie 100%');
});

test('the readout: which questions the plan loses, both teams\' wins, and the last round in full', () => {
  // Alice says her own bit and the others say 0: only 0 1 1 is lost (worked out by hand).
  const plan: Plan = [[0, 1], [0, 0], [0, 0]];
  const lead = 'Your plan wins 3 of the 4 questions; it loses 0 1 1. That is the best any plan can do: every plan loses 1 or 3. ';
  const team = 'Quantum team, three qubits started as 000 and made into the GHZ state by a Hadamard gate and two CNOTs: won ';
  assert.equal(readout([], plan), lead + 'Press Play to let the referee ask.');
  assert.equal(readout([{ q: 1, a: [0, 0, 1] }], plan), lead + '1 round. Classical team won 0 (0%), expected about 0.8. ' + team + '1 of 1. ' +
    'Last round: asked 0 1 1, so the sum must be odd. Your plan said 0 0 0, sum 0, even: lost. The GHZ qubits, measured in X, Y, Y, gave 0 0 1, sum 1, odd: won.');
  // A string the ideal qubits never give must still be read out as lost.
  assert.equal(readout([{ q: 1, a: [0, 0, 1] }, { q: 0, a: [1, 0, 0] }], plan), lead + '2 rounds. Classical team won 1 (50%), expected about 1.5. ' + team + '1 of 2. ' +
    'Last round: asked 0 0 0, so the sum must be even. Your plan said 0 0 0, sum 0, even: won. The GHZ qubits, measured in X, X, X, gave 1 0 0, sum 1, odd: lost.');
  assert.match(readout([{ q: 2, a: [1, 1, 1] }], plan), /asked 1 0 1, .*Your plan said 1 0 0, sum 1, odd: won\. The GHZ qubits, measured in Y, X, Y, gave 1 1 1, sum 3, odd: won\.$/);
  // Everyone says 0: wins only 0 0 0.
  assert.equal(readout([], planOf(0)), 'Your plan wins 1 of the 4 questions; it loses 0 1 1, 1 0 1, 1 1 0. Press Play to let the referee ask.');
  const many = (n: number) => readout(Array.from({ length: n }, (): Round => ({ q: 0, a: [0, 0, 0] })), plan);
  assert.match(many(200), /won\. The grid is full\. Press Clear to start again\.$/);
  assert.doesNotMatch(many(199), /full/);
});

test('the Guess: always answering 1 wins three of the four questions', () => {
  // By hand: the sum is always 3, odd. Questions 011, 101, 110 need odd, 000 needs even.
  assert.deepEqual(guess, { question: 'All three players answer 1 to every question. How many of the four questions does this plan win?', choices: ['1 of 4', '2 of 4', '3 of 4'], answer: 2,
    why: 'Under “Classical team: your plan”, make every answer 1. Three 1s make an odd sum, so the plan wins 0 1 1, 1 0 1 and 1 1 0, and loses only 0 0 0. No plan wins all four.' });
});
