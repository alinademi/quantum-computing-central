// Counting lines into a dilution refrigerator, in the layout of Krinner and others (arXiv 1806.07862, p. 25):
// one drive line and one flux line per qubit, and for each group of M qubits read together one read-in line,
// one output line and one amplifier pump line. No coupler lines. 50 qubits in groups of 6 to 7 gave 124.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export function lines(qubits: number, group: number, flux = true): number {
  for (const n of [qubits, group]) if (!Number.isInteger(n) || n < 1) throw new InputError('Qubits and group size: enter whole numbers of at least 1.');
  return (flux ? 2 : 1) * qubits + 3 * Math.ceil(qubits / group);
}
/** Heat in watts if every qubit costs what one cold control chip did: 23 mW under active control (Underwood and others, arXiv 2302.11538). */
export const heat = (qubits: number): number => qubits * 0.023;

// ---- The lab

const QUBITS = ['50', '150', '1000', '10000', '1000000'];
const GROUPS = ['1', '7', '10'];
const FLUX = ['yes', 'no'];
const three = (v: number) => v.toLocaleString('en-US', { maximumSignificantDigits: 3 });

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Qubits', initial: '50', options: QUBITS.map((value) => ({ value, label: Number(value).toLocaleString('en-US') })) },
    { key: 'group', label: 'Qubits read together', initial: '7', options: GROUPS.map((value) => ({ value, label: value })) },
    { key: 'flux', label: 'A flux line for each qubit', initial: 'yes', options: FLUX.map((value) => ({ value, label: value })) },
  ],
  run: ({ qubits, group, flux }) => {
    if (!QUBITS.includes(qubits) || !GROUPS.includes(group) || !FLUX.includes(flux)) throw new InputError('Choose one of the listed values.');
    const n = Number(qubits), count = lines(n, Number(group), flux === 'yes');
    // The paper predicts about 30% load on its two coldest floors for 50 qubits, in its own wiring only.
    const same = group === '7' && flux === 'yes';
    return [
      { label: 'Lines into the fridge', value: count.toLocaleString('en-US') },
      { label: 'Lines per qubit', value: three(count / n) },
      { label: 'Times the 124 lines of the 50 qubit plan', value: three(count / 124) },
      { label: 'Cooling used on the two coldest floors', value: same ? 'about ' + three((30 * n) / 50) + '% if the load grows with the qubits. Over 100% means the fridge cannot keep up.' : 'not worked out: the paper gives it only for its own wiring (groups of 6 to 7, with flux lines)' },
    ];
  },
};

const CHOICES = ['About 1,000', 'About 120,000', 'About 2.4 million'] as const;
const count = lines(1_000_000, 7);
export const guess = makeGuess({
  question: 'One plan wires 50 qubits with 124 lines. You wire a million qubits the same way, read in groups of 7. About how many lines?',
  choices: CHOICES,
  answer: [1e3, 1.2e5, 2.4e6].findIndex((v) => Math.abs(count / v - 1) < 0.05),
  why: 'Each qubit needs its own drive line and flux line, and each group of 7 shares three more. That is about 2.4 lines for every qubit.',
});
