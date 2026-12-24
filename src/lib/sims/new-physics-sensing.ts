// HAYSTAC Phase II limits on axions. Mass in µeV, coupling in units of the KSVZ benchmark.
// Each `from` is a 90% aggregate exclusion over its window, not a statement about one frequency.
// 16.96-17.12 and 17.14-17.28: arXiv:2301.09721v2 p. 12 (corrects 1.38 of arXiv:2008.01853v1 to 1.95).
// 18.44-18.71: the same, p. 13. 17.28-19.46 and the two mode crossings: arXiv:2409.08998v4 p. 5.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

const first = { from: 1.95, when: 'August 2020, limit corrected January 2023' };
const late = { when: '2025' };
export const WINDOWS = [
  { lo: 16.96, hi: 17.12, ...first },
  { lo: 17.14, hi: 17.28, ...first },
  { lo: 17.28, hi: 17.89, from: 2.75, ...late },
  { lo: 18.08, hi: 18.13, from: 2.75, ...late },
  { lo: 18.18, hi: 18.44, from: 2.75, ...late },
  { lo: 18.44, hi: 18.71, from: 2.06, when: 'January 2023' },
  { lo: 18.71, hi: 19.46, from: 2.96, ...late },
];

export function search(mass: number, coupling: number) {
  const window = WINDOWS.find((w) => mass >= w.lo && mass <= w.hi);
  const state: 'untested' | 'excluded' | 'allowed' = !window ? 'untested' : coupling >= window.from ? 'excluded' : 'allowed';
  return { window, state };
}

const verdicts = {
  excluded: 'Excluded at 90%, as the paper defines it: an average over the window.',
  allowed: 'Not excluded. It is weaker than this search could rule out.',
  untested: 'Not tested. This mass is outside the windows listed here.',
};

export const mathLab: MathLab = {
  controls: [
    { key: 'mass', label: 'Axion mass (µeV)', initial: '17.5', hint: 'From 1 to 100.' },
    { key: 'coupling', label: 'Coupling (times KSVZ)', initial: '3', hint: 'From 0.1 to 100.' },
  ],
  run: (values) => {
    const mass = parseDecimal(values.mass, 'Axion mass', 1, 100);
    const coupling = parseDecimal(values.coupling, 'Coupling', 0.1, 100);
    const { window, state } = search(mass, coupling);
    return [
      { label: 'Your axion', value: verdicts[state] },
      { label: 'Window', value: window ? `${window.lo} to ${window.hi} µeV` : 'None' },
      { label: 'Ruled out in this window', value: window ? `${window.from} times KSVZ and stronger` : 'Nothing' },
      { label: 'Result dated', value: window ? window.when : 'No result' },
      { label: 'Left out', value: 'Narrow slices removed for radio noise, and all other experiments.' },
    ];
  },
};

const choices = ['It does not exist', 'Nothing: these windows did not cover that mass', 'It was found'];
export const guess = makeGuess({
  question: 'A search rules out couplings of 2.75 times KSVZ and stronger from 17.28 to 17.89 µeV. What does it say about an axion at 17.13 µeV?',
  choices,
  answer: search(17.13, 10).state === 'untested' ? 1 : 0,
  why: 'A limit covers only the masses and strengths the search could see. 17.13 µeV falls in a gap that these runs skipped.',
});
