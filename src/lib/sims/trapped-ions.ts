// A chain of equal ions in a harmonic trap: rest positions, shared motions and the line-to-zigzag limit.
// James (1998) for the line, Zhu, Monroe and Duan (2006) for the sideways motions. Point charges and small
// motions only: no lasers, gates, micromotion, heating or real device.
// Units: lengths in James's length scale, frequencies in lengthwise trap frequencies.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

/** Solve M x = b by elimination; the chain's matrix is positive definite, so no pivoting is needed. */
function solve(M: number[][], b: number[]) {
  const A = M.map((row, i) => [...row, b[i]]), n = b.length;
  for (let i = 0; i < n; i++) for (let r = i + 1; r < n; r++) {
    const f = A[r][i] / A[i][i];
    for (let c = i; c <= n; c++) A[r][c] -= f * A[i][c];
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) x[i] = (A[i][n] - x.reduce((sum, v, c) => (c > i ? sum + A[i][c] * v : sum), 0)) / A[i][i];
  return x;
}

/** James's matrix of the motions along the line (his equation 3.3). */
const matrix = (u: number[]) => u.map((uj, j) => u.map((uk, k) =>
  j === k ? 1 + u.reduce((sum, up, p) => (p === j ? sum : sum + 2 / Math.abs(uj - up) ** 3), 0) : -2 / Math.abs(uj - uk) ** 3));

/** Where each ion rests: the trap's pull equals the push of the others (Newton's method). */
export function positions(n: number): number[] {
  let u = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * 2.018 / n ** 0.559);
  for (let step = 0; step < 50; step++) {
    const force = u.map((uj, j) => u.reduce((sum, uk, k) => (k === j ? sum : sum - Math.sign(uj - uk) / (uj - uk) ** 2), uj));
    const move = solve(matrix(u), force);
    u = u.map((v, i) => v - move[i]);
    if (Math.max(...move.map(Math.abs)) < 1e-13) break;
  }
  return u;
}

/** Eigenvalues (squared frequencies) and eigenvectors of the line, slowest first (Jacobi rotations). */
export function modes(n: number): { value: number; vector: number[] }[] {
  const A = matrix(positions(n)), V = A.map((row, i) => row.map((_, j) => Number(i === j)));
  for (let sweep = 0; sweep < 30; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (Math.abs(A[p][q]) < 1e-12) continue;
    const theta = (A[q][q] - A[p][p]) / (2 * A[p][q]);
    const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.hypot(theta, 1)), c = 1 / Math.hypot(t, 1), s = t * c;
    for (const M of [A, V]) for (const row of M) [row[p], row[q]] = [c * row[p] - s * row[q], s * row[p] + c * row[q]];
    for (let k = 0; k < n; k++) [A[p][k], A[q][k]] = [c * A[p][k] - s * A[q][k], s * A[p][k] + c * A[q][k]];
  }
  return A.map((row, i) => ({ value: row[i], vector: V.map((r) => r[i]) })).sort((a, b) => a.value - b.value);
}

/** The line holds only while the sideways trap frequency, over the lengthwise one, is above this. */
export const lineLimit = (n: number) => Math.sqrt((modes(n)[n - 1].value - 1) / 2);

/** Sideways frequencies, fastest first (the order of the line's eigenvalues), or null if the line bends. */
export function sideways(n: number, ratio: number): number[] | null {
  const squares = modes(n).map(({ value }) => ratio ** 2 + 0.5 - value / 2);
  return squares[n - 1] > 1e-9 ? squares.map(Math.sqrt) : null;
}

/** Smallest difference between two sideways frequencies, divided by the sideways trap frequency. */
export function closestGap(n: number, ratio: number): number {
  const f = sideways(n, ratio)!;
  return Math.min(...f.slice(1).map((v, i) => f[i] - v)) / ratio;
}

/** James's length scale in metres (his equation 2.4), for singly charged ions. */
export function lengthUnit(massU: number, lengthwiseHz: number): number {
  const coulomb = 1.602176634e-19 ** 2 / (4 * Math.PI * 8.8541878128e-12);
  return Math.cbrt(coulomb / (massU * 1.66053906660e-27 * (2 * Math.PI * lengthwiseHz) ** 2));
}

const signed = (v: number) => (Math.abs(v) < 0.005 ? '0.00' : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(2));
const list = (values: number[]) => values.map((v) => v.toFixed(3)).join(', ');
const MOTIONS = { slowest: 0, second: 1, third: 2, fastest: -1 } as const;
const BENT = 'Not shown: the ions have left the line';

export const mathLab: MathLab = {
  controls: [
    { key: 'ions', label: 'Number of ions', initial: '5', options: Array.from({ length: 19 }, (_, i) => ({ value: String(i + 2), label: String(i + 2) })) },
    { key: 'ratio', label: 'Sideways trap frequency divided by lengthwise trap frequency', initial: '10', hint: 'A number from 1 to 50. Larger means a tighter sideways squeeze.' },
    { key: 'motion', label: 'Motion along the line to show', initial: 'slowest', options: [{ value: 'slowest', label: 'Slowest' }, { value: 'second', label: 'Second slowest' }, { value: 'third', label: 'Third slowest' }, { value: 'fastest', label: 'Fastest' }] },
  ],
  run: (values) => {
    const n = Number(values.ions), motion = values.motion as keyof typeof MOTIONS;
    if (!Number.isInteger(n) || n < 2 || n > 20 || !Object.hasOwn(MOTIONS, motion)) throw new InputError('Choose from the menus.');
    if (n === 2 && motion === 'third') throw new InputError('Two ions have only two motions along the line.');
    const ratio = parseDecimal(values.ratio, 'Sideways divided by lengthwise', 1, 50);
    const all = modes(n), across = sideways(n, ratio), straight = across !== null;
    const { vector } = all.at(MOTIONS[motion])!;
    const scale = Math.max(...vector.map(Math.abs)) * Math.sign(vector[n - 1]);
    const unit = lengthUnit(170.936, 1e6) * 1e6;
    return [
      { label: 'Does the line stay straight?', value: straight ? 'Yes' : 'No: at this squeeze the ions bend into a zigzag' },
      { label: `The line stays straight only if this ratio is more than`, value: lineLimit(n).toFixed(3) },
      { label: 'Where the ions sit, in µm (ytterbium-171, 1 MHz lengthwise)', value: straight ? positions(n).map((u) => (u * unit).toFixed(2).replace('-', '−')).join(', ') : BENT },
      { label: 'Frequencies of the motions along the line, in lengthwise trap frequencies', value: straight ? list(all.map((m) => Math.sqrt(m.value))) : BENT },
      { label: 'How each ion moves in the chosen motion, left to right (+ and − are opposite ways)', value: straight ? vector.map((v) => signed(v / scale)).join(', ') : BENT },
      { label: 'Frequencies of the sideways motions, in lengthwise trap frequencies', value: straight ? list([...across].reverse()) : BENT },
      { label: 'Closest two sideways motions: their difference divided by the sideways trap frequency', value: straight ? `${Number((100 * closestGap(n, ratio)).toPrecision(3))}%` : BENT },
    ];
  },
};

const unchanged = Math.abs(modes(10)[0].value - modes(2)[0].value) < 1e-9;

export const guess = makeGuess({
  question: 'A trap holds 2 ions in a line. You put 10 in, keep the lengthwise trap the same, and squeeze sideways hard enough to keep a line. What happens to the slowest shared motion along the line?',
  choices: ['It gets much slower', 'It stays exactly the same', 'It gets much faster'],
  answer: unchanged ? 1 : 0,
  why: 'All ions swing together, so their pushes on each other do not change. Only the trap sets the speed.',
});
