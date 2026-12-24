// DiVincenzo's five plus two requirements (2000) as a checklist on a made-up qubit: the job decides which count.
// "Keeps its state long enough" is judged by his rule of thumb from 2000, at least 10,000 gate times.
// It models no device, error rate or company.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** The seven requirements in his order, each in our words. */
export const RULES = ['more qubits can be added, each well understood', 'a known start state', 'long enough life', 'gates for any computation', 'readout of a chosen qubit', 'stored qubits turned into moving ones and back', 'moving qubits sent faithfully'] as const;
export const NEEDS = { compute: [1, 2, 3, 4, 5], key: [7], link: [1, 2, 3, 4, 5, 6, 7] } as const;
/** In nanoseconds, so the divisions are exact. */
export const LIFETIMES: Record<string, number> = { '1 s': 1_000_000_000, '10 ms': 10_000_000, '100 µs': 100_000 };
export const GATE_TIMES: Record<string, number> = { '20 ns': 20, '1 µs': 1_000, '100 µs': 100_000 };
const RULE_OF_THUMB = 10_000;

export const gatesPerLifetime = (life: string, gate: string) => LIFETIMES[life] / GATE_TIMES[gate];

/** The numbers of the needed requirements that this qubit does not meet. */
export function failed(v: Record<string, string>): number[] {
  const met = [v.scale === 'yes', v.reset === 'yes', gatesPerLifetime(v.life, v.gate) >= RULE_OF_THUMB, v.gates === 'yes', v.read === 'yes', v.convert === 'yes', v.send === 'yes'];
  return NEEDS[v.job as keyof typeof NEEDS].filter((n) => !met[n - 1]);
}

const YES_NO = [
  ['scale', 'More qubits can be added, and each is well understood', 'yes'],
  ['reset', 'All can be set to a known start state', 'yes'],
  ['gates', 'Its gates can build any computation', 'yes'],
  ['read', 'A chosen qubit can be read', 'yes'],
  ['convert', 'Stored qubits can become moving ones and back', 'no'],
  ['send', 'Moving qubits can be sent faithfully', 'no'],
] as const;
const choices = (of: Record<string, number>) => Object.keys(of).map((value) => ({ value, label: value }));

export const mathLab: MathLab = {
  controls: [
    { key: 'job', label: 'Job', initial: 'compute', options: [{ value: 'compute', label: 'Compute' }, { value: 'key', label: 'Only share a secret key with light' }, { value: 'link', label: 'Link two quantum computers' }] },
    { key: 'life', label: 'The qubit keeps its state for', initial: '1 s', options: choices(LIFETIMES) },
    { key: 'gate', label: 'One gate takes', initial: '100 µs', options: choices(GATE_TIMES) },
    ...YES_NO.map(([key, label, initial]) => ({ key, label, initial, options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] })),
  ],
  run: (values) => {
    const { job, life, gate } = values;
    if (!Object.hasOwn(NEEDS, job) || !Object.hasOwn(LIFETIMES, life) || !Object.hasOwn(GATE_TIMES, gate) || YES_NO.some(([key]) => values[key] !== 'yes' && values[key] !== 'no')) throw new InputError('Choose from the menus.');
    const missing = failed(values);
    const needed = NEEDS[job as keyof typeof NEEDS];
    const gates = (needed as readonly number[]).includes(3);
    return [
      { label: 'Requirements this job needs, by number', value: needed.join(', ') },
      { label: 'Result', value: missing.length ? `Fails ${missing.length} of ${needed.length}` : 'Meets every requirement this job needs' },
      { label: 'Not met', value: missing.map((n) => `${n}: ${RULES[n - 1]}`).join('; ') || 'None' },
      { label: 'Gates that fit into one lifetime', value: gates ? gatesPerLifetime(life, gate).toLocaleString('en-US') : 'Not part of this job' },
      { label: 'Mark used for a long enough life', value: 'At least 10,000 gates: his rule of thumb from 2000, not the limit of today' },
      { label: 'A figure from 2012', value: 'The surface code allowed 0.57% error in every step, in a model where each step fails at random with the same chance' },
    ];
  },
};

export const guess = makeGuess({
  question: 'Two people only want to share a secret key with light. How many of his seven requirements does DiVincenzo say that involves?',
  choices: ['All seven', 'The first five', 'Only one'],
  answer: [7, 5, 1].indexOf(NEEDS.key.length),
  why: 'He says only the seventh: sending the light qubits faithfully. The light qubits still have to be made and detected.',
});
