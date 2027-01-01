import test from 'node:test';
import assert from 'node:assert/strict';
import { BATCH, KINDS, MOST, NONE, SLIT_P, TIGHTER, WIDTH, WIDTH_P, WIDTH_X, misses, report, reports, send } from './epr.ts';

test('the two widths and their product are the published ones', () => {
  assert.deepEqual([WIDTH_X, WIDTH_P], [0.027, 3.7]); // Howell et al. 2004, page 3
  assert(Math.abs((WIDTH_X * WIDTH_P) ** 2 - 0.01) < 1e-4); // their product of variances, 0.01 ħ²
  assert.equal(TIGHTER, 5); // 0.5 / 0.0999
});
test('a wave packet 0.027 mm wide has a momentum spread of 18.5 ħ per mm', () => {
  // Independent: Fourier transform by sums of a Gaussian |ψ(x)|² of standard deviation 0.027, p in ħ per mm.
  const dx = 0.001, xs = Array.from({ length: 401 }, (_, i) => (i - 200) * dx);
  const psi = xs.map((x) => Math.exp(-(x * x) / (4 * WIDTH_X * WIDTH_X)));
  let norm = 0, second = 0;
  for (let p = -150; p <= 150; p += 0.25) {
    const re = psi.reduce((t, a, i) => t + a * Math.cos(p * xs[i]), 0), w = re * re; // ψ is even, so the sine part is 0
    norm += w; second += w * p * p;
  }
  assert(Math.abs(Math.sqrt(second / norm) - SLIT_P) < 0.05);
  assert.equal(SLIT_P, 18.5);
});
test('the drawn misses have these widths, and a picture keeps its marks when more are sent', () => {
  for (const kind of KINDS) {
    const many = misses(kind, 40000), mean = many.reduce((a, b) => a + b, 0) / many.length;
    const sd = Math.sqrt(many.reduce((a, b) => a + (b - mean) ** 2, 0) / many.length);
    assert(Math.abs(sd / WIDTH[kind] - 1) < 0.02 && Math.abs(mean / WIDTH[kind]) < 0.02, `${kind} ${sd} ${mean}`);
    assert.deepEqual(misses(kind, 40), misses(kind, 100).slice(0, 40));
  }
});
test('20 pairs a press, up to 100', () => {
  let sent = NONE;
  for (let i = 0; i < 8; i++) sent = send(sent, 'x');
  assert.deepEqual(sent, { x: MOST, p: 0, slit: 0 });
  assert.equal(send(NONE, 'slit').slit, BATCH);
});
test('the reader hears nothing of the finding before sending, and each sentence fits what was sent', () => {
  for (const x of [0, BATCH]) for (const p of [0, BATCH]) for (const slit of [0, BATCH]) {
    const r = report({ x, p, slit }), say = `${x} ${p} ${slit}: ${r}`;
    assert.equal(/No pair sent yet/.test(r), !x && !p && !slit, say);
    assert.equal(/Either question/.test(r), x > 0 && p > 0 && !slit, say);
    assert.equal(/^A slit found/.test(r), slit > 0 && !p, say);
    assert.equal(/No pair gave you both/.test(r), slit > 0 && p > 0, say);
    assert.equal(/0\.027 mm/.test(r), x > 0 && !p && !slit, say);
    assert.equal(/18\.5/.test(r), slit > 0, say);
    assert.equal(/3\.7/.test(r), p > 0 && (slit > 0 || !x), say);
    assert.equal(/5 times/.test(r), x > 0 && p > 0 && !slit, say);
  }
  assert.equal(new Set(reports()).size, 6);
});
