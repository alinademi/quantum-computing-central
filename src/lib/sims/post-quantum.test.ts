import test from 'node:test';
import assert from 'node:assert/strict';
import { Q, SECRET, SECRETS, ROWS, ERRORS, publish, fits, eliminate, mathLab, guess } from './post-quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const text = (list: readonly (readonly number[])[]) => list.map((s) => s.join(',')).join(' ');

test('Given the hand-worked example, then the right sides and both eliminations match', () => {
  assert.deepEqual(publish(SECRET, [0, 0]), [8, 11]);
  assert.deepEqual(eliminate([8, 11]), [5, 8]);
  assert.deepEqual(publish(SECRET, [1, -1]), [9, 10]);
  assert.deepEqual(eliminate([9, 10]), [10, 11]);
});

test('Given any secret and no error, then two equations leave exactly that secret', () => {
  for (const s of SECRETS) assert.equal(text(fits(publish(s, [0, 0]), 0)), s.join(','));
});

test('Given any secret and any errors of at most 1, then two equations leave exactly 9 secrets', () => {
  for (const s of SECRETS) for (const e of [-1, 0, 1]) for (const f of [-1, 0, 1]) {
    const left = fits(publish(s, [e, f]), 1);
    assert.equal(left.length, 9);
    assert.ok(left.some((c) => c[0] === s[0] && c[1] === s[1]));
  }
});

test('Given the fixed errors, then 2, 3 and 6 equations leave 9, 3 and 1 secrets', () => {
  assert.deepEqual([2, 3, 6].map((n) => fits(publish(SECRET, ERRORS.slice(0, n)), 1).length), [9, 3, 1]);
  assert.equal(text(fits(publish(SECRET, ERRORS), 1)), '5,8');
  for (const n of [2, 3, 6]) assert.equal(text(fits(publish(SECRET, ERRORS.slice(0, n).map(() => 0)), 0)), '5,8');
});

test('Given the lab settings, then each names itself a toy and reports the count', () => {
  assert.deepEqual(defaults(mathLab), { count: '2', noise: 'some' });
  assert.equal(Q * Q, SECRETS.length);
  assert.equal(ROWS.length, ERRORS.length);
  for (const count of ['2', '3', '6']) for (const noise of ['none', 'some']) {
    const rows = runMathLab(mathLab, { count, noise });
    assert.match(rows[0].label, /toy, not a secure scheme/);
    assert.match(rows[0].value, /169 possible secrets.*far more, much larger numbers/);
    assert.equal(rows[1].value.split('\n').length, Number(count));
    const want = noise === 'none' ? '1' : { '2': '9', '3': '3', '6': '1' }[count];
    assert.ok(rows[2].value.startsWith(want + ': '), rows[2].value);
    assert.ok(rows[3].value.endsWith(noise === 'none' ? 'the true secret' : 'which is wrong'), rows[3].value);
  }
  assert.equal(guess.choices[guess.answer], '9');
  assert.throws(() => runMathLab(mathLab, { count: '4', noise: 'none' }), InputError);
});
