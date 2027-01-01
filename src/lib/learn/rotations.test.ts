import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX, STEP, chances, report, reports } from './rotations.ts';
import { RZ, c, matVec, type State } from '../quantum.ts';

// Independent of the model: the two waves as vectors, turned by the RZ matrix, then added and subtracted.
const h = Math.SQRT1_2;
const SPINS: State[] = [[c(1), c(0)], [c(0), c(1)], [c(h), c(h)], [c(h), c(0, h)]];
function byWaves(deg: number, both: boolean, spin: State): number[] {
  const u = RZ((deg * Math.PI) / 180), a = matVec(u, spin), b = both ? matVec(u, spin) : spin;
  return [1, -1].map((s) => a.reduce((t, x, i) => t + ((x.re + s * b[i].re) ** 2 + (x.im + s * b[i].im) ** 2) / 4, 0));
}
const settings = [false, true].flatMap((both) => Array.from({ length: MAX / STEP + 1 }, (_, i) => [i * STEP, both] as const));

test('every setting gives the chances of the two waves, for any spin', () => {
  assert.equal(settings.length, 146);
  for (const [deg, both] of settings) for (const spin of SPINS) byWaves(deg, both, spin).forEach((p, i) => assert(Math.abs(p - chances(deg, both)[i]) < 1e-12, `${deg} ${both}`));
});
test('worked values', () => {
  for (const [deg, one] of [[0, 1], [180, 0.5], [360, 0], [540, 0.5], [720, 1]]) assert(Math.abs(chances(deg, false)[0] - one) < 1e-12, `${deg}`);
  assert.equal(chances(360, false)[1], 1);
});
test('each sentence says "every particle" only when it is every particle', () => {
  for (const [deg, both] of settings) {
    const r = report(deg, both), [one, two] = byWaves(deg, both, SPINS[2]);
    assert.equal(/every particle now leaves by exit 2/.test(r), two > 1 - 1e-12, r);
    if (/every particle (still )?leaves by exit 1/.test(r)) assert(one > 1 - 1e-12, r);
    const shares = /Exit 1 gets ([\d.]+)% of the particles, exit 2 gets ([\d.]+)%/.exec(r);
    if (shares) [one, two].forEach((p, i) => assert(Math.abs(Number(shares[i + 1]) - p * 100) <= 0.5 && p > 0 && p < 1, r));
    else if (!(both && deg === 0)) assert(/every particle/.test(r), r);
  }
  assert.doesNotMatch(report(0, false), /exit 2|turns|minus/);
  assert.equal(new Set(reports()).size, 8);
});
