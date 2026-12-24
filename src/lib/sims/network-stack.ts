// Can a chain of links give a pair of the asked fidelity? Model: every link makes a pair with the same
// fidelity and white noise, and every swap in between is perfect.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

/** Fidelity of the end pair after joining n links of fidelity F by n − 1 perfect swaps. */
export const endFidelity = (F: number, n: number) => 0.25 + 0.75 * ((4 * F - 1) / 3) ** n;
/** Most links that still give at least the asked fidelity T (at least one half). */
export function mostLinks(F: number, T: number): number {
  if (F < T) return 0;
  if (F === 1) return Infinity;
  return Math.floor(Math.log((4 * T - 1) / 3) / Math.log((4 * F - 1) / 3) + 1e-9);
}

const percent = (x: number) => String(Number((100 * x).toPrecision(4))) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'links', label: 'Links in the chain', initial: '4', hint: '1 to 100' },
    { key: 'link', label: 'Fidelity of each link pair (%)', initial: '95', hint: '50 to 100' },
    { key: 'asked', label: 'Fidelity the program asks for (%)', initial: '80', hint: '50 to 100' },
  ],
  run: (v) => {
    const n = parseDecimal(v.links, 'Links in the chain', 1, 100), F = parseDecimal(v.link, 'Fidelity of each link pair', 50, 100) / 100;
    if (!Number.isInteger(n)) throw new InputError('Links in the chain must be a whole number.');
    const T = parseDecimal(v.asked, 'Fidelity the program asks for', 50, 100) / 100, end = endFidelity(F, n), most = mostLinks(F, T);
    return [
      { label: 'Link layer: pairs between neighbors', value: String(n) },
      { label: 'Network layer: swaps that join them', value: String(n - 1) },
      { label: 'Fidelity of the end pair', value: percent(end) },
      { label: 'Is that enough for the program?', value: end >= T - 1e-12 ? 'Yes' : 'No' },
      { label: 'Most links that would be enough', value: most === Infinity ? 'any number' : most ? String(most) : 'none' },
    ];
  },
};

const most = mostLinks(0.95, 0.8);
const answers = ['2 links', '4 links', '10 links'];
export const guess = makeGuess({
  question: 'Each link makes pairs of fidelity 95%. A program asks for 80% between the two ends. All swaps are perfect. What is the longest chain that is still enough?',
  choices: answers,
  answer: answers.indexOf(most + ' links'),
  why: `With ${most} links the end pair has ${percent(endFidelity(0.95, most))}, with ${most + 1} only ${percent(endFidelity(0.95, most + 1))}. Every join passes on the noise of both sides.`,
});
