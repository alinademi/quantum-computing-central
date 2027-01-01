import test from 'node:test';
import assert from 'node:assert/strict';
import { BEST, MESSAGES, PLAIN, START, STEP, chance, report, show, stats, words } from './qubit.ts';
import { abs2, apply1, fromBloch, H, type State } from '../quantum.ts';

// Independent: the state is at polar angle a, φ = 0; the first bit is read in the standard basis, the second after H (which turns |+⟩, |−⟩ into |0⟩, |1⟩).
const probs = (a: number, question: 0 | 1): [number, number] => {
  let s: State = fromBloch((a * Math.PI) / 180, 0);
  if (question === 1) s = apply1(s, H, 0);
  return [abs2(s[0]), abs2(s[1])];
};
const dial = Array.from({ length: 360 / STEP }, (_, i) => i * STEP);

test('each chance matches the gates, at every place on the dial', () => {
  for (const a of dial) for (let m = 0; m < 4; m++) for (const q of [0, 1] as const) {
    const bit = +MESSAGES[m][q];
    assert(Math.abs(chance(m, q, a) - probs(a, q)[bit]) < 1e-12, `${a} ${m} ${q}`);
  }
});
test('the worked placings', () => {
  const one = (a: number[]) => stats(a).one.toFixed(6);
  assert.equal(one([45, 315, 135, 225]), '0.853553');
  assert.equal(one([0, 0, 180, 180]), '0.750000');
  assert.equal(one([0, 90, 270, 180]), '0.500000');
  assert.equal(one([30, 330, 150, 210]), '0.841506');
  assert(Math.abs(BEST - Math.cos(Math.PI / 8) ** 2) < 1e-12);
});
test('no placing on the dial beats the best, and only one reaches it', () => {
  const each = MESSAGES.map((_, m) => dial.map((a) => (chance(m, 0, a) + chance(m, 1, a)) / 2));
  let top = 0, at = 0, near = 0, wrong = 0;
  for (const p of each[0]) for (const q of each[1]) for (const r of each[2]) for (const s of each[3]) {
    const one = (p + q + r + s) / 4;
    top = Math.max(top, one);
    if (one > BEST - 1e-9) at++;
    // The sentence says so exactly when it is so.
    const said = words({ one, worst: 0 });
    if (said.includes('nothing here does better') !== one > Math.cos(Math.PI / 8) ** 2 - 1e-9 || said.includes('only matches one plain bit') !== Math.abs(one - 0.75) < 1e-9) wrong++;
    // Nothing shows as 75% without being exactly 75%.
    if (show(one) === '75%' && Math.abs(one - PLAIN) > 1e-9) near++;
  }
  assert(Math.abs(top - BEST) < 1e-12);
  assert.equal(at, 1);
  assert.equal(near, 0);
  assert.equal(wrong, 0);
});
test('one plain bit, by every way of sending and guessing it, gets 75% at most', () => {
  let top = 0;
  // send: one bit for each of 4 messages; guess: what to answer for each question and each bit received.
  for (let send = 0; send < 16; send++) for (let guess = 0; guess < 16; guess++) {
    let right = 0;
    for (let m = 0; m < 4; m++) for (const q of [0, 1]) right += +(((guess >> (2 * q + ((send >> m) & 1))) & 1) === +MESSAGES[m][q]);
    top = Math.max(top, right / 8);
  }
  assert.equal(top, PLAIN);
});
test('after one reading the other is a coin flip, whatever was sent', () => {
  // The first reading leaves the qubit at |0⟩ or |1⟩; the other reading of either is 50/50.
  for (const a of [0, 180]) assert(probs(a, 1).every((p) => Math.abs(p - 0.5) < 1e-12));
});
test('the reports', () => {
  assert.match(report(START), /^Right 50% of the time on average, 0% at the weakest\. A plain bit can get 75%\. Pick a message/);
  assert.match(report([0, 0, 180, 180]), /^Right 75% of the time on average, 50% at the weakest\. That only matches one plain bit/);
  assert.match(report([30, 330, 150, 210]), /^Right 84\.2% .*Can you go higher\?/);
  assert.match(report([45, 315, 135, 225]), /^Right 85\.4% of the time on average, 85\.4% at the weakest\. .*nothing here does better\. Still not two bits/);
});
