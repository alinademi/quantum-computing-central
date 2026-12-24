// Quantum volume model circuits of Cross and others: m qubits, m layers, each layer a random pairing with a
// random two-qubit gate on every pair. The circuits are fixed by a seed, so every visit shows the same ones.
// The noise is a single mix of the ideal output with uniformly random output, chosen by the reader.
import { makeGuess } from '../guess.ts';
import { basis, c, rng, type C, type State } from '../quantum.ts';
import { defaults, type MathLab } from './math-lab.ts';

export const WIDTHS = [2, 3, 4] as const;
export const SHARES = [1, 0.75, 0.5, 0.25] as const;
export const COUNTS = [100, 1000, 5000] as const;
const CIRCUITS = 100, SEED = 150;

type Gate = { a: number; b: number; u: C[][] };
export type Circuit = Gate[][];

/** Apply a 4 x 4 matrix to qubits a and b; a is the high bit of the pair, qubit 0 the leftmost. */
export function applyTwo(s: State, u: C[][], a: number, b: number): State {
  const n = Math.log2(s.length), high = 1 << (n - 1 - a), low = 1 << (n - 1 - b), out = s.slice();
  for (let i = 0; i < s.length; i++) {
    if (i & (high | low)) continue;
    const at = [i, i | low, i | high, i | high | low];
    for (let row = 0; row < 4; row++) {
      let re = 0, im = 0;
      for (let col = 0; col < 4; col++) {
        const e = u[row][col], v = s[at[col]];
        re += e.re * v.re - e.im * v.im;
        im += e.re * v.im + e.im * v.re;
      }
      out[at[row]] = c(re, im);
    }
  }
  return out;
}

/** A uniformly random 4 x 4 unitary: make four random Gaussian vectors orthonormal. */
function randomGate(r: () => number): C[][] {
  const gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const columns: C[][] = [];
  while (columns.length < 4) {
    let v = Array.from({ length: 4 }, () => c(gauss(), gauss()));
    for (const u of columns) {
      let re = 0, im = 0;
      u.forEach((a, k) => { re += a.re * v[k].re + a.im * v[k].im; im += a.re * v[k].im - a.im * v[k].re; });
      v = v.map((x, k) => c(x.re - (re * u[k].re - im * u[k].im), x.im - (re * u[k].im + im * u[k].re)));
    }
    const size = Math.sqrt(v.reduce((t, x) => t + x.re * x.re + x.im * x.im, 0));
    columns.push(v.map((x) => c(x.re / size, x.im / size)));
  }
  return [0, 1, 2, 3].map((row) => columns.map((column) => column[row]));
}

export function circuits(m: number, count = CIRCUITS, seed = SEED): Circuit[] {
  const r = rng(seed);
  return Array.from({ length: count }, () => Array.from({ length: m }, () => {
    const order = Array.from({ length: m }, (_, q) => q);
    for (let i = m - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return Array.from({ length: Math.floor(m / 2) }, (_, g) => ({ a: order[2 * g], b: order[2 * g + 1], u: randomGate(r) }));
  }));
}

export function probabilities(m: number, circuit: Circuit): number[] {
  return circuit.flat().reduce((s, g) => applyTwo(s, g.u, g.a, g.b), basis(m, 0)).map((z) => z.re * z.re + z.im * z.im);
}

/** The heavy outputs are those more likely than the median; share is how often an ideal run gives one. */
export function heavy(p: number[]) {
  const sorted = [...p].sort((x, y) => x - y), half = sorted.length / 2;
  const median = (sorted[half - 1] + sorted[half]) / 2;
  const outputs = p.map((_, i) => i).filter((i) => p[i] > median);
  return { median, outputs, share: outputs.reduce((t, i) => t + p[i], 0) };
}

export function average(m: number, count = CIRCUITS, seed = SEED): number {
  return circuits(m, count, seed).reduce((t, circuit) => t + heavy(probabilities(m, circuit)).share, 0) / count;
}

/** The pass rule of the 2019 paper: two standard errors below the average, one trial for each circuit. */
export const lowerBound = (share: number, count: number) => share - 2 * Math.sqrt((share * (1 - share)) / count);

// The same 100 circuits feed every setting of one width, so each width is worked out once.
const fixed = new Map<number, { first: number[]; ideal: number; uniform: number }>();
function summary(m: number) {
  if (!fixed.has(m)) {
    const all = circuits(m).map((circuit) => { const p = probabilities(m, circuit); return { p, h: heavy(p) }; });
    fixed.set(m, {
      first: all[0].p,
      ideal: all.reduce((t, x) => t + x.h.share, 0) / all.length,
      uniform: all.reduce((t, x) => t + x.h.outputs.length / x.p.length, 0) / all.length,
    });
  }
  return fixed.get(m)!;
}

const percent: Record<string, string> = { '1': '100% (perfect machine)', '0.75': '75%', '0.5': '50%', '0.25': '25%' };

export const mathLab: MathLab = {
  controls: [
    { key: 'width', label: 'Qubits and layers', initial: '4', options: WIDTHS.map((m) => ({ value: String(m), label: String(m) })) },
    { key: 'share', label: 'Share of the ideal signal', initial: '1', options: SHARES.map((f) => ({ value: String(f), label: percent[String(f)] })) },
    { key: 'count', label: 'Circuits in the what-if', initial: '100', options: COUNTS.map((n) => ({ value: String(n), label: n.toLocaleString('en-US') })) },
  ],
  run: ({ width, share, count }) => {
    const m = Number(width), f = Number(share), n = Number(count), { first, ideal, uniform } = summary(m);
    const one = heavy(first), bits = (i: number) => i.toString(2).padStart(m, '0');
    const noisy = (x: number, rest: number) => f * x + (1 - f) * rest;
    const average = noisy(ideal, uniform), bound = lowerBound(average, n);
    return [
      { label: 'Circuit 1 of 100: middle (median) ideal chance', value: one.median.toFixed(3) },
      { label: 'Circuit 1: heavy outputs and their ideal chances', value: one.outputs.map((i) => bits(i) + ' ' + first[i].toFixed(3)).join('; ') },
      { label: 'Circuit 1: share of runs that give a heavy output', value: 'ideal: ' + one.share.toFixed(3) + ', with this noise: ' + noisy(one.share, one.outputs.length / first.length).toFixed(3) },
      { label: 'Average of the 100 fixed circuits', value: 'ideal: ' + ideal.toFixed(3) + ', with this noise: ' + average.toFixed(3) },
      { label: 'What if the average stayed there over ' + n.toLocaleString('en-US') + ' circuits: lower bound', value: bound.toFixed(4) },
      { label: 'Pass mark', value: 'The lower bound must be above 2/3, about 0.6667' },
      { label: 'Verdict', value: (bound > 2 / 3 ? 'Passes' : 'Fails') + ' in this what-if (not a run on a machine)' },
    ];
  },
};

// The answer is computed from the circuits of the lab's starting width.
const start = Number(defaults(mathLab).width);
const perfect = Math.round(100 * summary(start).ideal);
const choices = ['All of them: 100 in 100', 'About ' + perfect + ' in 100', 'About 67 in 100'];
export const guess = makeGuess({
  question: 'A perfect quantum computer runs these random circuits on ' + start + ' qubits. About what share of its results are heavy?',
  choices,
  answer: choices.indexOf('About ' + perfect + ' in 100'),
  why: 'Outputs below the middle still happen, only less often. Keep ' + start + ' qubits and a 100% signal to see it. For wide circuits the share tends to about 85 in 100, and random output gives 50.',
});
