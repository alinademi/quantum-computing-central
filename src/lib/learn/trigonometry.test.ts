import test from 'node:test';
import assert from 'node:assert/strict';
import { SIZES, WALK, degrees, path, report, spot } from './trigonometry.ts';

const walk = Array.from({ length: WALK.max + 1 }, (_, i) => i);

test('the straight line is as long as the walk along the circle, on every size', () => {
  SIZES.forEach((_, size) => {
    for (const t of walk) {
      // Independent: add up 2000 short straight steps along the circle.
      let sum = 0, last = spot(size, 0);
      for (let i = 1; i <= 2000; i++) { const p = spot(size, (t * i) / 2000); sum += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; }
      assert(Math.abs(sum - path(size, t)) < 1e-3, `${size} ${t}`);
    }
  });
});
test('the same count is the same angle on every size', () => {
  for (const t of walk) for (const [size, { r }] of SIZES.entries()) {
    const [x, y] = spot(size, t), turn = (Math.atan2(y, x) * 180) / Math.PI;
    assert(Math.abs(Math.hypot(x, y) - r) < 1e-9);
    const off = ((degrees(t) - turn) % 360 + 360) % 360;
    assert(Math.min(off, 360 - off) < 1e-9, `${size} ${t}`);
  }
});
test('worked values', () => {
  assert.equal(degrees(10).toFixed(5), '57.29578');
  assert(degrees(31) < 180 && degrees(32) > 180);
  assert(degrees(62) < 360 && degrees(63) > 360, 'the last stop is the first one past the start');
});
test('the words', () => {
  assert.match(report(0), /^You stand at the start/);
  assert.match(report(10), /^You walked 1 radius length: the angle is 1 radian, about 57\.3°/);
  assert.match(report(25), /^You walked 2\.5 radius lengths: the angle is 2\.5 radians, about 143\.2°\.$/);
  assert.match(report(63), /about 361\.0°\. Just past the start\. All the way round is 2π, about 6\.28/);
  assert.match(report(20, true), /The count did not\.$/);
  for (const t of walk) assert.equal(/2π/.test(report(t)), t === 63);
});
test('"just short", "almost" and "just past" stand exactly at the stops where that is true', () => {
  for (let t = 1; t <= 63; t++) {
    assert.equal(/Just short of half a turn/.test(report(t)), t / 10 < Math.PI && Math.PI < (t + 1) / 10, `${t}`);
    assert.equal(/Almost round/.test(report(t)), t / 10 < 2 * Math.PI && 2 * Math.PI < (t + 1) / 10, `${t}`);
    assert.equal(/Just past the start/.test(report(t)), (t - 1) / 10 < 2 * Math.PI && 2 * Math.PI < t / 10, `${t}`);
  }
});
