// The charge-qubit circuit of Koch and others (2007), solved exactly in the charge basis:
// H = 4 E_C (n - n_g)^2 - E_J cos(phi). Energies and frequencies are in units of E_C.
// The lab turns them into GHz with a made-up E_C/h of 200 MHz. No loss, noise over time, resonator or pulses.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

const EC_MHZ = 200;

/** The three lowest levels for E_J/E_C = ratio and stray charge ng, using charges -cut to cut. */
export function levels(ratio: number, ng: number, cut = 30): number[] {
  const diagonal = Array.from({ length: 2 * cut + 1 }, (_, i) => 4 * (i - cut - ng) ** 2);
  const hop = -ratio / 2;
  // Sturm count: how many eigenvalues of the tridiagonal matrix lie below x.
  const below = (x: number) => {
    let count = 0, pivot = 1;
    diagonal.forEach((d, i) => {
      pivot = d - x - (i ? hop * hop / pivot : 0) || 1e-300;
      if (pivot < 0) count++;
    });
    return count;
  };
  return [0, 1, 2].map((k) => {
    let low = -ratio - 1, high = diagonal[0] + ratio;
    for (let i = 0; i < 100; i++) {
      const middle = (low + high) / 2;
      if (below(middle) > k) high = middle;
      else low = middle;
    }
    return low;
  });
}

/** The step from level 0 to 1 (the qubit) and from 1 to 2. */
export function steps(ratio: number, ng: number, cut?: number) {
  const [a, b, c] = levels(ratio, ng, cut);
  return { first: b - a, second: c - b };
}

/** How far the qubit step moves as the stray charge goes from 0 to half an electron pair. */
export const swing = (ratio: number) => Math.abs(steps(ratio, 0).first - steps(ratio, 0.5).first);

const ghz = (ec: number) => `${(ec * EC_MHZ / 1000).toFixed(3)} GHz`;
const mhz = (ec: number) => `${ec < 0 ? '−' : ''}${Math.abs(ec * EC_MHZ).toFixed(0)} MHz`;
/** A frequency given in units of E_C, in the unit that suits its size. */
function size(ec: number) {
  const hz = ec * EC_MHZ * 1e6;
  const [unit, scale] = hz >= 1e6 ? ['MHz', 1e6] : hz >= 1e3 ? ['kHz', 1e3] : ['Hz', 1];
  return `${Number((hz / scale).toPrecision(hz / scale >= 100 ? 3 : 2))} ${unit}`;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'ratio', label: 'Josephson energy divided by charging energy (E_J/E_C)', initial: '50', hint: 'A number from 1 to 100. Transmon qubits are usually designed at 50 or more.' },
    { key: 'charge', label: 'Stray charge on the island, in electron pairs', initial: '0', options: ['0', '0.25', '0.5'].map((value) => ({ value, label: value })) },
  ],
  run: (values) => {
    if (!['0', '0.25', '0.5'].includes(values.charge)) throw new InputError('Choose from the menus.');
    const ratio = parseDecimal(values.ratio, 'The energy ratio', 1, 100);
    const { first, second } = steps(ratio, Number(values.charge));
    const formula = Math.sqrt(8 * ratio) - 1, error = 100 * (formula / first - 1);
    const percent = (second - first) / first * 100;
    return [
      { label: 'Stray charge used for the two steps below', value: `${values.charge} electron pairs` },
      { label: 'Step from level 0 to 1, which is the qubit', value: ghz(first) },
      { label: 'Step from level 1 to 2', value: ghz(second) },
      { label: 'Second step minus first, at this charge', value: `${mhz(second - first)} (${percent < 0 ? '−' : '+'}${Math.abs(percent).toFixed(1)}% of the first)` },
      { label: 'Move of the qubit step as the charge goes from 0 to 0.5', value: size(swing(ratio)) },
      { label: 'Textbook formula for the qubit step, good only for a large ratio', value: `${ghz(formula)}, ${Math.abs(error).toFixed(1)}% ${error < 0 ? 'below' : 'above'} the exact value at this charge` },
      { label: 'Textbook formula for second step minus first, good only for a large ratio', value: `−${EC_MHZ} MHz at any ratio` },
    ];
  },
};

const fall = swing(5) / swing(50);

export const guess = makeGuess({
  question: 'Stray charge can move the qubit frequency. Raise the Josephson energy from 5 to 50 times the charging energy. How much smaller does that move get?',
  choices: ['About 10 times smaller', 'About 100 times smaller', 'More than 10,000 times smaller'],
  answer: fall > 10_000 ? 2 : fall > 50 ? 1 : 0,
  why: 'The move falls exponentially with the ratio. The difference between the two steps shrinks much more slowly.',
});
