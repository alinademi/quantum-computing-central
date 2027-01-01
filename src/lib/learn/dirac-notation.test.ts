import test from 'node:test';
import assert from 'node:assert/strict';
import { LIMIT, RULES, START, lands, report, reports, row, sum } from './dirac-notation.ts';
import { c, inner, type C } from '../quantum.ts';

const parts = Array.from({ length: 2 * LIMIT + 1 }, (_, i) => i - LIMIT);
const entries = parts.flatMap((re) => parts.map((im) => [re, im] as const));
const kets = entries.flatMap((a) => entries.map((b) => [a, b] as const));
const z = (v: readonly (readonly [number, number])[]) => v.map(([re, im]) => [BigInt(re), BigInt(im)] as const);

test('every ket, both rules: mirrored gives <v|v>, same gives v1² + v2²', () => {
  assert.equal(kets.length, 2401);
  for (const v of kets) {
    const state: C[] = v.map(([re, im]) => c(re, im)), bra = inner(state, state);
    const squares = v.reduce(([x, y], [a, b]) => [x + a * a - b * b, y + 2 * a * b], [0, 0]);
    assert.deepEqual(sum(z(v), 'mirrored').total.map(Number), [bra.re, 0]);
    assert.deepEqual(sum(z(v), 'same').total.map((x) => Number(x) || 0), squares.map((x) => x || 0));
    assert.equal(lands(z(v), 'mirrored'), true);
    assert.equal(lands(z(v), 'same'), v.every(([, im]) => im === 0), JSON.stringify(v));
  }
});
test('the worked kets', () => {
  const at = (v: [number, number][]) => RULES.map((r) => sum(z(v), r).total.map(Number));
  assert.deepEqual(at([[1, 0], [0, 1]]), [[0, 0], [2, 0]]);
  assert.deepEqual(at([[3, 0], [0, 4]]), [[-7, 0], [25, 0]]);
  assert.deepEqual(at([[1, 1], [2, 0]]), [[4, 2], [6, 0]]);
  assert.deepEqual(row(z([[1, 1], [0, -2]]), 'mirrored').map((e) => e.map(Number)), [[1, -1], [0, 2]]);
});
test('each sentence shows at its own condition, for every ket, rule and past', () => {
  const longest = Math.max(...reports().map((r) => r.length));
  for (const v of kets) for (const rule of RULES) for (const missed of [false, true]) {
    const said = report(z(v), rule, missed);
    const zero = v.every(([a, b]) => !a && !b), flat = v.every(([, b]) => !b);
    const re = v.reduce((s, [a, b]) => s + a * a - b * b, 0), im = v.reduce((s, [a, b]) => s + 2 * a * b, 0);
    assert.equal(/tests nothing/.test(said), zero, said);
    assert.equal(/every ket\. This row is the bra/.test(said), !zero && rule === 'mirrored' && !flat && missed, said);
    assert.equal(/Does it for every ket/.test(said), !zero && rule === 'same' && flat, said);
    assert.equal(/cannot measure length/.test(said), !zero && rule === 'same' && re === 0 && im === 0, said);
    assert.equal(/, not on \d+/.test(said), !zero && rule === 'same' && !flat && (re !== 0 || im !== 0), said);
    assert.equal(/both rules make the same row/.test(said), !zero && rule === 'mirrored' && flat, said);
    assert.equal(/Now try the other rule/.test(said), !zero && rule === 'mirrored' && !flat && !missed, said);
    assert(said.length <= longest, said);
  }
});
test('the first words give nothing away', () => {
  assert.equal(report(START, 'same', false), 'Same: the sum lands on 5, the squared length. Does it for every ket? Drag an arrow up or down.');
  assert.doesNotMatch(report(START, 'same', false), /bra|Mirrored|not/);
});
