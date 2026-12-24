// Quantum illumination, the idealized rule only: how many times larger the error exponent is than that of a
// coherent signal of the same mean photon number, in the regime of Tan et al. (2008) with the two losses of
// Shapiro's review. It models no radar: no range, noise spectrum or receiver hardware.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Exponent gain with nothing lost: the best receiver, and the simpler designs. */
export const GAIN = { best: 4, simpler: 2 } as const;
/** Share of the stored idler that is left. */
export const KEPT = { none: 1, half: 0.5, quarter: 0.25 } as const;
export const CELLS = [1, 2, 4] as const;
export const SETTINGS = { kappa: 0.01, ns: 0.01, nb: 20, modes: 1e6 } as const;
type Receiver = keyof typeof GAIN;
type Lost = keyof typeof KEPT;

/** Splitting the stored idler over K cells leaves each cell 1/K of it, so it multiplies the share kept. */
export const ratio = (receiver: Receiver, lost: Lost, cells: number) => GAIN[receiver] * KEPT[lost] / cells;

/** Upper bound on the error probability (target or none equally likely), bright-noise formulas. r = 1 is the coherent signal. */
export const errorBound = (r: number) => Math.exp(-r * SETTINGS.modes * SETTINGS.kappa * SETTINGS.ns / (4 * SETTINGS.nb)) / 2;

export const verdict = (r: number) => (r > 1 ? 'The entangled signal is ahead' : r === 1 ? 'Tie: no gain' : 'The plain coherent signal is better');

const atMost = (p: number) => 'at most ' + Number((100 * p).toPrecision(3)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'receiver', label: 'Receiver', initial: 'best', options: [{ value: 'best', label: 'The best possible (very hard to build)' }, { value: 'simpler', label: 'A simpler design' }] },
    { key: 'lost', label: 'Kept partner (idler) lost while waiting', initial: 'none', options: [{ value: 'none', label: 'None' }, { value: 'half', label: 'Half' }, { value: 'quarter', label: 'Three quarters' }] },
    { key: 'cells', label: 'Places looked at with one pulse', initial: '1', options: CELLS.map((k) => ({ value: String(k), label: String(k) })) },
  ],
  run: (values) => {
    const { receiver, lost, cells } = values;
    if (!Object.hasOwn(GAIN, receiver) || !Object.hasOwn(KEPT, lost) || !CELLS.some((k) => String(k) === cells)) throw new InputError('Choose from the menus.');
    const x = ratio(receiver as Receiver, lost as Lost, Number(cells));
    return [
      { label: 'Error exponent compared with a coherent signal of the same mean photon number, in this regime', value: `${x} ${x === 1 ? 'time' : 'times'} (${(10 * Math.log10(x)).toFixed(1)} dB)` },
      { label: 'Which is better', value: verdict(x) },
      { label: 'Coherent signal: error chance, upper bound', value: atMost(errorBound(1)) },
      { label: 'Entangled signal: error chance, upper bound', value: atMost(errorBound(x)) },
      { label: 'Settings of both bounds', value: '0.01 signal photons per mode, noise of 20 photons per mode, 1% of the signal comes back, a million modes, target or no target equally likely' },
    ];
  },
};

export const guess = makeGuess({
  question: 'The best receiver is used, but three quarters of the kept partner is lost while it waits. What gain in the error exponent is left over a coherent signal of the same mean photon number, in this regime?',
  choices: ['4 times', '2 times', 'No gain: a tie'],
  answer: [4, 2, 1].indexOf(ratio('best', 'quarter', 1)),
  why: 'The exponent ratio is 4 times the share of the partner that is left: 4 times one quarter is 1.',
});
