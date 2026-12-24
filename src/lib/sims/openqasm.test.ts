import test from 'node:test';
import assert from 'node:assert/strict';
import { program, run, chanceOne, mathLab, guess } from './openqasm.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Expected chances are worked out by hand. Keys are c[0] then c[1].
// After reset, h and cx the two qubits are 00 or 11, half each, so c[0] is a fair coin and q[1] matches it.
const same = (source: string, expected: Record<string, number>) => {
  const got = run(source);
  assert.deepEqual(Object.keys(got).sort(), Object.keys(expected).sort());
  for (const [key, p] of Object.entries(expected)) assert.ok(Math.abs(got[key] - p) < 1e-12, `${key}: ${got[key]}`);
};

test('Given the program as written, then the flip makes c[1] read 0 every time', () => {
  same(program(), { '00': 0.5, '10': 0.5 });
  assert.ok(Math.abs(chanceOne(run(program()), 0) - 0.5) < 1e-12);
  assert.equal(chanceOne(run(program()), 1), 0);
});

test('Given z in place of x, then only a sign changes and c[1] still matches c[0]', () => {
  same(program('h q[0];', 'if (c[0] == 1) z q[1];'), { '00': 0.5, '11': 0.5 });
});

test('Given an empty if line, then c[1] matches c[0]', () => {
  same(program('h q[0];', ''), { '00': 0.5, '11': 0.5 });
});

test('Given a flip when c[0] is 0, then c[1] reads 1 every time', () => {
  same(program('h q[0];', 'if (c[0] == 0) x q[1];'), { '01': 0.5, '11': 0.5 });
});

test('Given another first gate, then the results follow', () => {
  same(program('x q[0];'), { '10': 1 });
  same(program(''), { '00': 1 });
  same(program('z q[0];'), { '00': 1 });
});

test('Given no space where OpenQASM needs none, then the line is read the same way', () => {
  same(program('h  q [ 0 ] ;', 'if(c[0]==1) x q[1];'), { '00': 0.5, '10': 0.5 });
});

const rejects = (source: string, message: RegExp) =>
  assert.throws(() => run(source), (error: unknown) => error instanceof InputError && message.test(error.message), source);

test('Given a line the small reader does not know, then it says which line and that it may be valid OpenQASM', () => {
  for (const line of [
    'rz(pi/2) q[0];', 'h q;', 'x q[1]; x q[1];', 'hq[0];', 'alert(1)', 'x q[0]; alert(1);', 'if (c[0] = = 1) x q[1];',
    'if (c[0] == 2) x q[1];', 'if (c[0] == 1) { x q[1]; }', 'if (c[0] == 1) c[1] = measure q[1];', 'c[0] == measure q[0];',
    'qubit[2] q;', 'include "other.inc";', '// a comment', 'x q[10];', 'cx q[0],;',
  ]) rejects(program('h q[0];', line), /^Line 9: .*may still be valid OpenQASM/);
});

test('Given a wrong index, a wrong wire pair or a bit with no value, then the line is refused', () => {
  rejects(program('x q[2];'), /^Line 6: q has no qubit 2/);
  rejects(program('h q[0];', 'if (c[2] == 1) x q[1];'), /^Line 9: c has no bit 2/);
  rejects(program('cx q[0], q[0];'), /^Line 6: cx needs two different qubits/);
  rejects(program('if (c[0] == 1) x q[1];'), /^Line 6: c\[0\] has no value yet/);
  rejects(program('h q[0];', 'if (c[1] == 1) x q[1];'), /^Line 9: c\[1\] has no value yet/);
});

test('Given a missing version, library or reset, then the program is refused', () => {
  const lines = program().split('\n');
  const without = (text: string) => lines.filter((line) => line !== text).join('\n');
  rejects(without('OPENQASM 3.1;'), /^Line 1: start with/);
  rejects('OPENQASM 2.0;', /^Line 1: start with/);
  rejects('', /empty/);
  rejects(without('include "stdgates.inc";'), /include it first/);
  rejects(without('reset q;'), /reset q first/);
  rejects(program('h q[0];', 'reset q;'), /^Line 9: .*only before the first gate/);
});

test('Given too much text, then it is refused before it is read', () => {
  rejects(program('x'.repeat(61)), /^Line 6: use at most 60 characters/);
  rejects(Array(21).fill('').join('\n'), /at most 20 lines/);
});

test('Given the program, then the two boxes are its lines 6 and 9', () => {
  const lines = program('G', 'I').split('\n');
  assert.equal(lines.length, 10);
  assert.equal(lines[5], 'G');
  assert.equal(lines[8], 'I');
});

const value = (settings: Record<string, string>, label: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).find((row) => row.label === label)!.value;

test('the lab: rows for the starting program and for a changed one', () => {
  assert.equal(value({}, 'Chance c[0] reads 1'), '50%');
  assert.equal(value({}, 'Chance c[1] reads 1'), '0%');
  assert.equal(value({}, 'What can be read'), 'c[0]=0, c[1]=0: 50%; c[0]=1, c[1]=0: 50%');
  assert.equal(value({ cond: 'if (c[0] == 0) x q[1];' }, 'Chance c[1] reads 1'), '100%');
  assert.throws(() => value({ gate: 'swap q[0], q[1];' }, 'Chance c[1] reads 1'), InputError);
});

test('Guess: with z in the if line, c[1] reads 1 half the time', () => {
  assert.equal(guess.choices[guess.answer], 'Half the time');
});
