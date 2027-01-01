import test from 'node:test';
import assert from 'node:assert/strict';
import { add, c, conj, inner, mul, type C } from '../quantum.ts';
import { STEP, copyArrow, report, ring, score, worst } from './no-cloning.ts';

const close = (a: number, b: number) => assert(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
const H = Math.SQRT1_2;
/** A two-qubit isometry given by where it sends |0⟩ and |1⟩ (order |a b w⟩, first copy first), and the score of copy a or b. */
function copyScore(images: number[][], psi: C[], which: 0 | 1): number {
  const size = images[0].length, spare = size / 4;
  const out = Array.from({ length: size }, (_, i) => add(mul(psi[0], c(images[0][i])), mul(psi[1], c(images[1][i]))));
  let f = 0;
  for (let other = 0; other < 2; other++) for (let w = 0; w < spare; w++) {
    const part = [0, 1].map((me) => out[(which === 0 ? me * 2 + other : other * 2 + me) * spare + w]);
    const amp = inner(psi, part);
    f += mul(amp, conj(amp)).re;
  }
  return f;
}
const at = (deg: number): [number, number] => [Math.cos((deg * Math.PI) / 360), Math.sin((deg * Math.PI) / 360)];

test('read and remake: measure along β, make what was read; every setting', () => {
  for (let theta = -180; theta <= 180; theta += STEP) for (let beta = 0; beta <= 180; beta += STEP) {
    const [a, b] = at(theta);
    const chances = [at(beta), at(beta + 180)].map(([x, y]) => (a * x + b * y) ** 2);
    close(chances[0] + chances[1], 1);
    // The copy is the read state, so its score is that state's chance again.
    close(score('read', theta, beta), chances[0] ** 2 + chances[1] ** 2);
    // The average copy's arrow gives the same score: (1 + input·copy) / 2.
    const [x, z] = copyArrow('read', theta, beta), t = (theta * Math.PI) / 180;
    close((1 + Math.sin(t) * x + Math.cos(t) * z) / 2, score('read', theta, beta));
    close(worst('read', beta), 0.5);
  }
  close(score('read', 0, 0), 1);
  close(score('read', 90, 0), 0.5);
});
test('the machine for every qubit: its circuit gives both copies 5/6 on the whole sphere', () => {
  // |0⟩ → √(2/3)|00⟩|0⟩ + √(1/6)(|01⟩+|10⟩)|1⟩ and the mirror image for |1⟩ (Bužek and Hillery).
  const p = Math.sqrt(2 / 3), q = Math.sqrt(1 / 6);
  const images = [[p, 0, 0, q, 0, q, 0, 0], [0, 0, q, 0, q, 0, 0, p]];
  for (let theta = 0; theta <= 180; theta += STEP) for (let phi = 0; phi < 360; phi += STEP) {
    const [a, b] = at(theta), f = (phi * Math.PI) / 180;
    for (const copy of [0, 1] as const) close(copyScore(images, [c(a), c(b * Math.cos(f), b * Math.sin(f))], copy), score('all', theta, 0));
  }
  const [x, z] = copyArrow('all', 90, 0);
  close(x, 2 / 3); close(z, 0);
});
test('a machine made only for this circle does better: 1/2 + 1/√8, about 85%', () => {
  // In the basis |0'⟩, |1'⟩ whose equator is our circle: |0'⟩ → |0'0'⟩, |1'⟩ → (|0'1'⟩ + |1'0'⟩)/√2.
  const images = [[1, 0, 0, 0], [0, H, H, 0]];
  for (let theta = 0; theta < 360; theta += STEP) {
    const [a, b] = at(theta);
    const psi = [c(a * H, -b * H), c(a * H, b * H)];
    for (const copy of [0, 1] as const) close(copyScore(images, psi, copy), 0.5 + Math.SQRT1_2 / 2);
  }
  assert(0.5 + Math.SQRT1_2 / 2 > 5 / 6);
});
test('the ring and the words', () => {
  assert.equal(ring('all', 0, 120).split(' ').length, 120);
  assert.match(ring('all', 0, 120), /^0\.0,-100\.0 /);
  assert.match(report('read', 90, 0, 1), /^This input: each copy scores 50%\. The worst input here scores 50%\. Turn the reading direction/);
  assert.match(report('read', 0, 45, 3), /scores 75%\..*some input always stays at 50%\.$/);
  assert.match(report('all', 90, 0, 1), /scores 83%\..*only for this circle could reach 85%\.$/);
});
