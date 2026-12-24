// Ideal entanglement swapping: q0 (Alice), q1 and q2 (Charlie, in the middle), q3 (Bob), left to right.
// The pairs are (q0,q1) and (q2,q3). Every result of Charlie's measurement is worked out; nothing is sampled.
// A pair of quality p is p Φ+ + (1 − p) I/4, built as a mix of Φ+ with a random Pauli error on one half.
import { makeGuess } from '../guess.ts';
import { c, apply1, cnot, tensor, H, X, Z, type State, type Matrix } from '../quantum.ts';
import { outer, combine, isPpt } from './separability.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

export type Charlie = 'bell' | 'separate';
const RESULTS = ['00', '01', '10', '11'];
const h = Math.SQRT1_2;
const PHI: State = [c(h), c(0), c(0), c(h)];

/** The four pure pairs whose mix is p Φ+ + (1 − p) I/4, with their weights. */
function pairs(p: number): [number, State][] {
  const z = apply1(PHI, Z, 1);
  return [[(1 + 3 * p) / 4, PHI], [(1 - p) / 4, apply1(PHI, X, 1)], [(1 - p) / 4, z], [(1 - p) / 4, apply1(z, X, 1)]];
}

/** Bob's fix for result ab: Z if a = 1, then X if b = 1, on the second qubit of the two-qubit slice. */
function fix(slice: State, bits: string): State {
  let s = slice;
  if (bits[0] === '1') s = apply1(s, Z, 1);
  if (bits[1] === '1') s = apply1(s, X, 1);
  return s;
}

export function swapPairs(p: number, charlie: Charlie) {
  if (!(p >= 0 && p <= 1)) throw new InputError('The pair quality must be between 0 and 1.');
  if (charlie !== 'bell' && charlie !== 'separate') throw new InputError('Choose a listed measurement.');
  const joint = pairs(p).flatMap(([wa, a]) => pairs(p).map(([wb, b]): [number, State] => {
    const start = tensor(a, b);
    // A Bell measurement on q1, q2 is a CNOT and H, then a 0/1 readout. Reading each alone skips the two gates.
    return [wa * wb, charlie === 'bell' ? apply1(cnot(start, 1, 2), H, 1) : start];
  }));
  const branches = RESULTS.map((bits, k) => {
    // The amplitudes of q0 and q3 when q1, q2 read the result.
    const slices = joint.map(([w, s]): [number, State] => [w, [0, 1, 2, 3].map((m) => s[((m >> 1) << 3) | (k << 1) | (m & 1)])]);
    const unscaled = combine(slices.map(([w, s]) => [w, outer(s)]));
    const chance = unscaled.reduce((t, row, i) => t + row[i].re, 0);
    const raw = combine([[1 / chance, unscaled]]);
    const fixed = charlie === 'bell' ? combine(slices.map(([w, s]) => [w / chance, outer(fix(s, bits))])) : raw;
    return { bits, chance, raw, fixed };
  });
  // Before the result arrives, Alice and Bob can only average over all four.
  const before = combine(branches.map((b) => [b.chance, b.raw]));
  return { before, branches };
}

/** Chance that q0 and q3 give equal results, both read in 0/1 ('z') or both in +/− ('x'). */
export const agreement = (rho: Matrix, basis: 'z' | 'x'): number =>
  basis === 'z' ? rho[0][0].re + rho[3][3].re : 0.5 + rho[0][3].re + rho[1][2].re;

/** For two qubits, a state is entangled exactly when its partial transpose has a negative eigenvalue. */
export const entangled = (rho: Matrix): boolean => !isPpt(rho);

const num = (x: number) => String(Number(x.toFixed(6)) + 0);
const complex = (z: { re: number; im: number }) =>
  Math.abs(z.im) < 5e-7 ? num(z.re) : num(z.re) + (z.im < 0 ? ' − ' : ' + ') + num(Math.abs(z.im)) + 'i';
const matrix = (m: Matrix) => m.map((row) => '[' + row.map(complex).join(', ') + ']').join('\n');
const fidelity = (rho: Matrix) => (rho[0][0].re + rho[3][3].re) / 2 + rho[0][3].re;

export const mathLab: MathLab = {
  controls: [
    { key: 'charlie', label: 'What Charlie does with his two qubits', initial: 'bell', options: [
      { value: 'bell', label: 'One joint Bell measurement' }, { value: 'separate', label: 'Reads each qubit alone, in 0/1' }] },
    { key: 'bits', label: 'Charlie’s result (two bits)', initial: '10', options: RESULTS.map((v) => ({ value: v, label: v })) },
    { key: 'quality', label: 'Quality p of both starting pairs', initial: '1', options: [
      { value: '1', label: '1: perfect Bell pairs' }, { value: '0.9', label: '0.9: a little noise' }, { value: '0.5', label: '0.5: a lot of noise' }] },
  ],
  run: ({ charlie, bits, quality }) => {
    const { before, branches } = swapPairs(Number(quality), charlie as Charlie);
    const chosen = branches[RESULTS.indexOf(bits)];
    const unsorted = (basis: 'z' | 'x') => num(agreement(before, basis));
    const gates = charlie === 'bell' ? [bits[0] === '1' && 'Z', bits[1] === '1' && 'X'].filter(Boolean).join(', then ') || 'nothing' : 'none: no gate on Bob’s qubit can create a link';
    return [
      { label: 'Chance of Charlie’s result ' + bits, value: num(chosen.chance) },
      { label: 'Alice and Bob before they hear the result (rows and columns 00, 01, 10, 11)', value: matrix(before) },
      { label: 'Their two qubits for result ' + bits + ', before any fix', value: matrix(chosen.raw) },
      { label: 'Bob’s fix', value: gates },
      { label: 'Their two qubits after the fix', value: matrix(chosen.fixed) },
      { label: 'Fidelity with (|00⟩ + |11⟩)/√2 after the fix', value: num(fidelity(chosen.fixed)) },
      { label: 'Entangled for this result?', value: entangled(chosen.raw) ? 'yes' : 'no' },
      { label: 'Equal 0/1 results, not sorted by Charlie’s result', value: unsorted('z') },
      { label: 'Equal 0/1 results, for this result, before any fix', value: num(agreement(chosen.raw, 'z')) },
      { label: 'Equal +/− results, not sorted by Charlie’s result', value: unsorted('x') },
      { label: 'Equal +/− results, for this result, before any fix', value: num(agreement(chosen.raw, 'x')) },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to six decimals.' },
    ];
  },
};

const choices = ['Already a known Bell pair', 'Fully random, with no link between them', 'Each still linked to Charlie’s qubits'] as const;
const unread = swapPairs(1, defaults(mathLab).charlie as Charlie).before;
const isMatrix = (m: Matrix, want: (i: number, j: number) => number) =>
  m.every((row, i) => row.every((z, j) => Math.abs(z.re - want(i, j)) < 1e-10 && Math.abs(z.im) < 1e-10));
export const guess = makeGuess({
  question: 'Charlie has done the Bell measurement. Alice and Bob have not heard the result. What do their two qubits look like to them?',
  choices,
  answer: isMatrix(unread, (i, j) => (i === j ? 0.25 : 0)) ? 1 : isMatrix(unread, (i, j) => (i % 3 === 0 && j % 3 === 0 ? 0.5 : 0)) ? 0 : 2,
  why: 'The row "Alice and Bob before they hear the result" shows 1/4 on the diagonal and 0 elsewhere, for every setting. Only Charlie’s two bits tell them which Bell pair they hold.',
});
