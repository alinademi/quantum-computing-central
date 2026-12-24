import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { backlog, memoryPile, count, time, mathLab, guess } from './real-time-decoding.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent construction: play the waits one microsecond step at a time.
function byHand(round: number, decode: number, first: number, waits: number) {
  let pile = first, total = 0;
  for (let k = 1; k < waits; k++) {
    const wait = pile * decode;
    total += wait;
    pile = wait / round; // what arrived during the wait
  }
  return { pile, total: total + pile * decode };
}

test('Given a decoder twice as slow, then the pile doubles at each wait', () => {
  const b = backlog(1, 2, 100, 11);
  assert.equal(b.pile, 102_400);
  assert.equal(b.lastWait, 204_800);
  assert.equal(b.waited, 409_400);
});

test('Given any rates, then the pile and the total match a wait by wait count and the closed form', () => {
  for (const [round, decode] of [[1, 2], [1, 1], [2, 1], [1.1, 1.5]]) {
    const b = backlog(round, decode, 50, 8), h = byHand(round, decode, 50, 8), f = decode / round;
    assert.ok(Math.abs(b.pile - h.pile) < 1e-9 * h.pile);
    assert.ok(Math.abs(b.waited - h.total) < 1e-9 * h.total);
    const closed = f === 1 ? 8 * 50 * decode : decode * 50 * (f ** 8 - 1) / (f - 1);
    assert.ok(Math.abs(b.waited - closed) < 1e-9 * closed);
  }
});

test('Given nothing waits, then the pile grows only in step with time', () => {
  assert.equal(memoryPile(1, 2), 500_000);
  assert.equal(memoryPile(2, 1), 0);
  assert.equal(memoryPile(1, 1), 0);
});

test('the lab: it reads times in fitting units, holds huge numbers and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['2', '102,400', '204.8 ms', '409.4 ms', '500,000']);
  assert.equal(time(0.5), '0.5 µs');
  assert.match(time(backlog(1, 2, 100, 50).lastWait), /years$/);
  assert.equal(count(Infinity), 'more than 10^300');
  assert.equal(runMathLab(mathLab, { round: '0.001', decode: '1000000', first: '1000000', waits: '100' })[1].value, 'more than 10^300');
  for (const bad of [{ round: '0' }, { decode: '-1' }, { first: '0' }, { waits: '101' }, { waits: '2.5' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
});

test('Given the guess, then ten more waits multiply the pile by about a thousand', () => {
  assert.equal(2 ** 10, 1024);
  assert.equal(guess.choices[guess.answer], 'About 1,000 times');
});

test('Given the page, then each result says live or simulated and what its time includes', () => {
  const page = readFileSync(new URL('../../content/stops/real-time-decoding.mdx', import.meta.url), 'utf8');
  for (const text of ['live', 'simulated data', '27 August 2024', '8 October 2024', '14 January 2025', 'does not include feedback', 'includes the feedback', 'superconducting chips', 'not be ranked']) assert.ok(page.includes(text), text);
});
