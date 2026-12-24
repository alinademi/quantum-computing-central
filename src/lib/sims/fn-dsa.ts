// A two-number toy of Falcon's hash-and-sign idea: a secret short basis signs, the public numbers mostly cannot.
// It has no security, and it rounds plainly, which leaks the secret basis. Falcon samples at random instead.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export type Pair = readonly [number, number];
// f G - g F = q with f, g = 7, 4 and F, G = -6, 11.
export const Q = 101, f = 7, g = 4, F = -6, G = 11, LIMIT = 60;
const inverse = (a: number) => Array.from({ length: Q }, (_, i) => i).find((i) => (a * i) % Q === 1)!;
export const h = (g * inverse(f)) % Q; // the public number
export const SECRET: readonly [Pair, Pair] = [[g, -f], [G, -F]];
export const PUBLIC: readonly [Pair, Pair] = [[Q, 0], [-h, 1]];

/** Write (c, 0) in the basis, round both coefficients, and return what is left over. */
export function sign(c: number, [u, v]: readonly [Pair, Pair]): Pair {
  if (!Number.isInteger(c) || c < 0 || c >= Q) throw new InputError('Target: enter a whole number from 0 to 100.');
  const det = u[0] * v[1] - u[1] * v[0]; // +101 or -101
  const i = Math.round((c * v[1]) / det), j = Math.round((-c * u[1]) / det);
  return [c - i * u[0] - j * v[0], 0 - i * u[1] - j * v[1]];
}
export const norm2 = ([a, b]: Pair): number => a * a + b * b;
/** What anyone can check: s1 + s2 h = c (mod q), and the pair is short. */
export const verify = (c: number, s: Pair): boolean => (((s[0] + s[1] * h - c) % Q) + Q) % Q === 0 && norm2(s) <= LIMIT;
export const passes = (basis: readonly [Pair, Pair]): number =>
  Array.from({ length: Q }, (_, c) => c).filter((c) => verify(c, sign(c, basis))).length;

// ---- The lab

const num = (n: number) => String(n).replace('-', '−');
const CONTROLS = [
  { key: 'c', label: 'Target c', initial: '50', hint: 'A whole number from 0 to 100. In a real scheme a hash of the message gives it.' },
  { key: 'basis', label: 'Sign with', initial: 'secret', options: [{ value: 'secret', label: 'the secret short basis' }, { value: 'public', label: 'the public numbers only' }] },
];

export const mathLab: MathLab = {
  controls: CONTROLS,
  run: (values) => {
    const c = parseBoundedDecimal(values.c, 'Target', 0, 100, 3);
    if (values.basis !== 'secret' && values.basis !== 'public') throw new InputError('Sign with: choose one of the listed values.');
    const basis = values.basis === 'secret' ? SECRET : PUBLIC, s = sign(c, basis);
    return [
      { label: 'Signature (s1, s2)', value: `(${num(s[0])}, ${num(s[1])})` },
      { label: `s1 + ${h} × s2, remainder after dividing by ${Q}`, value: String((((s[0] + s[1] * h) % Q) + Q) % Q) },
      { label: `s1² + s2², at most ${LIMIT} to pass`, value: String(norm2(s)) },
      { label: 'Verdict', value: verify(c, s) ? 'accepted' : 'rejected: too long' },
      { label: `Targets out of ${Q} that pass this way`, value: String(passes(basis)) },
      { label: 'Warning about this method', value: 'Plain rounding like this leaks the secret. Falcon samples at random for this reason.' },
    ];
  },
};

const CHOICES = ['All 101', '15', 'None'] as const;
export const guess = makeGuess({
  question: 'Using only the public numbers and the same rounding, for how many of the 101 targets do you get a short enough signature?',
  choices: CHOICES,
  answer: [101, 15, 0].indexOf(passes(PUBLIC)),
  why: 'With the public numbers the rounding only shifts c by 101 or not at all, so only targets within 7 of 0 or 101 pass: 15 of them. The secret short basis passes all 101.',
});
