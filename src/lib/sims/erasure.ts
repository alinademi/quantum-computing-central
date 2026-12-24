// The five qubit code [[5,1,3]] with errors on chosen qubits, decoded twice: once without knowing
// where the errors are, and once knowing the chosen qubits are the flagged ones.
import { generators, anticommute, multiplyPauli, groupOf, weight } from './five-qubit-code.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Errors at unknown places, and at flagged places, that a distance d code is sure to fix. */
export const sure = (d: number) => ({ unknown: Math.floor((d - 1) / 2), flagged: d - 1 });

/** One bit per check: 1 when the Pauli string fails it. */
export const syndrome = (pauli: string, gens: readonly string[] = generators) => gens.map((g) => (anticommute(g, pauli) ? '1' : '0')).join('');

/** Every Pauli string that is I outside the given qubits (numbered from 0). */
export function on(qubits: readonly number[], n: number): string[] {
  let out = ['I'.repeat(n)];
  for (const q of qubits) out = out.flatMap((p) => [...'IXYZ'].map((letter) => p.slice(0, q) + letter + p.slice(q + 1)));
  return out;
}

const all5 = on([0, 1, 2, 3, 4], 5);
const stabilizers = groupOf(generators);

/** Places unknown: the error on the fewest qubits that gives these checks. For this code it is unique. */
export const guessUnknown = (checks: string) => all5.filter((p) => syndrome(p) === checks).sort((a, b) => weight(a) - weight(b))[0];

/** Places known: every error on the flagged qubits that gives these checks. */
export const fitFlagged = (checks: string, flagged: readonly number[]) => on(flagged, 5).filter((p) => syndrome(p) === checks);

/** A guess repairs the error when the two differ by a stabilizer. */
export const repairs = (guessed: string, error: string) => stabilizers.includes(multiplyPauli(guessed, error));

export const spell = (p: string) => [...p].flatMap((letter, i) => (letter === 'I' ? [] : [`${letter} on qubit ${i + 1}`])).join(', ') || 'no error';

// One list per qubit: not flagged, or flagged with what happened to it.
const states = [{ value: '-', label: 'Not flagged' }, { value: 'I', label: 'Flagged, unharmed' }, ...['X', 'Y', 'Z'].map((value) => ({ value, label: `Flagged, hit by ${value}` }))];
const initial = ['-', 'X', '-', 'Z', '-'];

export const mathLab: MathLab = {
  controls: initial.map((value, i) => ({ key: `q${i + 1}`, label: `Qubit ${i + 1}`, initial: value, options: states })),
  run: (values) => {
    const picked = initial.map((_, i) => values[`q${i + 1}`]);
    if (!picked.every((v) => states.some((s) => s.value === v))) throw new InputError('Choose what happened to each qubit from its list.');
    const error = picked.map((v) => (v === '-' ? 'I' : v)).join('');
    const flagged = picked.flatMap((v, i) => (v === '-' ? [] : [i]));
    const checks = syndrome(error);
    const blind = guessUnknown(checks), fits = fitFlagged(checks, flagged);
    return [
      { label: 'Check results (1 means the check failed)', value: checks },
      { label: 'Places unknown: smallest error that fits', value: spell(blind) },
      { label: 'Places unknown: does that repair it?', value: repairs(blind, error) ? 'yes' : 'no' },
      { label: 'Places flagged: errors on those qubits that fit', value: String(fits.length) },
      { label: 'Places flagged: the repair', value: fits.length === 1 ? spell(fits[0]) : 'cannot tell which' },
    ];
  },
};

export const guess = makeGuess({
  question: 'A code has distance 5. On how many flagged qubits is it sure to fix errors?',
  choices: ['2', '4', '5'],
  answer: ['2', '4', '5'].indexOf(String(sure(5).flagged)),
  why: 'One less than the distance: 4. At unknown places it is sure to fix only 2.',
});
