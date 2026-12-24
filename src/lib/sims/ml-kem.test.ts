import test from 'node:test';
import assert from 'node:assert/strict';
import { fnv1a, encrypt, decrypt, encapsulate, decapsulate, change, mathLab, guess, BITS } from './ml-kem.ts';
import { publicRows } from './lattice-crypto.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const messages = Array.from({ length: 16 }, (_, m) => m);

test('Given the published FNV-1a value for "a", then the toy hash matches it', () => {
  assert.equal(fnv1a('a'), 0xe40c292c);
});

test('Given every message and no change, then there is no decryption failure and the keys are equal', () => {
  for (const m of messages) {
    const { c, key } = encapsulate(m);
    assert.equal(decrypt(c), m);
    assert.deepEqual(decapsulate(c), { m, matches: true, key });
  }
});

test('Given any sum of public rows, then the error stays under a quarter of 23', () => {
  const errors = publicRows(1).map(([a, b, v]) => ((v - 5 * a - 8 * b) % 23 + 35) % 23 - 12);
  assert.deepEqual(errors, [1, 0, -1, 1]);
  for (let mask = 0; mask < 16; mask++)
    assert.ok(Math.abs(errors.reduce((s, e, i) => s + ((mask >> i) & 1) * e, 0)) < 23 / 4);
});

test('Given every message and every change of one number, then Alice rejects quietly and the keys differ', () => {
  for (const m of messages) {
    const { c, key } = encapsulate(m);
    for (let position = 1; position <= 3 * BITS; position++)
      for (let amount = 1; amount < 23; amount++) {
        const got = decapsulate(change(c, position, amount));
        assert.equal(got.matches, false, `${m} ${position} ${amount}`);
        assert.notEqual(got.key, key);
      }
  }
});

test('Given 11 added to a last number, then without the check the attacker would flip that bit', () => {
  for (const m of messages) assert.equal(decrypt(change(encrypt(m), 3, 11)), m ^ 0b1000);
});

test('the lab: untouched, changed and refused', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[3].value, '1011, as sent');
  assert.equal(rows[6].value, 'Equal');
  assert.equal(runMathLab(mathLab, { message: '11', position: '3', amount: '11' })[6].value, 'Different, and Alice gets no error');
  for (const bad of [{ message: '16' }, { position: '13' }, { amount: '2' }])
    assert.throws(() => runMathLab(mathLab, { message: '1', position: '0', amount: '1', ...bad }), InputError);
  assert.equal(guess.answer, 1);
});
