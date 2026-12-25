import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/qiskit.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { route, wires, byQubit, mathLab, guess } from './qiskit.ts';
import { apply1, controlled, cnot, basis, readoutProbs, H, X } from '../quantum.ts';

test('Given the listings on the page, then they are byte for byte the files that were run', () => {
  assert.deepEqual(blocks('python').map(hash), ['68ed378f0b09b774867e52faa77e6de7de8395ac90c6b53237a5276db5eff7d6', '10c5d093b8349fcce8616caeceefaeac1eac92bb67a044986135af5fd1b7a59b']);
  assert.deepEqual(blocks('text'), ['1 4\n[1, 0, 2]\nTrue\n', '[1.0, 1.0, -1.0, 0.0]\n']);
});

test('Given the transpile listing, then its CX count and final wires are those of one swap without swapping back', () => {
  const r = route(2, false);
  assert.equal(r.gates.length, 4);
  assert.deepEqual(r.positions, [1, 0, 2]);
});

test('Given the Estimator listing, then our own state vector finds the same four averages', () => {
  const bell = controlled(apply1(basis(2, 0), H, 0), X, [0], 1);
  const average = (s: typeof bell) => { const p = readoutProbs(s); return p[0] - p[1] - p[2] + p[3]; };
  const Sdg = [[{ re: 1, im: 0 }, { re: 0, im: 0 }], [{ re: 0, im: 0 }, { re: 0, im: -1 }]];
  const inX = apply1(apply1(bell, H, 0), H, 1);
  const inY = apply1(apply1(apply1(apply1(bell, Sdg, 0), H, 0), Sdg, 1), H, 1);
  const p = readoutProbs(bell);
  [average(bell), average(inX), average(inY), p[0] + p[1] - p[2] - p[3]].forEach((x, i) => assert.ok(Math.abs(x - [1, 1, -1, 0][i]) < 1e-12));
});

test('Given any distance, then the routed gates act as the far CNOT once the wires are followed', () => {
  for (const d of [1, 2, 3, 4]) for (const back of [false, true]) {
    const { gates, positions } = route(d, back);
    assert.equal(gates.length, back ? 6 * d - 5 : 3 * d - 2);
    assert.ok(gates.every(([a, b]) => Math.abs(a - b) === 1));
    assert.equal(byQubit(wires(d, back), positions), '1' + '0'.repeat(d - 1) + '1');
    for (let input = 0; input < 2 ** (d + 1); input++) {
      const out = gates.reduce((s, [c, t]) => cnot(s, c, t), basis(d + 1, input));
      const bits = readoutProbs(out).findIndex((x) => x > 0.5).toString(2).padStart(d + 1, '0');
      const want = readoutProbs(cnot(basis(d + 1, input), 0, d)).findIndex((x) => x > 0.5).toString(2).padStart(d + 1, '0');
      assert.equal(byQubit(bits, positions), want);
    }
  }
});

test('Given the lab, then it shows the defaults and rejects other values; the guess matches the model', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.map((r) => r.value), ['4', 'qubit 0 on wire 1, qubit 1 on wire 0, qubit 2 on wire 2', '011', '101']);
  for (const bad of [{ distance: '9' }, { back: 'x' }] as Record<string, string>[]) assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
  assert.equal(guess.choices[guess.answer], 'Wire 1');
});
