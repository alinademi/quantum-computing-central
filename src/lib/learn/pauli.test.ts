import test from 'node:test';
import assert from 'node:assert/strict';
import { GATES, ENOUGH, TURN, faces, first, inView, pose, report, single, type Gate } from './pauli.ts';
import { I, X, Y, Z, abs2, bloch, c, fromBloch, ket0, ket1, matMul, matVec, minus, plus, type C, type State } from '../quantum.ts';

const matrix = { I, X, Y, Z };
/** Every row of up to four gates. */
const rows: Gate[][] = [[]];
for (let from = 0, n = 1; n <= 4; n++) { const end = rows.length; for (; from < end; from++) for (const g of ['X', 'Y', 'Z'] as const) rows.push([...rows[from], g]); }

test('the one gate is the matrix product of the row, up to a phase of size 1, for all rows of up to four', () => {
  assert.equal(rows.length, 1 + 3 + 9 + 27 + 81);
  for (const row of rows) {
    const product = row.reduce((m, g) => matMul(matrix[g], m), I), one = matrix[single(row)];
    // tr(one† product)/2 has size 1 only when the two agree up to a phase.
    const t = one.flatMap((r, i) => r.map((z, j) => ({ re: z.re * product[i][j].re + z.im * product[i][j].im, im: z.re * product[i][j].im - z.im * product[i][j].re })))
      .reduce<C>((s, z) => c(s.re + z.re / 2, s.im + z.im / 2), c(0));
    assert(Math.abs(abs2(t) - 1) < 1e-12, row.join(''));
  }
});
test('the signs are what the gate does to every Bloch arrow', () => {
  for (const g of GATES) for (const s of [fromBloch(0.7, 1.1), fromBloch(2, -2.3)]) {
    const before = bloch(s), after = bloch(matVec(matrix[g], s));
    after.forEach((v, i) => assert(Math.abs(v - before[i] * TURN[g][i]) < 1e-12, `${g} ${i}`));
  }
});
const states: Record<string, State> = { '|0⟩': ket0(), '|1⟩': ket1(), '|+⟩': plus(), '|−⟩': minus(), '|+i⟩': fromBloch(Math.PI / 2, Math.PI / 2), '|−i⟩': fromBloch(Math.PI / 2, -Math.PI / 2) };
test('each face in view holds the state whose arrow now points there', () => {
  for (const row of rows) inView(row).forEach((name, side) => {
    const arrow = bloch(row.reduce((s, g) => matVec(matrix[g], s), states[name]));
    assert(Math.abs(arrow[side] - 1) < 1e-9, `${row.join('')} ${name}`);
  });
  assert.deepEqual(inView([]), ['|+⟩', '|+i⟩', '|0⟩']);
  assert.deepEqual(inView(['X', 'Z']), ['|−⟩', '|+i⟩', '|1⟩']);
});
test('the drawing shows the same three faces, and half a turn ends in the next pose', () => {
  for (const row of rows.slice(0, 40)) {
    assert.deepEqual(faces(pose(row)).filter((f) => f.seen).map((f) => f.state).sort(), inView(row).sort());
    (['X', 'Y', 'Z'] as const).forEach((g, axis) => {
      const end = faces(pose(row), axis, 180), next = faces(pose([...row, g]));
      end.forEach((f, i) => { assert.equal(f.seen, next[i].seen); assert(Math.hypot(f.middle[0] - next[i].middle[0], f.middle[1] - next[i].middle[1]) < 0.11); });
    });
  }
});
test('the words: equal only when the boxes are, the finding only after three matched rows', () => {
  for (const row of rows.slice(1)) for (const note of GATES) for (const solved of [0, ENOUGH - 1, ENOUGH]) {
    const words = report(row, note, solved), equal = String(pose(row)) === String(pose([note]));
    assert.equal(/The boxes differ/.test(words), !equal);
    assert.equal(/one gate is always enough/.test(words), equal && row.length > 1 && solved >= ENOUGH);
  }
  assert.equal(report([], 'I', 0), first());
  assert.equal(report(['X', 'Z'], 'Y', 1), 'Left: X, Z. One Y does the same.');
  assert.equal(report(['X', 'X'], 'I', 1), 'Left: X, X. Equal with I: no turn at all.');
  assert.match(report(['X', 'Y', 'Z', 'X', 'Y', 'Z'], 'I', 1), /^Left: … Z, X, Y, Z\. Equal/);
});
test('only the right box was turned: the report names its gate', () => {
  for (const g of ['X', 'Y', 'Z'] as const) assert.equal(report([], g, 0), `Only the right box turned, by ${g}. Now turn the left box too: press X, then Z.`);
});
