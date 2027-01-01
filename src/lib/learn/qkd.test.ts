import test from 'node:test';
import assert from 'node:assert/strict';
import { KM, SIGMA, WINDOW, best, bits, first, kept, line, report, shape } from './qkd.ts';
import { link } from '../sims/qkd.ts';
import { rng } from '../quantum.ts';

const lengths = Array.from({ length: (KM.max - KM.min) / KM.step + 1 }, (_, i) => KM.min + i * KM.step);
const widths = Array.from({ length: WINDOW.max }, (_, i) => i + 1);

test('the share kept: known values, and a count of drawn arrival times', () => {
  for (const [w, f] of [[0.25, 0.444], [0.5, 0.761], [1, 0.981]]) assert(Math.abs(kept(w) - f) < 5e-4, `${w}`);
  const random = rng(2), n = 60000;
  let inside = 0;
  for (let i = 0; i < n; i++) if (Math.abs(SIGMA * Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random())) < 0.25) inside++;
  assert(Math.abs(inside / n - kept(0.5)) < 0.01);
});
test('at 1 ns, all photons kept would give the lesson\'s single-photon line', () => {
  for (const km of lengths) {
    // The lesson's model with the background of 1 ns; our window keeps 98.1% of the photons.
    const lesson = link('single', km, 0), ours = line(km, 10);
    assert(ours.key <= lesson.key + 1e-15 && ours.error >= lesson.error - 1e-12);
    if (km <= 150) assert(ours.key / lesson.key > 0.96, `${km}`);
  }
});
test('the best window: from one side the key only rises, on the other it only falls; it gets no wider with length', () => {
  assert.deepEqual([100, 150, 170, 180, 190].map(best), [12, 8, 5, 3, 0]);
  let last: number = WINDOW.max;
  for (const km of lengths) {
    const b = best(km), key = widths.map((w) => line(km, w).key);
    if (!b) { assert(key.every((k) => k === 0)); continue; }
    key.forEach((k, i) => { if (i + 1 < b && i) assert(k >= key[i - 1]); if (i + 1 > b) assert(k <= key[i - 1]); });
    assert(b <= last); last = b;
  }
});
test('the words are true at every setting', () => {
  assert.match(first(), /^Real photons come close to time 0/);
  for (const km of lengths) for (const w of widths) for (const found of [new Map<number, number>(), new Map([[100, 12], [170, 5]])]) {
    const words = report(km, w, found), top = Math.max(...widths.map((v) => line(km, v).key)), key = line(km, w).key;
    assert.equal(/no key/.test(words), key === 0);
    assert.equal(/no window gives one/.test(words), top === 0);
    assert.equal(/the most at|This is the best window/.test(words), top > 0 && key === top, `${km} ${w}`);
    assert.equal(/needs a narrower one/.test(words), top > 0 && key === top && found.size > 1);
    if (key) assert(words.includes(bits(key)));
  }
  // 130 and 140 km share one best window: nothing to compare yet.
  assert.doesNotMatch(report(140, 9, new Map([[130, 9], [140, 9]])), /needs a narrower one/);
  assert.match(report(180, 40, new Map()), /no key\. Try a narrower window\.$/);
  for (let km = KM.min; km <= KM.max; km += KM.step) for (let w = WINDOW.min; w <= WINDOW.max; w++) if (/Try a narrower window/.test(report(km, w, new Map()))) assert(w > best(km) && best(km) > 0, `${km} ${w}`);
});
test('the picture: the floor is the false share at the peak, and rises with the fiber', () => {
  const floors = lengths.map((km) => shape(km).floor);
  floors.forEach((f, i) => { if (i) assert(f > floors[i - 1]); });
  assert(floors[0] < 0.01 && floors.at(-1)! > 0.1);
});
