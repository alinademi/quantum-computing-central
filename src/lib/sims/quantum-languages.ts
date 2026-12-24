// Two toy rules of our own, not any compiler's. One reads the steps before anything runs; the
// other looks at the state. Data qubit d is wire 0, helper h is wire 1. Both start in 0.
import { apply1, basis, controlled, H, X, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

type Qubit = 'd' | 'h';
export type Step = ['H', Qubit] | ['CNOT', Qubit, Qubit] | ['release', 'h'];

const copy: Step = ['CNOT', 'd', 'h'];
export const PROGRAMS = {
  clean: { label: 'Helper undone, then released', steps: [['H', 'd'], copy, copy, ['release', 'h'], ['H', 'd']] as Step[] },
  dirty: { label: 'Helper released still holding a copy', steps: [['H', 'd'], copy, ['release', 'h'], ['H', 'd']] as Step[] },
  after: { label: 'Helper used after release', steps: [['H', 'd'], ['release', 'h'], copy, ['H', 'd']] as Step[] },
  twice: { label: 'One qubit given twice to a gate', steps: [['H', 'd'], ['CNOT', 'd', 'd'], ['release', 'h'], ['H', 'd']] as Step[] },
};

/** The rule that only reads the steps. It returns why they are rejected, or '' when they pass. */
export function textRule(steps: Step[]): string {
  let released = 0;
  for (const [name, ...qubits] of steps) {
    if (new Set(qubits).size !== qubits.length) return 'one gate names a qubit twice';
    if (released && qubits.includes('h')) return 'the helper is used after release';
    if (name === 'release') released++;
  }
  return released === 1 ? '' : 'the helper is never released';
}

/** The exact state run: the chance the helper is 1 at release, and that d reads 0 at the end. */
export function run(steps: Step[]) {
  let state: State = basis(2, 0), helperOne = 0;
  const chance = (wanted: (index: number) => boolean) =>
    state.reduce((sum, a, i) => (wanted(i) ? sum + a.re ** 2 + a.im ** 2 : sum), 0);
  for (const step of steps) {
    if (step[0] === 'release') helperOne = chance((i) => (i & 1) === 1);
    else if (step[0] === 'H') state = apply1(state, H, step[1] === 'd' ? 0 : 1);
    else state = controlled(state, X, [step[1] === 'd' ? 0 : 1], step[2] === 'd' ? 0 : 1);
  }
  return { helperOne, dataZero: chance((i) => (i & 2) === 0) };
}

const show = (steps: Step[]) => `${steps.map((s) => s.join(' ')).join(', ')}, read d`;
const round = (x: number) => String(Number(x.toFixed(6)));

export const mathLab: MathLab = {
  controls: [{
    key: 'program', label: 'Steps to check', initial: 'dirty', hint: 'd is the data qubit, h the helper.',
    options: Object.entries(PROGRAMS).map(([value, p]) => ({ value, label: p.label })),
  }],
  run: (values) => {
    if (!Object.hasOwn(PROGRAMS, values.program)) throw new InputError('Choose one of the step lists.');
    const { steps } = PROGRAMS[values.program as keyof typeof PROGRAMS];
    const why = textRule(steps);
    const state = why ? undefined : run(steps);
    return [
      { label: 'Steps', value: show(steps) },
      { label: 'Toy rule that reads the steps', value: why ? `Rejected: ${why}.` : 'Passes.' },
      { label: 'Chance the helper is 1 at release', value: state ? round(state.helperOne) : 'Not run: rejected first.' },
      { label: 'Chance d reads 0 at the end', value: state ? round(state.dataZero) : 'Not run: rejected first.' },
      { label: 'Toy rule that looks at the state', value: !state ? 'Not run: rejected first.' : state.helperOne > 1e-12 ? 'Fails: the helper is not 0.' : 'Passes: the helper is 0.' },
    ];
  },
};

const choices = ['1', '1/2', '0'];
export const guess = makeGuess({
  question: 'The data qubit is in an even superposition. A helper copies it and is released without being undone. After one more H, what is the chance the data qubit reads 0?',
  choices,
  answer: choices.indexOf(Math.abs(run(PROGRAMS.dirty.steps).dataZero - 0.5) < 1e-12 ? '1/2' : '1'),
  why: 'With the helper undone the chance is 1. The copy left in the helper records which value the data had, so the two paths no longer interfere, and the chance falls to 1/2.',
});
