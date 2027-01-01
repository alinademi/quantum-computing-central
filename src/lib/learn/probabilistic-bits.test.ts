import test from 'node:test';
import assert from 'node:assert/strict';
import { FRIEND, PEOPLE, ROUNDS, SLIDER, START, pair, play, report } from './probabilistic-bits.ts';
import { rng } from '../quantum.ts';

test('the three chances, by listing the four cases of coin and friend', () => {
  const cases = [0, 1].flatMap((coin) => [0, 1].map((said) => ({ coin, said, p: 0.5 * (said === coin ? FRIEND : 1 - FRIEND) })));
  const given = (same: (c: { coin: number; said: number }) => boolean) => {
    const all = cases.filter(same), sum = (a: typeof cases) => a.reduce((s, c) => s + c.p, 0);
    return (100 * sum(all.filter((c) => c.coin === 1))) / sum(all);
  };
  [given((c) => c.coin === 1), given(() => true), given((c) => c.said === 1)].forEach((want, i) => assert(Math.abs(PEOPLE[i].truth - want) < 1e-9, `${i}`));
});
test('the played rounds come out near the chances: nearest slider place in 500 plays', () => {
  for (let seed = 1; seed <= 500; seed++) {
    const got = play(rng(seed));
    assert.equal(got[0], 1);
    got.forEach((x, i) => assert.equal(Math.round((x * 100) / SLIDER.step) * SLIDER.step, PEOPLE[i].truth, `${seed} ${i} ${x}`));
  }
  assert(ROUNDS >= 2000);
});
test('"All three fit" stands for one setting only, out of 1331, and only after a play', () => {
  const dial = Array.from({ length: 11 }, (_, i) => i * 10);
  let fits = 0;
  for (const a of dial) for (const b of dial) for (const c of dial) {
    const words = report([a, b, c], true);
    if (words.startsWith('All three fit')) { fits++; assert.deepEqual([a, b, c], [100, 50, 80]); }
    // Each wrong slider is named, no right one.
    else PEOPLE.forEach((p, i) => assert.equal(new RegExp(`\\b${p.name}\\b`).test(words), [a, b, c][i] !== p.truth));
    assert(!report([a, b, c], false).includes('fit'));
  }
  assert.equal(fits, 1);
});
test('the words', () => {
  assert.match(report(START, true), /Move the sliders of Ann and Cy to their bars\.$/);
  assert.match(report([0, 0, 0], true), /Move the sliders of Ann, Ben and Cy to their bars\.$/);
  assert.match(report([100, 50, 50], true), /Move Cy's slider to the bar\.$/);
  assert.deepEqual([0, 50, 80, 100].map(pair), ['1|0⟩ + 0|1⟩', '0.5|0⟩ + 0.5|1⟩', '0.2|0⟩ + 0.8|1⟩', '0|0⟩ + 1|1⟩']);
});
