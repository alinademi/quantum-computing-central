import test from 'node:test';
import assert from 'node:assert/strict';
import { attack, fnv1a, mathLab, guess, SECRETS, type Mix, type Weak } from './hybrid-crypto.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const MIXES: Mix[] = ['classical', 'pq', 'secrets', 'all'];
// Worked by hand: does Eve end up with the real key? One column per way of mixing, in the order of MIXES.
const LEARNS: Record<Weak, boolean[]> = {
  none: [false, false, false, false],
  'leak-classical': [true, false, false, false],
  'leak-pq': [false, true, false, false],
  'leak-both': [true, true, true, true],
  'twin-classical': [true, true, true, false],
  'twin-pq': [true, true, true, false],
};

test('Given each weakness and each way of mixing, then Eve gets the key exactly where hand work says', () => {
  for (const [weak, row] of Object.entries(LEARNS)) {
    MIXES.forEach((mix, i) => assert.equal(attack(weak as Weak, mix).learns, row[i], weak + ' ' + mix));
  }
});

test('Given two 4-bit secrets, then the keys left open to Eve number 1, 16 or 256', () => {
  const left = (weak: Weak) => MIXES.map((mix) => attack(weak, mix).left);
  assert.deepEqual(left('none'), [16, 16, 256, 256]);
  assert.deepEqual(left('leak-classical'), [1, 16, 16, 16]);
  assert.deepEqual(left('leak-pq'), [16, 1, 16, 16]);
  assert.deepEqual(left('leak-both'), [1, 1, 1, 1]);
  for (const weak of ['twin-classical', 'twin-pq'] as const) assert.deepEqual(left(weak), [1, 1, 1, 256]);
});

test('Given the real secrets, then the real key is one of the keys left open', () => {
  assert.ok(SECRETS.classical < 16 && SECRETS.pq < 16);
  for (const weak of ['none', 'leak-classical', 'leak-pq', 'leak-both'] as const) {
    for (const mix of MIXES) assert.ok(attack(weak, mix).candidates.has(attack(weak, mix).key), weak + ' ' + mix);
  }
});

test('Given an altered message, then it differs from the real one and the receiver answers for both', () => {
  for (const weak of ['twin-classical', 'twin-pq'] as const) {
    for (const mix of MIXES) {
      const r = attack(weak, mix);
      assert.notDeepEqual(r.altered, ['C1', 'Q1']);
      assert.equal(r.opened === r.key, mix !== 'all');
    }
  }
});

test('Given the toy mixing function, then it matches the published FNV-1a test values', () => {
  assert.equal(fnv1a(''), '811c9dc5');
  assert.equal(fnv1a('a'), 'e40c292c');
  assert.equal(fnv1a('foobar'), 'bf9cf968');
});

test('Given the default settings, the lab runs, and unknown settings are refused', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows.at(-1)!.value, 'Yes');
  assert.throws(() => runMathLab(mathLab, { weak: 'other', mix: 'all' }), InputError);
  assert.throws(() => runMathLab(mathLab, { weak: 'none', mix: '' }), InputError);
});

test('Given every pair of settings, then the last row answers whether Eve gets the key', () => {
  for (const [weak, row] of Object.entries(LEARNS)) {
    MIXES.forEach((mix, i) => assert.equal(runMathLab(mathLab, { weak, mix }).at(-1)!.value, row[i] ? 'Yes' : 'No'));
  }
});

test('Given the guess, then the answer is that she does learn the key', () => {
  assert.equal(guess.choices[guess.answer], 'Yes');
  assert.match(guess.question, /second ciphertext/);
  assert.match(guess.question, /ask/);
});
