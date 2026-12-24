import test from 'node:test';
import assert from 'node:assert/strict';
import { outcome, mathLab, guess } from './correlated-errors.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const P = 0.01;
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1e-12 * Math.abs(b), `${a} != ${b}`);
const row = (d: string, burst: string, start: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), d, burst }).find((x) => x.label.startsWith(start))!.value;

/** Every pattern of flips for one round: in a burst each bit flips with chance 1/2, otherwise with chance p. */
function patterns(d: number, p: number, b: number) {
  let majority = 0, firstBit = 0, total = 0;
  for (let pattern = 0; pattern < 2 ** d; pattern++) {
    let flips = 0;
    for (let i = 0; i < d; i++) flips += (pattern >> i) & 1;
    const chance = (1 - b) * p ** flips * (1 - p) ** (d - flips) + b / 2 ** d;
    total += chance;
    if (flips > d / 2) majority += chance;
    if (pattern & 1) firstBit += chance;
  }
  return { majority, firstBit, total };
}

test('Given any small block and burst rate, then listing all patterns gives the failure and the flip chance per bit', () => {
  for (const d of [3, 7, 15]) for (const b of [0, 1e-6, 1e-3, 0.2]) {
    const listed = patterns(d, P, b), got = outcome(d, b);
    close(listed.total, 1);
    close(got.bursts, listed.majority);
    close(got.flip, listed.firstBit);
    // Independent flips with the same chance per bit per round.
    close(got.independent, patterns(d, got.flip, 0).majority);
  }
});

test('Given a burst that makes every bit random, then a majority of an odd number fails with chance exactly 1/2', () => {
  for (const d of [3, 7, 15, 29]) close(outcome(d, 1).bursts, 0.5);
});

test('Given bursts, then growing the block stops at half the burst chance, while independent errors keep falling', () => {
  for (const b of [1e-6, 1e-3]) {
    close(outcome(29, b).floor, b / 2);
    assert.ok(Math.abs(outcome(29, b).bursts / (b / 2) - 1) < 1e-9);
    assert.ok(outcome(29, b).independent < outcome(15, b).independent / 1e4);
  }
});

test('the lab: every setting runs and shows finite values', () => {
  const blocks = mathLab.controls[0].options!.map((o) => o.value), bursts = mathLab.controls[1].options!.map((o) => o.value);
  assert.deepEqual(blocks, ['3', '7', '15', '29']);
  assert.deepEqual(bursts, ['0', '0.000001', '0.001']);
  for (const d of blocks) for (const burst of bursts)
    for (const { value } of runMathLab(mathLab, { ...defaults(mathLab), d, burst })) assert.doesNotMatch(value, /NaN|undefined|Infinity/);
  assert.equal(row('3', '0', 'Majority fails, with bursts'), '3.0 × 10⁻⁴');
  assert.equal(row('15', '0.000001', 'Majority fails, with bursts'), '5.0 × 10⁻⁷');
  assert.equal(row('29', '0.000001', 'Majority fails, with bursts'), '5.0 × 10⁻⁷');
  assert.equal(row('29', '0.001', 'Chance a given bit'), '1.05%');
  assert.equal(row('29', '0', 'What bursts alone leave'), 'Nothing: no bursts');
  assert.throws(() => row('5', '0', 'Majority'), InputError);
  assert.throws(() => row('3', '0.5', 'Majority'), InputError);
});

test('Guess: with bursts in one round in a million, 29 bits fail about as often as 15', () => {
  assert.equal(guess.choices[guess.answer], 'It stays about the same');
  assert.ok(Math.abs(outcome(29, 1e-6).bursts / outcome(15, 1e-6).bursts - 1) < 1e-4);
});
