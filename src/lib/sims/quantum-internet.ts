// The six quantum internet stages of Wehner, Elkouss and Hanson (2018) as a sorting rule: the stage is set
// by the unbroken run of abilities that end users have beyond keys made hop by hop. A higher stage keeps
// what the lower ones do. It models no hardware, rate or noise.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const STAGES = ['Trusted repeater', 'Prepare and measure', 'Entanglement distribution', 'Quantum memory', 'Few-qubit fault tolerant', 'Quantum computing'] as const;
/** What lifts a network to stages 2 to 6, in order. */
export const ABILITIES = [
  { key: 'send', label: 'Any user can send a qubit to any other, who measures it' },
  { key: 'entangle', label: 'Any two users can be entangled, with a signal of success' },
  { key: 'memory', label: 'Users can store qubits and apply any operation to them' },
  { key: 'fault', label: 'Users run fault-tolerant operations on a few logical qubits' },
  { key: 'big', label: 'Users run them on more qubits than a classical computer can simulate' },
] as const;
/** Examples that each stage opens. */
export const NEW_AT = [
  'a key for two users who trust every station on the way',
  'keys without trusting the middle stations, and some tasks between two users who distrust each other',
  'device-independent key sharing, where the devices need much less trust',
  'blind quantum computing, secret sharing, longer telescope baselines and simple leader election',
  'better clock synchronization and distributed quantum computing',
  'leader election, fast byzantine agreement and weak coin flipping with very small bias',
] as const;

export function stageOf(on: readonly boolean[]): number {
  const gap = ABILITIES.findIndex((_, i) => !on[i]);
  return gap < 0 ? STAGES.length : gap + 1;
}

export const needsTrust = (stage: number) => stage === 1;

/** One station between Alice and Bob: it holds hop keys k1 (with Alice) and k2 (with Bob) and announces their XOR. */
export function relay(k1: number, k2: number): { announced: number; bob: number } {
  const announced = k1 ^ k2;
  return { announced, bob: announced ^ k2 };
}

export const mathLab: MathLab = {
  controls: ABILITIES.map(({ key, label }) => ({ key, label, initial: 'no', options: [{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }] })),
  run: (values) => {
    const on = ABILITIES.map(({ key }) => {
      if (values[key] !== 'no' && values[key] !== 'yes') throw new InputError('Choose Yes or No.');
      return values[key] === 'yes';
    });
    const stage = stageOf(on);
    const skipped = ABILITIES.filter((_, i) => i >= stage && on[i]).map((a) => a.label);
    return [
      { label: 'Stage', value: `${stage} of ${STAGES.length}: ${STAGES[stage - 1]}` },
      { label: 'Trust in the middle stations', value: needsTrust(stage) ? 'Needed for a key' : 'Not needed for a key' },
      { label: 'New at this stage', value: NEW_AT[stage - 1] },
      { label: 'Also keeps from lower stages', value: NEW_AT.slice(0, stage - 1).join('; ') || 'Nothing lower' },
      { label: 'First missing ability', value: ABILITIES[stage - 1]?.label ?? 'None' },
      { label: 'Switched on but not counted', value: skipped.join('; ') || 'None' },
    ];
  },
};

const choices = STAGES.slice(0, 4).map((name, i) => `Stage ${i + 1}: ${name.toLowerCase()}`);
export const guess = makeGuess({
  question: 'For sharing a key, what is the first stage where two users no longer need to trust the stations between them?',
  choices,
  answer: choices.findIndex((_, i) => !needsTrust(i + 1)),
  why: 'From stage 2, one user can send a qubit to any other, so keys can be made without trusting the stations between.',
});
