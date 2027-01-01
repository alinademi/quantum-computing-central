import test from 'node:test';
import assert from 'node:assert/strict';
import { MOST, SIZES, START, figures, hole, nearest, places, reached, report, reports, see, spots } from './universal.ts';

// The tilted step, worked out by hand: cos(θ/2) = cos²(π/8) = 1/2 + 1/(2√2).
const tilted = (2 * Math.acos(0.5 + Math.SQRT2 / 4) * 180) / Math.PI;
const off = (a: number, b: number) => Math.min((a - b + 720) % 360, (b - a + 720) % 360);
// Independent of the model: walk the hand one step at a time.
const walk = (step: number, n: number) => { const all = [0]; for (let at = 0, k = 0; k < n; k++) all.push(at = (at + step) % 360); return all; };
const firstNear = (step: number, mark: number, tol: number) => { for (let k = 0; k < 2000; k++) if (off((k * step) % 360, mark) <= tol) return k; return -1; };

test('the two step sizes are 45° and about 62.8°', () => {
  assert.equal(SIZES[0], 45);
  assert(Math.abs(SIZES[1] - tilted) < 1e-9);
  assert(Math.abs(SIZES[1] - 62.79943) < 1e-5);
});
test('the worked values: first step near 180°, 90° and 17°, and the biggest hole', () => {
  assert.deepEqual([firstNear(SIZES[1], 180, 1), firstNear(SIZES[1], 90, 1), firstNear(SIZES[1], 17, 1), firstNear(SIZES[1], 17, 0.1)], [43, 139, 6, 499]);
  for (const [n, width] of [[8, 62.8], [17, 29.21], [57, 12.41], [100, 4.39]]) assert(Math.abs(hole(1, n).width - width) < 0.01, `${n}`);
});
test('every setting: places, nearest dot and biggest hole match a walk step by step', () => {
  for (const size of [0, 1]) for (let n = 0; n <= MOST; n++) {
    const all = walk(SIZES[size], n), differ: number[] = [];
    for (const a of all) if (!differ.some((b) => off(a, b) < 1e-6)) differ.push(a);
    assert.equal(places(size, n), differ.length, `${size} ${n}`);
    spots(size, n).forEach((a, i) => assert(off(a, all[i]) < 1e-9));
    assert(Math.abs(nearest(size, n).miss - Math.min(...all.map((a) => off(a, 100)))) < 1e-9);
    // No dot lies inside the hole, and no two neighbours are further apart.
    const { from, width } = hole(size, n);
    assert(differ.every((a) => { const d = (a - from + 360) % 360; return d < 1e-6 || d > width - 1e-6 || d > 360 - 1e-6; }), `${size} ${n}`);
    for (const a of differ) assert(Math.min(...differ.map((b) => (b - a + 360) % 360 || 360), 360) <= width + 1e-6, `${size} ${n}`);
  }
});
test('45° never gets nearer than 10° to the mark; 62.8° gets there first at step 36', () => {
  for (let n = 0; n <= MOST; n++) assert.equal(reached(0, n), false);
  assert(Math.abs(nearest(0, MOST).miss - 10) < 1e-9);
  assert.equal(firstNear(SIZES[1], 100, 1), 36);
  assert.equal(reached(1, 35), false);
  assert.equal(reached(1, 36), true);
});
test('the printed miss never reads 1° or less when the mark is not reached', () => {
  for (let n = 1; n <= MOST; n++) for (const size of [0, 1]) assert.equal(+nearest(size, n).miss.toFixed(1) <= 1, reached(size, n), `${size} ${n}`);
});
test('the rule shows only after both: 45° came home and a dot reached the mark', () => {
  const none = { home: false, hit: false };
  for (const size of [0, 1]) for (let n = 0; n <= MOST; n++) for (const home of [false, true]) for (const hit of [false, true]) {
    const seen = see({ home, hit }, size, n), words = report(size, n, seen);
    assert.equal(seen.home, home || (size === 0 && n >= 8));
    assert.equal(seen.hit, hit || reached(size, n));
    if (!n) { assert.equal(words, START); continue; }
    assert.equal(/never comes back to 0°/.test(words), size === 0 ? n >= 8 && seen.hit : reached(1, n) && seen.home, `${size} ${n} ${home} ${hit}`);
    assert.equal(/^Reached|You reached the mark/.test(words), size === 1 && reached(1, n));
    assert.equal(/You are back at 0°/.test(words), size === 0 && n >= 8 && !seen.hit);
    assert.equal(/Not there yet/.test(words), size === 1 && !reached(1, n));
    assert.equal(/Keep going/.test(words), size === 0 && n < 8);
  }
  assert.doesNotMatch(START, /back|near as you like/);
  assert.match(report(1, 36, see(none, 1, 36)), /Can 45° do it too\?$/);
});
test('the figures under the picture', () => {
  assert.deepEqual(figures(0, 12), ['8', '10°', '45°']);
  assert.deepEqual(figures(1, 8), ['9', '20.4°', '62.8°']);
  assert.deepEqual(figures(1, 0), ['1', '100°', '360°']);
});
test('the room list holds every kind of report', () => {
  for (const kind of [/^No steps yet/, /Keep going/, /back at 0°/, /Not there yet/, /do it too/, /never comes back to 0°/]) assert(reports().some((r) => kind.test(r)), String(kind));
});
