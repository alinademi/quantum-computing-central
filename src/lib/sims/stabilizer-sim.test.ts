import test from 'node:test';
import assert from 'node:assert/strict';
import { follow, mathLab, guess, describe, type Pauli } from './stabilizer-sim.ts';
import { runMathLab, InputError } from './math-lab.ts';
import { basis, X, Y, Z, H, type State } from '../quantum.ts';
import { op, cx, runOps, type Op } from './gate-lab.ts';

const P = { X, Y, Z };
const ops: Op[] = [op('H', H, 0), cx(0, 1), cx(1, 2)];
const chance = (s: State) => s.map((a) => a.re ** 2 + a.im ** 2);
const mask = (x: number[]) => x.reduce((m, b) => m * 2 + b, 0); // qubit 0 is the leftmost bit

test('Given every error, qubit and place, then the frame matches a state-vector calculation', () => {
  const ideal = runOps(basis(3, 0), ops);
  for (const pauli of ['X', 'Y', 'Z'] as Pauli[]) for (let q = 0; q < 3; q++) for (let place = 0; place <= 3; place++) {
    const faulty = runOps(basis(3, 0), [...ops.slice(0, place), op(pauli, P[pauli], q), ...ops.slice(place)]);
    const frame = follow(pauli, q, place);
    // the frame's Paulis applied to the ideal state give the faulty state, up to one overall phase
    const framed = runOps(ideal, frame.x.flatMap((x, i) => [...(frame.z[i] ? [op('Z', Z, i)] : []), ...(x ? [op('X', X, i)] : [])]));
    const overlap = framed.reduce((s, a, i) => ({ re: s.re + a.re * faulty[i].re + a.im * faulty[i].im, im: s.im + a.re * faulty[i].im - a.im * faulty[i].re }), { re: 0, im: 0 });
    assert.ok(Math.abs(Math.hypot(overlap.re, overlap.im) - 1) < 1e-12, `${pauli} ${q} ${place}`);
    chance(faulty).forEach((p, outcome) => assert.ok(Math.abs(p - chance(ideal)[outcome ^ mask(frame.x)]) < 1e-12, `${pauli} ${q} ${place}: ${outcome}`));
  }
});

test('Given the named cases, then the frames are the hand results', () => {
  assert.equal(describe(follow('X', 1, 2)), 'X on qubit 1, X on qubit 2');
  assert.equal(describe(follow('X', 0, 1)), 'X on qubit 0, X on qubit 1, X on qubit 2');
  assert.equal(describe(follow('Z', 0, 0)), 'X on qubit 0, X on qubit 1, X on qubit 2');
  assert.equal(describe(follow('Z', 2, 3)), 'Z on qubit 2');
});

test('the lab: every choice runs; a flip of all three changes no chance; bad input is refused', () => {
  for (const pauli of ['X', 'Y', 'Z']) for (const qubit of ['0', '1', '2']) for (const place of ['0', '1', '2', '3'])
    assert.ok(runMathLab(mathLab, { pauli, qubit, place }).every((r) => r.value && !/NaN|undefined/.test(r.value)));
  assert.match(runMathLab(mathLab, { pauli: 'X', qubit: '0', place: '1' }).at(-1)!.value, /^No/);
  assert.equal(runMathLab(mathLab, { pauli: 'X', qubit: '1', place: '2' }).at(-1)!.value, 'Yes: 011 or 100, half each');
  for (const bad of [{ pauli: 'I' }, { qubit: '3' }, { place: '4' }, { pauli: 'constructor' }])
    assert.throws(() => runMathLab(mathLab, { pauli: 'X', qubit: '0', place: '0', ...bad }), InputError);
});

test('the guess: two bits flip', () => {
  assert.equal(guess.choices[guess.answer], '2');
});
