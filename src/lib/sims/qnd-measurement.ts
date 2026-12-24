// One qubit and a weak look at Z: K+ = diag(√((1+g)/2), √((1−g)/2)), K− the same two swapped.
// Looks are independent. A bit flip, if any, happens only between looks. Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Chance that one look gives the Z value the qubit has. */
export const right = (g: number): number => (1 + g) / 2;
/** Share of the X signal left after `looks` looks whose results are not read. */
export const xLeft = (g: number, looks: number): number => (1 - g * g) ** (looks / 2);
/** Chance that Z still has its starting value at the last look. */
export const zSame = (flip: number, looks: number): number => (1 + (1 - 2 * flip) ** (looks - 1)) / 2;

/** Chance that most of an odd number of looks name the Z value the qubit started with. */
export function majority(g: number, looks: number, flip: number): number {
  // [chance with k right answers so far], for a qubit still at its starting value and for a flipped one.
  let same = [1], other = [0];
  for (let look = 0; look < looks; look++) {
    if (look) [same, other] = [same.map((p, k) => (1 - flip) * p + flip * other[k]), other.map((p, k) => (1 - flip) * p + flip * same[k])];
    const count = (from: number[], hit: number) => Array.from({ length: from.length + 1 }, (_, k) => (from[k] ?? 0) * (1 - hit) + (from[k - 1] ?? 0) * hit);
    [same, other] = [count(same, right(g)), count(other, 1 - right(g))];
  }
  return same.reduce((sum, p, k) => (k > looks / 2 ? sum + p + other[k] : sum), 0);
}

// ---- The lab

const STRENGTHS: Record<string, string> = {
  '0': '0: says nothing', '0.2': '0.2: right 60%', '0.6': '0.6: right 80%', '0.8': '0.8: right 90%', '1': '1: always right',
};
const LOOKS = ['1', '3', '5', '9', '25'];
const FLIPS: Record<string, string> = { '0': 'Never', '0.01': '1%', '0.1': '10%' };
const percent = (v: number) => v === 1 ? '100%' : v === 0 ? '0%' : v > 0.999 ? 'above 99.9%'
  : (100 * v).toLocaleString('en-US', { maximumSignificantDigits: 3 }) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'strength', label: 'Strength of one look (g)', initial: '0.6', options: Object.entries(STRENGTHS).map(([value, label]) => ({ value, label })) },
    { key: 'looks', label: 'Number of looks', initial: '1', options: LOOKS.map((value) => ({ value, label: value })) },
    { key: 'flip', label: 'Bit flip chance between looks', initial: '0', options: Object.entries(FLIPS).map(([value, label]) => ({ value, label })) },
  ],
  run: ({ strength, looks, flip }) => {
    if (!Object.hasOwn(STRENGTHS, strength)) throw new InputError('Strength: choose one of the listed values.');
    if (!LOOKS.includes(looks)) throw new InputError('Looks: choose one of the listed odd numbers.');
    if (!Object.hasOwn(FLIPS, flip)) throw new InputError('Flip chance: choose one of the listed values.');
    const g = Number(strength), n = Number(looks), f = Number(flip);
    return [
      { label: 'Chance one look gives the value Z has', value: percent(right(g)) },
      { label: 'Chance most looks name the value Z started with', value: percent(majority(g, n, f)) },
      { label: 'X signal left, for a qubit that started with a sure X answer (results not read)', value: percent(xLeft(g, n)) },
      { label: 'Chance Z still has its starting value at the last look', value: percent(zSame(f, n)) },
      { label: 'Ties', value: 'None: only odd numbers of looks are offered.' },
    ];
  },
};

const CHOICES = [0.9, 0.6, 0.1];
const left = xLeft(0.8, 1);
export const guess = makeGuess({
  question: 'A look at Z is right 90 times in 100 (g = 0.8). Its result is not read. The qubit had a sure X answer before. How much of the X signal is left?',
  choices: CHOICES.map((v) => `${v * 100}%`),
  answer: CHOICES.findIndex((v) => Math.abs(v - left) < 1e-9),
  why: 'With the result not read, the X signal is multiplied by √(1 − g²) = √(1 − 0.64) = 0.6.',
});
