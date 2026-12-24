// One qubit, L layers of X, each followed by noise with three equal Pauli rates. The layer shrinks <Z> by f = 1 - noise.
// Removing all of it costs gamma^2 = f^(-3L) times more randomizations. The IBM Estimator's PEC caps that factor
// (max_overhead) and then keeps a share of the noise: clip(1 - ln(cap) / ln(gamma^2), 0, 1), as in qiskit-mitigation pec.py.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const NOISE = [0.005, 0.01, 0.02, 0.05];
export const LAYERS = [20, 50, 100, 200];
/** Mitiq's default precision for execute_with_pec. */
const PRECISION = 0.03;

export function run(noise: number, layers: number, cap: number | null) {
  const f = 1 - noise;
  const overhead = f ** (-3 * layers);
  const kept = cap === null ? 0 : overhead === 1 ? 1 : Math.min(1, Math.max(0, 1 - Math.log(cap) / Math.log(overhead)));
  return {
    noisy: f ** layers,
    overhead,
    kept,
    used: cap === null ? overhead : Math.min(overhead, cap),
    value: f ** (kept * layers),
    samples: overhead / PRECISION ** 2,
  };
}

/** Whole numbers with commas; from a million up, a power of ten. */
function count(x: number): string {
  if (x < 1e6) return Number(x.toPrecision(3)).toLocaleString('en-US');
  const [m, e] = x.toExponential(1).split('e+');
  return `${m} × 10^${e}`;
}
const factor = (x: number) => (x < 100 ? x.toFixed(1) : count(x));

const CAPS = [
  { value: '100', label: '100 (the default)' },
  { value: '1000', label: '1000' },
  { value: 'none', label: 'No limit' },
];

export const mathLab: MathLab = {
  controls: [
    { key: 'noise', label: 'Noise per layer', initial: '0.02', options: NOISE.map((x) => ({ value: String(x), label: `${100 * x}%` })) },
    { key: 'layers', label: 'Layers', initial: '100', options: LAYERS.map((x) => ({ value: String(x), label: String(x) })) },
    { key: 'cap', label: 'max_overhead', initial: '100', options: CAPS },
  ],
  run: ({ noise, layers, cap }) => {
    if (!NOISE.includes(Number(noise))) throw new InputError('Noise per layer: choose one of the listed values.');
    if (!LAYERS.includes(Number(layers))) throw new InputError('Layers: choose one of the listed values.');
    if (!CAPS.some((x) => x.value === cap)) throw new InputError('max_overhead: choose one of the listed values.');
    const r = run(Number(noise), Number(layers), cap === 'none' ? null : Number(cap));
    return [
      { label: 'No mitigation (the ideal value is 1)', value: r.noisy.toFixed(4) },
      { label: 'Extra work needed to remove all the noise (γ²)', value: `${factor(r.overhead)} times` },
      { label: 'Extra work used (never above the cap)', value: `${factor(r.used)} times` },
      { label: 'Share of the noise left in', value: `${(100 * r.kept).toFixed(1)}%` },
      { label: 'PEC value with this cap, average over all random draws', value: r.value.toFixed(4) },
      { label: 'Mitiq default number of samples for full removal, (γ/0.03)², same γ, no cap', value: count(r.samples) },
    ];
  },
};

const choices = ['1.00', '0.62', '0.13'] as const;
const shown = run(0.02, 100, 100).value;
export const guess = makeGuess({
  question: 'In the lab’s toy, PEC is on with the default cap. Without mitigation the value is 0.13, and the ideal value is 1. What comes back on average?',
  choices,
  answer: choices.map(Number).indexOf(choices.map(Number).reduce((best, x) => (Math.abs(x - shown) < Math.abs(best - shown) ? x : best))),
  why: 'Removing all the noise needs about 429 times more work. IBM’s default cap, as of 24 December 2026, allows 100, so 24% of the noise stays in and the value is 0.62. Pick “No limit” to see 1.',
});
