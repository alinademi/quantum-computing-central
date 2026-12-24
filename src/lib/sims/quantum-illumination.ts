// Quantum illumination, the idealized rule only: how many times larger the error exponent is than that of a
// coherent signal of the same mean photon number, in the limit of Tan et al. (2008: very faint signal, bright noise,
// weak reflection) with the two losses of Shapiro's review. It models no radar: no range, noise spectrum or receiver hardware.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Exponent gain with nothing lost: the best receiver, and the simpler designs. */
export const GAIN = { best: 4, simpler: 2 } as const;
/** Share of the stored idler that is left. */
export const KEPT = { none: 1, half: 0.5, quarter: 0.25 } as const;
export const CELLS = [1, 2, 4] as const;
type Receiver = keyof typeof GAIN;
type Lost = keyof typeof KEPT;

/** Splitting the stored idler over K cells leaves each cell 1/K of it, so it multiplies the share kept. */
export const ratio = (receiver: Receiver, lost: Lost, cells: number) => GAIN[receiver] * KEPT[lost] / cells;

export const verdict = (r: number) => (r > 1 ? 'The entangled signal is ahead' : r === 1 ? 'Tie: no gain' : 'The plain coherent signal is better');

export const mathLab: MathLab = {
  controls: [
    { key: 'receiver', label: 'Receiver', initial: 'best', options: [{ value: 'best', label: 'Best (very hard to build)' }, { value: 'simpler', label: 'A simpler design' }] },
    { key: 'lost', label: 'Kept partner (idler) lost while waiting', initial: 'none', options: [{ value: 'none', label: 'None' }, { value: 'half', label: 'Half' }, { value: 'quarter', label: 'Three quarters' }] },
    { key: 'cells', label: 'Places looked at with one pulse', initial: '1', options: CELLS.map((k) => ({ value: String(k), label: String(k) })) },
  ],
  run: (values) => {
    const { receiver, lost, cells } = values;
    if (!Object.hasOwn(GAIN, receiver) || !Object.hasOwn(KEPT, lost) || !CELLS.some((k) => String(k) === cells)) throw new InputError('Choose from the menus.');
    const x = ratio(receiver as Receiver, lost as Lost, Number(cells));
    return [
      { label: 'Error exponent compared with a coherent signal of the same mean photon number, in the limit', value: `${x} ${x === 1 ? 'time' : 'times'} (${(10 * Math.log10(x)).toFixed(1)} dB)` },
      { label: 'Which is better', value: verdict(x) },
      { label: 'What the figure is', value: 'The limit for an ever fainter signal in bright noise. With 0.01 signal photons per mode, noise of 20 photons and 1% coming back, the best figure is about 3.2' },
    ];
  },
};

export const guess = makeGuess({
  question: 'The best receiver is used, but three quarters of the kept partner is lost while it waits. In the limit of a very faint signal and bright noise, what gain in the error exponent is left over a coherent signal of the same mean photon number?',
  choices: ['4 times', '2 times', 'No gain: a tie'],
  answer: [4, 2, 1].indexOf(ratio('best', 'quarter', 1)),
  why: 'In the limit, the best receiver gives 4 times the exponent of a coherent signal of the same mean photon number, times the share of the partner that is left. 4 times one quarter is 1.',
});
