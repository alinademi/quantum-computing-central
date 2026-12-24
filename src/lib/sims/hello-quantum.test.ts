import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { CIRCUITS, chances, shoot, qiskitKey, cirqKey, mathLab, guess } from './hello-quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { apply1, controlled, basis, readoutProbs, H, X } from '../quantum.ts';

const page = readFileSync(new URL('../../content/stops/hello-quantum.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const [qiskit, cirq] = blocks('python');
const hash = (text: string) => createHash('sha256').update(text).digest('hex');

/** The gate lines of a listing, run on the site's own state vector. */
function run(gates: [string, number[]][]): number[] {
  const state = gates.reduce((s, [name, q]) => (name === 'cx' ? controlled(s, X, [q[0]], q[1]) : apply1(s, name === 'h' ? H : X, q[0])), basis(2, 0));
  return readoutProbs(state);
}
const close = (a: number[], b: number[]) => a.forEach((x, i) => assert.ok(Math.abs(x - b[i]) < 1e-12, `${a} is not ${b}`));

test('Given the listings on the page, then they are byte for byte the files that were run', () => {
  assert.equal(hash(qiskit), 'da91287dad83328b71ef5136abe40f2fc07f42b508775ffc18f73c1b5986abd5');
  assert.equal(hash(cirq), 'c0ced77a95ff12e6bb2c4bfc9687e5a72c3d0d56460f1ca6c9d8d4fa2488827a');
});

test('Given the gates read from either listing, then the site finds the same chances as for its Bell circuit', () => {
  const fromQiskit = [...qiskit.matchAll(/^circuit\.(h|x|cx)\(([\d, ]+)\)$/gm)].map((m): [string, number[]] => [m[1], m[2].split(',').map(Number)]);
  const names: Record<string, string> = { H: 'h', X: 'x', CNOT: 'cx' };
  const fromCirq = [...cirq.matchAll(/^ {4}cirq\.(H|X|CNOT)\(([ab, ]+)\),$/gm)].map((m): [string, number[]] => [names[m[1]], m[2].split(',').map((q) => (q.trim() === 'a' ? 0 : 1))]);
  assert.deepEqual(fromQiskit, [['h', [0]], ['cx', [0, 1]]]);
  assert.deepEqual(fromCirq, fromQiskit);
  close(run(fromQiskit), chances('bell', false));
  close(run(fromCirq), [0.5, 0, 0, 0.5]);
});

test('Given the printed counts on the page, then each adds to the shots and names only possible results', () => {
  const shots = Number(/shots=(\d+)/.exec(qiskit)![1]);
  assert.equal(Number(/repetitions=(\d+)/.exec(cirq)![1]), shots);
  const printed = blocks('text');
  assert.deepEqual(printed, ["{'11': 493, '00': 507}\n", "Counter({'00': 507, '11': 493})\n"]);
  for (const text of printed) {
    const counts = [...text.matchAll(/'([01]{2})': (\d+)/g)];
    assert.deepEqual(counts.map((m) => m[1]).sort(), ['00', '11']);
    assert.equal(counts.reduce((t, m) => t + Number(m[2]), 0), shots);
  }
});

test('Given one flipped first qubit, then Qiskit writes it on the right and the Cirq listing on the left', () => {
  const p = chances('x', false);
  assert.deepEqual(p, [0, 0, 1, 0]);
  assert.equal(qiskitKey(2), '01');
  assert.equal(cirqKey(2), '10');
});

test('Given an H on each qubit at the end, then the Bell pair still agrees and the coin pair does not', () => {
  close(chances('bell', false), [0.5, 0, 0, 0.5]);
  close(chances('coin', false), [0.5, 0, 0, 0.5]);
  close(chances('bell', true), [0.5, 0, 0, 0.5]);
  close(chances('coin', true), [0.25, 0.25, 0.25, 0.25]);
  close(chances('h', false), [0.5, 0, 0.5, 0]);
});

test('Given random product states, then agreement in both readings stays within 1, and the Bell pair gives 2', () => {
  const agree = (p: number[]) => p[0] - p[1] - p[2] + p[3];
  const both = (s: ReturnType<typeof basis>) => Math.abs(agree(readoutProbs(s))) + Math.abs(agree(readoutProbs(apply1(apply1(s, H, 0), H, 1))));
  let seed = 7;
  const next = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const qubit = () => {
    const t = next() * Math.PI, f = next() * 2 * Math.PI;
    return [{ re: Math.cos(t / 2), im: 0 }, { re: Math.sin(t / 2) * Math.cos(f), im: Math.sin(t / 2) * Math.sin(f) }];
  };
  for (let n = 0; n < 2000; n++) {
    const a = qubit(), b = qubit();
    const s = a.flatMap((x) => b.map((y) => ({ re: x.re * y.re - x.im * y.im, im: x.re * y.im + x.im * y.re })));
    assert.ok(both(s) <= 1 + 1e-12);
  }
  assert.ok(Math.abs(both(controlled(apply1(basis(2, 0), H, 0), X, [0], 1)) - 2) < 1e-12);
});

test('Given any choice in the lab, then counts add to the shots, repeat for a run and never show an impossible result', () => {
  for (const circuit of Object.keys(CIRCUITS)) for (const extra of [false, true]) for (const shots of [10, 100, 1000]) for (const n of [1, 2, 3]) {
    const p = chances(circuit, extra), counts = shoot(p, shots, n);
    assert.equal(counts.reduce((a, b) => a + b, 0), shots);
    assert.deepEqual(counts, shoot(p, shots, n));
    counts.forEach((k, i) => assert.ok(p[i] > 1e-12 || k === 0));
  }
  assert.notDeepEqual(shoot(chances('bell', false), 1000, 1), shoot(chances('bell', false), 1000, 2));
});

test('Given the lab defaults, then it shows the chances and both ways of writing the counts, and rejects other values', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.length, 3);
  assert.equal(rows[0].value, '00 50%, 11 50%');
  assert.match(rows[1].value, /^00: \d+, 11: \d+$/);
  const flipped = runMathLab(mathLab, { ...defaults(mathLab), circuit: 'x' });
  assert.equal(flipped[1].value, '10: 1000');
  assert.equal(flipped[2].value, '01: 1000');
  for (const bad of [{ circuit: 'ghz' }, { last: 'x' }, { shots: '5' }, { run: '9' }] as Record<string, string>[])
    assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then its answer is what the model finds', () => {
  assert.equal(guess.choices[guess.answer], 'All four results');
});
