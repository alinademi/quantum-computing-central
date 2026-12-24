import test from 'node:test';
import assert from 'node:assert/strict';
import { ANGLES, LINES, overlap, keptSimple, attack, fullFrom, mathLab, guess } from './b92.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { abs2, c, inner, type State } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) < tolerance, `${a} is not ${b}`);
const at = (degrees: number): State => [c(Math.cos((degrees * Math.PI) / 180)), c(Math.sin((degrees * Math.PI) / 180))];
const chance = (effect: State, sent: State) => abs2(inner(effect, sent));

// Alice sends the state at 0° for bit 0 and at θ for bit 1. Bob tests, half the time each, the state at
// right angles to one of them: a click says "it was not that one".
const sent = (t: number) => [at(0), at(t)];
const notState = (t: number) => [at(90), at(t + 90)];
/** Chance that one arriving state gives Bob the bit b. */
const reads = (t: number, state: State, b: number) => chance(notState(t)[1 - b], state) / 2;

test('Given Bob tests one of the two states at random, then he keeps (1 − c²)/2 of what arrives, for either bit', () => {
  for (const t of ANGLES) {
    near(overlap(t), Math.cos((t * Math.PI) / 180));
    for (const a of [0, 1]) {
      near(reads(t, sent(t)[a], 0) + reads(t, sent(t)[a], 1), keptSimple(t));
      near(reads(t, sent(t)[a], 1 - a), 0); // never wrong
    }
  }
  near(keptSimple(45), 0.25);
});

test('Given the best never-wrong measurement, then it names the state with chance 1 − c, and no more fits', () => {
  for (const t of ANGLES) {
    const k = overlap(t), weight = 1 / (1 + k);
    for (const a of [0, 1]) near(weight * chance(notState(t)[1 - a], sent(t)[a]), 1 - k);
    // The two named effects together have largest eigenvalue weight·(1 + c) = 1, so "not sure" stays positive.
    const [p, q] = notState(t);
    near(weight * (1 + Math.abs(inner(p, q).re)), 1);
  }
});

test('Given a spy who guesses and resends one of the two states, then errors are (1 − sin θ)/2 and Bob keeps as many', () => {
  for (const t of ANGLES) {
    // Her best guess measures halfway: the two outcomes sit 45° to each side of θ/2.
    const outcomes = [at(t / 2 - 45), at(t / 2 + 45)];
    let kept = 0, wrong = 0;
    for (const a of [0, 1]) for (const [g, outcome] of outcomes.entries()) {
      const p = chance(outcome, sent(t)[a]) / 2;
      for (const b of [0, 1]) {
        kept += p * reads(t, sent(t)[g], b);
        if (b !== a) wrong += p * reads(t, sent(t)[g], b);
      }
    }
    const row = attack(t, 'guess', 1);
    near(row.error, wrong / kept);
    near(row.error, (1 - Math.sin((t * Math.PI) / 180)) / 2);
    near(row.kept, kept);
    near(row.kept, keptSimple(t));
    near(row.known, 0);
  }
  near(attack(45, 'guess', 1).error, 0.1464, 5e-5);
});

test('Given a spy who passes on only what she is sure of, then arrivals and kept bits both match the honest line', () => {
  for (const t of ANGLES) for (const line of [1, 0.9, 0.5, 0.29, 0.2, 0.1, 0.01]) {
    const k = Math.cos((t * Math.PI) / 180);
    // She attacks a share g and lets the rest through; if even g = 1 lets too much through, she drops more.
    const g = Math.min(1, (1 - line) / k);
    const open = g * (1 - k) + (1 - g), pass = line / open;
    assert.ok(pass <= 1 + 1e-12);
    const honest = attack(t, 'none', line), spy = attack(t, 'sure', line);
    near(spy.arrive, pass * open);
    near(spy.arrive, honest.arrive);
    near(spy.kept, honest.kept);
    near(spy.kept, line * keptSimple(t));
    near(spy.error, 0);
    near(spy.known, (g * (1 - k)) / open);
    near(spy.known, Math.min(1, ((1 - line) * (1 - k)) / (k * line)));
    near(spy.guess, (1 + spy.known) / 2);
  }
});

test('Given |0⟩ and |+⟩, then she has every bit from 29.3% transmission (5.3 dB) down, and 41% of them at half', () => {
  near(fullFrom(45).line, 1 - Math.SQRT1_2);
  near(fullFrom(45).loss, 5.33, 5e-3);
  near(attack(45, 'sure', 0.29).known, 1);
  assert.ok(attack(45, 'sure', 0.3).known < 1);
  near(attack(45, 'sure', 0.5).known, 0.414, 5e-4);
  assert.ok(attack(45, 'sure', 0.999).known > 0); // some bits at any loss
  near(attack(45, 'sure', 1).known, 0);
});

test('Given a line that passes nothing, or an unknown spy, then it is refused', () => {
  for (const line of [0, -0.5, 1.5, Number.NaN]) assert.throws(() => attack(45, 'sure', line), RangeError);
  assert.throws(() => attack(45, 'wizard' as 'none', 0.5), RangeError);
});

const rows = (values: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...values });
const value = (values: Record<string, string>, label: string) => rows(values).find((row) => row.label.startsWith(label))!.value;

test('the lab: rows show what Bob keeps, the errors, and what the spy knows', () => {
  assert.equal(value({ angle: '45', spy: 'none', line: '1' }, 'Bob keeps'), '25%');
  assert.equal(value({ angle: '45', spy: 'guess', line: '1' }, 'Error rate'), '14.6%');
  assert.equal(value({ angle: '45', spy: 'sure', line: '0.5' }, 'Share of Bob’s kept bits she knows'), '41.4%');
  assert.equal(value({ angle: '45', spy: 'sure', line: '0.2' }, 'Share of Bob’s kept bits she knows'), '100%');
  assert.match(value({ angle: '45' }, 'Loss at which'), /5\.33 dB/);
  assert.throws(() => rows({ angle: '10' }), InputError);
  for (const t of ANGLES) for (const spy of ['none', 'guess', 'sure']) for (const line of LINES)
    for (const row of rows({ angle: String(t), spy, line: String(line) })) assert.doesNotMatch(row.value, /NaN|undefined|Infinity/);
});

test('Guess: with 20% of signals arriving she learns every kept bit and leaves no error', () => {
  assert.equal(guess.choices[guess.answer], 'Yes, every one');
});
