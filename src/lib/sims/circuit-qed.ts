// A transmon next to one resonator mode: the transmon as an oscillator with anharmonicity alpha, the
// coupling g keeping the total number of excitations. Frequencies over 2 pi, in MHz; delta is the
// qubit frequency minus the resonator frequency. No drive, loss, counter-rotating terms or real
// transmon levels.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** The shift of a two-level qubit, g²/Δ. */
export const twoLevelShift = (g: number, delta: number) => (g * g) / delta;

/** The transmon shift to second order, using its three lowest levels. */
export const transmonShift = (g: number, delta: number, alpha: number) => (g * g * alpha) / (delta * (delta + alpha)) || 0;

/** Eigenvalues and eigenvectors of a small real symmetric matrix, by Jacobi rotations. */
function eigen(matrix: number[][]): { value: number; vector: number[] }[] {
  const n = matrix.length, a = matrix.map((r) => [...r]);
  const v = a.map((_, i) => a.map((__, j) => Number(i === j)));
  for (let sweep = 0; sweep < 30; sweep++) {
    for (let p = 0; p < n - 1; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-12) continue;
      const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = (theta < 0 ? -1 : 1) / (Math.abs(theta) + Math.hypot(theta, 1)), c = 1 / Math.hypot(t, 1), s = t * c;
      for (const row of [...a, ...v]) [row[p], row[q]] = [c * row[p] - s * row[q], s * row[p] + c * row[q]];
      for (let k = 0; k < n; k++) [a[p][k], a[q][k]] = [c * a[p][k] - s * a[q][k], s * a[p][k] + c * a[q][k]];
    }
  }
  return a.map((_, i) => ({ value: a[i][i], vector: v.map((row) => row[i]) }));
}

/** The level that grows out of basis state i: the eigenvalue whose eigenvector holds most of it. */
const dressed = (matrix: number[][], i: number) =>
  eigen(matrix).reduce((best, e) => (Math.abs(e.vector[i]) > Math.abs(best.vector[i]) ? e : best)).value;

/** Half the change of the resonator frequency between qubit 1 and qubit 0, from exact diagonalization. */
export function exactShift(g: number, delta: number, alpha: number): number {
  // Energies are counted from n photons of the bare resonator, so the resonator frequency drops out.
  const one = [[delta, g], [g, 0]]; // qubit 1; one photon
  const r = Math.SQRT2 * g;
  const two = [[2 * delta + alpha, r, 0], [r, delta, r], [0, r, 0]]; // qubit 2; one and one; two photons
  return (dressed(two, 1) - dressed(one, 0) - dressed(one, 1)) / 2;
}

const G = ['10', '50', '100', '200'];
const DELTA = ['-1500', '-1000', '1500'];
const ALPHA = ['-300', '-200', '-100000', '0'];
const label = (v: string) => Number(v).toLocaleString('en-US').replace('-', '−');
const signed = (x: number, digits: number) => {
  const s = Math.abs(x).toFixed(digits);
  return `${Number(s) === 0 ? '' : x < 0 ? '−' : '+'}${s} MHz`;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'g', label: 'Coupling g, in MHz', initial: '100', options: G.map((value) => ({ value, label: value })) },
    { key: 'delta', label: 'Detuning Δ, qubit minus resonator, in MHz', initial: '-1500', options: DELTA.map((value) => ({ value, label: label(value) })) },
    { key: 'alpha', label: 'Anharmonicity α of the qubit, in MHz', initial: '-300', options: ALPHA.map((value) => ({ value, label: value === '-100000' ? `${label(value)} (nearly two levels)` : label(value) })) },
  ],
  run: ({ g, delta, alpha }) => {
    if (!G.includes(g) || !DELTA.includes(delta) || !ALPHA.includes(alpha)) throw new InputError('Choose from the menus.');
    const [c, d, a] = [Number(g), Number(delta), Number(alpha)];
    const exact = exactShift(c, d, a);
    return [
      { label: 'Shift χ, two-level formula', value: signed(twoLevelShift(c, d), 3) },
      { label: 'Shift χ, transmon formula', value: signed(transmonShift(c, d, a), 3) },
      { label: 'Shift χ, exact for this model', value: signed(exact, 3) },
      { label: 'Resonator frequency, qubit 1 minus qubit 0 (2χ)', value: signed(2 * exact, 2) },
      { label: 'Share of the resonator loss rate the qubit picks up, (g/Δ)²', value: `${Number((100 * (c / d) ** 2).toPrecision(3))}%` },
    ];
  },
};

const CHOICES = [['About −6.7 MHz', -6.7], ['About −1.1 MHz', -1.1], ['Zero', 0]] as const;
const shown = exactShift(100, -1500, -300);
const nearest = CHOICES.reduce((best, c) => (Math.abs(c[1] - shown) < Math.abs(best[1] - shown) ? c : best));

export const guess = makeGuess({
  question: 'A transmon sits 1,500 MHz below its resonator, with coupling 100 MHz and anharmonicity −300 MHz. The two-level formula g²/Δ gives a shift of −6.7 MHz. What is the shift χ of this transmon?',
  choices: CHOICES.map((c) => c[0]),
  answer: CHOICES.indexOf(nearest),
  why: 'The third level of the transmon pushes back and cancels most of the shift. The lab starts at this setting: compare its first three rows.',
});
