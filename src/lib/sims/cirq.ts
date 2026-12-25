// A Bell pair with depolarizing noise after each time slice, as cirq's with_noise adds it: slice 1 is H on
// qubit a (b waits), slice 2 is CNOT. Exact: every combination of errors is run and weighted.
import { apply1, basis, cnot, readoutProbs, H, X, Y, Z, I } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const PAULIS = [I, X, Y, Z];
type Error = { slice: 1 | 2; qubit: 0 | 1; pauli: number };

/** Chance that the two bits differ when exactly these errors happen. */
export function differWith(errors: Error[]): number {
  const hit = (s: ReturnType<typeof basis>, slice: number) => errors.filter((e) => e.slice === slice).reduce((t, e) => apply1(t, PAULIS[e.pauli], e.qubit), s);
  const p = readoutProbs(hit(cnot(hit(apply1(basis(2, 0), H, 0), 1), 0, 1), 2));
  return p[1] + p[2];
}

/** Chance that the two bits differ. `waiting`: also add noise to qubit b in slice 1, as with_noise does. */
export function differ(p: number, waiting: boolean): number {
  const places: [1 | 2, 0 | 1][] = [[1, 0], ...(waiting ? [[1, 1] as [1, 1]] : []), [2, 0], [2, 1]];
  let total = 0;
  for (let code = 0; code < 4 ** places.length; code++) {
    let weight = 1, rest = code;
    const errors = places.map(([slice, qubit]) => {
      const pauli = rest % 4;
      rest = Math.floor(rest / 4);
      weight *= pauli === 0 ? 1 - p : p / 3;
      return { slice, qubit, pauli };
    });
    total += weight * differWith(errors);
  }
  return total;
}

const STRENGTHS = ['0.01', '0.03', '0.1', '0.3'];
const percent = (v: number) => (100 * v).toFixed(2) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Chance of an error on one qubit in one time slice', initial: '0.01', options: STRENGTHS.map((value) => ({ value, label: value })) },
    { key: 'where', label: 'Noise is added to', initial: 'all', options: [{ value: 'all', label: 'Every qubit in every slice' }, { value: 'busy', label: 'Only qubits that get a gate' }] },
  ],
  run: ({ p, where }) => {
    if (!STRENGTHS.includes(p)) throw new InputError('Error chance: choose one of the listed values.');
    if (where !== 'all' && where !== 'busy') throw new InputError('Noise: choose one of the two.');
    const d = differ(Number(p), where === 'all');
    return [
      { label: 'Chance that the two bits differ', value: percent(d) },
      { label: 'Chance that they agree', value: percent(1 - d) },
      { label: 'Time slices', value: 'Slice 1: H on qubit a, qubit b waits. Slice 2: CNOT.' },
    ];
  },
};

const matters = ([0, 1] as const).map((qubit) => [1, 2, 3].some((pauli) => differWith([{ slice: 1, qubit, pauli }]) > 0.5));
export const guess = makeGuess({
  question: 'In the first time slice, H acts on qubit a while qubit b waits, and noise then reaches both. Whose error there can make the two bits differ?',
  choices: ['Only a, the busy one', 'Only b, the waiting one', 'Either one', 'Neither'],
  answer: matters[0] && matters[1] ? 2 : matters[0] ? 0 : matters[1] ? 1 : 3,
  why: 'An error on a before the CNOT is carried to both bits or changes neither, so they still agree. A bit flip on the waiting qubit b breaks the pair.',
});
