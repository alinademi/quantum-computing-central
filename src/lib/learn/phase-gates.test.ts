import test from 'node:test';
import assert from 'node:assert/strict';
import { CARDS, START, axes, chip, felt, next, report, reports, type Gaps } from './phase-gates.ts';

const all: Gaps[] = CARDS.flatMap((a) => CARDS.flatMap((b) => CARDS.map((c): Gaps => [a, b, c])));
// Worked out by hand: two quarter turns with a relative phase φ between them give P(1) = cos²(φ/2) = (1 + cos φ)/2.
const byHand = (between: number) => (1 + Math.cos((between * Math.PI) / 180)) / 2;
const close = (a: number, b: number) => Math.abs(a - b) < 1e-12;

test('both rows give the same odds at every setting, and only the middle gap counts', () => {
  for (const g of all) {
    assert(close(felt(g), byHand(g[1])), `felt ${g}`);
    assert(close(chip(g), byHand(g[1])), `chip ${g}`);
  }
});
test('the worked values: 100%, 85%, 50% and 0%, with exact ends', () => {
  assert.equal(chip([0, 0, 0]), 1);
  assert(close(chip([0, 45, 0]), 0.8535533905932737));
  assert(close(chip([0, 90, 0]), 0.5));
  assert.equal(chip([0, 180, 0]), 0);
  assert.equal(felt([0, 180, 0]), 0);
});
test('each axis turns back by every Z before its pulse; the last gap turns none', () => {
  assert.deepEqual(axes([45, 90, 180]), [-45, -135]);
  assert.deepEqual(axes([0, 0, 180]), [0, 0]);
  assert.deepEqual(axes([180, 180, 0]), [-180, 0]);
});
test('a gap goes round: empty, T, S, Z, empty', () => {
  assert.deepEqual([0, 45, 90, 180].map(next), [45, 90, 180, 0]);
});
test('before any tap the report only sets the goal', () => {
  assert.equal(report([0, 0, 0], [false, false, false]), START);
  assert.doesNotMatch(START, /after|middle|between|turns the/i);
});
test('every sentence matches its setting', () => {
  for (const g of all) for (const end of [false, true]) {
    const [a, b, c] = g, words = report(g, [true, true, end]), p = byHand(b);
    assert.equal(words.startsWith('1 never comes now.'), b === 180, `${g}`);
    if (b !== 180) assert(words.startsWith(`You read 1 in ${Math.round(p * 100)}% of runs.`), `${g} ${words}`);
    // The words name the pulses that the dials show turned.
    const [one, two] = axes(g).map((axis) => axis !== 0);
    assert.equal(/sends the second pulse about another axis\./.test(words), b !== 0 && !one && two, `${g}`);
    assert.equal(/sends the first pulse about another axis\./.test(words), b !== 0 && one && !two, `${g}`);
    assert.equal(/sends the two pulses about two other axes\./.test(words), b !== 0 && one && two, `${g}`);
    assert.equal(/Only the Z in the middle/.test(words), b !== 0 && !!(a || c), `${g}`);
    assert.equal(/just before Read changes nothing/.test(words), !a && !b && !!c, `${g}`);
    assert.equal(/turns both pulses alike/.test(words), !b && !!a, `${g}`);
    assert.equal(/No Z gate is in a gap/.test(words), !a && !b && !c, `${g}`);
    assert.equal(/only matters to the pulses after it/.test(words), b === 180 && end, `${g}`);
    assert.equal(/try the gap just before Read/.test(words), b === 180 && !end, `${g}`);
    assert.equal(/still make 1 never come/.test(words), b !== 180, `${g}`);
  }
});
test('the room list holds every report', () => {
  const list = new Set(reports());
  for (const g of all) for (const tried of [[true, false, false], [false, true, false], [true, true, true]]) assert(list.has(report(g, tried)), `${g} ${tried}`);
});
