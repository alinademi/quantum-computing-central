// N atoms, each a spin 1/2, all pointing along x, then twisted by H = χ J_z² (one-axis twisting, ħ = 1).
// μ = 2χt. The state stays symmetric, so N + 1 amplitudes in the basis J_z = m hold it exactly.
// Assumes no noise and a perfect readout. Not a model of light.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab, type MathValues } from './math-lab.ts';

export const ATOMS = [10, 20, 100];

/** Amplitudes c_k for m = N/2 - k after the twist U = exp(-i μ J_z² / 2). */
export function twisted(N: number, mu: number) {
  const re: number[] = [], im: number[] = [];
  let c = 2 ** (-N / 2);
  for (let k = 0; k <= N; k++) {
    const m = N / 2 - k;
    re.push(c * Math.cos((mu * m * m) / 2));
    im.push(-c * Math.sin((mu * m * m) / 2));
    c *= Math.sqrt((N - k) / (k + 1));
  }
  return { re, im };
}

/** Arrow length ⟨J_x⟩, the smallest and largest variance across it, and the squeezing number ξ². */
export function squeezing(N: number, mu: number) {
  const { re, im } = twisted(N, mu), J = N / 2;
  // <J+>, <J+²>, <J+ J_z + J_z J+> and <J_z²> from the amplitudes. J+ takes m = J - k to m + 1 = J - (k - 1).
  const raise = (k: number) => Math.sqrt(J * (J + 1) - (J - k) * (J - k + 1));
  const pair = (a: number, b: number) => [re[a] * re[b] + im[a] * im[b], re[a] * im[b] - im[a] * re[b]];
  let x = 0, y = 0, zz = 0, twoRe = 0, zIm = 0;
  for (let k = 0; k <= N; k++) {
    const m = J - k;
    zz += m * m * (re[k] ** 2 + im[k] ** 2);
    if (k >= 1) {
      const [pr, pi] = pair(k - 1, k);
      x += raise(k) * pr;
      y += raise(k) * pi;
      zIm += raise(k) * (2 * m + 1) * pi;
    }
    if (k >= 2) twoRe += raise(k) * raise(k - 1) * pair(k - 2, k)[0];
  }
  const yy = (J * (J + 1) - zz) / 2 - twoRe / 2 - y * y;
  const cov = zIm / 2;
  const half = (yy + zz) / 2, gap = Math.hypot((yy - zz) / 2, cov);
  const low = half - gap, high = half + gap;
  // With the arrow gone there is no direction to measure from, so ξ² has no value.
  const xi2 = Math.abs(x) < 1e-6 * N ? null : (N * low) / (x * x);
  return { arrow: x, low, high, xi2 };
}

const show = (x: number) => Number(x.toPrecision(4)).toString();

export const mathLab: MathLab = {
  controls: [
    { key: 'atoms', label: 'Atoms', initial: '10', options: ATOMS.map((n) => ({ value: String(n), label: String(n) })) },
    { key: 'twist', label: 'Twist strength μ', initial: '0.4', hint: 'A decimal from 0 to 3. 0 means no twist.' },
  ],
  run(values: MathValues) {
    const N = Number(values.atoms);
    if (!ATOMS.includes(N)) throw new InputError('Choose 10, 20 or 100 atoms.');
    const mu = parseDecimal(values.twist, 'Twist strength', 0, 3);
    const s = squeezing(N, mu);
    const none = 'no value: the arrow is too short';
    return [
      { label: 'Arrow length (N/2 when all atoms agree)', value: show(Math.abs(s.arrow) < 1e-6 * N ? 0 : s.arrow) },
      { label: 'Smallest variance across the arrow (N/4 with no twist)', value: show(s.low) },
      { label: 'Largest variance across the arrow', value: show(s.high) },
      { label: 'Squeezing number ξ² (below 1 beats separate atoms)', value: s.xi2 === null ? none : show(s.xi2) },
      { label: 'Gain in decibels (below 0 is worse than no twist)', value: s.xi2 === null ? none : (-10 * Math.log10(s.xi2)).toFixed(2) },
      { label: 'Error of a phase from one run (rad)', value: s.xi2 === null ? none : show(Math.sqrt(s.xi2 / N)) },
      { label: 'The same with no twist, 1/√N', value: show(1 / Math.sqrt(N)) },
    ];
  },
};

const later = squeezing(10, 0.8).xi2!, best = squeezing(10, 0.4).xi2!;
export const guess = makeGuess({
  question: 'With 10 atoms, a twist of 0.4 is about the best. You twist twice as long, 0.8. What happens to the error?',
  choices: ['It shrinks further', 'It stays about the same', 'It ends up worse than with no twist at all'],
  answer: later > 1 ? 2 : later < 0.9 * best ? 0 : 1,
  why: 'Set 10 atoms and twist 0.8: the squeezing number is 1.451, above 1. The spread has curled round the sphere and the arrow has shortened.',
});
