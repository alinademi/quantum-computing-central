// The transmon of Koch and others (2007): H = 4 E_C (n - n_g)^2 - E_J cos(phi), solved in the charge basis.
// Energies are in units of E_C. The lab fixes E_J/h at 15 GHz and gets E_C from the capacitance.
// No time, pulses, loss, noise, parity jumps or resonator.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

const EJ_GHZ = 15;
const E = 1.602176634e-19, H = 6.62607015e-34; // exact SI values

/** E_C/h = e^2 / (2 C h), in GHz, for a capacitance in femtofarads. */
export const chargingGHz = (fF: number): number => E * E / (2 * fF * 1e-15 * H) / 1e9;

/** The five lowest levels for E_J/E_C = ratio and offset charge ng, using charges -cut to cut. */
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
  return [0, 1, 2, 3, 4].map((k) => {
    let low = -ratio - 1, high = Math.max(diagonal[0], diagonal[2 * cut]) + ratio;
    for (let i = 0; i < 100; i++) {
      const middle = (low + high) / 2;
      if (below(middle) > k) high = middle;
      else low = middle;
    }
    return low;
  });
}

/** How far level m moves between offset charge 0 and 1/2. */
export const spread = (ratio: number, m: number, cut?: number): number =>
  Math.abs(levels(ratio, 0.5, cut)[m] - levels(ratio, 0, cut)[m]);

const factorial = (m: number): number => (m < 2 ? 1 : m * factorial(m - 1));

/** The size of Koch and others' equation 2.5, the leading order for a large ratio. */
export const leadingSpread = (ratio: number, m: number): number =>
  2 ** (4 * m + 5) / factorial(m) * Math.sqrt(2 / Math.PI) * (ratio / 2) ** (m / 2 + 0.75) * Math.exp(-Math.sqrt(8 * ratio));

/** A frequency given in GHz, in the unit that suits its size. */
function size(ghz: number): string {
  const hz = ghz * 1e9;
  const [unit, scale] = hz >= 1e9 ? ['GHz', 1e9] : hz >= 1e6 ? ['MHz', 1e6] : hz >= 1e3 ? ['kHz', 1e3] : ['Hz', 1];
  return `${Number((hz / scale).toPrecision(3))} ${unit}`;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'capacitance', label: 'Total capacitance across the junction, fF', initial: '65', hint: 'From 11 to 129. A larger added capacitor means a larger number.' },
    { key: 'level', label: 'Level whose spread is shown', initial: '1', options: ['0', '1', '2', '3'].map((value) => ({ value, label: value })) },
  ],
  run: ({ capacitance, level }) => {
    if (!['0', '1', '2', '3'].includes(level)) throw new InputError('Choose a listed level.');
    const ec = chargingGHz(parseDecimal(capacitance, 'The capacitance', 11, 129));
    const ratio = EJ_GHZ / ec, m = Number(level);
    const half = levels(ratio, 0.5), zero = levels(ratio, 0);
    const first = half[1] - half[0], second = half[2] - half[1];
    const exact = spread(ratio, m), leading = leadingSpread(ratio, m);
    return [
      { label: 'Charging energy divided by Planck’s constant', value: size(ec) },
      { label: 'Josephson energy divided by charging energy', value: ratio.toFixed(1) },
      { label: 'Step from level 0 to 1, at offset charge 1/2', value: `${(first * ec).toFixed(3)} GHz` },
      { label: 'Second step minus first, at offset charge 1/2', value: `${second < first ? '−' : '+'}${Math.abs((second - first) * ec * 1000).toFixed(0)} MHz` },
      { label: 'Spread of the step from 0 to 1, between offset charge 0 and 1/2', value: size(Math.abs(first - (zero[1] - zero[0])) * ec) },
      { label: `Spread of level ${m}, between offset charge 0 and 1/2`, value: size(exact * ec) },
      { label: `Leading-order formula for the spread of level ${m}`, value: size(leading * ec) },
      { label: 'Formula divided by the exact value', value: (leading / exact).toFixed(2) },
    ];
  },
};

const factor = spread(50, 3) / spread(50, 0);

export const guess = makeGuess({
  question: 'The Josephson energy is 50 times the charging energy. Stray charge can move every level. How much farther does it move level 3 than level 0?',
  choices: ['About as far', 'About 4 times as far', 'More than 10,000 times as far'],
  answer: factor > 10_000 ? 2 : factor > 2 ? 1 : 0,
  why: 'Set 65 fF, where the ratio is about 50, and compare the spread of level 0 with that of level 3. Each level higher is far less protected.',
});
