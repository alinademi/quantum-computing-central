// A toy version of "solve noisy linear equations": two secret numbers, arithmetic mod 13, small errors.
// Every one of the 169 possible secrets is tried, so nothing is sampled. It is far too small to protect anything.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export const Q = 13;
export const SECRET = [5, 8] as const;
/** Fixed coefficients of the equations, and the error added to each one in the noisy case. */
export const ROWS = [[3, 4], [2, 5], [1, 1], [4, 1], [6, 9], [7, 2]] as const;
export const ERRORS = [1, -1, 0, 1, 0, -1] as const;
export type Secret = readonly [number, number];

const mod = (x: number) => ((x % Q) + Q) % Q;
const value = (row: readonly number[], s: Secret) => mod(row[0] * s[0] + row[1] * s[1]);
export const SECRETS: Secret[] = Array.from({ length: Q * Q }, (_, i) => [Math.floor(i / Q), i % Q] as const);

/** The right-hand sides that an owner of the secret would publish. */
export const publish = (s: Secret, errors: readonly number[]) => errors.map((e, i) => mod(value(ROWS[i], s) + e));

/** Every secret whose equations are each off by at most `bound`. */
export const fits = (b: readonly number[], bound: number): Secret[] =>
  SECRETS.filter((s) => b.every((v, i) => { const off = mod(v - value(ROWS[i], s)); return Math.min(off, Q - off) <= bound; }));

/** Solve the first two equations as if they had no error. */
export function eliminate(b: readonly number[]): Secret {
  const [[a, c], [d, e]] = ROWS, det = mod(a * e - c * d);
  const inverse = SECRETS.map(([x]) => x).find((x) => mod(x * det) === 1)!;
  return [mod((b[0] * e - c * b[1]) * inverse), mod((a * b[1] - b[0] * d) * inverse)];
}

const pair = (s: Secret) => '(' + s.join(', ') + ')';
export const mathLab: MathLab = {
  controls: [
    { key: 'count', label: 'Number of equations', initial: '2', options: ['2', '3', '6'].map((v) => ({ value: v, label: v })) },
    { key: 'noise', label: 'Errors in the equations', initial: 'some', options: [
      { value: 'none', label: 'No errors' }, { value: 'some', label: 'Errors of −1, 0 or +1' }] },
  ],
  run: ({ count, noise }) => {
    const bound = noise === 'some' ? 1 : 0, errors = ERRORS.slice(0, Number(count)).map((e) => e * bound);
    const b = publish(SECRET, errors), left = fits(b, bound), guessed = eliminate(b);
    const right = guessed[0] === SECRET[0] && guessed[1] === SECRET[1];
    return [
      { label: 'This is a toy, not a secure scheme', value: 'There are only ' + SECRETS.length + ' possible secrets, and all can be tried. Real schemes publish far more, much larger numbers.' },
      { label: 'The equations, mod 13', value: b.map((v, i) => ROWS[i][0] + '·s + ' + ROWS[i][1] + '·t ' + (bound ? '≈ ' : '= ') + v).join('\n') },
      { label: 'Secrets (s, t) that fit every equation', value: left.length + ': ' + left.map(pair).join(', ') },
      { label: 'Solving the first two as if they had no error gives', value: pair(guessed) + (right ? ', the true secret' : ', which is wrong') },
      { label: 'The true secret (hidden from an attacker)', value: pair(SECRET) },
    ];
  },
};

// Two equations, errors of at most 1: each choice of the two errors gives its own secret.
const left = fits(publish(SECRET, ERRORS.slice(0, 2)), 1).length;
const choices = ['1', '9', '169'];
export const guess = makeGuess({
  question: 'Take two independent equations mod 13 in two secret numbers, each right side off by −1, 0 or +1. How many of the 169 secrets fit both?',
  choices,
  answer: choices.indexOf(String(left)),
  why: 'Three possible errors in each equation give 3 × 3 cases, and each case has one solution. Set the equations to 2 with errors.',
});
