// One qubit. The readout reports a true 0 as 1 with chance e and a true 1 as 0 with chance h (both in percent).
// The lab corrects the fraction of 1s in N shots and averages over every possible count, with no drawn shots.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Chance of each count k = 0..N of 1s, when each of N shots reads 1 with chance q (0 < q < 1). */
function counts(q: number, N: number): number[] {
  let log = N * Math.log1p(-q);
  return Array.from({ length: N + 1 }, (_, k) => {
    const chance = Math.exp(log);
    log += Math.log((N - k) / (k + 1)) + Math.log(q / (1 - q));
    return chance;
  });
}

export function run(p: number, e: number, h: number, N: number) {
  const keep = 1 - (e + h) / 100;
  const chances = counts(e / 100 + keep * p, N);
  const mean = (f: (k: number) => number) => chances.reduce((sum, c, k) => sum + c * f(k), 0);
  const spread = (f: (k: number) => number) => { const m = mean(f); return Math.sqrt(mean((k) => (f(k) - m) ** 2)); };
  const fraction = (k: number) => k / N;
  const fix = (k: number) => (k / N - e / 100) / keep;
  return {
    raw: mean(fraction),
    corrected: mean(fix),
    rawSpread: spread(fraction),
    correctedSpread: spread(fix),
    // Below 0 or above 1, compared in whole numbers so that a value of exactly 0 or 1 is inside.
    outside: mean((k) => +(100 * k < e * N || 100 * k > (100 - h) * N)),
    clipped: mean((k) => Math.min(1, Math.max(0, fix(k)))),
    none: fix(0),
  };
}

const show = (x: number) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(4).replace('-', '−');

const RATES = [
  { value: '2,5', label: '2% and 5% (made up)' },
  { value: '10,20', label: '10% and 20% (a large example)' },
];
const TRUTHS = ['0', '0.1', '0.5', '1'];
const SHOTS = ['100', '1000'];

export const mathLab: MathLab = {
  controls: [
    { key: 'truth', label: 'True chance of 1', initial: '0', options: TRUTHS.map((value) => ({ value, label: value })) },
    { key: 'rates', label: '0 read as 1, and 1 read as 0', initial: '2,5', options: RATES },
    { key: 'shots', label: 'Shots in one run', initial: '100', options: SHOTS.map((value) => ({ value, label: value })) },
  ],
  run: ({ truth, rates, shots }) => {
    if (!TRUTHS.includes(truth)) throw new InputError('True chance of 1: choose one of the listed values.');
    if (!RATES.some((r) => r.value === rates)) throw new InputError('Misread rates: choose one of the listed pairs.');
    if (!SHOTS.includes(shots)) throw new InputError('Shots: choose 100 or 1000.');
    const [e, h] = rates.split(',').map(Number);
    const r = run(Number(truth), e, h, Number(shots));
    return [
      { label: 'Raw fraction of 1s, average over all runs', value: show(r.raw) },
      { label: 'Corrected value, average over all runs', value: show(r.corrected) },
      { label: 'Spread from run to run (standard deviation)', value: `${show(r.rawSpread)} raw, ${show(r.correctedSpread)} corrected (${(r.correctedSpread / r.rawSpread).toFixed(2)} times wider)` },
      { label: 'Chance that one run gives a corrected value below 0 or above 1', value: r.outside < 1e-5 ? 'Less than 0.001%, but not zero' : `${(100 * r.outside).toFixed(3)}%` },
      { label: 'A run with no 1 at all is corrected to', value: show(r.none) },
      { label: 'Average if values outside 0 to 1 are moved to the nearest end', value: show(r.clipped) },
      { label: 'Precision', value: 'Sums over every possible count, shown rounded. One qubit, with the misread rates known exactly.' },
    ];
  },
};

const choices = ['About the same', 'About 1.4 times wider', 'About 10 times wider'] as const;
const TIMES = [1, 1.4, 10];
const shown = run(0.5, 10, 20, 100);
const ratio = shown.correctedSpread / shown.rawSpread;
export const guess = makeGuess({
  question: 'A readout reports 1 for a true 0 in 10% of shots, and 0 for a true 1 in 20%. For the same true chance and number of shots, how much wider is the spread of the corrected value than that of the raw fraction?',
  choices,
  answer: TIMES.indexOf(TIMES.reduce((best, x) => (Math.abs(x - ratio) < Math.abs(best - ratio) ? x : best))),
  why: 'The correction divides by 1 − 0.1 − 0.2 = 0.7, so the spread grows by 1/0.7, about 1.43, at any true chance and shot count. Pick 10% and 20% in the lab.',
});
