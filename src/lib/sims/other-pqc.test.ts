import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CENTRAL, PUBLIC, INPUTS, value, apply, linear, sign, equation, mathLab, guess } from './other-pqc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const lesson = () => readFileSync(new URL('../../content/stops/other-pqc.mdx', import.meta.url), 'utf8');
const D = [0, 1, 2, 3, 4, 5, 6];
const targets = D.flatMap((a) => D.map((b) => [a, b]));

test('Given the secret equations, then no term multiplies oil by oil', () => {
  for (const form of CENTRAL) for (const [i, j] of form) assert.ok(i < 2 || j < 2, `${i} ${j}`);
});

test('Given the change of variables, then it is one to one', () => {
  assert.equal(new Set(INPUTS.map((x) => apply(x).join())).size, 2401);
});

test('Given any input, then the public equations equal the secret ones after the change', () => {
  for (const x of INPUTS) CENTRAL.forEach((form, i) => assert.equal(value(PUBLIC[i], x), value(form, apply(x))));
});

test('Given any vinegar values, then the reduced equations hold exactly the oil solutions', () => {
  for (const v1 of D) for (const v2 of D) {
    const rows = linear(v1, v2, [3, 5]);
    for (const o1 of D) for (const o2 of D) {
      const direct = CENTRAL.every((form, i) => value(form, [v1, v2, o1, o2]) === [3, 5][i]);
      assert.equal(rows.every(([a, b, c]) => (a * o1 + b * o2) % 7 === c), direct);
    }
  }
});

test('Given every target and vinegar choice, then each signature verifies and 13 choices give none', () => {
  let none = 0;
  for (const target of targets) for (const v1 of D) for (const v2 of D) {
    const x = sign(target, v1, v2);
    if (!x) { none++; continue; }
    assert.deepEqual(PUBLIC.map((form) => value(form, x)), target);
  }
  assert.equal(none, 13 * 49);
});

test('the lab: the start, a choice with no solution, and bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[0].value, `${equation(PUBLIC[0])} = 3 (mod 7)`);
  assert.equal(rows[4].value, 'they give 3 and 5: accepted');
  const none = runMathLab(mathLab, { t1: '3', t2: '5', v1: '0', v2: '0' });
  assert.match(none[3].value, /no single solution/);
  assert.throws(() => runMathLab(mathLab, { t1: '7', t2: '0', v1: '0', v2: '0' }), InputError);
  for (const v1 of D) for (const v2 of D) {
    const out = runMathLab(mathLab, { t1: '0', t2: '0', v1: String(v1), v2: String(v2) });
    assert.ok(out.every((r) => r.value && !/NaN|undefined/.test(r.value)), JSON.stringify(out));
  }
});

test('Guess: what is left is linear', () => {
  assert.equal(guess.choices[guess.answer], 'Linear');
});

test('Given the page, then each break names its parameter sets and source, and HAWK is worded as agreed', () => {
  const page = lesson();
  for (const text of ['SIKEp434', 'SIKEp503', 'SIKEp610', 'SIKEp751', 'category 1 parameters in a little over two days on a single laptop', 'uov-Ip, uov-III and uov-V',
    'withdrawn by its team on 29 July 2026, which cites a new attack', 'read on 24 December 2026', 'It gives no security']) assert.ok(page.includes(text), text);
  for (const name of ['SQIsign', 'MAYO', 'QR-UOV', 'SNOVA', 'UOV', 'MQOM', 'SDitH', 'FAEST']) assert.ok(page.includes(name), name);
  assert.doesNotMatch(page, /Anthropic|unbreakable|quantum[- ]proof/i);
});
