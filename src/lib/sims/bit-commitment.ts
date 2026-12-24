// A toy quantum bit commitment. q0 is the qubit Alice keeps (A), q1 is the qubit Bob gets (B), left to right.
// s in [0,1] sets how different Bob's two views are. Opening: Alice hands over A and names a bit,
// and Bob asks of both qubits "is this exactly the state for that bit?". Ideal values, nothing is sampled.
import { makeGuess } from '../guess.ts';
import { c, inner, abs2, apply1, H, type State } from '../quantum.ts';
import { reducedR } from './purification.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Bit = 0 | 1;
export const S_VALUES = [0, 0.2, 0.4, 0.6, 0.8, 1];
const h = Math.SQRT1_2;

/** ψ0 = √((1+s)/2)|00⟩ + √((1−s)/2)|11⟩ and ψ1 = √((1−s)/2)|+0⟩ + √((1+s)/2)|−1⟩. */
export function commit(bit: Bit, s: number): State {
  if (!S_VALUES.includes(s)) throw new InputError('Choose a listed value of s.');
  const big = Math.sqrt((1 + s) / 2), small = Math.sqrt((1 - s) / 2);
  return bit === 0 ? [c(big), c(0), c(0), c(small)] : [c(small * h), c(big * h), c(small * h), c(-big * h)];
}

export const bobState = reducedR;
/** Committed 0, then H on Alice's qubit only. */
export const switched = (s: number): State => apply1(commit(0, s), H, 0);
/** Alice chooses late: she keeps (|00⟩ + |11⟩)/√2 and applies H to her qubit only if she wants to say 1. */
export function planAhead(bit: Bit): State {
  const pair: State = [c(h), c(0), c(0), c(h)];
  return bit ? apply1(pair, H, 0) : pair;
}
export const passChance = (claimed: Bit, state: State, s: number): number => abs2(inner(commit(claimed, s), state));

const percent = (p: number) => String(Number((100 * p).toFixed(4)) + 0) + '%';
const diagonal = (state: State) => {
  const rho = bobState(state);
  return percent(rho[0][0].re) + ' on |0⟩, ' + percent(rho[1][1].re) + ' on |1⟩';
};

export const mathLab: MathLab = {
  controls: [
    { key: 's', label: 's: how much Bob’s two views differ', initial: '0', options: S_VALUES.map((s) => ({
      value: String(s), label: s === 0 ? '0: Bob learns nothing' : s === 1 ? '1: Bob learns the bit' : String(s) })) },
  ],
  run: (values) => {
    const s = Number(values.s);
    return [
      { label: 'Bob’s qubit if Alice commits 0', value: diagonal(commit(0, s)) },
      { label: 'Bob’s qubit if Alice commits 1', value: diagonal(commit(1, s)) },
      { label: 'Bob’s best chance to guess the bit before opening', value: percent((1 + s) / 2) },
      { label: 'Honest opening passes', value: percent(passChance(0, commit(0, s), s)) },
      { label: 'Alice turns her qubit with H after committing 0, says 1: passes', value: percent(passChance(1, switched(s), s)) },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to four decimals.' },
    ];
  },
};

const asked = passChance(1, switched(0.6), 0.6);
export const guess = makeGuess({
  question: 'Bob can guess Alice’s bit right 80% of the time before she opens it (s = 0.6). She committed 0, turns her own qubit with H, and says 1. How often does Bob’s check pass?',
  choices: ['0%', '36%', '64%', '80%'],
  answer: [0, 0.36, 0.64, 0.8].findIndex((p) => Math.abs(asked - p) < 1e-10),
  why: 'It passes 1 − s² = 64% of the time, although Bob already learns a lot. Set s to 0.6 to see it.',
});
