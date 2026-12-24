// Arithmetic for splitting one machine into linked chips: chip area per good machine, the chance that
// every use of a link succeeds, and how many link pairs a second a round needs. A stated model, not data.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, parseDecimal, type MathLab } from './math-lab.ts';

/**
 * Chip area, counted in qubits, spent for one good machine of n qubits made of k equal chips, when each
 * qubit is good with chance p on its own and one bad qubit spoils its chip: n / p^(n/k).
 */
export const area = (n: number, p: number, k: number) => n / p ** (n / k);
/** Chance that m independent uses of a link all succeed when each fails with chance e. */
export const allPass = (m: number, e: number) => Math.exp(m * Math.log1p(-e));
/** Largest error per use for which all m uses succeed with chance at least 1 - d. */
export const errorAllowed = (m: number, d: number) => -Math.expm1(Math.log1p(-d) / m);
/** Average link pairs a second when a round takes tau seconds and needs s of them. */
export const pairRate = (s: number, tau: number) => s / tau;

const num = (x: number) => (x >= 1e7 || (x > 0 && x < 0.001) ? x.toExponential(2) : x.toLocaleString('en-US', { maximumSignificantDigits: 4 }));
const percent = (x: number) => (x > 0.9999 && x < 1 ? 'more than 99.99%' : x > 0 && x < 0.0001 ? 'less than 0.01%' : Number((100 * x).toPrecision(3)) + '%');
const whole = (text: string, label: string, low: number, high: number) => {
  const x = parseBoundedDecimal(text, label, low, high, 10);
  if (!Number.isInteger(x)) throw new InputError(label + ' must be a whole number.');
  return x;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Qubits in the machine', initial: '1000', hint: '10 to 9999' },
    { key: 'good', label: 'Chance that one qubit is good (%)', initial: '99.9', hint: '99 to 100' },
    { key: 'chips', label: 'Number of equal chips', initial: '10', hint: '1 to 100; the qubits must divide evenly' },
    { key: 'uses', label: 'Times a program uses a link', initial: '1000', hint: '1 to 1000000000' },
    { key: 'error', label: 'Chance that one use fails (%)', initial: '1', hint: '0 to 50' },
    { key: 'pairs', label: 'Link pairs needed in each round', initial: '25', hint: '1 to 10000' },
    { key: 'round', label: 'Length of a round (microseconds)', initial: '1', hint: '0.1 to 9999' },
  ],
  run: (v) => {
    const n = whole(v.qubits, 'Qubits', 10, 9999), k = whole(v.chips, 'Number of chips', 1, 100);
    const p = parseDecimal(v.good, 'Chance that a qubit is good', 99, 100) / 100;
    const m = whole(v.uses, 'Times a link is used', 1, 1e9), e = parseDecimal(v.error, 'Chance that a use fails', 0, 50) / 100;
    const s = whole(v.pairs, 'Pairs in each round', 1, 10000), tau = parseDecimal(v.round, 'Length of a round', 0.1, 9999) * 1e-6;
    if (n % k) throw new InputError('The qubits must divide evenly between the chips.');
    return [
      { label: 'Area per good machine, one chip (in qubits)', value: num(area(n, p, 1)) },
      { label: 'Area per good machine, split (in qubits)', value: num(area(n, p, k)) },
      { label: 'One chip costs this many times more', value: num(area(n, p, 1) / area(n, p, k)) },
      { label: 'Chance that every link use succeeds', value: percent(allPass(m, e)) },
      { label: 'Largest failure per use for a 90% chance that all succeed', value: num(100 * errorAllowed(m, 0.1)) + '%' },
      { label: 'Link pairs needed a second, on average', value: num(pairRate(s, tau)) },
    ];
  },
};

const saving = area(1000, 0.999, 1) / area(1000, 0.999, 10);
const answers = ['About 1.1 times', 'About 2.5 times', 'About 10 times'];
export const guess = makeGuess({
  question: 'Each qubit is good with chance 99.9%, and one bad qubit spoils a chip. In this model, how many times more chip area does one 1,000-qubit chip cost than ten tested 100-qubit chips?',
  choices: answers,
  answer: saving < 1.5 ? 0 : saving < 5 ? 1 : 2,
  why: 'One chip costs 2,720 qubits of area for each good machine and ten chips cost 1,105, so the factor is about 2.46. The model charges nothing for the links.',
});
