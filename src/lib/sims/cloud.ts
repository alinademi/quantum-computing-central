// What a cloud job gives back: counts. Three ordinary programs that can print the counts for one Bell circuit.
// The noisy one uses a made-up error rule, not data from any device.
import { makeGuess } from '../guess.ts';
import { apply1, basis, controlled, H, probs, rng, sample, X } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const ERROR_CHANCE = 0.05;
export const PROGRAMS = { ideal: 'Ideal simulator', noisy: 'Noisy model (made up)', coin: 'Coin program: prints 00 or 11' };
export const RUNS = ['20', '100', '1000'];
export const DRAWS = ['1', '2', '3'];
type Program = keyof typeof PROGRAMS;
const OUTCOMES = ['00', '01', '10', '11'];

/** Chance of 00, 01, 10, 11. */
export function odds(program: Program): number[] {
  if (program === 'coin') return [0.5, 0, 0, 0.5];
  const ideal = probs(controlled(apply1(basis(2, 0), H, 0), X, [0], 1));
  if (program === 'ideal') return ideal;
  // Each of the two read bits is flipped on its own with the same chance.
  const bit = (differs: number) => differs ? ERROR_CHANCE : 1 - ERROR_CHANCE;
  return ideal.map((_, seen) => ideal.reduce((sum, p, was) => sum + p * bit((seen ^ was) & 1) * bit((seen ^ was) >> 1), 0));
}

/** How often each outcome came up. The draw number is the seed, so a result can be replayed. */
export function counts(program: Program, runs: number, draw: number): number[] {
  const rand = rng(draw);
  if (program !== 'coin') return sample(odds(program), runs, rand);
  const out = [0, 0, 0, 0];
  for (let i = 0; i < runs; i++) out[rand() < 0.5 ? 3 : 0]++;
  return out;
}

const same = (program: Program) => odds(program).every((p, i) => Math.abs(p - odds('ideal')[i]) < 1e-12);
const percent = (p: number) => Number((100 * p).toPrecision(3)) + '%';
const list = (values: (string | number)[]) => OUTCOMES.map((name, i) => name + ': ' + values[i]).join(', ');

export const mathLab: MathLab = {
  controls: [
    { key: 'program', label: 'What runs the circuit', initial: 'coin', options: Object.entries(PROGRAMS).map(([value, label]) => ({ value, label })) },
    { key: 'runs', label: 'How many times it runs', initial: '100', options: RUNS.map((value) => ({ value, label: value })) },
    { key: 'draw', label: 'Random draw', initial: '1', options: DRAWS.map((value) => ({ value, label: value })) },
  ],
  run: ({ program, runs, draw }) => {
    if (!Object.hasOwn(PROGRAMS, program) || !RUNS.includes(runs) || !DRAWS.includes(draw)) throw new InputError('Choose listed settings.');
    const chosen = program as Program;
    return [
      { label: 'Counts that come back', value: list(counts(chosen, Number(runs), Number(draw))) },
      { label: 'Chances they are drawn from', value: list(odds(chosen).map(percent)) },
      { label: 'Error rule', value: chosen === 'noisy' ? 'Each read bit is flipped with chance ' + percent(ERROR_CHANCE) + ': made up, not from a device.'
        : chosen === 'coin' ? 'None. No qubits: a coin picks 00 or 11.' : 'None.' },
      { label: 'Same chances as the ideal simulator?', value: same(chosen) ? 'Yes' : 'No' },
      { label: 'Do these counts prove a quantum chip ran it?', value: 'No. An ordinary program in your browser made them.' },
    ];
  },
};

export const guess = makeGuess({
  question: 'A cloud service returns about half 00 and half 11 for a Bell circuit. Do these counts alone show that a quantum chip ran it?',
  choices: ['Yes: only a quantum chip gives 00 and 11 together', 'Yes, if the circuit ran at least 1,000 times', 'No: an ordinary program can draw the same counts'],
  answer: same('coin') ? 2 : 0,
  why: 'A coin that picks 00 or 11 has the same chances as the ideal Bell circuit, so running more times does not tell them apart. The lab starts with that coin program.',
});
