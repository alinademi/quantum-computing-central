// BB84 with a spy who measures some of the qubits in the 0/1 or +/− basis, picked at random,
// and sends Bob a new qubit in the state she saw. The line may also flip a kept bit on its own.
// Chances are worked out from the states; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { abs2, inner, ket0, ket1, plus, minus } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const LIMIT = 11; // percent of checked bits; a demo limit
const BASES = [[ket0(), ket1()], [plus(), minus()]];

/** Chance that a kept bit is wrong when she intercepts it: Alice's four states and her two bases, all equally likely. */
export function interceptError(): number {
  let error = 0;
  for (const alice of BASES) for (const bit of [0, 1]) for (const eve of BASES) for (const seen of eve)
    error += (abs2(inner(seen, alice[bit])) * abs2(inner(alice[1 - bit], seen))) / 8;
  return Math.abs(error - 0.25) < 1e-12 ? 0.25 : error;
}

/** Expected error rate in the kept bits: she intercepts a share f, and the line flips a bit with chance `noise`. */
export function errorRate(f: number, noise: number): number {
  const spy = f * interceptError();
  return spy * (1 - noise) + (1 - spy) * noise;
}

/** Share of the kept bits she knows for sure once the bases are said: she must have picked Alice's basis. */
export const knownShare = (f: number): number => f / BASES.length;

/** Chance that n checked bits, each wrong on its own with chance q, hold at least one error. */
export const atLeastOne = (q: number, n: number): number => 1 - (1 - q) ** n;

/** The fewest wrong bits among n that make more than LIMIT percent. */
export const firstAlarm = (n: number): number => Math.floor((LIMIT * n) / 100) + 1;

/** Binomial chance that the number of wrong bits among n is one that `counts` keeps. */
function tail(q: number, n: number, counts: (k: number) => boolean): number {
  let term = (1 - q) ** n, sum = 0;
  for (let k = 0; k <= n; k++) {
    if (counts(k)) sum += term;
    term *= ((n - k) / (k + 1)) * (q / (1 - q));
  }
  return Math.min(1, sum);
}

/** Chance that more than LIMIT percent of n checked bits are wrong. */
export function alarmChance(q: number, n: number): number {
  if (q <= 0 || q >= 1) return q <= 0 ? 0 : 1;
  return tail(q, n, (k) => k >= firstAlarm(n));
}

/** Chance that the check stays quiet. Summed on its own: 1 − alarmChance loses a tiny one and would print it as never. */
export function quietChance(q: number, n: number): number {
  if (q <= 0 || q >= 1) return q <= 0 ? 1 : 0;
  return tail(q, n, (k) => k < firstAlarm(n));
}

// For results, never 100%: no chance the lab works out is certain, however close it gets.
const percent = (x: number) =>
  x === 0 ? '0%' : x < 1e-6 ? 'under 0.0001%' : x > 0.999 ? 'over 99.9%' : Number((100 * x).toPrecision(3)) + '%';

const SHARES = ['0', '0.1', '0.25', '0.5', '1'];
const NOISE = ['0', '0.02', '0.05'];
const CHECKED = ['20', '100', '500'];
const options = (values: string[], name: (v: number) => string) => values.map((v) => ({ value: v, label: name(Number(v)) }));
// A setting is exact, not a computed chance: a share of 1 is 100% of the signals.
const setting = (v: number) => `${100 * v}%`;

export const mathLab: MathLab = {
  controls: [
    { key: 'share', label: 'Share of the signals the spy measures and resends', initial: '0.1', options: options(SHARES, setting) },
    { key: 'noise', label: 'Chance the line flips a kept bit by itself', initial: '0', options: options(NOISE, setting) },
    { key: 'checked', label: 'Kept bits checked', initial: '20', options: options(CHECKED, String) },
  ],
  run: ({ share, noise, checked }) => {
    if (!SHARES.includes(share) || !NOISE.includes(noise) || !CHECKED.includes(checked)) throw new InputError('Choose listed settings.');
    const f = Number(share), n = Number(checked), q = errorRate(f, Number(noise));
    return [
      { label: 'Expected error rate in the kept bits', value: percent(q) },
      { label: 'Share of the kept bits the spy knows for sure', value: percent(knownShare(f)) },
      { label: 'Chance of at least one error among the checked bits', value: percent(atLeastOne(q, n)) },
      { label: `Chance the alarm goes off (more than ${LIMIT}% of the checked bits wrong)`, value: percent(alarmChance(q, n)) },
      { label: 'What the alarm means here', value: f === 0 ? 'There is no spy, so every alarm is false.' : `With this spy the check stays quiet ${percent(quietChance(q, n))} of the time.` },
      { label: 'What a pass shows', value: `Only that at most ${LIMIT}% of this sample was wrong. It proves nothing about a finite key. The ${LIMIT}% is a demo limit.` },
      { label: 'Precision', value: 'Ideal chances, no shots. Percent rounded to three digits.' },
    ];
  },
};

const choices = ['About 2.5%', 'About 40%', 'Almost 100%'] as const;
const seen = atLeastOne(errorRate(0.1, 0), 20);
export const guess = makeGuess({
  question: 'A spy measures and resends 1 signal in 10. The line adds no noise. You check 20 kept bits. What is the chance that you see at least one error?',
  choices,
  answer: seen < 0.1 ? 0 : seen < 0.7 ? 1 : 2,
  why: 'Each checked bit is wrong with chance 2.5%, so all 20 agree about 60% of the time. The lab starts with this setting.',
});
