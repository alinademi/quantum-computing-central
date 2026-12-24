import test from 'node:test';
import assert from 'node:assert/strict';
import { I, X, Y, Z, kron, matMul, type Matrix } from '../quantum.ts';
import { cleanLayer, size, speed, mathLab, guess } from './system-metrics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);

test('Given independent gate errors, then the clean-layer chance matches listing every outcome', () => {
  for (const e of [0.001, 0.01, 0.2]) for (const qubits of [2, 3, 5, 8]) {
    const gates = qubits - 1;
    let clean = 0;
    for (let failed = 0; failed < 2 ** gates; failed++) {
      let weight = 1;
      for (let g = 0; g < gates; g++) weight *= (failed >> g) & 1 ? e : 1 - e;
      if (!failed) clean += weight;
    }
    near(cleanLayer(e, qubits), clean);
  }
});

test('Given the three errors, then the size score is 31, 14 and 9', () => {
  assert.deepEqual([0.001, 0.005, 0.01].map(size), [31, 14, 9]);
  for (const e of [0.001, 0.005, 0.01]) {
    const m = size(e);
    assert.ok(m * m * Math.log(1 - e) > -1 && (m + 1) ** 2 * Math.log(1 - e) <= -1);
  }
});

test('Given the times, then speed is layers done over time spent', () => {
  near(speed(100, 1e-7, 0.00025), (100 * 100) / (100 * (0.00025 + 100 * 1e-7)), 1e-6);
  near(speed(100, 2e-7, 0), speed(100, 1e-7, 0) / 2, 1e-6);
  assert.ok(speed(100, 1e-7, 0.001) < speed(100, 1e-7, 0.000001));
});

test('Given two qubits, then average gate error is 4/5 of process error (checked on 20 states of a 2-design)', () => {
  const paulis: Matrix[] = [I, X, Y, Z];
  const two = (name: string) => kron(paulis['IXYZ'.indexOf(name[0])], paulis['IXYZ'.indexOf(name[1])]);
  const identity = two('II');
  const half = (p: Matrix, sign: number) => identity.map((row, i) => row.map((v, j) => ({ re: (v.re + sign * p[i][j].re) / 2, im: (v.im + sign * p[i][j].im) / 2 })));
  // The five sets of commuting Paulis whose shared eigenstates are five mutually unbiased bases.
  const bases = [['ZI', 'IZ'], ['XI', 'IX'], ['YI', 'IY'], ['XY', 'YZ'], ['YX', 'ZY']];
  const projectors = bases.flatMap(([a, b]) => [1, -1].flatMap((s) => [1, -1].map((t) => matMul(half(two(a), s), half(two(b), t)))));
  assert.equal(projectors.length, 20);
  const trace = (m: Matrix) => m.reduce((sum, row, i) => sum + row[i].re, 0);
  // Any Pauli channel: weight w[k] on the k-th two-qubit Pauli.
  const raw = [0.9, 0.01, 0.02, 0.005, 0.015, 0.003, 0.007, 0.004, 0.006, 0.002, 0.008, 0.001, 0.009, 0.0035, 0.0045, 0.002];
  const total = raw.reduce((a, b) => a + b, 0), w = raw.map((v) => v / total);
  let average = 0;
  for (const projector of projectors) {
    near(trace(projector), 1);
    w.forEach((weight, k) => {
      const p = kron(paulis[Math.floor(k / 4)], paulis[k % 4]);
      average += (weight * trace(matMul(projector, matMul(p, matMul(projector, p))))) / 20;
    });
  }
  near(1 - average, (4 / 5) * (1 - w[0]));
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [error, qubits, layer, between] = mathLab.controls;
  for (const a of error.options!) for (const b of qubits.options!) for (const c of layer.options!) for (const d of between.options!) {
    const rows = runMathLab(mathLab, { error: a.value, qubits: b.value, layer: c.value, between: d.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|undefined/.test(x.value)), JSON.stringify(rows));
  }
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((x) => x.value), ['37%', '9', '385,000']);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), error: '0' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), qubits: '1' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), layer: 'toString' }), InputError);
});

test('Guess: 99 gates at 99% leave a clean layer 37% of the time', () => {
  near(cleanLayer(0.01, 100), 0.36972963764972655, 1e-12);
  assert.equal(guess.choices[guess.answer], '37%');
});
