// A repetition code built against phase flips, with much rarer bit flips. Each qubit gets each flip
// independently, checks are perfect and the majority decides.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

const choose = (n: number, k: number): number => k ? (n * choose(n - 1, k - 1)) / k : 1;

/** Phase flips win if they hit more than half of the qubits. Any odd number of bit flips changes the stored qubit. */
export function repetition(phase: number, rarer: number, length: number) {
  let tooMany = 0;
  for (let k = (length + 1) / 2; k <= length; k++) tooMany += choose(length, k) * phase ** k * (1 - phase) ** (length - k);
  const bit = phase / rarer;
  const odd = -Math.expm1(length * Math.log1p(-2 * bit)) / 2;
  return { tooMany, odd, fail: tooMany + odd - tooMany * odd };
}

const PHASE = ['0.01', '0.05', '0.1'], RARER = ['1', '10', '100', '1000', '10000'];
export const LENGTHS = [1, 3, 5, 7, 9, 11, 13, 15];

export const best = (phase: number, rarer: number): number =>
  LENGTHS.reduce((a, b) => repetition(phase, rarer, b).fail < repetition(phase, rarer, a).fail ? b : a);

const percent = (x: number) => (x === 0 ? '0' : Number((100 * x).toPrecision(2)).toString()) + '%';

function parse({ phase, rarer, length }: MathValues) {
  if (!(PHASE.includes(phase) && RARER.includes(rarer) && LENGTHS.map(String).includes(length))) throw new InputError('Choose one of the listed settings.');
  return { phase: Number(phase), rarer: Number(rarer), length: Number(length) };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'phase', label: 'Chance of a phase flip on each qubit', initial: '0.05', options: PHASE.map((v) => ({ value: v, label: percent(Number(v)) })) },
    { key: 'rarer', label: 'Bit flips are this many times rarer', initial: '100', options: RARER.map((v) => ({ value: v, label: Number(v).toLocaleString('en-US') })) },
    { key: 'length', label: 'Qubits in the code', initial: '5', options: LENGTHS.map((v) => ({ value: String(v), label: String(v) })) },
  ],
  run: (values) => {
    const { phase, rarer, length } = parse(values);
    const r = repetition(phase, rarer, length);
    return [
      { label: 'Too many phase flips', value: percent(r.tooMany) },
      { label: 'An odd number of bit flips', value: percent(r.odd) },
      { label: 'The code fails', value: percent(r.fail) },
      { label: 'Best length in this list for these rates', value: String(best(phase, rarer)) },
    ];
  },
};

const longer = repetition(0.05, 1000, 11).fail, shorter = repetition(0.05, 1000, 9).fail;
export const guess = makeGuess({
  question: 'Each qubit has a 5% chance of a phase flip, and bit flips are 1,000 times rarer. Does a repetition code of 11 qubits fail less often than one of 9?',
  choices: ['Yes, longer is always better', 'No, 11 fails more often'],
  answer: longer < shorter ? 0 : 1,
  why: 'Nine qubits fail ' + percent(shorter) + ' of the time and eleven ' + percent(longer) + '. Two more qubits mean two more places for a bit flip.',
});
