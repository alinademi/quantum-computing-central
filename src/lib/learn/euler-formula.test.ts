import test from 'node:test';
import assert from 'node:assert/strict';
import { NEAR, STEPS, TURNS, angleName, miss, report, reports, theta, turned, walk } from './euler-formula.ts';

const turns = Array.from({ length: 2 * TURNS + 1 }, (_, i) => i - TURNS);
// Independent: the polar form. 1 + iθ/n has size √(1 + θ²/n²) and angle atan(θ/n), so k steps have size to the k and angle times k.
const polar = (t: number, n: number, k: number) => {
  const r = (1 + (t / n) ** 2) ** (k / 2), a = k * Math.atan(t / n);
  return [r * Math.cos(a), r * Math.sin(a)];
};

test('every corner of every walk is (1 + iθ/n)^k, and each step is at a right angle to the arrow', () => {
  for (const turn of turns) for (const n of STEPS) {
    const path = walk(turn, n);
    assert.equal(path.length, n + 1);
    path.forEach(([x, y], k) => {
      const [u, v] = polar(theta(turn), n, k);
      assert(Math.hypot(x - u, y - v) < 1e-9 * Math.max(1, Math.hypot(u, v)), `${turn} ${n} ${k}`);
      if (k < n) assert(Math.abs(x * (path[k + 1][0] - x) + y * (path[k + 1][1] - y)) < 1e-9 * (x * x + y * y), 'right angle');
    });
    assert(Math.abs(turned(turn, n, n) - (n * Math.atan(theta(turn) / n) * 180) / Math.PI) < 1e-9);
  }
});
test('the worked values at θ = π and θ = 1', () => {
  const end = (n: number) => walk(4, n)[n], size = (n: number) => Math.hypot(...end(n));
  assert(Math.abs(size(1) - 3.29691) < 5e-6 && Math.abs(size(10) - 1.60099) < 5e-6 && Math.abs(size(500) - 1.0099) < 5e-4);
  assert(Math.abs(end(2)[0] + 1.4674) < 5e-5 && Math.abs(end(2)[1] - Math.PI) < 1e-12);
  assert(Math.abs(end(100)[0] + 1.05056) < 5e-5 && Math.abs(end(100)[1] - 0.00109) < 5e-5);
  assert(Math.abs(polar(1, 100, 100)[0] - 0.54304) < 5e-6 && Math.abs(polar(1, 100, 100)[1] - 0.84567) < 5e-6);
});
test('the miss goes to 0 as the steps get smaller, for every θ', () => {
  for (const turn of turns) {
    const t = theta(turn);
    // A bound worked out apart: |(1 + iθ/n)^n − e^(iθ)| ≤ (1 + θ²/n²)^(n/2) − 1 + n(θ/n)³/3.
    for (const n of [500, 5000, 50000]) assert(miss(turn, n) <= (1 + (t / n) ** 2) ** (n / 2) - 1 + Math.abs(t) ** 3 / (3 * n * n) + 1e-9, `${turn} ${n}`);
  }
});
test('each sentence shows only at its own condition, at every setting and step', () => {
  const longest = Math.max(...reports().map((r) => r.length));
  for (const turn of turns) for (const n of STEPS) {
    const before = { turn, n: n === 500 ? 200 : 500, miss: 9.99 };
    for (let k = 0; k <= n; k++) for (const last of [null, before, { turn: turn + 1, n: 3, miss: 1 }, { turn, n, miss: 1 }]) {
      const said = report(turn, n, k, last);
      const [u, v] = polar(theta(turn), n, n), off = Math.hypot(u - Math.cos(theta(turn)), v - Math.sin(theta(turn)));
      assert.equal(/as close to e\^\(iθ\) as you like/.test(said), turn !== 0 && k === n && off < NEAR, said);
      assert.equal(/Try more steps/.test(said), turn !== 0 && k === n && off >= NEAR, said);
      assert.equal(/Miss: /.test(said), turn !== 0 && k === n, said);
      assert.equal(/With .* it was/.test(said), turn !== 0 && k === n && last === before, said);
      assert.equal(/you stay at 1/i.test(said), turn === 0, said);
      assert(said.length <= longest, `${said.length} ${said}`);
      if (k > 1 && k < n - 1) k = n - 2;
    }
  }
});
test('the first words name the steps and give no end away', () => {
  assert.equal(report(4, 3, 0), 'θ = 180°: 3 steps, each 1.05 times your arrow’s length, at a right angle to it.');
  assert.doesNotMatch(report(4, 3, 0), /circle|close|e\^|miss/i);
  assert.match(report(4, 100, 100, { turn: 4, n: 3, miss: miss(4, 3) }), /Miss: 0\.05\. With 3 steps it was 2\.37\./);
});
test('the angle names', () => {
  assert.deepEqual([-8, -6, -4, -1, 0, 1, 2, 3, 4, 5, 8].map(angleName), ['−2π', '−3π/2', '−π', '−π/4', '0', 'π/4', 'π/2', '3π/4', 'π', '5π/4', '2π']);
});
test('"as close as you like" waits for a miss below 0.1', () => assert.equal(NEAR, 0.1));
