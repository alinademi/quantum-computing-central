// A 3 bit repetition code with its two checks read twice, small enough to follow by hand.
// Noise: each data bit may flip before round 1, each reading may be wrong in round 1 only.
// This mirrors the Stim circuit printed in the lesson; Stim and PyMatching are not run.
import { makeGuess } from '../guess.ts';
import { parseBoundedDecimal, InputError, type MathLab } from './math-lab.ts';

/** 0 or 1: did data bit 1, 2, 3 flip, and was the round 1 reading of check a, b wrong. */
export type Errors = { d1: number; d2: number; d3: number; ma: number; mb: number };

/** The four detectors (round 1 readings, then the change to round 2) and whether data bit 1 flipped. */
export function sample({ d1, d2, d3, ma, mb }: Errors) {
  const round2 = [d1 ^ d2, d2 ^ d3], round1 = [round2[0] ^ ma, round2[1] ^ mb];
  return { detectors: [round1[0], round1[1], round1[0] ^ round2[0], round1[1] ^ round2[1]], observable: d1 };
}

/** The most likely explanation when data flips have a chance below one half. */
export function decode([a1, b1, a2, b2]: number[]) {
  const a = a1 ^ a2, b = b1 ^ b2; // the checks with the wrong readings taken out
  // Bits that give these two checks: this set, or all the other bits. Take the smaller one.
  const one = [0, a, a ^ b], ones = one[1] + one[2];
  const flips = ones <= 1 ? one : one.map((x) => x ^ 1);
  return { wrongReadings: [a2, b2], flips, observable: flips[0] };
}

export const failure = (p: number) => 3 * p ** 2 - 2 * p ** 3;

const names = (bits: number[], list: string[]) => list.filter((_, i) => bits[i]).join(', ') || 'none';
const yesNo = [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }];

export const mathLab: MathLab = {
  controls: [
    { key: 'd1', label: 'Data bit 1 flips', initial: '0', options: yesNo },
    { key: 'd2', label: 'Data bit 2 flips', initial: '1', options: yesNo },
    { key: 'd3', label: 'Data bit 3 flips', initial: '0', options: yesNo },
    { key: 'ma', label: 'Check a is read wrong in round 1', initial: '0', options: yesNo },
    { key: 'mb', label: 'Check b is read wrong in round 1', initial: '0', options: yesNo },
    { key: 'p', label: 'Chance p that a data bit flips (above 0, below 0.5)', initial: '0.05' },
  ],
  run: (values) => {
    const bit = (key: string) => {
      if (values[key] !== '0' && values[key] !== '1') throw new InputError('Choose No or Yes for every error.');
      return Number(values[key]);
    };
    const p = parseBoundedDecimal(values.p, 'Chance p', 0, 1, 12);
    if (!(p > 0 && p < 0.5)) throw new InputError('Chance p: enter a number above 0 and below 0.5.');
    const s = sample({ d1: bit('d1'), d2: bit('d2'), d3: bit('d3'), ma: bit('ma'), mb: bit('mb') });
    const guessed = decode(s.detectors);
    return [
      { label: 'Detectors that fire', value: names(s.detectors, ['A1', 'B1', 'A2', 'B2']) },
      { label: 'Guess: checks read wrong', value: names(guessed.wrongReadings, ['a', 'b']) },
      { label: 'Guess: data bits that flipped', value: names(guessed.flips, ['1', '2', '3']) },
      { label: 'The guess for data bit 1', value: guessed.observable === s.observable ? 'right' : 'wrong' },
      { label: 'Chance of a wrong guess over all cases, 3p² − 2p³', value: String(Number(failure(p).toPrecision(4))) },
    ];
  },
};

const fired = sample({ d1: 0, d2: 0, d3: 0, ma: 1, mb: 0 }).detectors.filter(Boolean).length;
export const guess = makeGuess({
  question: 'Check a is read wrong in round 1. No data bit flips. How many detectors fire?',
  choices: ['None', 'One', 'Two'],
  answer: fired,
  why: 'A1 fires because the round 1 reading is wrong. A2 fires because the reading changes in round 2.',
});
