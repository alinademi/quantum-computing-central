import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './amplitude-estimation.ts';

/** Chance of each integer y: K runs of Q = A(2|0⟩⟨0| − I)A†(I − 2Π) on a real qubit, then a direct Fourier sum. */
function chances(p: number, K: number, sign = 1): number[] {
  const a = [Math.sqrt(1 - p), Math.sqrt(p)], runs: number[][] = [];
  let s = a;
  for (let k = 0; k < K; k++) { runs.push(s); const f = [s[0], -s[1]], o = 2 * (a[0] * f[0] + a[1] * f[1]); s = a.map((x, i) => sign * (o * x - f[i])); }
  return Array.from({ length: K }, (_, y) => [0, 1].reduce((sum, i) => {
    let re = 0, im = 0;
    runs.forEach((r, k) => { const t = 2 * Math.PI * ((k * y) % K) / K; re += r[i] * Math.cos(t) / K; im -= r[i] * Math.sin(t) / K; });
    return sum + re * re + im * im;
  }, 0));
}
const est = (y: number, K: number) => Math.sin(Math.PI * y / K) ** 2;
// sin²(πk/64) for k = 0 to 32, four places, from a separate table; the grids of 8, 16 and 32 are part of it.
const grid64 = '0 0.0024 0.0096 0.0215 0.0381 0.0590 0.0843 0.1135 0.1464 0.1828 0.2222 0.2643 0.3087 0.3549 0.4025 0.4510 0.5 0.5490 0.5975 0.6451 0.6913 0.7357 0.7778 0.8172 0.8536 0.8865 0.9157 0.9410 0.9619 0.9785 0.9904 0.9976 1'.split(' ');
// Chance within 0.1, 0.05 and 0.02 for 3, 4, 5 and 6 phase bits, from a separate program.
const within: Record<string, string> = {
  '0.1': '0.954307 0.909149 0 0.896837 0.646392 0 0.947908 0.888244 0.773147 0.962345 0.906488 0.817173',
  '0.25': '0 0 0 0.688538 0 0 0.857312 0.685178 0 0.926235 0.855513 0.684219',
  '0.8': '0.906542 0 0 0.644539 0 0 0.887062 0.772294 0 0.922254 0.81658 0.496403',
};

test('estimation lab, all 72 settings: chances, labels, rows and texts', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value).join()]),
    [['p', 'True probability', '0.1,0.25,0.5,0.8,0,1'], ['t', 'Phase bits', '3,4,5,6'], ['eps', 'Error tolerance', '0.1,0.05,0.02']]);
  for (const p of ['0', '0.1', '0.25', '0.5', '0.8', '1']) [3, 4, 5, 6].forEach((t, i) => ['0.1', '0.05', '0.02'].forEach((eps, j) => {
    const K = 2 ** t, steps = lab.run({ p, t: String(t), eps }), s = steps[0], d = s.distribution!;
    assert.equal(steps.length, 1); assert.equal(d.p.length, K);
    chances(+p, K).forEach((q, y) => assert.ok(Math.abs(d.p[y] - q) < 1e-10, p + ' ' + K + ' ' + y));
    assert.deepEqual(d.labels, Array.from({ length: K }, (_, y) => { const e = grid64[Math.min(y, K - y) * 64 / K]; return y + ' → ' + (e.includes('.') && e !== '0.5' ? '≈ ' : '') + e; }));
    const ok = within[p]?.split(' ')[3 * i + j] ?? '1';
    assert.deepEqual(s.rows, [{ label: 'Actual probability', value: p }, { label: 'Chance within tolerance', value: (ok.includes('.') ? '≈ ' : '') + ok }, { label: 'Controlled Grover applications', value: String(K - 1) }]);
    assert.equal(s.title, 'Decode each phase sample');
    assert.equal(s.note, 'Labels show the phase bin and probability estimate. The estimate is random.');
  }));
  assert.equal(lab.run({ p: '0.1', t: '3' })[0].rows![1].value, '≈ 0.954307');
  for (const v of [{ p: '0.3', t: '3' }, { p: '0.1', t: '7' }, { p: '0.1', t: '3', eps: '0.5' }]) assert.throws(() => lab.run(v), /^Error: invalid amplitude-estimation setting$/);
});

test('numbers in the lesson: p = 0.1 with 8 and 64 grid values', () => {
  const eight = chances(0.1, 8), many = chances(0.1, 64), best = many.indexOf(Math.max(...many));
  assert.ok(Math.abs(eight[1] + eight[7] - 0.9091) < 1e-4);
  assert.ok(Math.abs(est(1, 8) - 0.1464) < 1e-4);
  assert.ok(best === 7 || best === 57); assert.ok(Math.abs(est(best, 64) - 0.1135) < 1e-4);
  assert.ok(Math.abs(Math.asin(Math.sqrt(0.1)) * 180 / Math.PI - 18.43) < 0.01);
});

test('error bound of the lesson for k = 1 to 5, end points, and −Q estimates 1 − p', () => {
  const ps = [0, 1e-6, 0.003, 0.1, 0.25, 0.3, 0.5, 0.77, 0.999, 1];
  for (const p of ps) for (const K of [2, 4, 8, 16, 32, 64]) {
    const odds = chances(p, K);
    for (const k of [1, 2, 3, 4, 5]) {
      const bound = 2 * Math.PI * k * Math.sqrt(p * (1 - p)) / K + (k * Math.PI / K) ** 2;
      const good = odds.reduce((s, q, y) => s + (Math.abs(est(y, K) - p) <= bound + 1e-9 ? q : 0), 0);
      assert.ok(good > (k === 1 ? 8 / Math.PI ** 2 : 1 - 1 / (2 * k - 1)) - 1e-12, [p, K, k, good].join(' '));
    }
    if (p === 0 || p === 1) assert.ok(Math.abs(odds[p * K / 2] - 1) < 1e-12);
    chances(1 - p, K).forEach((q, y) => assert.ok(Math.abs(q - chances(p, K, -1)[y]) < 1e-9));
  }
  for (const eps of [1 / 3, 0.1, 0.01, 1e-4]) { const M = Math.ceil(4 / eps); assert.ok(Math.PI / M + (Math.PI / M) ** 2 <= eps); }
});

test('estimation guess: only 0.5 is on every grid', () => {
  const sure = (p: number) => [8, 16, 32, 64].every(K => chances(p, K).every((q, y) => q < 1e-12 || Math.abs(est(y, K) - p) < 1e-12));
  assert.deepEqual([0.25, 0.5, 0.8].map(sure), [false, true, false]);
  assert.deepEqual(guess, { question: 'For which of these true probabilities is every run exactly right, with 3, 4, 5 or 6 phase bits?', choices: ['0.25', '0.5', '0.8'], answer: 1,
    why: 'Choose True probability 0.5. The angle θ is then 45°, and the only possible integers are M/4 and 3M/4. Both stand for 0.5. For 0.25 and 0.8 the angle lies between two grid values, so no integer gives exactly p.' });
});
