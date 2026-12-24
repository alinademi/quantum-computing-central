import test from 'node:test';
import assert from 'node:assert/strict';
import { circuit, depth, mathLab, guess, type Shape } from './tket.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const sizes = [2, 3, 4, 5, 6, 7, 8], shapes: Shape[] = ['chain', 'tree'];
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;

/** The whole matrix, built here gate by gate as real and imaginary parts, apart from the lab's own code. */
function matrix(n: number, gates: ReturnType<typeof circuit>, angle: number) {
  const size = 2 ** n;
  return Array.from({ length: size }, (_, input) => {
    let re = Array.from({ length: size }, (_, i) => Number(i === input)), im = Array<number>(size).fill(0);
    for (const gate of gates) {
      const nextRe = Array<number>(size).fill(0), nextIm = Array<number>(size).fill(0);
      for (let i = 0; i < size; i++) {
        if (gate.kind === 'cx') {
          const j = i & (1 << gate.control) ? i ^ (1 << gate.target) : i;
          nextRe[j] += re[i]; nextIm[j] += im[i];
        } else {
          const phase = ((i & 1) === 0 ? -1 : 1) * angle / 2;
          nextRe[i] += re[i] * Math.cos(phase) - im[i] * Math.sin(phase);
          nextIm[i] += re[i] * Math.sin(phase) + im[i] * Math.cos(phase);
        }
      }
      re = nextRe; im = nextIm;
    }
    return { re, im };
  });
}

test('Given any size from 2 to 8 and either shape, then the whole matrix is exactly the parity rotation', () => {
  for (const n of sizes) for (const shape of shapes) for (const angle of [0.3, Math.PI / 4, Math.PI]) {
    const columns = matrix(n, circuit(n, shape), angle);
    columns.forEach(({ re, im }, input) => {
      const ones = [...input.toString(2)].filter((c) => c === '1').length, sign = ones % 2 ? -1 : 1;
      for (let out = 0; out < 2 ** n; out++) {
        const wantRe = out === input ? Math.cos(angle / 2) : 0, wantIm = out === input ? -sign * Math.sin(angle / 2) : 0;
        assert.ok(Math.hypot(re[out] - wantRe, im[out] - wantIm) < 1e-12, `${n} ${shape} ${angle} input ${input} output ${out}`);
      }
    });
  }
});

test('Given each size from 2 to 8, then both shapes use 2(n-1) CNOTs and the depths are 2(n-1) and 2 ceil(log2 n)', () => {
  const tree = { 2: 2, 3: 4, 4: 4, 5: 6, 6: 6, 7: 6, 8: 6 } as Record<number, number>;
  for (const n of sizes) for (const shape of shapes) {
    const gates = circuit(n, shape), cnots = gates.filter((g) => g.kind === 'cx');
    const want = shape === 'chain' ? 2 * (n - 1) : tree[n];
    assert.equal(cnots.length, 2 * (n - 1), `${n} ${shape} count`);
    assert.equal(depth(cnots), want, `${n} ${shape} CNOT depth`);
    assert.equal(depth(gates), want + 1, `${n} ${shape} depth with the Rz layer`);
    assert.equal(tree[n], 2 * Math.ceil(Math.log2(n)));
    assert.equal(tree[n] < 2 * (n - 1), n >= 4, `the tree is shorter only from 4 qubits, checked at ${n}`);
    assert.equal(gates.filter((g) => g.kind === 'rz').length, 1);
  }
});

test('lab: four qubits, both shapes, and refused values', () => {
  const start = defaults(mathLab);
  assert.equal(row(start, 'CNOT gates'), '6');
  assert.equal(row(start, 'CNOT depth'), '6');
  assert.equal(row(start, 'Layers counting the Rz'), '7');
  assert.equal(row(start, 'Largest difference'), 'None: they agree to 12 decimal places');
  const tree = { ...start, shape: 'tree' };
  assert.equal(row(tree, 'CNOT depth'), '4');
  assert.match(row(tree, 'Layers, in time order'), /^1: CNOT 1→0, CNOT 3→2\n2: CNOT 2→0\n3: Rz on qubit 0\n/);
  for (const qubits of ['2', '3', '4', '5', '6', '7', '8']) for (const shape of shapes) for (const angle of ['small', 'quarter', 'half', 'pi']) {
    runMathLab(mathLab, { qubits, shape, angle });
  }
  for (const bad of [{ ...start, qubits: '1' }, { ...start, qubits: '9' }, { ...start, shape: 'star' }, { ...start, angle: '0.3' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: for 8 qubits the balanced tree has CNOT depth 6', () => {
  assert.equal(guess.choices[guess.answer], '6');
});
