// Two ways to share a quantum secret, worked out from the state; nothing is sampled.
// GHZ split (Hillery, Bužek, Berthiaume): qubit 0 is Alice's secret, qubit 1 her share of (|000⟩+|111⟩)/√2, qubit 2 Bob's, qubit 3 Charlie's.
// Three 3-level shares, any two rebuild (Cleve, Gottesman, Lo): |s⟩ → Σ_y |y, y+s, y+2s⟩/√3, sums mod 3, shares for Bob, Charlie, Dana.
import { makeGuess } from '../guess.ts';
import { c, add, conj, mul, scale, abs2, inner, tensor, normalize, type C, type State, type Matrix } from '../quantum.ts';
import { ghz } from './ghz-paradox.ts';
import { InputError, type MathLab } from './math-lab.ts';

const R = Math.SQRT1_2;
export const SECRETS: Record<'zero' | 'one' | 'plus' | 'tilted', State> = {
  zero: [c(1), c(0)], one: [c(0), c(1)], plus: [c(R), c(R)], tilted: [c(Math.sqrt(3) / 2), c(0.5)],
};

/** Alice's four Bell results on her two qubits, named as on the site: Φ± = (|00⟩±|11⟩)/√2, Ψ± = (|01⟩±|10⟩)/√2. The paper swaps Φ and Ψ. */
export const BELLS = ['Φ+', 'Φ−', 'Ψ+', 'Ψ−'] as const;
export type Bell = (typeof BELLS)[number];
export const BELL_STATES: Record<Bell, State> = {
  'Φ+': [c(R), c(0), c(0), c(R)], 'Φ−': [c(R), c(0), c(0), c(-R)],
  'Ψ+': [c(0), c(R), c(R), c(0)], 'Ψ−': [c(0), c(R), c(-R), c(0)],
};

/** The two helper qubits (not normalized) after Alice reads the given result. Its squared length is the chance of that result. */
function helpers(secret: State, bell: Bell): State {
  const all = tensor(secret, ghz());
  return [0, 1, 2, 3].map((bc) => BELL_STATES[bell].reduce((t, amp, sa) => add(t, mul(conj(amp), all[sa * 4 + bc])), c(0)));
}

/** After Alice's result and one helper's +/− result x: the chance of that pair, and the other helper's qubit before any fix. */
export function held(secret: State, bell: Bell, x: '+' | '-'): { chance: number; state: State } {
  const bc = helpers(secret, bell);
  const state = [0, 1].map((k) => scale(add(bc[k], scale(bc[2 + k], x === '+' ? 1 : -1)), R));
  return { chance: abs2(state[0]) + abs2(state[1]), state: normalize(state) };
}

/**
 * What one helper holds by himself. With Alice's result: his state given that result. With null: before she says it.
 * Bob and Charlie are alike here, so one function serves both.
 */
export function alone(secret: State, bell: Bell | null): Matrix {
  const rho = [0, 1].map(() => [c(0), c(0)]);
  let chance = 0;
  for (const b of bell ? [bell] : BELLS) {
    const bc = helpers(secret, b);
    for (let other = 0; other < 2; other++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
      rho[i][j] = add(rho[i][j], mul(bc[other * 2 + i], conj(bc[other * 2 + j])));
    chance += bc.reduce((t, z) => t + abs2(z), 0);
  }
  return rho.map((row) => row.map((z) => scale(z, 1 / chance)));
}

// ---- Three 3-level shares. A state is 27 amplitudes, share 0 the leftmost digit.

const digits = (k: number) => [Math.floor(k / 9), Math.floor(k / 3) % 3, k % 3];
const indexOf = (d: number[]) => 9 * d[0] + 3 * d[1] + d[2];

export function encode(secret: State): State {
  const code = Array.from({ length: 27 }, () => c(0));
  secret.forEach((amp, s) => { for (let y = 0; y < 3; y++) code[indexOf([y, (y + s) % 3, (y + 2 * s) % 3])] = scale(amp, 1 / Math.sqrt(3)); });
  return code;
}

/** The state of one share alone. */
export function shareState(code: State, share: number): Matrix {
  const rho = [0, 1, 2].map(() => [c(0), c(0), c(0)]);
  code.forEach((a, k) => code.forEach((b, l) => {
    const x = digits(k), y = digits(l);
    if (x.every((d, i) => i === share || d === y[i])) rho[x[share]][y[share]] = add(rho[x[share]][y[share]], mul(a, conj(b)));
  }));
  return rho;
}

/**
 * The holders of share `first` and the next one (0 and 1, 1 and 2, or 2 and 0) act together:
 * add the first register into the second, then the second into the first, mod 3. The first register then holds the secret.
 */
export function rebuild(code: State, first: number): State {
  const second = (first + 1) % 3, out: C[] = [];
  code.forEach((amp, k) => {
    const d = digits(k);
    d[second] = (d[second] + d[first]) % 3;
    d[first] = (d[first] + d[second]) % 3;
    out[indexOf(d)] = amp;
  });
  return out;
}

// ---- The lab

const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';
const size = (z: C) => Math.sqrt(abs2(z));
/** The chances on the diagonal; the rest of the matrix is called "no phase" only when it is all zero. */
const show = (rho: Matrix) => rho.map((row, i) => i + ': ' + percent(row[i].re)).join(', ') +
  (rho.every((row, i) => row.every((z, j) => i === j || size(z) < 1e-12)) ? ', no phase' : ', with a phase between them');

// The fix on the last qubit, by Alice's result and the helper's + or − (eq. 19 of the paper, renamed).
const FIXES: [Bell, string, string][] = [['Φ+', 'nothing', 'Z'], ['Φ−', 'Z', 'nothing'], ['Ψ+', 'X', 'Z then X'], ['Ψ−', 'Z then X', 'X']];
const apply = (fix: string, [a, b]: State): State => {
  const z: State = fix.includes('Z') ? [a, scale(b, -1)] : [a, b];
  return fix.includes('X') ? [z[1], z[0]] : z;
};
/** The worst match of the fixed qubit with the secret over all 8 pairs of results. */
const ghzMatch = (secret: State) => Math.min(...FIXES.flatMap(([bell, plus, minus]) =>
  (['+', '-'] as const).map((x) => abs2(inner(secret, apply(x === '+' ? plus : minus, held(secret, bell, x).state))))));

/** The match of Bob's register with the secret after Bob and Charlie add, and whether the other two registers are left as (|00⟩+|12⟩+|21⟩)/√3. */
const qutritMatch = (secret: State) => {
  const out = rebuild(encode([...secret, c(0)]), 0);
  const fixed = Array.from({ length: 9 }, (_, k) => c([0, 5, 7].includes(k) ? 1 / Math.sqrt(3) : 0));
  return abs2(inner(tensor([...secret, c(0)], fixed), out));
};

export const mathLab: MathLab = {
  controls: [
    { key: 'method', label: 'Way of sharing', initial: 'ghz', options: [
      { value: 'ghz', label: 'GHZ split: Bob and Charlie' }, { value: 'qutrit', label: 'Three 3-level shares, any two rebuild' }] },
    { key: 'secret', label: 'Secret qubit', initial: 'tilted', options: [
      { value: 'zero', label: '|0⟩' }, { value: 'one', label: '|1⟩' }, { value: 'plus', label: '|+⟩' }, { value: 'tilted', label: '(√3|0⟩ + |1⟩)/2' }] },
    { key: 'who', label: 'Who tries to use it', initial: 'charlie', options: [
      { value: 'bob', label: 'Bob alone' }, { value: 'charlie', label: 'Charlie alone' }, { value: 'both', label: 'Bob and Charlie together' }] },
  ],
  run: ({ method, secret, who }) => {
    const state = SECRETS[secret as keyof typeof SECRETS];
    const name = who === 'bob' ? 'Bob' : 'Charlie';
    const exact = { label: 'Precision', value: 'Ideal values, no shots. Percent rounded to three digits.' };
    if (method === 'ghz') {
      if (who !== 'both') return [
        { label: name + ' holds after Alice says Φ+ or Φ−', value: show(alone(state, 'Φ+')) },
        { label: name + ' holds after Alice says Ψ+ or Ψ−', value: show(alone(state, 'Ψ+')) },
        { label: name + ' holds before Alice says anything', value: show(alone(state, null)) },
        exact,
      ];
      return [
        { label: 'Fix on the last qubit, when the helper reads + or −', value: FIXES.map(([bell, plus, minus]) => bell + ': ' + plus + ' (+), ' + minus + ' (−)').join('\n') },
        { label: 'Match with the secret after the fix (all 8 pairs of results)', value: percent(ghzMatch(state)) },
        exact,
      ];
    }
    const code = encode([...state, c(0)]);
    if (who !== 'both') return [
      { label: name + '’s share alone (levels 0, 1, 2)', value: show(shareState(code, who === 'bob' ? 0 : 1)) },
      exact,
    ];
    return [
      { label: 'What they do, sums mod 3', value: 'add Bob’s digit to Charlie’s, then Charlie’s new digit to Bob’s' },
      { label: 'Match with the secret (now in Bob’s share)', value: percent(qutritMatch(state)) },
      { label: 'Left in Charlie’s and Dana’s shares, for every secret', value: '(|00⟩ + |12⟩ + |21⟩)/√3' },
      exact,
    ];
  },
};

const got = alone(SECRETS.tilted, 'Φ+');
const sure = (x: number, y: number) => Math.abs(x - y) < 1e-12;
const choices = [
  'Nothing: half 0 and half 1, whatever Alice said',
  'The chances of 0 and 1, but not the phase between them',
  'The whole secret qubit',
] as const;
export const guess = makeGuess({
  question: 'GHZ split. The secret is (√3|0⟩ + |1⟩)/2 and Charlie has Alice’s result, but no help from Bob. What does Charlie hold?',
  choices,
  answer: sure(got[0][0].re, 0.5) ? 0 : sure(size(got[0][1]), 0) ? 1 : 2,
  why: 'Keep the starting settings. After Φ+ or Φ− Charlie reads 0 with chance 75% and 1 with 25%, with no phase. After Ψ+ or Ψ− the two chances swap.',
});
