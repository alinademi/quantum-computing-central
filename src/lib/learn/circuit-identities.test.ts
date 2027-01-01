import test from 'node:test';
import assert from 'node:assert/strict';
import { CHANGED, GATES, LEVELS, START, lower, nextGate, report, reports, same, test as add, upper, word, type After, type Gate } from './circuit-identities.ts';

// Worked out by hand on bits: X flips a bit, Z gives a minus sign when its bit is 1, CNOT adds the top bit to the bottom one.
type Out = { bits: [number, number]; sign: number };
const gate = (o: Out, g: Gate, w: number): Out => {
  const bits: [number, number] = [...o.bits];
  if (g === 'X') bits[w] ^= 1;
  return { bits, sign: g === 'Z' && o.bits[w] ? -o.sign : o.sign };
};
const flip = (o: Out): Out => ({ ...o, bits: [o.bits[0], o.bits[1] ^ o.bits[0]] });
const start = (i: number): Out => ({ bits: [i >> 1, i & 1], sign: 1 });
const text = (o: Out) => `${o.sign < 0 ? '−' : ''}|${o.bits.join('')}⟩`;
const all: After[] = GATES.flatMap((t) => GATES.map((b): After => [t, b]));

test('every output of both circuits matches the bit rules', () => {
  for (const level of LEVELS) for (let i = 0; i < 4; i++) {
    assert.equal(word(upper(level, i)), text(flip(gate(start(i), level.gate, level.wire))), `${level.name} ${i}`);
    for (const [t, b] of all) assert.equal(word(lower([t, b], i)), text(gate(gate(flip(start(i)), t, 0), b, 1)), `${t} ${b} ${i}`);
  }
});
test('each level has exactly one pair of gates that matches all four inputs', () => {
  const answers = LEVELS.map((level) => all.filter((after) => [0, 1, 2, 3].every((i) => same(level, after, i))));
  assert.deepEqual(answers, [[['X', 'X']], [['', 'X']], [['Z', '']], [['Z', 'Z']]]);
});
test('the trap: a Z on the bottom left as it is matches 00 and 01 and fails on 10 and 11', () => {
  const level = LEVELS[3];
  assert.deepEqual([0, 1, 2, 3].map((i) => same(level, ['', 'Z'], i)), [true, true, false, false]);
  assert.match(report(level, ['', 'Z'], [0]), /Match\. Tested 1 of 4: not proven yet\.$/);
  assert.match(report(level, ['', 'Z'], [0, 2]), /^Input 10: upper \|11⟩, lower −\|11⟩\. It matches on some inputs and fails on 10: not equal\.$/);
});
test('the wrong rule "an X on top passes" fails on all four inputs', () => {
  assert.deepEqual([0, 1, 2, 3].map((i) => same(LEVELS[0], ['X', ''], i)), [false, false, false, false]);
  assert.match(report(LEVELS[0], ['X', ''], [1, 0]), /Not equal\. Change a gate\.$/);
});
test('every verdict matches its setting', () => {
  for (const level of LEVELS) for (const after of all) for (const tested of [[0], [1], [2], [3], [0, 1], [2, 3], [0, 1, 2], [0, 1, 2, 3], [3, 2, 1, 0]]) {
    const words = report(level, after, tested), good = tested.filter((i) => same(level, after, i)).length;
    assert.equal(/circuits are equal/.test(words), good === 4, words);
    assert.equal(/not proven yet/.test(words), good === tested.length && tested.length < 4, words);
    assert.equal(/not equal|Not equal/.test(words), good < tested.length, words);
    assert.equal(/matches on some/.test(words), good > 0 && good < tested.length, words);
    assert.equal(words.includes(level.rule), good === 4, words);
  }
});
test('no report before a test says a rule; a repeated test counts once', () => {
  for (const level of LEVELS) assert(!START.includes(level.rule) && !CHANGED.includes(level.rule));
  assert.equal(report(LEVELS[0], ['', ''], []), CHANGED);
  assert.deepEqual([0, 1, 0].reduce(add, [] as number[]), [1, 0]);
});
test('a box goes round: empty, X, Z, empty; the room list holds every verdict', () => {
  assert.deepEqual(GATES.map(nextGate), ['X', 'Z', '']);
  const kinds = [/^No gates after/, /^New gates/, /not proven/, /Not equal/, /matches on some/, /circuits are equal/];
  for (const kind of kinds) assert(reports().some((r) => kind.test(r)), String(kind));
});
