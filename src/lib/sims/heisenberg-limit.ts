// Error of one phase estimate from N probes, as closed formulas. Probes do not interact.
// Phase noise: each probe keeps a share eta of its phase contrast. Photon loss: each photon arrives with chance eta, in both arms.
// Errors are for one run, at the best phase, with a perfect readout.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab, type MathValues } from './math-lab.ts';

export type Noise = 'none' | 'phase' | 'photon';

/** N probes used one by one. */
export const separate = (N: number, noise: Noise, eta: number) =>
  1 / (noise === 'none' ? Math.sqrt(N) : noise === 'phase' ? Math.sqrt(N) * eta : Math.sqrt(N * eta));

/** A GHZ state (phase noise) or a NOON state (photon loss) of all N probes. */
export const entangled = (N: number, noise: Noise, eta: number) =>
  1 / (N * (noise === 'none' ? 1 : noise === 'phase' ? eta ** N : eta ** (N / 2)));

/** The share eta above which the entangled state beats separate probes, for N >= 2. */
export const threshold = (N: number, noise: 'phase' | 'photon') => N ** (-1 / ((noise === 'phase' ? 2 : 1) * (N - 1)));

/** Demkowicz-Dobrzański, Kołodyński and Guţă (2012), Table I: no state of N probes does better. */
export const floor = (N: number, noise: 'phase' | 'photon', eta: number) =>
  noise === 'phase' ? Math.sqrt(1 - eta * eta) / (eta * Math.sqrt(N)) : Math.sqrt((1 - eta) / (eta * N));

const show = (x: number) => (x >= 1e6 ? x.toExponential(2) : Number(x.toPrecision(4)).toString());

export const mathLab: MathLab = {
  controls: [
    { key: 'probes', label: 'Probes N', initial: '10', options: [2, 10, 100].map((n) => ({ value: String(n), label: String(n) })) },
    {
      key: 'noise', label: 'Noise', initial: 'none',
      options: [{ value: 'none', label: 'None' }, { value: 'phase', label: 'Phase noise' }, { value: 'photon', label: 'Photon loss' }],
    },
    { key: 'eta', label: 'Share that survives, η', initial: '0.9', hint: 'A decimal from 0.1 to 1. Not used with no noise.' },
  ],
  run(values: MathValues) {
    const N = Number(values.probes), noise = values.noise as Noise;
    if (![2, 10, 100].includes(N) || !['none', 'phase', 'photon'].includes(noise)) throw new InputError('Choose a listed N and noise.');
    const eta = parseDecimal(values.eta, 'Share that survives', 0.1, 1);
    const one = separate(N, noise, eta), all = entangled(N, noise, eta);
    const name = noise === 'photon' ? 'NOON' : 'GHZ';
    return [
      { label: 'Error with separate probes (rad)', value: show(one) },
      { label: `Error with a ${name} state (rad)`, value: show(all) },
      { label: 'More precise here', value: Math.abs(all - one) < 1e-12 * one ? 'a tie' : all < one ? `the ${name} state` : 'separate probes' },
      { label: `The ${name} state wins when η is above`, value: noise === 'none' ? 'no noise: it always wins' : threshold(N, noise).toFixed(3) },
      {
        label: 'Limit for any state of N probes (rad)',
        value: noise === 'none' ? `${show(1 / N)} (1/N)` : eta === 1 ? `${show(1 / N)} (1/N: nothing is lost)` : `${show(floor(N, noise, eta))} (reported noise floor)`,
      },
    ];
  },
};

const one = separate(10, 'phase', 0.85), all = entangled(10, 'phase', 0.85);
export const guess = makeGuess({
  question: 'Ten probes, and each keeps 85% of its phase. Which gives the smaller error: one GHZ state of all ten, or ten separate probes?',
  choices: ['The GHZ state', 'The ten separate probes', 'They tie'],
  answer: Math.abs(all - one) < 0.01 ? 2 : all < one ? 0 : 1,
  why: 'Set 10 probes, phase noise, η = 0.85: separate probes give 0.3721 rad and the GHZ state 0.5079 rad. All ten must keep their phase at once, and 0.85 to the power 10 is about 0.2.',
});
