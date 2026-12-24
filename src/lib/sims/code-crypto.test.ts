import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POSITIONS, S, S_INVERSE, ORDER, PUBLIC, times, bits, syndrome, decode, sameSyndrome, mathLab, guess } from './code-crypto.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const lesson = () => readFileSync(new URL('../../content/stops/code-crypto.mdx', import.meta.url), 'utf8');
const vectors = [0, 1, 2, 3, 4, 5, 6, 7];

test('Given the scramble, then it is an invertible 3 by 3 matrix and its inverse undoes it', () => {
  for (const v of vectors) {
    assert.equal(times(S_INVERSE, times(S, v)), v);
    assert.equal(times(S, times(S_INVERSE, v)), v);
  }
  assert.equal(new Set(vectors.map((v) => times(S, v))).size, 8);
});

test('Given the column order, then it uses each secret column once', () => {
  assert.deepEqual([...ORDER].sort(), POSITIONS);
});

test('Given the public columns, then they are the ones on the page', () => {
  assert.deepEqual(PUBLIC.map(bits), ['111', '110', '001', '011', '100', '010', '101']);
  assert.ok(lesson().includes(PUBLIC.map(bits).join(', ')));
});

test('Given any single mark, then the receiver reads it', () => {
  for (const p of POSITIONS) assert.equal(decode(syndrome([p])).position, p);
});

test('Given any two marks, then the receiver reads a third position', () => {
  for (const p of POSITIONS) for (const q of POSITIONS) if (q > p) {
    const read = decode(syndrome([p, q])).position;
    assert.ok(read >= 1 && read !== p && read !== q, `${p} ${q} ${read}`);
  }
});

test('Given any non-zero ciphertext, then one single mark and three pairs give it', () => {
  for (const s of vectors.slice(1)) assert.deepEqual(sameSyndrome(s).map((set) => set.length), [1, 2, 2, 2]);
});

test('the lab: the worked run, the two-error run and every setting', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[1].value, '001 (marked: 3)');
  assert.equal(rows[2].value, '111, the number 7');
  assert.equal(rows[4].value, 'position 3: correct');
  assert.match(runMathLab(mathLab, { first: '2', second: '1' })[4].value, /^position 3: wrong/);
  const [first, second] = mathLab.controls;
  for (const a of first.options!) for (const b of second.options!) {
    const out = runMathLab(mathLab, { first: a.value, second: b.value });
    const one = b.value === 'none' || b.value === a.value;
    assert.equal(out[4].value.endsWith('correct'), one, `${a.value} ${b.value}`);
    assert.ok(out.every((r) => r.value && !/NaN|undefined/.test(r.value)), JSON.stringify(out));
  }
  assert.throws(() => runMathLab(mathLab, { first: '8', second: 'none' }), InputError);
  assert.throws(() => runMathLab(mathLab, { first: '1', second: 'toString' }), InputError);
});

test('Guess: two marks are read as one other position', () => {
  assert.equal(guess.choices[guess.answer], 'Only position 3');
});

test('Given the page, then sizes, dates and the limits of the 2026 news are stated and nothing is called broken', () => {
  const page = lesson();
  for (const text of ['2,241 and 4,433', '4,514 and 8,978', '7,237 and 14,421', '261,120', '1,357,824', 'version 5.1 of 9 November 2026',
    '29 September 2026', 'Classic McEliece should currently no longer be used in new developments', 'do not allow a practical attack',
    'not yet been through full peer review', 'that standard is not out', 'worst cases', 'not read for it']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /\bbroken\b|unbreakable|quantum[- ]proof/i);
});
