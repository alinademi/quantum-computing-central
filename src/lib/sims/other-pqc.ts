// A toy oil and vinegar signature over the integers mod 7: two vinegar and two oil unknowns, two equations.
// It gives no security: the 2,401 inputs can all be tried.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const P = 7;
const mod = (n: number) => ((n % P) + P) % P;
/** A quadratic form as [i, j, coefficient] terms. */
export type Form = [number, number, number][];
/** Secret central equations in (v1, v2, o1, o2): no term multiplies oil by oil. */
export const CENTRAL: Form[] = [
  [[0, 2, 1], [1, 3, 2], [0, 1, 1], [0, 0, 3]],
  [[1, 2, 1], [0, 3, 1], [1, 1, 1]],
];
/** Secret change of variables: (v1, v2, o1, o2) = T x. */
export const T = [[1, 0, 2, 0], [0, 1, 0, 3], [1, 1, 1, 0], [0, 2, 0, 1]];

export const value = (form: Form, x: readonly number[]): number => mod(form.reduce((s, [i, j, a]) => s + a * x[i] * x[j], 0));
export const apply = (x: readonly number[]): number[] => T.map((row) => mod(row.reduce((s, a, k) => s + a * x[k], 0)));

/** The public equations are the central ones written in x. */
export const PUBLIC: Form[] = CENTRAL.map((form) => {
  const out = new Map<string, [number, number, number]>();
  for (const [i, j, a] of form) for (let k = 0; k < 4; k++) for (let l = 0; l < 4; l++) {
    const [r, s] = k < l ? [k, l] : [l, k];
    const term = out.get(`${r}${s}`) ?? [r, s, 0];
    term[2] = mod(term[2] + a * T[i][k] * T[j][l]);
    out.set(`${r}${s}`, term);
  }
  return [...out.values()].filter((t) => t[2]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
});

export const INPUTS: number[][] = [...Array(P ** 4).keys()].map((n) => [0, 1, 2, 3].map((k) => Math.floor(n / P ** k) % P));

/** With vinegar fixed, each equation is a*o1 + b*o2 = c. */
export function linear(v1: number, v2: number, target: readonly number[]): [number, number, number][] {
  return CENTRAL.map((form, e) => {
    const at = (o1: number, o2: number) => value(form, [v1, v2, o1, o2]);
    const constant = at(0, 0);
    return [mod(at(1, 0) - constant), mod(at(0, 1) - constant), mod(target[e] - constant)];
  });
}

export function sign(target: readonly number[], v1: number, v2: number): number[] | null {
  const [[a, b, e], [c, d, f]] = linear(v1, v2, target);
  const det = mod(a * d - b * c);
  if (!det) return null;
  const inverse = [1, 2, 3, 4, 5, 6].find((n) => mod(n * det) === 1)!;
  const vo = [v1, v2, mod(inverse * (d * e - b * f)), mod(inverse * (a * f - c * e))];
  return INPUTS.find((x) => apply(x).every((n, k) => n === vo[k]))!;
}

export const equation = (form: Form): string =>
  form.map(([i, j, a]) => (a === 1 ? '' : String(a)) + (i === j ? `x${i + 1}²` : `x${i + 1}·x${j + 1}`)).join(' + ');

// ---- The lab

const DIGITS = [0, 1, 2, 3, 4, 5, 6];
const control = (key: string, label: string, initial: string) => ({ key, label, initial, options: DIGITS.map((d) => ({ value: String(d), label: String(d) })) });

export const mathLab: MathLab = {
  controls: [
    control('t1', 'Target, first number', '3'),
    control('t2', 'Target, second number', '5'),
    control('v1', 'First vinegar value', '1'),
    control('v2', 'Second vinegar value', '1'),
  ],
  run: (values) => {
    const [t1, t2, v1, v2] = ['t1', 't2', 'v1', 'v2'].map((key) => {
      const n = Number(values[key]);
      if (!DIGITS.includes(n)) throw new InputError('Choose a number from 0 to 6.');
      return n;
    });
    const target = [t1, t2];
    const rows = linear(v1, v2, target).map(([a, b, c]) => `${a}·o1 + ${b}·o2 = ${c}`);
    const x = sign(target, v1, v2);
    return [
      ...PUBLIC.map((form, i) => ({ label: `Public equation ${i + 1}`, value: `${equation(form)} = ${target[i]} (mod 7)` })),
      { label: 'Left for the signer, who knows the secret form', value: rows.join(' and ') + ' (mod 7)' },
      { label: 'Signature (x1, x2, x3, x4)', value: x ? x.join(', ') : 'these vinegar values give no single solution: pick others' },
      { label: 'Check with the public equations', value: x ? `they give ${PUBLIC.map((form) => value(form, x)).join(' and ')}: accepted` : 'nothing to check yet' },
      { label: 'Without the secret', value: `${INPUTS.filter((y) => PUBLIC.every((form, i) => value(form, y) === target[i])).length} of the 2,401 inputs give this target; trying them all is easy, so the toy gives no security` },
    ];
  },
};

const oilDegree = Math.max(...CENTRAL.flatMap((form) => form.map(([i, j]) => Number(i > 1) + Number(j > 1))));
const CHOICES = ['Linear', 'Quadratic, as before', 'No equations'];
export const guess = makeGuess({
  question: 'The secret equations never multiply oil by oil. Once the two vinegar values are fixed, what is left for the two oil values?',
  choices: CHOICES,
  answer: oilDegree === 1 ? 0 : 1,
  why: 'Each term then holds at most one oil value, so two linear equations in two unknowns remain.',
});
