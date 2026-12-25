import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './quantum-counting.ts';

/** Chance of each integer y, from K runs of "flip, then 2·mean − a" on all N items and a direct Fourier sum. */
function chances(N: number, M: number, K: number): number[] {
  let a = Array<number>(N).fill(1 / Math.sqrt(N));
  const runs = Array.from({ length: K }, () => { const now = a, f = a.map((x, i) => i < M ? -x : x), m = f.reduce((s, x) => s + x, 0) / N; a = f.map(x => 2 * m - x); return now; });
  return Array.from({ length: K }, (_, y) => {
    let p = 0;
    for (let i = 0; i < N; i++) {
      let re = 0, im = 0;
      runs.forEach((r, k) => { const t = 2 * Math.PI * ((k * y) % K) / K; re += r[i] * Math.cos(t) / K; im -= r[i] * Math.sin(t) / K; });
      p += re * re + im * im;
    }
    return p;
  });
}
// 16·sin²(πk/K) worked out by hand rules for K = 32 and k = 0 to 16; the grids of 8 and 16 are part of it.
const grid32 = ['0', '≈ 0.154', '≈ 0.609', '≈ 1.348', '≈ 2.343', '≈ 3.555', '≈ 4.939', '≈ 6.439', '8', '≈ 9.561', '≈ 11.061', '≈ 12.445', '≈ 13.657', '≈ 14.652', '≈ 15.391', '≈ 15.846', '16'];

test('counting lab, all 18 settings: chances, labels, rows and texts', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value).join()]),
    [['M', 'Marked items out of 16', '1,2,4,7,0,16'], ['t', 'Phase bits', '3,4,5']]);
  for (const M of [0, 1, 2, 4, 7, 16]) for (const t of [3, 4, 5]) {
    const K = 2 ** t, steps = lab.run({ M: String(M), t: String(t) }), s = steps[0], d = s.distribution!, want = chances(16, M, K);
    assert.equal(steps.length, 1); assert.equal(d.p.length, K);
    want.forEach((p, y) => assert.ok(Math.abs(d.p[y] - p) < 1e-10, M + ' ' + K + ' ' + y));
    assert.deepEqual(d.labels, Array.from({ length: K }, (_, y) => y + ' → ' + grid32[Math.min(y, K - y) * 32 / K]));
    assert.deepEqual(s.rows, [{ label: 'Actual count', value: String(M) }, { label: 'Phase bins', value: String(K) }, { label: 'Controlled Grover applications', value: String(K - 1) }]);
    assert.equal(s.title, 'Phase-estimation outputs');
    assert.equal(s.note, 'Either eigenphase sign gives the same decoded count. Each label is y → estimated M.');
  }
  for (const v of [{ M: '3', t: '3' }, { M: '1', t: '6' }]) assert.throws(() => lab.run(v), /^Error: invalid counting setting$/);
});

test('numbers in the lesson: one marked item, 16 grid values', () => {
  const p = chances(16, 1, 16), best = p.indexOf(Math.max(...p));
  assert.ok(best === 1 || best === 15);
  assert.ok(Math.abs(p[1] + p[15] - 0.7705) < 1e-4);
  assert.ok(Math.abs(Math.asin(1 / 4) / Math.PI - 0.0804) < 1e-4);
});

test('error bound of the lesson, for every M of several list sizes and grids', () => {
  for (const N of [2, 5, 7, 16, 33]) for (let M = 0; M <= N; M++) for (const K of [2, 4, 8, 16, 32, 64]) {
    const bound = 2 * Math.PI * Math.sqrt(M * (N - M)) / K + Math.PI ** 2 * N / K ** 2;
    const good = chances(N, M, K).reduce((s, p, y) => s + (Math.abs(N * Math.sin(Math.PI * y / K) ** 2 - M) <= bound + 1e-9 ? p : 0), 0);
    assert.ok(good >= 8 / Math.PI ** 2, N + ' ' + M + ' ' + K);
  }
});

test('counting guess: the grid of 16 has no point for 4', () => {
  const p = chances(16, 4, 16), order = p.map((x, y) => [x, y]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]).sort((a, b) => a - b);
  assert.deepEqual(order, [3, 13]);
  assert.deepEqual(guess, { question: '4 of the 16 items are marked, and there are 4 phase bits. Which estimate of the count is most likely?', choices: ['About 2.3', '4', 'About 4.9'], answer: 2,
    why: 'Choose Marked items out of 16: 4 and Phase bits 4. The phases are 1/6 and 5/6 of a turn. On a grid of 16 the nearest integers are 3 and 13, and both stand for about 4.939. No integer on this grid stands for 4.' });
});
