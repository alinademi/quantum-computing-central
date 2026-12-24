// What a link between two processors costs a qubit that waits for it. Model: entangled pairs come one
// after another, each after an exponential wait at rate r, and the waiting qubit's coherence falls as
// exp(−t/T). Purification is one recurrence round on two Werner pairs.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

/** One recurrence round on two Werner pairs of fidelity F: chance to pass, and the fidelity of the kept pair. */
export function purify(F: number): { pass: number; fidelity: number } {
  const q = (1 - F) / 3, pass = (F + q) ** 2 + (2 * q) ** 2;
  return { pass, fidelity: (F * F + q * q) / pass };
}

/** Pairs made within one memory time, r times T. */
export const efficiency = (rate: number, memory: number) => rate * memory;
/** Average coherence left after the wait for one pair. */
export const oneWait = (eta: number) => eta / (1 + eta);
/** The same when the wait is for a purified pair: two pairs per round, rounds until one passes. */
export function purifiedWait(eta: number, pass: number): number {
  const two = oneWait(eta) ** 2;
  return (pass * two) / (1 - (1 - pass) * two);
}

export function cost(rate: number, memory: number, F: number, again: boolean) {
  const eta = efficiency(rate, memory), round = purify(F);
  const pairs = again ? 2 / round.pass : 1;
  return { eta, pass: round.pass, fidelity: again ? round.fidelity : F, pairs, wait: pairs / rate, coherence: again ? purifiedWait(eta, round.pass) : oneWait(eta) };
}

const show = (x: number) => String(Number(x.toPrecision(3)));
const percent = (x: number) => show(100 * x) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'rate', label: 'Pairs per second', initial: '10', hint: '0.1 to 9999' },
    { key: 'memory', label: 'Memory time (milliseconds)', initial: '100', hint: '0.1 to 9999' },
    { key: 'fidelity', label: 'Fidelity of each pair (%)', initial: '90', hint: '50 to 100' },
    { key: 'purify', label: 'Purify first?', initial: 'no', options: [{ value: 'no', label: 'No, use each pair' }, { value: 'yes', label: 'Yes, one round on two pairs' }] },
  ],
  run: (v) => {
    const rate = parseDecimal(v.rate, 'Pairs per second', 0.1, 9999), memory = parseDecimal(v.memory, 'Memory time', 0.1, 9999) / 1000;
    const out = cost(rate, memory, parseDecimal(v.fidelity, 'Fidelity of each pair', 50, 100) / 100, v.purify === 'yes');
    return [
      { label: 'Pairs made in one memory time', value: show(out.eta) },
      { label: 'Fidelity of the pair that is used', value: percent(out.fidelity) },
      { label: 'Chance that the purification round passes', value: v.purify === 'yes' ? percent(out.pass) : 'no round' },
      { label: 'Pairs spent for each pair used, on average', value: show(out.pairs) },
      { label: 'Average wait for it', value: show(1000 * out.wait) + ' ms' },
      { label: 'Average coherence left on the waiting qubit', value: percent(out.coherence) },
    ];
  },
};

// The answer is computed at one pair per memory time.
const left = cost(1, 1, 0.9, false).coherence;
const answers = ['About 37%, one over e', 'Half', 'Nearly all of it'];
export const guess = makeGuess({
  question: 'Pairs arrive at random, on average exactly one per memory time of the waiting qubit. How much of its coherence is left, on average, when the pair is there?',
  choices: answers,
  answer: left > 0.9 ? 2 : Math.abs(left - 0.5) < 0.05 ? 1 : 0,
  why: `It is ${Number((100 * left).toFixed(0))}%, not 37%: the wait is often much shorter than its average, and short waits count for a lot. The starting settings show this case.`,
});
