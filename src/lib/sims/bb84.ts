// Ideal BB84 with one kind of spy. Alice sends one of |0⟩, |1⟩ (basis 0/1) or |+⟩, |−⟩ (basis +/−).
// The spy gives each sent qubit a probe qubit of her own, started as 0, and turns it by RY(γ) when the sent qubit is 1:
// γ = 0 does nothing, γ = 180° is a CNOT, a copy in the 0/1 basis. Qubit 0 is the sent one, qubit 1 the probe.
// Everything is worked out from the state; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { c, H, RY, apply1, controlled, ket0, mul, conj, add, probOne, tensor, type C, type State } from '../quantum.ts';
import { startState } from './bases.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Basis = '0' | '1';
export type Bit = 0 | 1;
/** The spy's probe angle γ in degrees. */
export const STRENGTHS = { none: 0, weak: 45, medium: 90, copy: 180 } as const;
const NAMES = { '0': '0/1', '1': '+/−' } as const;
const DUST = 1e-12;
const tidy = (x: number) => (Math.abs(x) < DUST ? 0 : Math.abs(1 - x) < DUST ? 1 : x);

/** The sent qubit and the spy's probe after the probe gate. */
export function probed(degrees: number, bit: Bit, basis: Basis): State {
  const sent = startState(basis === '0' ? (bit ? '1' : '0') : (bit ? '-' : '+'));
  return controlled(tensor(sent, ket0()), RY((degrees * Math.PI) / 180), [0], 1);
}

/** The positions where the two basis strings agree, counted from 0. */
export const kept = (alice: string, bob: string): number[] => [...alice].flatMap((basis, i) => (basis === bob[i] ? [i] : []));

/** Chance that Bob, measuring in Alice's basis, reads the wrong bit. */
export function errorChance(degrees: number, bit: Bit, basis: Basis): number {
  const s = probed(degrees, bit, basis);
  const one = probOne(basis === '1' ? apply1(s, H, 0) : s, 0);
  return tidy(bit ? 1 - one : one);
}

/** The spy's best chance to guess the bit from her probe once she knows the basis: 1/2 + (trace distance of her two states)/2. */
export function spyGuess(degrees: number, basis: Basis): number {
  const [r0, r1] = ([0, 1] as const).map((bit) => {
    const s = probed(degrees, bit, basis);
    return [0, 1].map((i) => [0, 1].map((j): C => add(mul(s[i], conj(s[j])), mul(s[2 + i], conj(s[2 + j])))));
  });
  // The difference of two 2×2 states has trace 0, so its eigenvalues are +r and −r.
  const r = Math.hypot(r0[0][0].re - r1[0][0].re, r0[0][1].re - r1[0][1].re, r0[0][1].im - r1[0][1].im);
  return tidy(0.5 + r / 2);
}

/** Averages over Alice's four states, each equally likely. */
export function averages(degrees: number): { error: number; guess: number } {
  const bases = ['0', '1'] as const;
  return {
    error: tidy(bases.reduce((t, basis) => t + errorChance(degrees, 0, basis) + errorChance(degrees, 1, basis), 0) / 4),
    guess: tidy((spyGuess(degrees, '0') + spyGuess(degrees, '1')) / 2),
  };
}

/** Chance that k compared bits, each attacked alone in the same way with a random bit and basis, all agree. */
export const unseen = (degrees: number, k: number): number => (1 - averages(degrees).error) ** k;

const percent = (x: number) => (x > 0 && x < 1e-6 ? 'under 0.0001%' : Number((100 * x).toPrecision(3)) + '%');

function eightBits(value: string, field: string): string {
  if (!/^[01]{8}$/.test(value)) throw new InputError(field + ': enter exactly 8 digits, each 0 or 1.');
  return value;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'bits', label: 'Alice’s bits', initial: '10110010', hint: '8 digits, each 0 or 1.' },
    { key: 'alice', label: 'Alice’s bases', initial: '00110101', hint: '8 digits: 0 means 0/1, 1 means +/−.' },
    { key: 'bob', label: 'Bob’s bases', initial: '01100011', hint: '8 digits: 0 means 0/1, 1 means +/−.' },
    { key: 'spy', label: 'What the spy does to every qubit', initial: 'none', options: [
      { value: 'none', label: 'Nothing' }, { value: 'weak', label: 'A weak partial copy (45°)' },
      { value: 'medium', label: 'A stronger partial copy (90°)' }, { value: 'copy', label: 'A full 0/1 copy, with a CNOT (180°)' }] },
    { key: 'compared', label: 'Kept bits compared in a long run', initial: '20', options: ['5', '20', '100'].map((v) => ({ value: v, label: v })) },
  ],
  run: ({ bits, alice, bob, spy, compared }) => {
    eightBits(bits, 'Alice’s bits');
    eightBits(alice, 'Alice’s bases');
    eightBits(bob, 'Bob’s bases');
    const gamma = STRENGTHS[spy as keyof typeof STRENGTHS];
    const positions = kept(alice, bob);
    const wrong = positions.map((i) => errorChance(gamma, Number(bits[i]) as Bit, alice[i] as Basis));
    const list = (text: string) => text || 'none';
    const { error, guess } = averages(gamma);
    return [
      { label: 'Positions kept (same basis)', value: list(positions.map((i) => i + 1).join(', ')) },
      { label: 'Alice’s kept bits', value: list(positions.map((i) => bits[i]).join('')) },
      { label: 'Bob’s kept bits (? means it may be wrong)', value: list(positions.map((i, k) => (wrong[k] === 0 ? bits[i] : '?')).join('')) },
      { label: 'Chance that Bob is wrong, at each kept position', value: list(positions.map((i, k) => (i + 1) + ' (' + NAMES[alice[i] as Basis] + '): ' + percent(wrong[k])).join('\n')) },
      { label: 'Average chance that a kept bit is wrong (random bit and basis)', value: percent(error) },
      { label: 'Spy’s best chance to guess a kept bit, after the bases are said', value: percent(guess) },
      { label: 'Chance that ' + compared + ' compared bits show no error (random bits and bases)', value: percent(unseen(gamma, Number(compared))) },
      { label: 'Precision', value: 'Ideal values, no shots. Percent rounded to three digits.' },
    ];
  },
};

const onBasis = (basis: Basis) => errorChance(STRENGTHS.copy, 0, basis) + errorChance(STRENGTHS.copy, 1, basis) > 0;
const choices = ['Only bits sent in 0/1', 'Only bits sent in +/−', 'Bits sent in either basis'] as const;
export const guess = makeGuess({
  question: 'A spy copies every qubit with a CNOT, in the 0/1 basis, and keeps the copy. On which kept bits can Bob get a wrong bit?',
  choices,
  answer: onBasis('0') && onBasis('1') ? 2 : onBasis('1') ? 1 : 0,
  why: 'Set the spy to "A full 0/1 copy". Kept positions sent in 0/1 then show 0%, and those sent in +/− show 50%.',
});
