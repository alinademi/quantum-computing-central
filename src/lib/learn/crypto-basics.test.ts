import test from 'node:test';
import assert from 'node:assert/strict';
import { LENGTH, LONGEST, NOTES, clean, codes, holds, joined, places, readable, report, secrets, shown, slide, reports } from './crypto-basics.ts';

const text = (bytes: number[]) => String.fromCharCode(...bytes);

test('two notes of 30, and the pad drops out of the two secret texts', () => {
  assert.deepEqual(NOTES.map((n) => n.length), [30, 30]);
  assert(NOTES.every((n) => /^[A-Z ]+$/.test(n)));
  assert.deepEqual(joined(), codes(NOTES[0]).map((c, i) => c ^ codes(NOTES[1])[i]));
  assert.notDeepEqual(joined(true), joined());
  const [a, b] = secrets();
  assert.notDeepEqual(a, codes(NOTES[0]));
  assert.notDeepEqual(a, b);
});
test('a right guess gives the same stretch of the other note, at every place and length', () => {
  for (const [from, to] of [[0, 1], [1, 0]]) for (let len = 1; len <= LONGEST; len++) for (let at = 1; at <= LENGTH - len + 1; at++) {
    const guess = NOTES[from].slice(at - 1, at - 1 + len), out = slide(guess, at);
    assert.equal(text(out), NOTES[to].slice(at - 1, at - 1 + len));
    assert(readable(out));
  }
});
test('" THE " gives only capitals and spaces at two places; HARBOUR has two false hits besides its own', () => {
  const clear = (g: string) => Array.from({ length: places(g) }, (_, i) => i + 1).filter((at) => readable(slide(g, at))).map((at) => [at, text(slide(g, at)), holds(g, at)]);
  assert.deepEqual(clear(' THE '), [[11, ' UNDE', 1], [17, 'ARBOU', 2]]);
  assert.deepEqual(clear('HARBOUR'), [[7, 'TAZEOTT', 0], [8, 'HIUBNSS', 0], [16, 'R THE B', 1]]);
});
test('with a new pad the same words find nothing', () => {
  for (const g of [' THE ', 'HARBOUR']) for (let at = 1; at <= places(g); at++) assert(!readable(slide(g, at, true)), `${g} ${at}`);
});
test('the words', () => {
  assert.match(report(' THE ', 1, false), /^Place 1: “.{5}”\. A dot is no capital or space/);
  assert.match(report(' THE ', 11, false), /^Place 11: “ UNDE”\. A real hit: your word is in note 1, and the bottom row is note 2\./);
  assert.match(report(' THE ', 17, false), /“ARBOU”\. A real hit: your word is in note 2/);
  assert.match(report('HARBOUR', 7, false), /“TAZEOTT”\. Only capitals and spaces\. Is it words\?/);
  assert.match(report(' THE ', 11, true), /its own pad/);
  assert.match(report('', 1, false), /^Type a word/);
  assert.equal(clean(' the1 ! '), ' THE  ');
  assert.equal(clean('A'.repeat(40)).length, LONGEST);
  assert.equal(shown([32, 65, 3]), '␣A·');
  assert.equal(places('HARBOUR'), 24);
});

test('a real hit asks for a longer guess only while the field takes one, and the room counts the longest', () => {
  assert.equal('HARBOUR AT NINE'.length, LONGEST);
  assert.match(report('HARBOUR AT NINE', 16, false), /A real hit.*The pad dropped out\.$/);
  assert.match(report('HARBOUR AT NIN', 16, false), /A real hit.*Can you make the guess longer\?$/);
  const most = Math.max(...reports().map((r) => r.length));
  for (let n = 1; n <= LONGEST; n++) for (const fresh of [true, false]) {
    const guess = 'HARBOUR AT NINE'.slice(0, n);
    for (let at = 1; at <= places(guess); at++) assert(report(guess, at, fresh).length <= most, `${guess} ${at}`);
  }
});
