// Loss only: how many photons get through a fiber with and without one frequency converter.
// Fiber figures from Krutyanskiy and others, arXiv:1901.06317v1, PDF p. 1.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** dB per km at 854 nm and at 1550 nm. */
const BEFORE = 3, AFTER = 0.18;
export const LENGTHS = [0.2, 1, 2, 5, 10, 50];
export const EFFICIENCIES = [0.1, 0.25, 0.5];

const through = (dB: number): number => 10 ** (-dB / 10);
export const plain = (km: number): number => through(BEFORE * km);
export const converted = (km: number, efficiency: number): number => efficiency * through(AFTER * km);
/** Fiber length in km from which converting delivers more. */
export const breakEven = (efficiency: number): number => (-10 * Math.log10(efficiency)) / (BEFORE - AFTER) || 0;

const share = (v: number): string => {
  if (v >= 0.001) return (100 * v).toPrecision(3) + ' %';
  const [mantissa, exponent] = v.toExponential(1).split('e');
  return Number(mantissa) + ' × 10' + [...exponent].map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])).join('');
};

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber length', initial: '1', options: LENGTHS.map((v) => ({ value: String(v), label: v + ' km' })) },
    { key: 'efficiency', label: 'Converter efficiency', initial: '0.25', options: EFFICIENCIES.map((v) => ({ value: String(v), label: v * 100 + ' %' })) },
  ],
  run: ({ km, efficiency }) => {
    const L = Number(km), eta = Number(efficiency);
    if (!LENGTHS.includes(L) || !EFFICIENCIES.includes(eta)) throw new InputError('Choose a listed length and efficiency.');
    return [
      { label: 'Arrives at 854 nm, no converter', value: share(plain(L)) },
      { label: 'Arrives after one converter, at 1550 nm', value: share(converted(L, eta)) },
      { label: 'Better here', value: converted(L, eta) > plain(L) ? 'converting' : 'not converting' },
      { label: 'Converting wins beyond', value: breakEven(eta).toFixed(2) + ' km' },
      { label: 'Fiber loss used', value: '3 dB per km at 854 nm, 0.18 dB per km at 1550 nm (Krutyanskiy and others, PDF p. 1)' },
      { label: 'What this leaves out', value: 'Loss only: one converter, no noise, no couplings, no detector.' },
    ];
  },
};

const guesses = [0.2, 2, 20], start = breakEven(0.25);
export const guess = makeGuess({
  question: 'A converter passes 25% of photons. From about what fiber length does converting deliver more of them than not converting?',
  choices: ['about 200 m', 'about 2 km', 'about 20 km'],
  answer: guesses.map((g) => Math.abs(Math.log10(start / g))).reduce((best, d, i, all) => (d < all[best] ? i : best), 0),
  why: 'The converter costs about 6 dB at once and then saves about 2.8 dB every kilometer. Set the lab to 25% and compare 2 km with 5 km.',
});
