import test from 'node:test';
import assert from 'node:assert/strict';
import { linkChance, roundsWithMemory, roundsWithout, perRound, mathLab, guess } from './repeaters.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, rel = 1e-9) =>
  assert.ok(Math.abs(got - want) <= rel * Math.abs(want), `${got} is not ${want}`);

// Mean waiting time from the chance that the wait is over by round n, summed directly.
function meanRounds(doneBy: (n: number) => number): number {
  let mean = 0;
  for (let n = 0; 1 - doneBy(n) > 1e-14; n++) mean += 1 - doneBy(n);
  return mean;
}

test('Given two links, then the memory formula is the mean of the later of two waits', () => {
  for (const p of [0.01, 0.1, 0.5, 0.9, 1]) near(roundsWithMemory(p), meanRounds((n) => (1 - (1 - p) ** n) ** 2));
});

test('Given no memory, then both links must work in the same round', () => {
  for (const p of [0.01, 0.1, 0.5, 1]) near(roundsWithout(p), meanRounds((n) => 1 - (1 - p * p) ** n));
});

test('Given small p, then memory gives about 3/(2p) and p = 1 needs one round', () => {
  near(roundsWithMemory(1e-7), 1.5e7, 1e-6);
  near(roundsWithMemory(1), 1);
  near(roundsWithout(1), 1);
  near(roundsWithMemory(0.01), 2.98 / (0.01 * 1.99));
  near(roundsWithout(0.01), 10_000);
});

test('Given a fiber, then each link spans half of it', () => {
  near(linkChance(200, 0.1), 0.001); // 200 km is 40 dB in all, 20 dB a link
  near(linkChance(0, 0.5), 0.5);
});

test('Given only memory changes, then only the memory repeater beats the square-root barrier', () => {
  const p = linkChance(400, 0.1), q = linkChance(600, 0.1); // 200 km more: the whole fiber passes 10,000 times less
  near(perRound(p, 1, false) / perRound(q, 1, false), 10_000);
  assert.ok(Math.abs(perRound(p, 1, true) / perRound(q, 1, true) / 100 - 1) < 0.01);
  near(perRound(p, 0.5, true), perRound(p, 1, true) / 2);
});

test('Given a short fiber direct sending wins, and given a long one the memory repeater wins', () => {
  assert.ok(perRound(linkChance(100, 0.1), 0.5, true) < 10 ** -2);
  assert.ok(perRound(linkChance(200, 0.1), 0.5, true) > 10 ** -4);
});

test('Given bad numbers, then there is no result', () => {
  for (const bad of [0, -0.1, 1.1, NaN, Infinity]) {
    assert.throws(() => roundsWithMemory(bad), InputError);
    assert.throws(() => roundsWithout(bad), InputError);
    assert.throws(() => linkChance(100, bad), InputError);
    assert.throws(() => perRound(0.5, bad, true), InputError);
  }
  for (const bad of [-1, NaN, Infinity]) assert.throws(() => linkChance(bad, 0.5), InputError);
});

const text = (settings: Record<string, string>) =>
  runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then the numbers and the verdict follow the formulas', () => {
  assert.deepEqual(defaults(mathLab), { km: '200', device: '0.1', swap: '0.5' });
  // 200 km, q = 0.1: p = 0.001, 1,500 rounds with memory, a million without, direct 1 in 10,000.
  const start = text({});
  for (const part of ['0.001', '1,500', '1,000,000', '3.3 times more']) assert.ok(start.includes(part), part + ' in ' + start);
  assert.ok(text({ km: '100' }).includes('3 times fewer'), text({ km: '100' }));
  for (const bad of [{ km: '7' }, { device: '2' }, { swap: '0.3' }] as Record<string, string>[]) assert.throws(() => text(bad), InputError);
});

test('Given every lab setting, then every row is a number', () => {
  const values = (key: string) => mathLab.controls.find((c) => c.key === key)!.options!.map((o) => o.value);
  for (const km of values('km')) for (const device of values('device')) for (const swap of values('swap'))
    for (const row of runMathLab(mathLab, { km, device, swap })) assert.ok(!/NaN|Infinity|undefined/.test(row.value), row.value);
});

test('Given links that work 1 time in 100, then the guess answer follows from the formulas', () => {
  assert.equal(guess.choices[guess.answer], 'About 150 with memory, 10,000 without');
});
