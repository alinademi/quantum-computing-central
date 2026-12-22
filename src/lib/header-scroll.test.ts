import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headerScroll, STEP } from './header-scroll.ts';

// Phone header (#582). The header is 100px tall, the page 5000px high, the window 800px (so the page scrolls to y = 4200).
const H = 100, MAX = 4200;
const run = (away: boolean, last: number, ...ys: number[]) => ys.reduce((s, y) => headerScroll(s.away, s.last, y, MAX, H), { away, last });

// Given the header shows, when the reader scrolls down past it, then it goes away; when they scroll up by a step, it comes back.
test('hides on a scroll down past the header and shows on a scroll up', () => {
  assert.deepEqual(run(false, 0, 300), { away: true, last: 300 });
  assert.deepEqual(run(true, 300, 300 - STEP), { away: false, last: 300 - STEP });
  assert.deepEqual(run(true, 300, 100), { away: false, last: 100 });
});

// Given the page is at the top or inside the header's height, then the header always shows, even when the last move was down.
test('always shows near the top', () => {
  assert.deepEqual(run(false, 0, 60), { away: false, last: 60 });
  assert.deepEqual(run(true, 500, H), { away: false, last: H });
  assert.deepEqual(run(true, 500, 0), { away: false, last: 0 });
});

// Given small moves, then nothing changes (no flicker), and slow moves add up until they pass a step.
test('ignores moves smaller than a step, adds slow ones up', () => {
  assert.deepEqual(run(false, 300, 300 + STEP - 1), { away: false, last: 300 });
  assert.deepEqual(run(true, 300, 300 - STEP + 1), { away: true, last: 300 });
  const wobble = Array.from({ length: 20 }, (_, i) => (i % 2 ? 300 : 300 + STEP - 1));
  assert.deepEqual(run(false, 300, ...wobble), { away: false, last: 300 });
  const slow = Array.from({ length: STEP }, (_, i) => 300 + i + 1);
  assert.deepEqual(run(false, 300, ...slow.slice(0, -1)), { away: false, last: 300 });
  assert.deepEqual(run(false, 300, ...slow), { away: true, last: 300 + STEP });
});

// Given an iOS bounce above the top (negative y), then it counts as the top: shown.
test('a bounce above the top counts as the top', () => {
  assert.deepEqual(run(true, 500, -80), { away: false, last: 0 });
  assert.deepEqual(run(false, 0, -80, -30, 0), { away: false, last: 0 });
});

// Given a bounce below the bottom (y past MAX), then it counts as the bottom: no change, going out and coming back.
test('a bounce below the bottom counts as the bottom', () => {
  assert.deepEqual(run(true, MAX, MAX + 60, MAX + 30, MAX), { away: true, last: MAX });
  assert.deepEqual(run(false, MAX, MAX + 60, MAX + 30, MAX), { away: false, last: MAX });
  // A real scroll up from the bottom still shows it.
  assert.deepEqual(run(true, MAX, MAX + 60, MAX - STEP), { away: false, last: MAX - STEP });
});

// Given a page that is shorter than the window plus the header, then it cannot scroll far enough to hide the header.
test('a short page never hides the header', () => {
  assert.deepEqual(headerScroll(false, 0, 500, 60, H), { away: false, last: 60 });
});
