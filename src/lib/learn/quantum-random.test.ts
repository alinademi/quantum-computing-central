import test from 'node:test';
import assert from 'node:assert/strict';
import { SEEDS, SHOWN, coming, first, fitting, guessed, report, reports, start, type Game } from './quantum-random.ts';
import { rng } from '../quantum.ts';

type Bit = 0 | 1;
// Independent: the same rule with exact whole numbers (BigInt), x(k+1) = (1103515245 x + 12345) mod 2^31, bit = x / 2^30.
function exact(seed: number, n: number): Bit[] {
  let x = BigInt(seed);
  return Array.from({ length: n }, () => { x = (1103515245n * x + 12345n) % 2147483648n; return Number(x / 1073741824n) as Bit; });
}
const seeds = Array.from({ length: SEEDS }, (_, i) => i + 1);
const play = (source: Game['source'], bits: Bit[]) => bits.reduce((g, b) => guessed(g, 1, b), start(source));

test('seed 42: the first bits and the seeds left after each, worked out apart', () => {
  const bits = exact(42, 16);
  assert.equal(bits.join(''), '1101000111011010');
  assert.deepEqual(bits.slice(0, 12).map((_, k) => fitting(bits.slice(0, k + 1)).length), [50, 31, 15, 7, 4, 2, 2, 2, 2, 2, 1, 1]);
});
test('every seed is found after 5 to 12 bits, 8.19 on average, and its coming bits are then right', () => {
  const needed = seeds.map((seed) => {
    const bits = exact(seed, 30);
    const k = bits.findIndex((_, i) => fitting(bits.slice(0, i + 1)).length === 1) + 1;
    assert.deepEqual(fitting(bits.slice(0, k)), [seed]);
    assert.deepEqual(coming(play('program', bits.slice(0, k))), bits.slice(k, k + SHOWN));
    assert.equal(coming(play('program', bits.slice(0, k - 1))), null, `${seed}`);
    return k;
  });
  assert.deepEqual([Math.min(...needed), Math.max(...needed)], [5, 12]);
  assert.equal(needed.reduce((a, b) => a + b, 0) / SEEDS, 8.19);
});
test('each sentence shows only when it is true, for every seed at every length and for random bits', () => {
  const rand = rng(3), longest = Math.max(...reports().map((r) => r.length));
  const games = [...seeds.map((s) => ['program', exact(s, 20)] as const), ...seeds.map(() => ['browser', Array.from({ length: 20 }, () => (rand() < 0.5 ? 0 : 1) as Bit)] as const)];
  const table = seeds.map((s) => exact(s, 20).join(''));
  for (const [source, bits] of games) for (let n = 1; n <= bits.length; n++) {
    const guess = (rand() < 0.5 ? 0 : 1) as Bit;
    const game = play(source, bits.slice(0, n));
    const said = report(game, guess);
    const left = seeds.filter((_, i) => table[i].startsWith(bits.slice(0, n).join('')));
    assert.equal(said.startsWith(`Bit ${n} was ${bits[n - 1]}: ${guess === bits[n - 1] ? 'right' : 'wrong'}.`), true, said);
    assert.equal(/you know every bit to come/.test(said), source === 'program' && left.length === 1, said);
    assert.equal(/No seed fits/.test(said), left.length === 0, said);
    assert.equal(/by chance/.test(said), source === 'browser' && left.length > 0, said);
    if (source === 'browser') assert.equal(coming(game), null);
    if (left.length > 1) assert(said.includes(`${left.length} seeds still fit`), said);
    assert(said.length <= longest, said);
  }
});
test('before a guess nothing is told', () => {
  for (const source of ['program', 'browser'] as const) {
    assert.equal(report(start(source), null), first(source));
    assert.doesNotMatch(first(source), /know|random|proves|catch/);
    assert.equal(coming(start(source)), null);
  }
});
test('the score counts right guesses', () => {
  assert.equal(guessed(start('program'), 1, 1).right, 1);
  assert.equal(guessed(start('program'), 0, 1).right, 0);
  const game = guessed(guessed(start('program'), 1, 1), 0, 1);
  assert.equal(game.right, 1);
  assert.match(report(game, 0), /^Bit 2 was 1: wrong\. \d+ seeds still fit\. Right so far: 1 of 2\.$/);
});
