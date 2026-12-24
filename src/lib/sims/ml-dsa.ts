// ML-DSA: the sizes and pass chances that follow from the FIPS 204 parameters, and a one-number toy of
// rejection sampling. The toy has no security: one number stands where the standard has long lists.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

// FIPS 204, Table 1.
export const SETS = {
  44: { k: 4, l: 4, eta: 2, tau: 39, lambda: 128, gamma1: 2 ** 17, gamma2: (8380417 - 1) / 88, omega: 80 },
  65: { k: 6, l: 5, eta: 4, tau: 49, lambda: 192, gamma1: 2 ** 19, gamma2: (8380417 - 1) / 32, omega: 55 },
  87: { k: 8, l: 7, eta: 2, tau: 60, lambda: 256, gamma1: 2 ** 19, gamma2: (8380417 - 1) / 32, omega: 75 },
} as const;
export type Params = (typeof SETS)[keyof typeof SETS];
const bits = (n: number) => n.toString(2).length;

/** Bytes, from the encodings of the standard. */
export const sizes = (p: Params) => ({
  privateKey: 128 + 32 * ((p.k + p.l) * bits(2 * p.eta) + 13 * p.k),
  publicKey: 32 + 320 * p.k,
  signature: p.lambda / 4 + p.l * 32 * (1 + bits(p.gamma1 - 1)) + p.omega + p.k,
});
/** Chance that z passes its range check, with y uniform: every one of 256 l coefficients must pass. */
export const zPass = (p: Params): number => ((2 * (p.gamma1 - p.tau * p.eta) - 1) / (2 * p.gamma1)) ** (256 * p.l);
/** The design team's approximation of the expected number of signing loops. */
export const loops = (p: Params): number => Math.exp(256 * p.tau * p.eta * (p.l / p.gamma1 + p.k / p.gamma2));

// ---- The toy: y from -9 to 10, z = y + 3 s, secret s from -2 to 2, so the shift is at most 6.
const GAMMA = 10, C = 3, BETA = 6;
export const SECRETS = [-2, -1, 0, 1, 2];
export const ROLLS = Array.from({ length: 2 * GAMMA }, (_, i) => i - GAMMA + 1);

/** What the signer sends for roll y, or null to start over. */
export function send(y: number, s: number, check: boolean): number | null {
  if (!ROLLS.includes(y) || !SECRETS.includes(s)) throw new InputError('Choose a listed roll and secret.');
  const z = y + C * s;
  return check && Math.abs(z) >= GAMMA - BETA ? null : z;
}
/** The secrets that can produce a sent z. */
export const secretsFor = (z: number, check: boolean): number[] => SECRETS.filter((s) => ROLLS.some((y) => send(y, s, check) === z));

// ---- The lab

const num = (n: number) => String(n).replace('-', '−');
const list = (a: number[]) => a.map(num).join(', ');
const CONTROLS = [
  { key: 's', label: 'Secret number s', initial: '2', options: SECRETS.map((s) => ({ value: String(s), label: num(s) })) },
  { key: 'y', label: 'This roll y', initial: '8', options: ROLLS.map((y) => ({ value: String(y), label: num(y) })) },
  { key: 'check', label: 'Range check', initial: 'on', options: [{ value: 'on', label: 'on: send only z from −3 to 3' }, { value: 'off', label: 'off: send every z' }] },
];

export const mathLab: MathLab = {
  controls: CONTROLS,
  run: (values) => {
    for (const c of CONTROLS) if (!c.options.some((o) => o.value === values[c.key])) throw new InputError(c.label + ': choose one of the listed values.');
    const s = Number(values.s), y = Number(values.y), check = values.check === 'on', sent = send(y, s, check);
    const all = ROLLS.map((r) => send(r, s, check)).filter((z): z is number => z !== null);
    return [
      { label: 'z = y + 3s', value: num(y + C * s) },
      { label: 'The signer', value: sent === null ? 'starts over and sends nothing' : 'sends z' },
      { label: 'z that can be sent with this secret', value: `${num(Math.min(...all))} to ${num(Math.max(...all))}` },
      { label: 'Rolls that send something', value: `${all.length} of ${ROLLS.length}` },
      { label: 'Secrets that could have sent this z', value: sent === null ? 'nothing was sent' : list(secretsFor(sent, check)) },
    ];
  },
};

const CHOICES = ['Nothing: each secret gives it just as often', 'Whether s is positive or negative', 'The exact value of s'] as const;
const sentValues = [...new Set(ROLLS.map((y) => send(y, 0, true)))].filter((z): z is number => z !== null);
const hides = sentValues.every((z) => SECRETS.every((s) => ROLLS.filter((y) => send(y, s, true) === z).length === 1));
export const guess = makeGuess({
  question: 'With the range check on, you see one sent z. What does it tell you about the secret s?',
  choices: CHOICES,
  answer: hides ? 0 : secretsFor(sentValues[0], true).length === 1 ? 2 : 1,
  why: 'With the range check on, each sent z from −3 to 3 comes from exactly one of the 20 rolls, whichever of the five secrets is used.',
});
