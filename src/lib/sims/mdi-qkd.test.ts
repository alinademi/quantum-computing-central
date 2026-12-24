import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { announce, key, rounds, flips, mathLab, guess, STATES, NAMED, type Station } from './mdi-qkd.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { tensor, inner, abs2, c, type State } from '../quantum.ts';

const near = (got: number, want: number, what: string) => assert.ok(Math.abs(got - want) < 1e-9, `${what}: ${got} against ${want}`);
const STATIONS: Station[] = ['honest', 'read01', 'readAny', 'guess'];
const entropy = (p: number) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);

test('Given an honest station, then half of all rounds are announced and no bit is wrong', () => {
  for (const basis of [0, 1]) { const r = rounds('honest', 0, basis); near(r.announced, 0.5, 'announced'); near(r.error, 0, 'error'); }
});

test('Given an honest station, then what it says tells nothing about Alice', () => {
  for (const basis of [0, 1]) for (const said of [0, 1]) for (const x of [0, 1]) {
    near((announce('honest', STATES[basis][x], STATES[basis][0])[said] + announce('honest', STATES[basis][x], STATES[basis][1])[said]) / 2, 0.25, `${basis}${said}${x}`);
  }
});

test('Given any of the stations, then rounds are announced as often as usual', () => {
  for (const station of STATIONS) for (const share of [0, 0.2, 0.7, 1]) for (const basis of [0, 1]) near(rounds(station, share, basis).announced, 0.5, `${station} ${share} ${basis}`);
});

test('Given the three other stations, then the errors are the ones worked out by hand', () => {
  for (const f of [0, 0.2, 0.45, 1]) {
    near(key('read01', f).eZ, 0, 'read01 Z'); near(key('read01', f).eX, f / 2, 'read01 X');
    near(key('readAny', f).eZ, f / 4, 'readAny Z'); near(key('readAny', f).eX, f / 4, 'readAny X');
    near(key('guess', f).eZ, f / 2, 'guess Z'); near(key('guess', f).eX, f / 2, 'guess X');
  }
  near(key('read01', 0.2).bits, 1 - entropy(0.1), 'key at 20%');
});

test('Given the key rule, then it ends where twice the entropy of the error is one', () => {
  let low = 0, high = 0.5;
  for (let i = 0; i < 60; i++) { const mid = (low + high) / 2; if (2 * entropy(mid) < 1) low = mid; else high = mid; }
  near(Math.round(low * 1000) / 1000, 0.11, 'where the key ends');
  assert.ok(key('readAny', 4 * low - 0.001).bits > 0 && key('readAny', 4 * low + 0.001).bits === 0);
  assert.ok(key('guess', 2 * low - 0.001).bits > 0 && key('guess', 2 * low + 0.001).bits === 0);
  assert.ok(key('read01', 0.999).bits > 0);
  assert.equal(key('read01', 1).bits, 0);
});

test('Given pairs kept at home, then measuring them after the station gives the same numbers as preparing first', () => {
  // Alice keeps A and sends a, Bob keeps B and sends b, each pair in (00 + 11)/sqrt 2. Order: A, a, B, b.
  const pair: State = [c(Math.SQRT1_2), c(0), c(0), c(Math.SQRT1_2)], four = tensor(pair, pair);
  for (const basis of [0, 1]) for (const said of [0, 1]) for (const x of [0, 1]) for (const y of [0, 1]) {
    // First the station: project a and b. Then Alice and Bob measure what is left in A and B.
    const left: State = [0, 1, 2, 3].map((ab) => {
      let sum = c(0);
      for (let sent = 0; sent < 4; sent++) {
        const A = ab >> 1, B = ab & 1, a = sent >> 1, b = sent & 1, amp = four[8 * A + 4 * a + 2 * B + b];
        sum = c(sum.re + NAMED[said][sent].re * amp.re, sum.im + NAMED[said][sent].re * amp.im);
      }
      return sum;
    });
    const joint = abs2(inner(tensor(STATES[basis][x], STATES[basis][y]), left));
    near(joint, announce('honest', STATES[basis][x], STATES[basis][y])[said] / 4, `${basis}${said}${x}${y}`);
  }
});

test('Bob flips except after Psi+ in a +/- round', () => {
  assert.deepEqual([[0, 0], [0, 1], [1, 0], [1, 1]].map(([basis, said]) => flips(basis, said)), [true, true, false, true]);
});

test('the lab and the guess', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['50%', '0%', '0%', '1.000']);
  assert.deepEqual(rows({ station: 'read01', share: '20' }), ['50%', '0%', '10%', '0.531']);
  assert.deepEqual(rows({ station: 'read01' }), ['50%', '0%', '50%', 'none promised']);
  for (const share of ['-1', '101', 'all']) assert.throws(() => rows({ share }), InputError);
  assert.equal(guess.choices[guess.answer], 'Yes, but only in the +/− rounds');
});

test('Given the page, then what must still be trusted is said', () => {
  const page = readFileSync(new URL('../../content/stops/mdi-qkd.mdx', import.meta.url), 'utf8');
  for (const text of ['still be trusted', 'two of the four', 'proof of principle', '81.57 km', '404 km', 'three months', 'runs of unlimited length']) assert.ok(page.includes(text), text);
});
