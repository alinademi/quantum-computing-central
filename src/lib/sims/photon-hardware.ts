// Loss on squeezed light: a beam splitter with vacuum at the other input. Noise is counted against vacuum = 1.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export const SQUEEZING_DB = [3, 6, 10, 15];

/** Variance after losing the fraction `loss` of the light. */
export const noiseAfter = (variance: number, loss: number): number => (1 - loss) * variance + loss;
export const squeezingAfter = (dB: number, loss: number): number => -10 * Math.log10(noiseAfter(10 ** (-dB / 10), loss));
/** The most squeezing, in dB, that can come out however much goes in. */
export const ceiling = (loss: number): number => -10 * Math.log10(loss);

export const mathLab: MathLab = {
  controls: [
    { key: 'squeezing', label: 'Squeezing made', initial: '15', options: SQUEEZING_DB.map((v) => ({ value: String(v), label: v + ' dB' })) },
    { key: 'loss', label: 'Light lost, in %', initial: '50', hint: 'From 0 to 100.' },
  ],
  run: ({ squeezing, loss }) => {
    const dB = Number(squeezing);
    if (!SQUEEZING_DB.includes(dB)) throw new InputError('Choose a listed squeezing.');
    const lost = parseBoundedDecimal(loss, 'Light lost', 0, 100, 8) / 100;
    return [
      { label: 'Noise made, with vacuum as 1', value: noiseAfter(10 ** (-dB / 10), 0).toFixed(4) },
      { label: 'Noise after the loss', value: noiseAfter(10 ** (-dB / 10), lost).toFixed(4) },
      { label: 'Squeezing left', value: Math.abs(squeezingAfter(dB, lost)).toFixed(2) + ' dB' },
      { label: 'Most that this loss allows', value: lost === 0 ? 'No limit' : Math.abs(ceiling(lost)).toFixed(2) + ' dB' },
      { label: 'What this leaves out', value: 'Phase noise, detector noise, the other quadrature and more than one mode.' },
    ];
  },
};

const left = squeezingAfter(15, 0.5), guesses = [12, 7.5, 3];
export const guess = makeGuess({
  question: 'Light squeezed by 15 dB loses half its photons. About how much squeezing is left?',
  choices: ['about 12 dB', 'about 7.5 dB', 'about 3 dB'],
  answer: guesses.map((g) => Math.abs(left - g)).reduce((best, d, i, all) => (d < all[best] ? i : best), 0),
  why: 'Losing half the light mixes in half a unit of vacuum noise, so the noise cannot drop below half that of vacuum. Set the lab to 15 dB and 50%.',
});
