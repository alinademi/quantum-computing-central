import test from 'node:test';
import assert from 'node:assert/strict';
import { CIRCUIT, LAYERS, compile, pulses, chances, layer, mathLab, guess, type Gate, type Native } from './software-stack.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { H, I, RZ, kron, matMul, type Matrix, c, expi, mul, abs, sub } from '../quantum.ts';

// Built here from scratch, so that a wrong rule in the sim cannot also be in the check.
const SX: Matrix = [[c(0.5, 0.5), c(0.5, -0.5)], [c(0.5, -0.5), c(0.5, 0.5)]];
const table = (rows: number[][]): Matrix => rows.map((row) => row.map((x) => c(x)));
const CX = table([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]]);
const CZ = table([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, -1]]);
const on = (u: Matrix, q: number) => (q === 0 ? kron(u, I) : kron(I, u));
const matrix = (gate: Gate): Matrix =>
  gate.name === 'CX' ? CX : gate.name === 'CZ' ? CZ
    : on(gate.name === 'H' ? H : gate.name === 'SX' ? SX : RZ(gate.angle!), gate.q!);
const total = (gates: Gate[]) => gates.reduce((u, gate) => matMul(matrix(gate), u), kron(I, I));
const NATIVE: Native[] = ['CX', 'CZ'];

test('Given either two-qubit gate, then the compiled list is the circuit times one overall phase', () => {
  // Each of the chip's H costs a phase of minus 45 degrees: one H on the CX chip, three on the CZ chip.
  for (const [native, hs] of [['CX', 1], ['CZ', 3]] as const) {
    const source = total(CIRCUIT), compiled = total(compile(native)), phase = expi((-hs * Math.PI) / 4);
    compiled.forEach((row, i) => row.forEach((x, j) => assert.ok(abs(sub(x, mul(phase, source[i][j]))) < 1e-12, `${native} ${i},${j}`)));
  }
});

test('Given a compiled list, then it uses only the gates that chip has', () => {
  for (const native of NATIVE) {
    for (const gate of compile(native)) assert.ok(['RZ', 'SX', native].includes(gate.name), `${native}: ${gate.name}`);
  }
  assert.equal(compile('CX').length, 4);
  assert.equal(compile('CZ').length, 10);
});

test('Given the made-up chip, then RZ needs no pulse and the two chips need different pulses', () => {
  assert.deepEqual(pulses(compile('CX')).map((g) => `${g.name}${g.q ?? ''}`), ['SX0', 'CX']);
  assert.deepEqual(pulses(compile('CZ')).map((g) => `${g.name}${g.q ?? ''}`), ['SX0', 'SX1', 'CZ', 'SX1']);
});

test('Given the circuit or either compiled list, then ideal results are 00 and 11, half each', () => {
  for (const gates of [CIRCUIT, compile('CX'), compile('CZ')])
    chances(gates).forEach((p, i) => assert.ok(Math.abs(p - [0.5, 0, 0, 0.5][i]) < 1e-12));
});

test('Given the two-qubit gate changes, then only the compiled circuit, the pulses and the chip layer change', () => {
  assert.deepEqual(LAYERS.map((l) => l.value), ['app', 'algorithm', 'circuit', 'compiled', 'pulses', 'chip']);
  const changes = LAYERS.map((l) => layer(l.value, 'CX').join('|') !== layer(l.value, 'CZ').join('|'));
  assert.deepEqual(changes, [false, false, false, true, true, true]);
});

const row = (at: string, native: string, start: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), layer: at, native }).find((x) => x.label.startsWith(start))!.value;

test('the lab: every layer runs for both gates and says whether it changes', () => {
  for (const at of LAYERS.map((l) => l.value)) for (const native of NATIVE)
    for (const { value } of runMathLab(mathLab, { layer: at, native })) assert.doesNotMatch(value, /NaN|undefined/);
  for (const at of ['app', 'algorithm', 'circuit']) assert.equal(row(at, 'CZ', 'With the other'), 'The same');
  for (const at of ['compiled', 'pulses', 'chip']) assert.equal(row(at, 'CZ', 'With the other'), 'Different');
  assert.equal(row('circuit', 'CX', 'At this layer'), 'H on q0; CX from q0 to q1; measure q0 and q1');
  assert.equal(row('compiled', 'CX', 'At this layer'), 'RZ(90°) on q0; SX on q0; RZ(90°) on q0; CX from q0 to q1; measure q0 and q1');
  assert.equal(row('pulses', 'CZ', 'At this layer'), 'SX pulse on q0; SX pulse on q1; CZ pulse on both; SX pulse on q1; then readout');
  assert.match(row('compiled', 'CZ', 'Check'), /Same as the circuit up to one overall phase\. Ideal results: 00 50%, 01 0%, 10 0%, 11 50%/);
  assert.throws(() => row('cloud', 'CX', 'At this layer'), InputError);
  assert.throws(() => row('app', 'ECR', 'At this layer'), InputError);
});

test('Guess: the compiled circuit and the layers below it change', () => {
  assert.equal(guess.choices[guess.answer], 'The compiled circuit and the layers below it');
});
