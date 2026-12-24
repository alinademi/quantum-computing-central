import test from 'node:test';
import assert from 'node:assert/strict';
import { run, lookup, mathLab, guess, type Fault } from './repeated-rounds.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** Detectors as "check and time". Time 5 is the comparison with the final data readout. */
const fired = (faults: Fault[]) => run(faults).detectors.map(([check, time]) => check + time);
const row = (fault: string, round: string, start: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), fault, round }).find((x) => x.label.startsWith(start))!.value;

test('Given a bit between two checks flips before any round, then both checks fire, once, at that round', () => {
  for (let r = 1; r <= 4; r++) assert.deepEqual(fired([{ bit: 2, round: r }]), [`A${r}`, `B${r}`]);
});

test('Given a bit at an end flips before any round, then only its one check fires, once, at that round', () => {
  for (let r = 1; r <= 4; r++) {
    assert.deepEqual(fired([{ bit: 1, round: r }]), [`A${r}`]);
    assert.deepEqual(fired([{ bit: 3, round: r }]), [`B${r}`]);
  }
});

test('Given a check reads wrong in the first round, then it fires in rounds 1 and 2', () => {
  assert.deepEqual(fired([{ check: 'A', round: 1 }]), ['A1', 'A2']);
  assert.deepEqual(fired([{ check: 'B', round: 1 }]), ['B1', 'B2']);
});

test('Given a check reads wrong in the last round, then only the final data readout fires the second detector', () => {
  for (const check of ['A', 'B'] as const) {
    const { detectors, rounds } = run([{ check, round: 4 }]);
    assert.deepEqual(detectors, [[check, 4], [check, 5]]);
    assert.equal(detectors.filter(([, time]) => time <= rounds.length).length, 1);
  }
});

test('Given a check reads wrong in a middle round, then it fires then and the round after', () => {
  for (const r of [2, 3]) for (const check of ['A', 'B'] as const) assert.deepEqual(fired([{ check, round: r }]), [`${check}${r}`, `${check}${r + 1}`]);
});

const SINGLE: Fault[][] = [[], ...[1, 2, 3, 4].flatMap((round) => [
  ...([1, 2, 3] as const).map((bit) => [{ bit, round }]),
  ...(['A', 'B'] as const).map((check) => [{ check, round }]),
])];

test('Given at most one fault, then the lookup finds exactly that fault', () => {
  assert.equal(SINGLE.length, 21);
  for (const faults of SINGLE) assert.deepEqual(lookup(run(faults).detectors), faults[0] ?? null);
});

test('Given two faults, then the lookup can be fooled: bits 1 and 2 look like bit 3', () => {
  const two: Fault[] = [{ bit: 1, round: 2 }, { bit: 2, round: 2 }];
  assert.deepEqual(lookup(run(two).detectors), { bit: 3, round: 2 });
});

test('Given one wrong check, then fixing from that round alone flips a good bit', () => {
  assert.equal(row('A', '2', 'What round 2 alone'), 'Flip bit 1, which was fine');
  assert.equal(row('B', '2', 'What round 2 alone'), 'Flip bit 3, which was fine');
  assert.equal(row('bit2', '2', 'What round 2 alone'), 'Flip bit 2, which did flip');
});

test('the lab: every setting runs and shows finite values', () => {
  const faults = mathLab.controls[0].options!.map((o) => o.value);
  assert.deepEqual(faults, ['none', 'bit1', 'bit2', 'bit3', 'A', 'B']);
  assert.deepEqual(mathLab.controls[1].options!.map((o) => o.value), ['1', '2', '3', '4']);
  for (const fault of faults) for (const round of ['1', '2', '3', '4'])
    for (const { value } of runMathLab(mathLab, { ...defaults(mathLab), fault, round })) assert.doesNotMatch(value, /NaN|undefined/);
  assert.equal(row('A', '2', 'Check results'), '00, 10, 00, 00; from the final data: 00');
  assert.equal(row('bit2', '3', 'Check results'), '00, 00, 11, 11; from the final data: 11');
  assert.equal(row('A', '4', 'Detectors'), 'A in round 4, A at the final readout');
  assert.equal(row('none', '1', 'Detectors'), 'None');
  assert.equal(row('A', '2', 'Looked up'), 'Check A read wrong in round 2: leave the data alone');
  assert.equal(row('bit1', '2', 'Looked up'), 'Bit 1 flipped before round 2: flip it back');
  assert.throws(() => row('bit4', '1', 'Detectors'), InputError);
  assert.throws(() => row('A', '5', 'Detectors'), InputError);
});

test('Guess: one wrong check, with the data unharmed, fires two detectors', () => {
  assert.equal(guess.choices[guess.answer], 'Two');
});
