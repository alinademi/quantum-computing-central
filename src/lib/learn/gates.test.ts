import test from 'node:test';
import assert from 'node:assert/strict';
import { c, matVec, norm2, type Matrix, type State } from '../quantum.ts';
import { unitaryError } from '../sims/gates.ts';
import { START, STARTS, VALUES, goals, goes, isGate, report, total, type Table } from './gates.ts';

const five = VALUES.map((_, i) => i);
const tables = five.flatMap((a) => five.flatMap((b) => five.flatMap((x) => five.map((y) => [a, b, x, y] as Table))));
const matrix = ([a, b, x, y]: Table): Matrix => [[c(VALUES[a]), c(VALUES[b])], [c(VALUES[x]), c(VALUES[y])]];
const state = (s: readonly number[]): State => s.map((v) => c(v));
const circle = Array.from({ length: 360 }, (_, d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)]);

test('on all 625 tables: a gate here is a unitary matrix, and keeps every real state at total 1', () => {
  assert.equal(tables.length, 625);
  for (const t of tables) {
    const gate = unitaryError(matrix(t)) < 1e-12;
    assert.equal(isGate(t), gate, `${t}`);
    assert.equal(circle.every((s) => Math.abs(norm2(matVec(matrix(t), state(s))) - 1) < 1e-12), gate, `${t}`);
    for (const s of STARTS) {
      const out = matVec(matrix(t), state(s.state));
      goes(t, s.state).forEach((x, i) => assert(Math.abs(x - out[i].re) < 1e-12));
      assert(Math.abs(total(t, s.state) - norm2(out)) < 1e-12);
    }
  }
  assert.equal(tables.filter(isGate).length, 16);
});
test('each report names something true of its table', () => {
  for (const t of tables) {
    const said = report(t), columns = [0, 1].map((i) => norm2(matVec(matrix(t), state(STARTS[i].state))));
    if (isGate(t)) assert.match(said, /^Every state keeps total 1/);
    else if (columns.every((n) => Math.abs(n - 1) < 1e-12)) assert.match(said, /^Not a gate, though 0 and 1 keep total 1: \+ ends with total (2|0|1\.71|0\.29)\./, `${t} ${said}`);
    else assert.match(said, /^Not a gate: start [01] ends with total (0|0\.5|1\.5|2), not 1\./, `${t} ${said}`);
  }
});
test('the two goals can be met, and only by gates', () => {
  const X: Table = [0, 1, 1, 0], H: Table = [3, 3, 3, 4];
  assert.deepEqual([goals(X)[0], goals(H)[1], goals(START)], [true, true, [false, false]]);
  assert.equal(tables.filter((t) => goals(t)[0]).length, 4);
  assert.equal(tables.filter((t) => goals(t)[1]).length, 4);
});
test('the worked values', () => {
  assert.deepEqual(STARTS.map((s) => total(START, s.state)), [1, 0, 0.5, 0.5]);
  assert.match(report(START), /start 1 ends with total 0, not 1\. The column "from 1" is too short\./);
  assert.deepEqual([total([3, 3, 3, 3], STARTS[2].state), total([3, 3, 3, 3], STARTS[3].state)], [2, 0]);
});
