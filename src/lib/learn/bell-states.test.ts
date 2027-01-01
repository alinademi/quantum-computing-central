import test from 'node:test';
import assert from 'node:assert/strict';
import { PAIRS, PARTS, circuits, report, reports, says, score, table, type Part } from './bell-states.ts';
import { H, I, RY, RZ, c, kron, matMul, matVec, rng, type Matrix, type State } from '../quantum.ts';

// Independent of the model: whole 4x4 matrices, with CNOT and the four pairs written out by hand.
const CNOT: Matrix = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]].map((r) => r.map((x) => c(x)));
const M: Record<Part, Matrix> = { top: kron(H, I), bottom: kron(I, H), cnot: CNOT };
const s = Math.SQRT1_2;
const HAND: State[] = [[s, 0, 0, s], [s, 0, 0, -s], [0, s, s, 0], [0, s, -s, 0]].map((v) => v.map((x) => c(x)));
const chances = (u: Matrix) => HAND.map((v) => matVec(u, v).map((a) => a.re ** 2 + a.im ** 2));
const whole = (circuit: Part[]) => circuit.reduce((u, p) => matMul(M[p], u), kron(I, I));
const best = (t: number[][]) => [0, 1, 2, 3].reduce((sum, r) => sum + Math.max(...t.map((row) => row[r])), 0) / 4;

test('every circuit of up to four parts has the chances of its matrix', () => {
  assert.equal(circuits().length, 1 + 3 + 9 + 27 + 81);
  for (const circuit of circuits()) {
    const want = chances(whole(circuit)), got = table(circuit);
    got.forEach((row, i) => row.forEach((p, r) => assert(Math.abs(p - want[i][r]) < 1e-9, `${circuit} ${i} ${r}`)));
    assert(Math.abs(score(got) - best(want)) < 1e-9);
    // Each report says the right number and the right count of pairs behind one result.
    const sc = Math.round(best(want) * 100);
    assert(report(circuit).includes(`${sc}%`), `${circuit}`);
    for (const r of [0, 1, 2, 3]) {
      const can = want.filter((row) => row[r] > 1e-9).length;
      assert.equal(can, Math.round(100 / sc), `${circuit}`);
      assert.equal(says(got)[r] === '?', can > 1);
    }
  }
});
test('worked values: nothing 50%, one gate at most 50%, CNOT then H on top 100%', () => {
  assert.equal(score(table([])), 0.5);
  assert.deepEqual(['top', 'bottom', 'cnot'].map((p) => score(table([p as Part]))), [0.25, 0.25, 0.5]);
  assert.deepEqual(says(table(['cnot', 'top'])), ['Φ+', 'Ψ+', 'Φ−', 'Ψ−']);
  assert.deepEqual(circuits().filter((x) => x.length === 2 && score(table(x)) === 1), [['cnot', 'top']]);
});
test('every circuit that names all four has a CNOT and, after it, H on top, and only those say so', () => {
  for (const x of circuits()) {
    const done = score(table(x)) === 1;
    if (done) assert(x.indexOf('cnot') >= 0 && x.lastIndexOf('top') > x.indexOf('cnot'), `${x}`);
    assert.equal(/comes from one pair only/.test(report(x)), done);
    assert.equal(/joins the two wires/.test(report(x)), !done && x.length > 1 && !x.includes('cnot'));
    assert.equal(/places are full/.test(report(x)), !done && x.length === 4);
  }
});
test('no gates on single wires pass 50%: random pairs of one-qubit gates', () => {
  const rand = rng(7), any = () => matMul(RZ(rand() * 7), matMul(RY(rand() * 7), RZ(rand() * 7)));
  for (let n = 0; n < 3000; n++) assert(best(chances(kron(any(), any()))) <= 0.5 + 1e-9);
});
test('names and the room list', () => {
  assert.deepEqual(PAIRS.map((p) => p.name), ['Φ+', 'Φ−', 'Ψ+', 'Ψ−']);
  assert.deepEqual(Object.values(PARTS), ['H on top', 'H below', 'CNOT']);
  assert(reports().some((r) => /^100%/.test(r)) && reports().some((r) => /^No gate yet/.test(r)));
});
