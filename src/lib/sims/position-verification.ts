// A toy of position verification on a line, with light speed 1. Verifiers sit at −1 and +1 and the claimed
// place is 0. At t = 0 the left verifier sends a qubit in one of 0, 1, +, − and the right one sends the basis,
// so both reach 0 at t = 1 and a one-bit answer is due at both verifiers at t = 2. Devices take no time.
// Two cheaters sit at −A and +A with nothing at 0. Ideal values, nothing is sampled.
import { makeGuess } from '../guess.ts';
import { ket0, ket1, plus, minus, tensor, apply1, cnot, probs, H, RY, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const PLANS = ['honest', 'now-z', 'now-tilted', 'wait', 'teleport'] as const;
export type Plan = (typeof PLANS)[number];
/** The qubit the left verifier sends: its bit x, in the 0/1 basis (theta 0) or the +/− basis (theta 1). */
export type Sent = { state: State; x: 0 | 1; theta: 0 | 1 };
export const STATES: Sent[] = [
  { state: ket0(), x: 0, theta: 0 }, { state: ket1(), x: 1, theta: 0 },
  { state: plus(), x: 0, theta: 1 }, { state: minus(), x: 1, theta: 1 },
];
const A = 0.5;
const DUE = 2;

/** Earliest answer times [left, right] for one device at x: it knows both messages only at 1 + |x|. */
export const deviceArrivals = (x: number): [number, number] => {
  const knows = 1 + Math.abs(x);
  return [knows + Math.abs(x + 1), knows + Math.abs(1 - x)];
};

/** Answer times [left, right]. Each cheater hears its own verifier at 1 − A; a note to the other takes 2A. */
export function arrivals(plan: Plan): [number, number] {
  if (plan === 'honest') return deviceArrivals(0);
  const hear = 1 - A;
  // Waiting: the basis reaches the left cheater at hear + 2A, who holds the qubit, measures, then answers both sides.
  if (plan === 'wait') return [hear + 2 * A + (1 - A), hear + 2 * A + (1 + A)];
  // Otherwise each acts at once, sends one note across, and answers its own side.
  const answer = hear + 2 * A + (1 - A);
  return [answer, answer];
}

/** Teleport the qubit with one shared pair (q0 sent qubit, q1 left, q2 right); one entry per Bell result. */
export function bellBranches(s: Sent): { chance: number; right: number }[] {
  let state = tensor(s.state, [ { re: Math.SQRT1_2, im: 0 }, { re: 0, im: 0 }, { re: 0, im: 0 }, { re: Math.SQRT1_2, im: 0 } ]);
  state = apply1(cnot(state, 0, 1), H, 0);
  // The right cheater measures q2 in the basis at once, before it hears the Bell result.
  if (s.theta) state = apply1(state, H, 2);
  const p = probs(state);
  return [0, 1, 2, 3].map((m) => {
    const mz = m >> 1, mx = m & 1, chance = p[2 * m] + p[2 * m + 1];
    const flip = s.theta ? mz : mx;
    return { chance, right: p[2 * m + (s.x ^ flip)] / chance };
  });
}

export function rightChance(plan: Plan, s: Sent): number {
  if (plan === 'honest' || plan === 'wait') return probs(s.theta ? apply1(s.state, H, 0) : s.state)[s.x];
  if (plan === 'now-z') return probs(s.state)[s.x];
  if (plan === 'now-tilted') return probs(apply1(s.state, RY(-Math.PI / 4), 0))[s.x];
  return bellBranches(s).reduce((t, b) => t + b.chance * b.right, 0);
}

/** One round averaged over the four states; rounds are independent. A late answer never passes. */
export function passChance(plan: Plan, rounds: number): number {
  if (Math.max(...arrivals(plan)) > DUE) return 0;
  return (STATES.reduce((t, s) => t + rightChance(plan, s), 0) / STATES.length) ** rounds;
}

const percent = (p: number) => String(Number((100 * p).toFixed(4))) + '%';
const timing = (t: number) => 't = ' + Number(t.toFixed(4)) + (t > DUE ? ': late' : ': on time');
const LABELS: Record<Plan, string> = {
  honest: 'One honest device at the claimed place',
  'now-z': 'Cheaters measure at once in the 0/1 basis',
  'now-tilted': 'Cheaters measure at once halfway between the bases',
  wait: 'Cheaters wait until they know the basis',
  teleport: 'Cheaters share one entangled pair per round',
};

export const mathLab: MathLab = {
  controls: [
    { key: 'plan', label: 'Who answers, and how', initial: 'honest', options: PLANS.map((value) => ({ value, label: LABELS[value] })) },
    { key: 'rounds', label: 'Rounds', initial: '1', options: [{ value: '1', label: '1' }, { value: '10', label: '10' }] },
  ],
  run: (values) => {
    const plan = values.plan as Plan, rounds = Number(values.rounds);
    if (!PLANS.includes(plan)) throw new InputError('Choose a listed plan.');
    const [left, right] = arrivals(plan);
    return [
      { label: 'Right answer in one round, for 0, 1, +, −', value: STATES.map((s) => percent(rightChance(plan, s))).join(', ') },
      { label: 'Answer reaches the left verifier (due t = 2)', value: timing(left) },
      { label: 'Answer reaches the right verifier (due t = 2)', value: timing(right) },
      { label: 'Chance to pass every round', value: percent(passChance(plan, rounds)) },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to four decimals.' },
    ];
  },
};

export const guess = makeGuess({
  question: 'Two cheaters, one on each side of the claimed place, share one entangled pair. What is their chance to pass a round, answering on time?',
  choices: ['50%', '75%', 'About 85%', '100%'],
  answer: [0.5, 0.75, Math.cos(Math.PI / 8) ** 2, 1].findIndex((p) => Math.abs(passChance('teleport', 1) - p) < 1e-10),
  why: 'One pair lets them teleport the qubit: the answer is always right and on time. Choose that plan to see it.',
});
