// A few dated steps, sorted into idea, proof, experiment and claim. The years are years of publication.
// Data from the sources named on each step; the only calculation is a difference of years.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const KINDS = { idea: 'idea', proof: 'proof or theory', experiment: 'experiment', claim: 'claim' };
type Step = { year: number; kind: keyof typeof KINDS; what: string; from: string; source: string };

export const THREADS: Record<'factoring' | 'machine' | 'correction', { name: string; steps: Step[] }> = {
  factoring: { name: 'Factoring', steps: [
    { year: 1994, kind: 'proof', what: 'Shor: a quantum algorithm that factors numbers.', from: "Shor's paper, short version of 1994", source: 'shor-1997-algorithms' },
    { year: 2001, kind: 'experiment', what: 'Vandersypen and others: 15 factored with 7 nuclear spins, using a simplified circuit.', from: 'their paper, PDF pp. 2, 7 and 8', source: 'vandersypen-2001-shor' },
  ] },
  machine: { name: 'The machine', steps: [
    { year: 1980, kind: 'idea', what: 'Manin: perhaps a mathematical theory of quantum automata is needed.', from: 'his 1999 talk, PDF p. 25', source: 'manin-1999-computing' },
    { year: 1980, kind: 'proof', what: 'Benioff: a quantum mechanical model of a Turing machine.', from: 'as reported by Preskill, PDF p. 4', source: 'benioff-1980-computer' },
    { year: 1982, kind: 'idea', what: 'Feynman: simulate physics with a quantum computer (a talk of 1981).', from: 'as reported by Preskill, PDF p. 3', source: 'feynman-1982-simulation' },
    { year: 1985, kind: 'proof', what: 'Deutsch: a definition of a universal quantum computer.', from: "Deutsch's paper", source: 'deutsch-1985-universal' },
    { year: 1995, kind: 'experiment', what: 'Monroe and others: a two-qubit gate on one trapped ion.', from: 'their paper, PDF p. 1', source: 'monroe-1995-gate' },
    { year: 1999, kind: 'experiment', what: 'Nakamura and others: one superconducting qubit in a solid-state device, controlled.', from: 'their paper, PDF p. 1', source: 'nakamura-1999-coherent' },
    { year: 2009, kind: 'experiment', what: 'DiCarlo and others: a two-qubit superconducting processor runs algorithms.', from: 'their paper, PDF p. 1', source: 'dicarlo-2009-processor' },
    { year: 2019, kind: 'claim', what: 'Google: "quantum supremacy" on a sampling task. Others disputed how hard the task is.', from: "the title of Google's supplement", source: 'arute-2019-sycamore' },
  ] },
  correction: { name: 'Error correction', steps: [
    { year: 1995, kind: 'proof', what: 'Shor: a nine-qubit code that protects one qubit.', from: 'as reported by Gottesman, PDF p. 2', source: 'shor-1995-memory' },
    { year: 1996, kind: 'proof', what: 'Aharonov and Ben-Or: a threshold theorem for independent errors (preprint).', from: 'their paper, abstract', source: 'aharonov-1996-threshold' },
    { year: 1998, kind: 'experiment', what: 'Cory and others: error correction run with nuclear spins.', from: 'their paper, PDF p. 1', source: 'cory-1998-correction' },
    { year: 2024, kind: 'experiment', what: 'Google Quantum AI: a surface code memory reported below threshold.', from: 'their paper, PDF p. 1', source: 'google-2024-threshold' },
  ] },
};

/** Years from the earliest step on paper to the earliest experiment listed in the thread. */
export function gap(thread: keyof typeof THREADS): number {
  const { steps } = THREADS[thread];
  return Math.min(...steps.filter((s) => s.kind === 'experiment').map((s) => s.year)) - Math.min(...steps.map((s) => s.year));
}

export const mathLab: MathLab = {
  controls: [{ key: 'thread', label: 'Thread', initial: 'factoring', options: Object.entries(THREADS).map(([value, { name }]) => ({ value, label: name })) }],
  run: ({ thread }) => {
    if (!Object.hasOwn(THREADS, thread)) throw new InputError('Thread: choose one of the listed threads.');
    const key = thread as keyof typeof THREADS;
    return [
      ...THREADS[key].steps.map((s) => ({ label: s.year + ', ' + KINDS[s.kind], value: s.what + ' Source: ' + s.from + '.' })),
      { label: 'From the earliest paper step to the earliest experiment listed', value: gap(key) + ' years, counted by year of publication' },
    ];
  },
};

const years = gap('factoring'), choices = [1, 7, 25];
export const guess = makeGuess({
  question: "Shor's factoring algorithm was published in 1994. About how long until the experiment listed here used it to factor 15?",
  choices: choices.map((n) => n === 1 ? 'About 1 year' : 'About ' + n + ' years'),
  answer: choices.reduce((best, n, i) => Math.abs(n - years) < Math.abs(choices[best] - years) ? i : best, 0),
  why: 'By year of publication, 1994 to 2001 is 7 years. The factoring thread in the lab, shown at the start, lists both steps.',
});
