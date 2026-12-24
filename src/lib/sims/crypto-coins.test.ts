import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TYPES, visible, mathLab, guess } from './crypto-coins.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// The hand table, from the sources: [kind, visible when only received, visible after it has sent].
const table = [
  ['p2pk', true, true], ['p2ms', true, true], ['p2tr', true, true],
  ['p2pkh', false, true], ['p2sh', false, true], ['p2mr', false, true], ['eth', false, true],
] as const;

test('Given each kind, then the key shows as the sources say', () => {
  assert.equal(TYPES.length, table.length);
  for (const [type, before, after] of table) {
    assert.equal(visible(type, false), before, type);
    assert.equal(visible(type, true), after, type);
  }
  assert.throws(() => visible('p2x', false), InputError);
});

test('the lab says visible yes or no, and never calls anything safe', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, 'No');
  for (const t of TYPES)
    for (const sent of ['no', 'yes']) {
      const rows = runMathLab(mathLab, { type: t.id, sent });
      assert.ok(['Yes', 'No'].includes(rows[0].value));
      assert.doesNotMatch(JSON.stringify(rows), /\bsafe|secure/i);
    }
  assert.throws(() => runMathLab(mathLab, { type: 'p2pk', sent: 'maybe' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Only a hash of the public key');
});

test('Given the page, then the estimate carries its assumptions and there is no advice', () => {
  const page = readFileSync(new URL('../../content/stops/crypto-coins.mdx', import.meta.url), 'utf8');
  for (const text of ['preprint', 'does not exist', 'about 9 minutes', 'done in advance', '1 in 1000', '1 microsecond', '1450', '70 million', 'not stolen', '24 December 2026', 'A target is not a promise', '/learn/q-day/'])
    assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /\bbuy|\bsell|\bprice|you should|move your/i);
});
