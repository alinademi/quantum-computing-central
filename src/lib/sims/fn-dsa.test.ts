import test from 'node:test';
import assert from 'node:assert/strict';
import { Q, f, g, F, G, h, SECRET, PUBLIC, sign, norm2, verify, passes, mathLab, guess } from './fn-dsa.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const all = Array.from({ length: Q }, (_, c) => c);

test('Given the toy keys, then fG - gF = 101 and the public number is g/f = 15', () => {
  assert.equal(f * G - g * F, 101);
  assert.equal(h, 15);
  assert.equal((h * f) % Q, g);
});

test('Given either basis, then every left-over pair satisfies s1 + s2 h = c (mod q)', () => {
  for (const basis of [SECRET, PUBLIC]) for (const c of all) {
    const [s1, s2] = sign(c, basis);
    assert.equal(((s1 + s2 * h - c) % Q + Q) % Q, 0, `c = ${c}`);
  }
});

test('Given the secret basis, then all 101 targets pass, and the longest has squared length 49', () => {
  assert.equal(passes(SECRET), 101);
  assert.equal(Math.max(...all.map((c) => norm2(sign(c, SECRET)))), 49);
});

test('Given only the public numbers, then exactly the targets 0 to 7 and 94 to 100 pass', () => {
  assert.equal(passes(PUBLIC), 15);
  assert.deepEqual(all.filter((c) => verify(c, sign(c, PUBLIC))), [0, 1, 2, 3, 4, 5, 6, 7, 94, 95, 96, 97, 98, 99, 100]);
});

test('Given target 50, then the secret basis gives (5, 3) and the public one (50, 0)', () => {
  assert.deepEqual(sign(50, SECRET), [5, 3]);
  assert.deepEqual(sign(50, PUBLIC), [50, 0]);
  assert.equal(verify(50, [5, 3]), true);
  assert.equal(verify(50, [50, 0]), false);
  assert.equal(verify(51, [5, 3]), false); // another target
});

test('the lab: every setting runs, and bad targets and keys are refused', () => {
  for (const basis of ['secret', 'public']) for (const c of all)
    assert.ok(runMathLab(mathLab, { c: String(c), basis }).every((x) => !/NaN|Infinity|undefined/.test(x.value)));
  for (const bad of ['-1', '101', '3.5', '', 'constructor'])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), c: bad }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), basis: 'constructor' }), InputError);
});

test('the lab: each result carries the warning that plain rounding leaks', () => {
  for (const basis of ['secret', 'public']) assert.match(runMathLab(mathLab, { c: '50', basis }).at(-1)!.value, /leaks the secret/);
});

test('the guess: the right answer is 15', () => {
  assert.equal(guess.choices[guess.answer], '15');
});
