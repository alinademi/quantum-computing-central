// Two telescopes, one star photon. Counts only: how fine an angle the spacing can resolve, what would be
// left of the light in optical fiber, and how many entangled pairs a scheme asks for. Air turbulence,
// detector noise, memory errors and how bright the star is are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const WAVE = 1.55e-6; // m
const LOSS = 0.2; // dB per km of fiber at that wavelength
const MAS = (180 / Math.PI) * 3600 * 1000; // milliarcseconds in a radian

const positive = (x: number) => {
  if (!(Number.isFinite(x) && x > 0)) throw new InputError('The number must be above zero.');
  return x;
};

/** Angle scale of two telescopes km apart: wavelength over spacing. */
export const angleMas = (km: number): number => (WAVE / (positive(km) * 1000)) * MAS;

/** Share of the light left if it is carried in fiber to a halfway point, so each path is km/2. */
export const fiberShare = (km: number): number => 10 ** (-(LOSS * positive(km)) / 2 / 10);

/** Binary digits that name one of the time bins, or none: ceil(log2(bins + 1)). */
export function codedPairs(bins: number): number {
  if (!(Number.isInteger(bins) && bins >= 1)) throw new InputError('The number of time bins must be a whole number above zero.');
  return bins.toString(2).length;
}

const whole = (n: number) => n.toLocaleString('en-US');
const options = (values: string[], label: (v: string) => string) => values.map((value) => ({ value, label: label(value) }));
const LENGTHS = ['0.33', '1', '10', '100'], BINS = ['10', '1000', '1000000'];

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Spacing of the two telescopes, km', initial: '1', options: options(LENGTHS, (v) => v) },
    { key: 'bins', label: 'Time bins for each star photon', initial: '1000', options: options(BINS, (v) => whole(Number(v))) },
  ],
  run: ({ km, bins }) => {
    if (!LENGTHS.includes(km) || !BINS.includes(bins)) throw new InputError('Choose from the menus.');
    return [
      { label: 'Finest angle scale, at a wavelength of 1.55 micrometres', value: `${Number(angleMas(Number(km)).toPrecision(2))} milliarcseconds` },
      { label: 'Share left if the light went by fiber to a halfway point, at 0.2 dB per km (the CHARA telescope array uses vacuum tubes instead)', value: `${Math.round(100 * fiberShare(Number(km)))}%` },
      { label: 'Entangled pairs for each star photon, one for every time bin', value: whole(Number(bins)) },
      { label: 'Entangled pairs with a memory code, in theory', value: whole(codedPairs(Number(bins))) },
    ];
  },
};

const pairs = codedPairs(1000);

export const guess = makeGuess({
  question: 'A star photon arrives in one of 1,000 time bins. With a memory code, about how many entangled pairs does reading it take?',
  choices: ['10', '32', '1,000'],
  answer: pairs === 10 ? 0 : pairs === 32 ? 1 : 2,
  why: 'Ten binary digits are enough to name one bin out of 1,000. Choose 1,000 time bins in the lab to see both counts.',
});
