// Two-component cat states of one oscillator: photon counts, what one lost photon does, and how
// often phase flips come when a stabilizer puts the state back in the cat space at once.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export type Cat = 'even' | 'odd';

/** <-a|a> for two coherent states with n = |a|^2. */
export const overlap = (n: number) => Math.exp(-2 * n);

/** Chance of 0, 1, ... top photons in the even or odd cat with n = |a|^2. */
export function counts(n: number, cat: Cat, top = 60): number[] {
  const norm = cat === 'even' ? Math.cosh(n) : Math.sinh(n);
  let term = 1; // n^k / k!
  return Array.from({ length: top + 1 }, (_, k) => {
    if (k) term *= n / k;
    return (k % 2 === 0) === (cat === 'even') ? term / norm : 0;
  });
}

/** Photon chances after one photon is lost: apply a to the state, then normalize. */
export function afterLoss(chances: readonly number[]): number[] {
  const out = chances.slice(1).map((p, k) => (k + 1) * p);
  const total = out.reduce((sum, p) => sum + p, 0);
  return out.map((p) => p / total);
}

/** Which counts can occur: 'even', 'odd' or 'both'. */
export function kind(chances: readonly number[]): Cat | 'both' {
  const has = (rest: number) => chances.some((p, k) => k % 2 === rest && p > 0);
  return has(0) && has(1) ? 'both' : has(0) ? 'even' : 'odd';
}

export const meanPhotons = (n: number, cat: Cat) => n * (cat === 'even' ? Math.tanh(n) : 1 / Math.tanh(n));

/** Mean wait for the next lost photon, for a resonator that keeps one photon for `life` on average. */
export const lossTime = (life: number, n: number, cat: Cat) => life / meanPhotons(n, cat);

/** Time for the even-or-odd average to close all but 1/e of its gap to the long run value. */
export const parityTime = (life: number, n: number) => life / (meanPhotons(n, 'even') + meanPhotons(n, 'odd'));

/** Three significant digits. */
const show = (x: number) => (x >= 0.001 ? String(Number(x.toPrecision(3))) : x.toExponential(2));
const photons = ['1', '1.5', '2', '4', '8', '11.3'];

export const mathLab: MathLab = {
  controls: [
    { key: 'n', label: 'Photon number |α|²', initial: '2', options: photons.map((value) => ({ value, label: value })) },
    { key: 'cat', label: 'Start in', initial: 'even', options: [{ value: 'even', label: 'Even cat' }, { value: 'odd', label: 'Odd cat' }] },
    { key: 'life', label: 'Time the resonator keeps one photon, on average (µs)', initial: '17' },
  ],
  run: (values) => {
    if (!photons.includes(values.n)) throw new InputError('Choose the photon number from the list.');
    if (values.cat !== 'even' && values.cat !== 'odd') throw new InputError('Choose the even or the odd cat.');
    const life = parseBoundedDecimal(numericInput(values.life), 'Time the resonator keeps one photon', 1, 100000, 12);
    const n = Number(values.n), cat = values.cat as Cat;
    const chances = counts(n, cat);
    const shown = chances.flatMap((p, k) => (p > 0 && k <= 5 ? [`${k}: ${(100 * p).toFixed(1)}%`] : []));
    return [
      { label: 'Overlap of |α> and |−α>', value: show(overlap(n)) },
      { label: 'Average number of photons', value: show(meanPhotons(n, cat)) },
      { label: 'Chance of each photon count, up to 5', value: shown.join(', ') },
      { label: 'After losing one photon', value: `${kind(afterLoss(chances))} cat` },
      { label: 'Mean wait for that loss, one phase flip (µs)', value: show(lossTime(life, n, cat)) },
      { label: 'Time constant of the even or odd average (µs)', value: show(parityTime(life, n)) },
    ];
  },
};

const choices = ['An even cat with one photon fewer', 'An odd cat', 'No photons at all'];

export const guess = makeGuess({
  question: 'An even cat loses one photon. What is left?',
  choices,
  answer: kind(afterLoss(counts(2, 'even'))) === 'odd' ? 1 : 0,
  why: 'One photon fewer turns every even count into an odd count, so the even cat becomes the odd cat. It does not empty.',
});
