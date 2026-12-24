// Oblivious transfer with BB84 qubits against a cheating receiver with a noisy memory. For each qubit he
// either stores it until the basis is said, or measures it at once halfway between the bases.
// Each qubit is treated on its own. Chances come from the states; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { abs2, c, inner, ket0, ket1, plus, minus, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const MEMORY = ['0', '0.2', '0.4', '0.6', '0.7', '0.8', '0.9', '1'];
export const QUBITS = ['1', '20', '100'];
const BASES = [[ket0(), ket1()], [plus(), minus()]];
const cos = Math.cos(Math.PI / 8), sin = Math.sin(Math.PI / 8);
const HALFWAY: State[] = [[c(cos), c(sin)], [c(sin), c(-cos)]];

/** The memory keeps the qubit with chance r, else leaves a random one. He then reads it in the right basis. */
export function storeChance(r: number): number {
  let right = 0;
  for (const basis of BASES) for (const sent of basis) right += (r * abs2(inner(sent, sent)) + (1 - r) / 2) / 4;
  return right;
}

/** He measures at once in the halfway basis and takes the result as his guess, whatever the basis was. */
export function nowChance(): number {
  let right = 0;
  for (const basis of BASES) for (const bit of [0, 1]) right += abs2(inner(HALFWAY[bit], basis[bit])) / 4;
  return right;
}

/** All n bits right, when each qubit is attacked on its own. */
export const allChance = (one: number, n: number): number => one ** n;

const percent = (x: number) => x > 0 && x < 1e-6 ? 'under 0.0001%' : Number((100 * x).toPrecision(3)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'memory', label: 'r: chance Bob’s memory keeps a qubit', initial: '0.6', options: MEMORY.map((value) => ({
      value, label: value === '0' ? '0: no memory' : value === '1' ? '1: perfect memory' : value })) },
    { key: 'qubits', label: 'n: number of qubits', initial: '20', options: QUBITS.map((value) => ({ value, label: value })) },
  ],
  run: ({ memory, qubits }) => {
    if (!MEMORY.includes(memory) || !QUBITS.includes(qubits)) throw new InputError('Choose listed settings.');
    const store = storeChance(Number(memory)), now = nowChance(), best = Math.max(store, now), n = Number(qubits);
    return [
      { label: 'Store the qubit, read it after the basis is said: one bit right', value: percent(store) },
      { label: 'Measure at once, halfway between the bases: one bit right', value: percent(now) },
      { label: 'The better of these two plans', value: store > now ? 'Store' : 'Measure at once' },
      { label: `All ${n} bits right with that plan, each qubit on its own`, value: percent(allChance(best, n)) },
      { label: 'An honest Bob, for comparison', value: 'Knows every bit of the string he chose. Each bit of the other string is a 50% guess.' },
      { label: 'Precision', value: 'Ideal chances, no shots. Percent rounded to three digits.' },
    ];
  },
};

const later = storeChance(0.6), atOnce = nowChance();
export const guess = makeGuess({
  question: 'Bob cheats. His memory keeps a qubit with chance r = 0.6 and otherwise leaves a random one. What is his better plan for one qubit, and how often is he then right?',
  choices: ['Store it: right 80% of the time', 'Store it: right 60% of the time', 'Measure at once: right about 85% of the time', 'Measure at once: right 75% of the time'],
  answer: atOnce > later ? (Math.abs(atOnce - 0.75) < 0.01 ? 3 : 2) : (Math.abs(later - 0.6) < 0.01 ? 1 : 0),
  why: 'Storing is right with chance (1 + r)/2 = 80%. Measuring at once, halfway between the two bases, is right about 85% of the time. The lab starts with this setting.',
});
