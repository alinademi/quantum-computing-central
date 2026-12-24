// k partly entangled pairs cos t |00> + sin t |11> all cross one cut. The squared Schmidt values across
// the cut are the 2^k products of cos^2 t and sin^2 t, so no matrix decomposition is needed.
// "Kept weight" is the sum of the chi largest of them: the best |<exact|small>|^2 across this one cut.
import { makeGuess } from '../guess.ts';
import { pct } from '../draw.ts';
import { InputError, type MathLab } from './math-lab.ts';

const choose = (k: number, j: number) => { let c = 1; for (let i = 1; i <= j; i++) c = (c * (k - j + i)) / i; return Math.round(c); };

/** Sum of the chi largest squared Schmidt values, for an angle of 0 to 45 degrees. */
export function keptWeight(k: number, degrees: number, chi: number): number {
  const s = Math.sin((degrees * Math.PI) / 180) ** 2, c = 1 - s;
  let left = chi, weight = 0;
  // values with fewer sin^2 factors are never smaller, since cos^2 >= sin^2 up to 45 degrees
  for (let j = 0; j <= k && left > 0; j++) {
    const take = Math.min(left, choose(k, j));
    weight += take * c ** (k - j) * s ** j;
    left -= take;
  }
  return Math.min(weight, 1);
}

/** Entanglement entropy across the cut, in bits. */
export function entropy(k: number, degrees: number): number {
  const s = Math.sin((degrees * Math.PI) / 180) ** 2;
  return s === 0 ? 0 : -k * (s * Math.log2(s) + (1 - s) * Math.log2(1 - s));
}

const PAIRS = ['1', '2', '4', '6', '10', '16', '20'];
const ANGLES = ['0', '10', '20', '30', '45'];
const SIZES = Array.from({ length: 11 }, (_, i) => String(2 ** i));
const list = (values: string[], name: (v: string) => string = (v) => v) => values.map((v) => ({ value: v, label: name(v) }));

export const mathLab: MathLab = {
  controls: [
    { key: 'pairs', label: 'Entangled pairs across the cut', initial: '10', options: list(PAIRS) },
    { key: 'angle', label: 'Angle of each pair', initial: '45', options: list(ANGLES, (v) => (v === '45' ? '45 degrees (a Bell pair)' : v === '0' ? '0 degrees (not entangled)' : `${v} degrees`)) },
    { key: 'chi', label: 'Bond size χ (values kept)', initial: '32', options: list(SIZES) },
  ],
  run: (values) => {
    if (!PAIRS.includes(values.pairs) || !ANGLES.includes(values.angle) || !SIZES.includes(values.chi)) throw new InputError('Choose from the lists.');
    const k = Number(values.pairs), angle = Number(values.angle), chi = Number(values.chi);
    const all = angle === 0 ? 1 : 2 ** k, weight = keptWeight(k, angle, chi);
    return [
      { label: 'Nonzero Schmidt values across the cut', value: all.toLocaleString('en-US') },
      { label: 'Values this bond size keeps', value: Math.min(chi, all).toLocaleString('en-US') },
      { label: 'Kept weight', value: pct(weight) },
      { label: 'Weight dropped', value: pct(1 - weight) },
      { label: 'Entanglement across the cut, in bits', value: entropy(k, angle).toFixed(2) },
      { label: 'Most that a bond of this size can hold, in bits', value: String(Math.log2(chi)) },
    ];
  },
};

const answer = keptWeight(10, 45, 32);
export const guess = makeGuess({
  question: '10 Bell pairs cross one cut, and the simulator keeps a bond size of 32. About how much of the state’s weight is kept?',
  choices: ['About 97%', 'About 50%', 'About 3%'],
  answer: [0.97, 0.5, 0.03].reduce((best, x, i, all) => (Math.abs(x - answer) < Math.abs(all[best] - answer) ? i : best), 0),
  why: `10 Bell pairs give 1,024 equal values. Keeping 32 keeps 32 of 1,024 of the weight, which is ${pct(answer)}.`,
});
