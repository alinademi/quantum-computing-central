// The ideal junction, I = I0 sin(delta) and V = (h/2e)/(2 pi) d(delta)/dt: a current-tunable, lossless inductor.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

const H = 6.62607015e-34, E = 1.602176634e-19; // exact in the SI
export const FLUX_QUANTUM = H / (2 * E);
const REDUCED = FLUX_QUANTUM / (2 * Math.PI);
const CURRENTS = [10, 30, 100]; // nA, made-up junctions

export const current = (critical: number, delta: number): number => critical * Math.sin(delta);
/** Inductance in henry at a steady bias, given as a fraction below 1 of the critical current. */
export const inductance = (critical: number, fraction: number): number => REDUCED / (critical * Math.sqrt((1 - fraction) * (1 + fraction)));
/** Stored energy in joules at phase delta. */
export const energy = (critical: number, delta: number): number => -REDUCED * critical * Math.cos(delta);
export const josephsonGHz = (critical: number): number => (REDUCED * critical) / H / 1e9;

export const mathLab: MathLab = {
  controls: [
    { key: 'critical', label: 'Critical current I0', initial: '30', options: CURRENTS.map((v) => ({ value: String(v), label: v + ' nA' })) },
    { key: 'bias', label: 'Steady current, as % of I0', initial: '0', hint: 'From 0 up to, but not including, 100.' },
  ],
  run: ({ critical, bias }) => {
    const nA = Number(critical);
    if (!CURRENTS.includes(nA)) throw new InputError('Choose a listed critical current.');
    const percent = parseBoundedDecimal(bias, 'Steady current', 0, 1000000, 8);
    if (percent >= 100) throw new InputError('Use a value below 100. At 100% the inductance grows without limit, and above it the ideal junction cannot carry the current without a voltage.');
    const I0 = nA * 1e-9, x = percent / 100;
    return [
      { label: 'Phase difference δ', value: ((Math.asin(x) * 180) / Math.PI).toFixed(2) + '°' },
      { label: 'Junction inductance', value: (inductance(I0, x) * 1e9).toFixed(2) + ' nH' },
      { label: 'Compared with no current', value: (inductance(I0, x) / inductance(I0, 0)).toFixed(3) + ' times' },
      { label: 'Energy scale EJ / h', value: josephsonGHz(I0).toFixed(2) + ' GHz' },
      { label: 'What this leaves out', value: 'Noise, switching to a voltage, other harmonics, energy loss and qubit energy levels.' },
    ];
  },
};

const ratio = inductance(1e-9, 0.9) / inductance(1e-9, 0), guesses = [1.1, 2.3, 10];
export const guess = makeGuess({
  question: 'A steady current of 90% of the critical current flows through a junction. How does its inductance compare with no current?',
  choices: ['about 1.1 times', 'about 2.3 times', 'about 10 times'],
  answer: guesses.map((g) => Math.abs(Math.log(ratio / g))).reduce((best, d, i, all) => (d < all[best] ? i : best), 0),
  why: 'The inductance is divided by cos δ, and sin δ = 0.9 gives cos δ of about 0.44. Set the lab to 90.',
});
