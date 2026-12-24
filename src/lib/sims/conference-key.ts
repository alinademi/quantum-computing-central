// N-BB84 with a shared GHZ state: many-rounds key rate r = 1 − h(Qx) − h(Q) (Murta and others, Eq. 25),
// for two noise models (Grasselli and others, §3.1 and §3.2). Every Bob has the same Q here. Nothing is sampled.
import { binaryEntropy as h } from './entanglement-entropy.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Noise = 'each' | 'whole';

/** Chance that the X parity comes out wrong, for N parties and Z disagreement q. */
export const xWrong = (noise: Noise, N: number, q: number): number => (noise === 'whole' ? q : (1 - (1 - 2 * q) ** (N - 1)) / 2);

/** Secret key bits per shared GHZ state, many rounds. */
export const rate = (noise: Noise, N: number, q: number): number => Math.max(0, 1 - h(xWrong(noise, N, q)) - h(q));

/** The q where the rate reaches 0. */
export function limit(noise: Noise, N: number): number {
  let low = 0, high = 0.25;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (rate(noise, N, mid) > 0) low = mid; else high = mid;
  }
  return low;
}

/** Our comparison: one network use gives one GHZ state to all, or one pair to Alice and one Bob. */
export const pairsRate = (N: number, q: number): number => Math.max(0, 1 - 2 * h(q)) / (N - 1);

// ---- The lab

const NOISES: Record<Noise, string> = { each: 'On each qubit sent to a Bob', whole: 'White noise on the whole state' };
const PARTIES = ['2', '3', '4', '5', '8'];
const ERRORS: Record<string, string> = { '0': '0%', '0.01': '1%', '0.02': '2%', '0.04': '4%', '0.06': '6%', '0.08': '8%', '0.1': '10%' };
const percent = (v: number) => (100 * v).toLocaleString('en-US', { maximumFractionDigits: 1 }) + '%';
const bits = (v: number) => (v === 0 ? '0: no key this way' : v.toLocaleString('en-US', { maximumSignificantDigits: 3 }));

export const mathLab: MathLab = {
  controls: [
    { key: 'parties', label: 'People sharing the key (N)', initial: '4', options: PARTIES.map((value) => ({ value, label: value })) },
    { key: 'noise', label: 'Where the noise acts', initial: 'each', options: Object.entries(NOISES).map(([value, label]) => ({ value, label })) },
    { key: 'error', label: 'Chance one Bob’s Z bit differs from Alice’s (Q)', initial: '0.02', options: Object.entries(ERRORS).map(([value, label]) => ({ value, label })) },
  ],
  run: ({ parties, noise, error }) => {
    if (!PARTIES.includes(parties)) throw new InputError('People: choose one of the listed numbers.');
    if (!Object.hasOwn(NOISES, noise)) throw new InputError('Noise: choose one of the listed models.');
    if (!Object.hasOwn(ERRORS, error)) throw new InputError('Q: choose one of the listed values.');
    const N = Number(parties), q = Number(error), where = noise as Noise;
    return [
      { label: 'Chance the X parity check fails (Qx)', value: percent(xWrong(where, N, q)) },
      { label: 'Key bits per shared GHZ state, many rounds', value: bits(rate(where, N, q)) },
      { label: 'No key from this Q upward, for this noise and group size', value: percent(limit(where, N)) },
      { label: 'Our comparison, one state per network use: key bits per use with separate pairs', value: bits(pairsRate(N, q)) },
    ];
  },
};

const CHOICES = ['0%', '2%', '5.8%'];
export const guess = makeGuess({
  question: 'Alice shares with 3 Bobs. Noise acts on each qubit sent to a Bob, and each Bob’s Z bit differs from hers 2 times in 100. How often does the X parity check fail?',
  choices: CHOICES,
  answer: CHOICES.indexOf(percent(xWrong('each', 4, 0.02))),
  why: 'The parity fails when an odd number of the 3 sent qubits spoils it: (1 − 0.96³)/2 = 5.8%. See Qx with 4 people, noise on each sent qubit, Q = 2%.',
});
