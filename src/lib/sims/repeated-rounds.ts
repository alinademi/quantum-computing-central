// Three data bits in a repetition code, two checks (A on bits 1 and 2, B on bits 2 and 3), four rounds of checks
// and then a readout of the data. A detector fires when a check differs from the round before it.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Check = 'A' | 'B';
/** One data bit flips just before a round, or one check reports the wrong value in a round. */
export type Fault = { bit: 1 | 2 | 3; round: number } | { check: Check; round: number };

const ROUNDS = [1, 2, 3, 4];
const CHECKS: Record<Check, number[]> = { A: [1, 2], B: [2, 3] };

export function run(faults: Fault[]) {
  const bits = (time: number) => [1, 2, 3].map((bit) => faults.filter((f) => 'bit' in f && f.bit === bit && f.round <= time).length % 2);
  const value = (check: Check, time: number) => {
    const data = bits(time);
    const wrong = faults.filter((f) => 'check' in f && f.check === check && f.round === time).length;
    return (data[CHECKS[check][0] - 1] + data[CHECKS[check][1] - 1] + wrong) % 2;
  };
  const rounds = ROUNDS.map((time) => [value('A', time), value('B', time)]);
  // Time 5 is what the two checks come to when worked out from the data readout.
  const final = [value('A', 5), value('B', 5)];
  const all = [[0, 0], ...rounds, final];
  const detectors: [Check, number][] = [];
  for (let time = 1; time < all.length; time++) (['A', 'B'] as const).forEach((check, i) => {
    if (all[time][i] !== all[time - 1][i]) detectors.push([check, time]);
  });
  return { rounds, final, detectors };
}

const SINGLE: Fault[] = ROUNDS.flatMap((round): Fault[] => [
  { bit: 1, round }, { bit: 2, round }, { bit: 3, round }, { check: 'A', round }, { check: 'B', round },
]);

/** The one single fault that fires exactly these detectors: null for none, undefined if no single fault does. */
export function lookup(detectors: [Check, number][]): Fault | null | undefined {
  if (!detectors.length) return null;
  return SINGLE.find((fault) => String(run([fault]).detectors) === String(detectors));
}

/** Which bit one round on its own would flip, from its two check values. */
const ONE_ROUND: Record<string, number> = { '00': 0, '10': 1, '11': 2, '01': 3 };

const FAULTS = [
  { value: 'none', label: 'Nothing goes wrong' },
  { value: 'bit1', label: 'Bit 1 (an end) flips' },
  { value: 'bit2', label: 'Bit 2 (the middle) flips' },
  { value: 'bit3', label: 'Bit 3 (an end) flips' },
  { value: 'A', label: 'Check A reads wrong once' },
  { value: 'B', label: 'Check B reads wrong once' },
];

const where = (time: number) => (time > ROUNDS.length ? 'at the final readout' : `in round ${time}`);

export const mathLab: MathLab = {
  controls: [
    { key: 'fault', label: 'What goes wrong', initial: 'A', options: FAULTS },
    { key: 'round', label: 'In or just before which round', initial: '2', options: ROUNDS.map((r) => ({ value: String(r), label: String(r) })) },
  ],
  run: ({ fault, round }) => {
    const at = Number(round);
    if (!FAULTS.some((f) => f.value === fault)) throw new InputError('What goes wrong: choose one of the listed values.');
    if (!ROUNDS.includes(at)) throw new InputError('Round: choose 1, 2, 3 or 4.');
    const faults: Fault[] = fault === 'none' ? [] : fault === 'A' || fault === 'B' ? [{ check: fault, round: at }] : [{ bit: Number(fault[3]) as 1 | 2 | 3, round: at }];
    const { rounds, final, detectors } = run(faults);
    const one = ONE_ROUND[rounds[at - 1].join('')];
    const found = lookup(detectors);
    return [
      { label: 'Check results (A then B) in rounds 1 to 4, then from the final data', value: `${rounds.map((r) => r.join('')).join(', ')}; from the final data: ${final.join('')}` },
      { label: 'Detectors that fire (a change since the round before)', value: detectors.map(([check, time]) => `${check} ${where(time)}`).join(', ') || 'None' },
      { label: `What round ${at} alone would suggest`, value: !one ? 'Change nothing' : `Flip bit ${one}, which ${fault === 'bit' + one ? 'did flip' : 'was fine'}` },
      { label: 'Looked up from all rounds, among single faults', value: !found ? 'Nothing went wrong' : 'bit' in found ? `Bit ${found.bit} flipped before round ${found.round}: flip it back` : `Check ${found.check} read wrong in round ${found.round}: leave the data alone` },
      { label: 'Precision', value: 'At most one fault, and a data readout taken as correct. A lookup of single faults, not a decoder.' },
    ];
  },
};

const choices = ['None', 'One', 'Two'] as const;
export const guess = makeGuess({
  question: 'Check A reads wrong once, in round 2. No data bit is harmed. How many detectors fire?',
  choices,
  answer: run([{ check: 'A', round: 2 }]).detectors.length,
  why: 'The result changes when the check goes wrong, and changes back in the next round.',
});
