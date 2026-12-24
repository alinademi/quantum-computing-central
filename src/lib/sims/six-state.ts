// BB84 and the six-state protocol against a spy who measures some of the qubits and sends on what she read.
// Each basis is chosen equally often. Every chance is worked out from the states with the Born rule; nothing is sampled.
import { abs2, c, inner, ket0, ket1, minus, plus, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Protocol = 'two' | 'three';
const R = Math.SQRT1_2;
// The three bases are the three axes of the Bloch sphere. BB84 uses the first two.
const BASES: State[][] = [[ket0(), ket1()], [plus(), minus()], [[c(R), c(0, R)], [c(R), c(0, -R)]]];
export const basesOf = (protocol: Protocol): State[][] => BASES.slice(0, protocol === 'two' ? 2 : 3);
const chance = (seen: State, sent: State) => abs2(inner(seen, sent));
const tidy = (x: number) => Math.round(x * 1e12) / 1e12;

/** Averages over Alice's basis and bit, the spy's basis and her result, when she touches this share of the qubits. */
export function resend(protocol: Protocol, share: number) {
  const bases = basesOf(protocol), n = bases.length;
  let kept = 0, error = 0, guess = 0;
  // Alice and Bob keep a position when they chose the same one of the n bases.
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a === b) kept += 1 / (n * n);
  for (const alice of bases) for (const eve of bases) for (const y of [0, 1]) {
    // joint[x] = chance that Alice sends x and the spy reads y, given the two bases.
    const joint = [0, 1].map((x) => chance(eve[y], alice[x]) / 2);
    for (const x of [0, 1]) error += (joint[x] * chance(alice[1 - x], eve[y])) / (n * n);
    // After the bases are said, her best guess for this result is the likelier bit.
    guess += Math.max(...joint) / (n * n);
  }
  return { kept: tidy(kept), error: tidy(share * error), guess: tidy(share * guess + (1 - share) / 2) };
}

const h = (values: number[]) => -values.reduce((t, p) => (p > 0 ? t + p * Math.log2(p) : t), 0);
/** Secret bits per kept bit with the plain one-way method, against the worst attack with error rate q in every basis.
 * Negative means that this method gives no key. */
export const keyRate = (protocol: Protocol, q: number): number =>
  protocol === 'two' ? 1 - 2 * h([q, 1 - q]) : 1 - h([1 - (3 * q) / 2, q / 2, q / 2, q / 2]);

/** The error rate at which the plain method stops giving a key. */
export function limit(protocol: Protocol): number {
  let low = 0.01, high = 0.2;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (keyRate(protocol, mid) > 0) low = mid;
    else high = mid;
  }
  return low;
}

const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';
const rate = (x: number) => (x > 0 ? x.toPrecision(3) : '0') + ' bits';
export const SHARES = ['0', '0.25', '0.4', '1'];
export const mathLab: MathLab = {
  controls: [
    { key: 'protocol', label: 'Protocol', initial: 'two', options: [{ value: 'two', label: 'BB84: two bases' }, { value: 'three', label: 'Six-state: three bases' }] },
    { key: 'share', label: 'Share of the qubits that the spy reads and sends on', initial: '0', options: SHARES.map((value) => ({ value, label: percent(Number(value)) })) },
  ],
  run: (values) => {
    const protocol = values.protocol as Protocol, r = resend(protocol, Number(values.share));
    const key = Math.max(0, keyRate(protocol, r.error));
    return [
      { label: 'Positions kept, with each basis chosen equally often', value: percent(r.kept) },
      { label: 'Error rate in the kept bits', value: percent(r.error) },
      { label: 'Spy’s best chance to guess a kept bit, after the bases are said', value: percent(r.guess) },
      { label: 'The plain one-way method gives a key while the error rate is below', value: (100 * limit(protocol)).toFixed(2) + '%' },
      { label: 'Secret key per kept bit, in a very long run', value: rate(key) },
      { label: 'Secret key per qubit sent', value: rate(key * r.kept) },
      { label: 'Can this method still make a key?', value: key > 0 ? 'Yes' : 'No' },
      { label: 'What the key rate uses', value: 'Only the error rate. It assumes the worst attack that causes it. This spy is one way to cause it.' },
    ];
  },
};

// The answer compares both protocols when the spy takes 40% of the qubits.
const can = (protocol: Protocol) => keyRate(protocol, resend(protocol, 0.4).error) > 0;
export const guess = makeGuess({
  question: 'A spy reads 40% of the qubits, each in a basis picked at random, and sends on what she read. With the plain one-way method, which protocol can still make a key?',
  choices: ['Only BB84', 'Only six-state', 'Both'],
  answer: can('two') && can('three') ? 2 : can('three') ? 1 : 0,
  why: 'The same spy causes more errors in six-state. Set the share to 40% and change the protocol.',
});
