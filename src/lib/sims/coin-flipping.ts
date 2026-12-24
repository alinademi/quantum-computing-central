// Strong coin flipping by Ambainis, with a tilt t. Alice sends the three-level state
// √t|0⟩ + (−1)^x √(1−t)|a+1⟩, Bob answers with a bit b, Alice names a and x, Bob checks the state,
// and the coin is a XOR b. t = 1/2 is the published protocol. Chances come from the states; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const TILTS = ['0', '0.25', '0.5', '0.75', '1'];
const BITS = [0, 1];
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);

export function state(a: number, x: number, t: number): number[] {
  const phi = [Math.sqrt(t), 0, 0];
  phi[a + 1] = (x ? -1 : 1) * Math.sqrt(1 - t);
  return phi;
}

/** Bob's qutrit for Alice's bit a, with x unknown to him. */
const bobView = (a: number, t: number) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => BITS.reduce((s, x) => s + (state(a, x, t)[i] * state(a, x, t)[j]) / 2, 0)));

/** Best chance that Bob guesses a, so that he can choose the coin: 1/2 + half the trace distance of his two views. */
export function bobBest(t: number): number {
  const [zero, one] = BITS.map((a) => bobView(a, t));
  // The two views differ only on the diagonal: the signs from x cancel.
  return 0.5 + [0, 1, 2].reduce((d, i) => d + Math.abs(zero[i][i] - one[i][i]), 0) / 4;
}

/** The state a cheating Alice sends: it is as close as possible to both a = 0 and a = 1. */
export function aliceState(t: number): number[] {
  const p0 = (2 * t) / (1 + t), rest = Math.sqrt((1 - p0) / 2);
  return [Math.sqrt(p0), rest, rest];
}

/** Best chance that Alice passes while naming the bit she needs. b is random, so a is too. */
export const aliceBest = (t: number): number => BITS.reduce((s, a) => s + dot(state(a, 0, t), aliceState(t)) ** 2 / 2, 0);

const percent = (x: number) => Number((100 * x).toFixed(4)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'tilt', label: 'Tilt t: weight of level 0 in Alice’s states', initial: '0.5', options: TILTS.map((value) => ({
      value, label: value === '0.5' ? '0.5: the protocol' : value === '0' ? '0: Bob sees her bit' : value === '1' ? '1: her bit is not sent' : value })) },
  ],
  run: ({ tilt }) => {
    if (!TILTS.includes(tilt)) throw new InputError('Choose a listed tilt.');
    const t = Number(tilt), bob = bobBest(t), alice = aliceBest(t);
    return [
      { label: 'Bob’s cheating chance: the most he can push the coin to his value', value: percent(bob) },
      { label: 'Alice’s cheating chance: the most she can push the coin to her value', value: percent(alice) },
      { label: 'The two cheating chances multiplied', value: Number((alice * bob).toFixed(4)) + ' (never under 0.5)' },
      { label: 'Bias of this setting: the larger cheating chance minus 50%', value: percent(Math.max(alice, bob) - 0.5) },
      { label: 'Honest run', value: 'Bob’s check always passes and the coin is 0 or 1 with 50% each.' },
      { label: 'If Bob catches Alice', value: 'He stops the run (abort). That is not a win for her.' },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to four decimals.' },
    ];
  },
};

const best = Math.max(aliceBest(0.5), bobBest(0.5));
export const guess = makeGuess({
  question: 'Alice and Bob run the protocol with t = 0.5. One of them cheats as well as anyone can. What is that cheater’s cheating chance?',
  choices: ['50%', 'About 71%', '75%', '100%'],
  answer: [0.5, Math.SQRT1_2, 0.75, 1].findIndex((p) => Math.abs(best - p) < 0.005),
  why: 'Bob guesses Alice’s bit 75% of the time, and Alice passes 75% of the time with the bit she needs. No strong protocol can bring both cheaters below about 71%; this one gives both 75%. The lab starts with this setting.',
});
