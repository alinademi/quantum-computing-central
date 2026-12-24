import test from 'node:test';
import assert from 'node:assert/strict';
import { abs2, kron, matMul, RZ, RX, type Matrix } from '../quantum.ts';
import { cx, fullMatrix, matrixGap } from './gate-lab.ts';
import { CIRCUITS, cnot, rz, rx, toOp, mayPass, rewrite, compare, depth, bound, judge, mathLab, guess, type Gate, type CircuitName, type Mode } from './circuit-optimization.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Every gate of the lab's kinds on 3 qubits.
const SET: Gate[] = [];
for (const q of [0, 1, 2]) for (const deg of [2.8125, 90, 180]) SET.push(rz(q, deg), rx(q, deg));
for (const c of [0, 1, 2]) for (const t of [0, 1, 2]) if (c !== t) SET.push(cnot(c, t));

test('Given every ordered pair of gates on 3 qubits, then a rule says yes only when the matrices commute, and no only when they do not', () => {
  const phaseOnly: string[] = [];
  for (const a of SET) for (const b of SET) {
    const { raw, gap } = compare(3, [a, b], [b, a]);
    assert.equal(mayPass(a, b), raw < 1e-12, JSON.stringify([a, b]));
    if (!mayPass(a, b) && gap < 1e-12) phaseOnly.push(a.name + a.deg + ' ' + b.name + b.deg);
  }
  // The only "no" pairs that differ just by a global phase are half turns about different axes on one qubit (XZ = -ZX).
  assert.deepEqual([...new Set(phaseOnly)].sort(), ['RX180 RZ180', 'RZ180 RX180']);
});

test('Given 400 mixed circuits, then moving by the rules never changes the operation beyond a global phase', () => {
  let seed = 158;
  const next = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  let shorter = 0;
  for (let k = 0; k < 400; k++) {
    const ops = Array.from({ length: 8 }, () => SET[next(SET.length)]);
    for (const mode of ['neighbours', 'rules'] as const) {
      const { after } = rewrite(ops, mode);
      assert.ok(compare(3, ops, after).gap < 1e-9);
      assert.ok(after.length <= ops.length && depth(3, after) <= depth(3, ops));
      if (mode === 'rules' && after.length < ops.length) shorter++;
    }
  }
  assert.ok(shorter > 50);
});

// What each preset circuit does, written by hand on the basis bits.
const permutation = (n: number, f: (b: number[]) => number[]): Matrix => {
  const size = 2 ** n, m = Array.from({ length: size }, () => Array.from({ length: size }, () => ({ re: 0, im: 0 })));
  for (let x = 0; x < size; x++) {
    const out = f(Array.from({ length: n }, (_, i) => (x >> (n - 1 - i)) & 1));
    m[parseInt(out.join(''), 2)][x].re = 1;
  }
  return m;
};
const matrix = (n: number, ops: Gate[]) => fullMatrix(n, ops.map(toOp));
const same = (a: Matrix, b: Matrix) => assert.ok(matrixGap(a, b) < 1e-12);

test('Given the hand-worked action of each circuit, then the circuits and their rewrites match it', () => {
  const turns = kron(RZ(Math.PI / 2), RX(Math.PI / 2));
  same(matrix(2, CIRCUITS.hidden.ops), turns);
  same(matrix(2, rewrite(CIRCUITS.hidden.ops, 'rules').after), turns);

  const four = permutation(4, ([a, b, c, d]) => [a, b ^ a ^ d, c ^ a ^ d, d]);
  same(matrix(4, CIRCUITS.layers.ops), four);
  same(matrix(4, rewrite(CIRCUITS.layers.ops, 'rules').after), four);

  // Three CNOTs that equal two: a shorter circuit the moves do not find.
  const sum = permutation(3, ([a, b, c]) => [a, b, c ^ a ^ b]);
  same(matrix(3, CIRCUITS.stay.ops), sum);
  same(matrix(3, [cnot(0, 2), cnot(1, 2)]), sum);
  same(matrix(3, rewrite(CIRCUITS.stay.ops, 'careless').after), permutation(3, ([a, b, c]) => [a, b, c ^ b]));
});

test('Given CNOT(0,1) and CNOT(1,2), then |100> ends as |111> in one order and |110> in the other', () => {
  same(matrix(3, [cnot(0, 1), cnot(1, 2)]), permutation(3, ([a, b, c]) => [a, b ^ a, c ^ b ^ a]));
  same(matrix(3, [cnot(1, 2), cnot(0, 1)]), permutation(3, ([a, b, c]) => [a, b ^ a, c ^ b]));
});

test('Given the small-turn circuit, then merging gives a global phase of -1 and dropping costs 2 sin(pi/256)', () => {
  const t = Math.PI / 64, cnot01 = fullMatrix(2, [cx(0, 1)]), tiny = kron([[{ re: 1, im: 0 }, { re: 0, im: 0 }], [{ re: 0, im: 0 }, { re: 1, im: 0 }]], RZ(t));
  same(matrix(2, CIRCUITS.small.ops), matMul(tiny, cnot01).map((row) => row.map((z) => ({ re: -z.re, im: -z.im }))));
  const r = judge('small', 'drop');
  assert.equal(r.after.length, 1);
  assert.ok(Math.abs(r.gap - 2 * Math.sin(t / 4)) < 1e-12);
  assert.ok(Math.abs(bound(r.dropped) - 2 * Math.sin(t / 4)) < 1e-15);
  assert.ok(Math.abs(2 * Math.sin(t / 4) - 0.02454) < 1e-5);
  // The bound holds for what can be measured: half the total change of the odds is at most the distance.
  const a = matrix(2, CIRCUITS.small.ops), b = matrix(2, r.after);
  for (const input of [[1, 0, 0, 0], [0, 0, 1, 0], [0.5, 0.5, 0.5, 0.5], [0.6, 0, 0, 0.8]]) {
    const odds = (m: Matrix) => m.map((row) => abs2(row.reduce((s, z, j) => ({ re: s.re + z.re * input[j], im: s.im + z.im * input[j] }), { re: 0, im: 0 })));
    const p = odds(a), q = odds(b);
    assert.ok(p.reduce((s, x, i) => s + Math.abs(x - q[i]), 0) <= 2 * bound(r.dropped) + 1e-12);
  }
});

// Gates, CNOTs and depth after each rewrite, and the verdict, worked out by hand.
const EXACT = 'Exactly the same matrix', PHASE = 'The same up to a global phase', CLOSE = 'Not equal: close, within the bound below', WRONG = 'Not equal: this rewrite is wrong';
const EXPECTED: Record<CircuitName, Record<Mode, [number, number, number, string]>> = {
  hidden: { neighbours: [4, 2, 3, EXACT], rules: [2, 0, 1, EXACT], careless: [2, 0, 1, EXACT], drop: [2, 0, 1, EXACT] },
  layers: { neighbours: [4, 4, 4, EXACT], rules: [4, 4, 2, EXACT], careless: [4, 4, 4, EXACT], drop: [4, 4, 2, EXACT] },
  stay: { neighbours: [3, 3, 3, EXACT], rules: [3, 3, 3, EXACT], careless: [1, 1, 1, WRONG], drop: [3, 3, 3, EXACT] },
  small: { neighbours: [4, 1, 3, EXACT], rules: [2, 1, 2, PHASE], careless: [2, 1, 2, PHASE], drop: [1, 1, 1, CLOSE] },
};

test('Given all 16 lab settings, then counts, depth and verdict are as worked out by hand', () => {
  for (const [name, modes] of Object.entries(EXPECTED) as [CircuitName, (typeof EXPECTED)[CircuitName]][]) {
    assert.equal(judge(name, 'neighbours').before.depth, EXPECTED[name].neighbours[2]);
    for (const [mode, [gates, cnots, layersAfter, verdict]] of Object.entries(modes) as [Mode, [number, number, number, string]][]) {
      const r = judge(name, mode);
      assert.deepEqual([r.now.gates, r.now.cnots, r.now.depth, r.verdict], [gates, cnots, layersAfter, verdict], name + ' ' + mode);
      const rows = runMathLab(mathLab, { circuit: name, rewrite: mode });
      assert.equal(rows.find((x) => x.label === 'Verdict')!.value, verdict);
    }
  }
});

test('Given the lab, then it starts on the first circuit, rejects unknown settings and the guess says both', () => {
  assert.deepEqual(defaults(mathLab), { circuit: 'hidden', rewrite: 'neighbours' });
  assert.throws(() => runMathLab(mathLab, { circuit: 'other', rewrite: 'rules' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Both');
});
