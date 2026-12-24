import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pools, mathLab, guess } from './qkd-standards.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given 5 keys on each side, when app A takes 2 and app B fetches them, then 3 are left on each side', () => {
  assert.deepEqual(pools(5, 2, false), { a: 3, b: 5, handedToB: 0 });
  assert.deepEqual(pools(5, 2, true), { a: 3, b: 3, handedToB: 2 });
});

test('Given any fetch of the keys A took, then no key is created and both sides end level', () => {
  for (let stored = 0; stored <= 20; stored++) for (let take = 0; take <= stored; take++) {
    const before = pools(stored, take, false), after = pools(stored, take, true);
    assert.equal(before.a, after.a);
    assert.equal(before.b - before.a, take);
    assert.equal(after.a, after.b);
    assert.equal(after.a + after.handedToB, stored);
  }
});

test('the lab: it follows both sides and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['2', '3', '2', '3']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), fetched: 'no' }).map((r) => r.value), ['2', '3', '0', '5']);
  for (const bad of [{ stored: '-1' }, { stored: '1001' }, { take: '6' }, { take: '1.5' }, { take: '' }, { fetched: 'later' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], '3');
});

test('Given the page, then it keeps the three jobs apart and certifies no device', () => {
  const page = readFileSync(new URL('../../content/stops/qkd-standards.mdx', import.meta.url), 'utf8');
  for (const text of ['Interface', 'Architecture', 'Security evaluation', 'free preview', 'not for a device or a link', 'protection profile', 'Get key with key IDs', 'left on each side']) assert.ok(page.includes(text), text);
  assert.ok(!/https?:\/\/\S*(\/api\/v1|enc_keys|dec_keys)/.test(page), 'no call address');
});
