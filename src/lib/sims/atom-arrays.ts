// Filling a row of tweezers. Each trap catches an atom independently with one chance, sorting moves any
// TARGET atoms into a full row, and every one of those atoms then survives independently with one chance.
import { makeGuess } from '../guess.ts';
import { defaults, type MathLab } from './math-lab.ts';

export const TARGET = 20;
export const TRAPS = [20, 30, 40, 50, 60] as const;
/** Chance that one trap catches an atom, in percent. */
export const LOADING = [50, 60, 84] as const;
/** Chance that one atom survives the sorting, in thousandths. */
export const SURVIVAL = [1000, 999, 990] as const;

/** Chance of at least `need` atoms in `traps` traps: the binomial upper tail. */
export function atLeast(traps: number, p: number, need: number): number {
  let term = (1 - p) ** traps, sum = 0; // term = C(traps, k) p^k (1-p)^(traps-k), starting at k = 0
  for (let k = 0; k <= traps; k++) {
    if (k >= need) sum += term;
    term *= ((traps - k) / (k + 1)) * (p / (1 - p));
  }
  return Math.min(1, sum);
}

export function rowChances(traps: number, loading: number, survival: number) {
  const p = loading / 100, enough = atLeast(traps, p, TARGET);
  return { unsorted: p ** TARGET, enough, perfect: enough * (survival / 1000) ** TARGET };
}

function chance(x: number): string {
  if (x > 0.9999) return 'more than 99.99%';
  if (x < 0.001) return 'about 1 in ' + Math.round(1 / x).toLocaleString('en-US');
  return (100 * x).toPrecision(3) + '%';
}

const option = (value: number, label: string) => ({ value: String(value), label });

export const mathLab: MathLab = {
  controls: [
    { key: 'traps', label: 'Number of traps', initial: '40', options: TRAPS.map((n) => option(n, n + ' traps')) },
    { key: 'loading', label: 'Chance a trap catches an atom', initial: '50', options: [
      option(50, '50% (ordinary loading)'), option(60, '60% (Endres and others, 2016)'), option(84, '84% (Shaw and others, 2023)')] },
    { key: 'survival', label: 'Chance an atom survives the sorting', initial: '1000', options: [
      option(1000, '100% (no loss)'), option(999, '99.9%'), option(990, '99%')] },
  ],
  run: ({ traps, loading, survival }) => {
    const r = rowChances(Number(traps), Number(loading), Number(survival));
    return [
      { label: 'Atoms caught on average', value: String(Number(((Number(traps) * Number(loading)) / 100).toFixed(1))) + ' (the row needs ' + TARGET + ')' },
      { label: 'Without sorting: chance that ' + TARGET + ' chosen traps are all full', value: chance(r.unsorted) },
      { label: 'Enough atoms: chance of ' + TARGET + ' or more anywhere', value: chance(r.enough) },
      { label: 'Full row after sorting and any loss', value: chance(r.perfect) },
    ];
  },
};

// The answer is computed from the starting settings of the lab.
const start = defaults(mathLab);
const share = Math.round(100 * rowChances(Number(start.traps), Number(start.loading), Number(start.survival)).enough);
const choices = ['About 1 in a million', 'About 56 in 100', 'More than 99 in 100'];
export const guess = makeGuess({
  question: 'There are ' + start.traps + ' traps, and each catches an atom with chance 1/2. A row needs ' + TARGET + ' atoms. How often are there enough?',
  choices,
  answer: choices.indexOf('About ' + share + ' in 100'),
  why: start.traps + ' traps give ' + TARGET + ' atoms only on average, so there are fewer almost half of the time. Change the number of traps in the lab: with 60 there are almost always enough.',
});
