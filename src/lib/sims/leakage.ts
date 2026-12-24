// Two states, per round: an unleaked qubit leaks with chance `leak`; a leaked one comes back with
// chance `back`. A leaked qubit's check answer is a coin flip; an unleaked one is never wrong.
// The decay rate 1 - L1 - L2 and the steady shares: Wood and Gambetta, arXiv:1704.03081v1, p. 3.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

export const after = (rounds: number, leak: number, back: number) =>
  (leak / (leak + back)) * (1 - (1 - leak - back) ** rounds);

export function steady(leak: number, back: number) {
  const share = leak / (leak + back);
  const wrong = share / 2;
  const twice = (share * (1 - back)) / 4; // leaked in both rounds, and both coins wrong
  return { share, wrong, twice, independent: wrong * wrong, rounds: back > 0 ? 1 / back : Infinity };
}

const percent = (x: number) => `${Number((100 * x).toPrecision(3))}%`;

export const mathLab: MathLab = {
  controls: [
    { key: 'leak', label: 'Chance to leak, per round', initial: '0.001', hint: 'From 0.000001 to 0.5.' },
    { key: 'own', label: 'Chance to fall back by itself, per round', initial: '0.05', hint: 'From 0 to 1.' },
    { key: 'reset', label: 'Chance that a reset removes it, per round', initial: '0', hint: 'From 0 to 1. Use 0 for no reset.' },
  ],
  run: (values) => {
    const leak = parseDecimal(values.leak, 'Chance to leak', 0.000001, 0.5);
    const own = parseDecimal(values.own, 'Chance to fall back', 0, 1);
    const reset = parseDecimal(values.reset, 'Chance of removal', 0, 1);
    const back = 1 - (1 - own) * (1 - reset);
    const s = steady(leak, back);
    return [
      { label: 'Rounds stuck, on average', value: back > 0 ? String(Number(s.rounds.toPrecision(3))) : 'For good: it never comes back' },
      { label: 'Leaked after 30 rounds, starting clean', value: percent(after(30, leak, back)) },
      { label: 'Leaked in the long run', value: percent(s.share) },
      { label: 'Check wrong in one round', value: percent(s.wrong) },
      { label: 'Wrong twice running', value: percent(s.twice) },
      { label: 'Twice running, if errors were independent', value: percent(s.independent) },
      { label: 'Leakage against independent errors', value: `${Number((s.twice / s.independent).toPrecision(3))} times` },
    ];
  },
};

const choices = ['1 round', '5 rounds', '20 rounds'];
export const guess = makeGuess({
  question: 'A leaked qubit has a 5% chance to come back each round. On average, how many rounds does it stay leaked?',
  choices,
  answer: choices.indexOf(`${Math.round(steady(0.001, 0.05).rounds)} rounds`),
  why: 'With chance r to come back each round, the average stay is 1/r rounds. Here 1/0.05 is 20.',
});
