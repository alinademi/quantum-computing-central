// The game behind one kind of unclonable encryption: each message bit sits in a qubit, in one of two
// bases. An attacker splits the qubits between two helpers before anyone knows the bases; the helpers
// then learn them, cannot talk, and must both name the message. Ideal qubits, random message bits.
// Copy protection, quantum lightning and the stronger "cannot tell two messages apart" are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Chance per qubit that both helpers name the bit. 'between' is the best possible attack. */
const PER_QUBIT = {
  between: Math.cos(Math.PI / 8) ** 2, // measure halfway between the two bases, tell both
  computational: 3 / 4, // measure in the 0/1 basis, tell both
  give: 1 / 2, // hand the qubit to one helper; the other guesses
  copy: 1, // the message sent as ordinary bits
} as const;
export type Attack = keyof typeof PER_QUBIT;

export function bothRead(attack: Attack, qubits: number): number {
  if (!Object.hasOwn(PER_QUBIT, attack) || !(Number.isInteger(qubits) && qubits >= 1)) throw new InputError('Choose an attack and a whole number of qubits.');
  return PER_QUBIT[attack] ** qubits;
}

const show = (p: number) => (p >= 0.001 ? `${Number((100 * p).toPrecision(3))}%` : `${p.toExponential(1)} (a share of 1)`);
const ATTACKS: [Attack, string][] = [
  ['between', 'Measure halfway between the two bases'],
  ['computational', 'Measure in the 0/1 basis'],
  ['give', 'Give the qubit to one helper'],
  ['copy', 'No qubits: copy ordinary bits'],
];
const SIZES = ['1', '8', '20', '100'];

export const mathLab: MathLab = {
  controls: [
    { key: 'attack', label: 'What the attacker does', initial: 'between', options: ATTACKS.map(([value, label]) => ({ value, label })) },
    { key: 'qubits', label: 'Message length in bits', initial: '1', options: SIZES.map((value) => ({ value, label: value })) },
  ],
  run: ({ attack, qubits }) => {
    if (!SIZES.includes(qubits)) throw new InputError('Choose from the menus.');
    const n = Number(qubits), p = bothRead(attack as Attack, n);
    return [
      { label: 'Chance for one bit that both helpers name it', value: show(bothRead(attack as Attack, 1)) },
      { label: 'Chance that both helpers name the whole message', value: show(p) },
    ];
  },
};

const p = bothRead('between', 20);

export const guess = makeGuess({
  question: 'A message of 20 bits sits in 20 qubits. The attacker splits them before anyone knows the bases, using the best attack. How often do both helpers later name all 20 bits?',
  choices: ['Never: qubits cannot be copied', 'About 4 times in 100', 'About 1 time in 2'],
  answer: p === 0 ? 0 : p < 0.1 ? 1 : 2,
  why: 'Each bit is named by both with chance about 0.854, and 20 such chances multiply to about 0.04. Set the lab to 20 bits to see it.',
});
