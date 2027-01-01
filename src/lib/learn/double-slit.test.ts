import test from 'node:test';
import assert from 'node:assert/strict';
import { START, WAVES, band, curvePath, first, overlap, report, reports } from './double-slit.ts';

// Independent of the closed form: add up e^(i k d n_x) over all directions n of the outgoing photon, by angle from the
// electrons' way (z) and around it. The weight is that of one incoming polarization (x or y, 1 − (n·e)²), or of both
// together, 1 + cos²θ. The imaginary parts cancel by symmetry.
function bySphere(wave: number, pol?: 'x' | 'y'): number {
  const N = 400, M = 400, kd = (2 * Math.PI) / wave;
  let sum = 0, weight = 0;
  for (let i = 0; i < N; i++) {
    const t = ((i + 0.5) * Math.PI) / N;
    for (let j = 0; j < M; j++) {
      const around = (2 * Math.PI * (j + 0.5)) / M, nx = Math.sin(t) * Math.cos(around), ny = Math.sin(t) * Math.sin(around);
      const w = (pol ? 1 - (pol === 'x' ? nx : ny) ** 2 : 1 + Math.cos(t) ** 2) * Math.sin(t);
      sum += w * Math.cos(kd * nx);
      weight += w;
    }
  }
  return sum / weight;
}
/** The best chance to name the slit from two states that overlap by b. */
const guess = (b: number) => (1 + Math.sqrt(1 - b * b)) / 2;

test('the overlap of the two photon states matches a sum over all directions, for every wavelength', () => {
  for (const wave of WAVES) assert(Math.abs(overlap(wave) - bySphere(wave)) < 1e-4, `${wave}: ${overlap(wave)} ${bySphere(wave)}`);
});
test('the worked values', () => {
  assert.deepEqual([0.1, 0.25, 0.5, 1, 2].map((ratio) => overlap(1 / ratio).toFixed(5)), ['0.94189', '0.67097', '0.07599', '-0.01900', '-0.00475']);
});
test('long waves tell less about which slit than short ones: the numbers behind the words', () => {
  // From 6 slit gaps up, nothing done with the light names the slit better than 77 times in 100.
  for (const wave of WAVES.filter((w) => w >= 6)) assert(guess(overlap(wave)) < 0.77, `${wave}`);
  // Up to 2 slit gaps, for each polarization of the lamp's light, the best guess is right at least 97 times in 100.
  for (const wave of WAVES.filter((w) => w <= 2)) for (const pol of ['x', 'y'] as const) assert(guess(bySphere(wave, pol)) > 0.97, `${wave} ${pol}`);
});
test('the drawn line and the drawn screen have the depth of the overlap', () => {
  const depth = (xs: number[]) => (Math.max(...xs) - Math.min(...xs)) / (Math.max(...xs) + Math.min(...xs));
  for (const wave of WAVES) {
    const g = overlap(wave), line = curvePath(g).slice(1).split(' L').map((p) => (216 - +p.split(' ')[1]) / 96);
    assert(Math.abs(depth(line) - Math.abs(g)) < 0.003, `${wave}`);
    assert(Math.abs(depth(band(g)) - Math.abs(g)) < 0.01, `${wave}`);
    // In the middle of the screen, many electrons if g > 0 and few if g < 0.
    assert.equal(band(g)[36] > 0.5, g > 0);
  }
});
test('the reports: a long wave keeps most of the stripes, a short one does not', () => {
  assert.match(first(), /^Every electron meets one photon of the lamp\. Stripe depth 94%\. Now change/);
  assert.match(report(WAVES[START]), /^Stripe depth 94%\. A long wave tells less about which slit/);
  assert.match(report(6), /^Stripe depth 84%\. A long wave/);
  assert.match(report(4), /^Stripe depth 67%\. This wave tells something about which slit, so part/);
  assert.match(report(3), /^Stripe depth 47%\. This wave/);
  assert.match(report(2), /^Stripe depth 8%\. A short wave tells much more about which slit/);
  assert.match(report(1), /^Stripe depth 2%\. Bright and dark have changed places\./);
  assert.match(report(1.5), /^Stripe depth 14%\. Bright and dark have changed places\./);
  assert.equal(reports().length, WAVES.length + 1);
});
