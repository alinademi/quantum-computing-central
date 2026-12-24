// The finite-key length of Tomamichel, Lim, Gisin and Renner (arXiv:1103.4130v2), Eq. (2), for a perfect
// qubit source (q = 1), with the error correction cost 1.1 n h(tolerated) that their numerics assume.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

export const CORRECTION = 1.1;
export const entropy = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

export type Run = { n: number; k: number; tolerated: number; secrecy: number; correct: number };

/** The statistical margin added to the tolerated error: n key bits, k test bits. */
export const margin = ({ n, k, secrecy }: Run) => Math.sqrt(((n + k) / (n * k)) * ((k + 1) / k) * Math.log(4 / secrecy));
/** Bits given away by error correction, and given up for the two failure chances. */
export const leak = ({ n, tolerated }: Run) => CORRECTION * n * entropy(tolerated);
export const price = ({ secrecy, correct }: Run) => Math.log2(2 / (secrecy * secrecy * correct));

/** A key length that Eq. (2) allows. 0 when it allows none. */
export function keyLength(run: Run): number {
  const assumed = run.tolerated + margin(run);
  // At one half and above nothing is left that the spy surely does not know.
  if (assumed >= 0.5) return 0;
  return Math.max(0, Math.floor(run.n * (1 - entropy(assumed)) - leak(run) - price(run)));
}

/** The same formula per raw bit when the block and the test sample grow without end. */
export const unlimited = (tolerated: number) => Math.max(0, 1 - (1 + CORRECTION) * entropy(tolerated));

/** The smallest block, with as many test bits as key bits, for which Eq. (2) allows a key. */
export function smallest(tolerated: number, secrecy: number, correct: number): number {
  let n = 1;
  while (n < 1e7 && keyLength({ n, k: n, tolerated, secrecy, correct }) === 0) n++;
  return n;
}

const count = (n: number) => Math.round(n).toLocaleString('en-US');
const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';
const sizes = ['1000', '10000', '100000', '1000000', '10000000'].map((value) => ({ value, label: Number(value).toLocaleString('en-US') }));
const chances = (list: number[]) => list.map((e) => ({ value: String(e), label: '10^−' + -Math.log10(e) }));

export const mathLab: MathLab = {
  controls: [
    { key: 'n', label: 'Raw key bits', initial: '10000', options: sizes },
    { key: 'k', label: 'Test bits', initial: '10000', options: sizes },
    { key: 'tolerated', label: 'Tolerated error rate (%)', initial: '2', hint: '0 to 15' },
    { key: 'seen', label: 'Error rate measured on the test bits (%)', initial: '1.5', hint: '0 to 50' },
    { key: 'secrecy', label: 'Failure chance for secrecy', initial: '1e-10', options: chances([1e-6, 1e-10, 1e-14]) },
    { key: 'correct', label: 'Failure chance for equal keys', initial: '1e-15', options: chances([1e-9, 1e-12, 1e-15]) },
  ],
  run: ({ n, k, tolerated, seen, secrecy, correct }) => {
    const run: Run = { n: Number(n), k: Number(k), tolerated: parseDecimal(tolerated, 'Tolerated error rate', 0, 15) / 100,
      secrecy: Number(secrecy), correct: Number(correct) };
    const stop = parseDecimal(seen, 'Measured error rate', 0, 50) / 100 > run.tolerated;
    const length = stop ? 0 : keyLength(run);
    return [
      { label: 'Does the run go on?', value: stop ? 'No: the measured error is above the tolerated one, so the protocol stops' : 'Yes: the measured error is not above the tolerated one' },
      { label: 'Margin added for chance in the test', value: percent(margin(run)) },
      { label: 'Error rate assumed when limiting the spy', value: percent(run.tolerated + margin(run)) },
      { label: 'Bits given away in error correction', value: count(leak(run)) },
      { label: 'Bits given up for the two failure chances', value: count(price(run)) },
      { label: 'A key length this proof allows', value: stop ? 'none' : length > 0 ? count(length) + ' bits' : 'none' },
      { label: 'Per raw key bit', value: String(Number((length / run.n).toFixed(3))) },
      { label: 'Same formula with blocks without end, per raw key bit', value: String(Number(unlimited(run.tolerated).toFixed(3))) },
    ];
  },
};

// The answer is computed from Eq. (2) at 1% tolerated error.
const least = smallest(0.01, 1e-10, 1e-15);
const answers = ['About 10', 'About 1,000', 'About 1,000,000'];
export const guess = makeGuess({
  question: 'With 1% tolerated errors and as many test bits as key bits, about how many raw key bits does this proof need before it allows any key at all?',
  choices: answers,
  answer: answers.indexOf(least < 100 ? 'About 10' : least < 30000 ? 'About 1,000' : 'About 1,000,000'),
  why: `With failure chances 10^−10 and 10^−15 the formula first gives a key at ${count(least)} raw bits. Below that the margin for chance in the test eats everything. Change “Raw key bits” and “Test bits” to watch the margin shrink.`,
});
