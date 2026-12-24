// Yield when faults are independent: a chip with N qubits, each working with chance p, is flawless with
// chance p^N. Real faults cluster, neighbors can clash in frequency, and codes can work around some
// dead qubits; none of that is modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const allWork = (p: number, n: number) => p ** n;
export const expectedBad = (p: number, n: number) => n * (1 - p);
/** The chance each part needs so that all n work with chance `whole`. */
export const neededEach = (whole: number, n: number) => whole ** (1 / n);

const COUNTS = ['100', '1000', '10000', '1000000'];
const EACH = ['0.99', '0.999', '0.9999', '0.999999'];
const whole = (x: number) => Number(x.toPrecision(3)).toLocaleString('en-US');
const percent = (x: number) => `${Number((100 * x).toPrecision(3))}%`;

export const mathLab: MathLab = {
  controls: [
    { key: 'n', label: 'Qubits on the chip', initial: '1000', options: COUNTS.map((value) => ({ value, label: Number(value).toLocaleString('en-US') })) },
    { key: 'p', label: 'Chance that each qubit works', initial: '0.999', options: EACH.map((value) => ({ value, label: `${Number((100 * Number(value)).toPrecision(8))}%` })) },
  ],
  run: ({ n, p }) => {
    if (!COUNTS.includes(n) || !EACH.includes(p)) throw new InputError('Choose from the menus.');
    const [count, each] = [Number(n), Number(p)];
    const all = allWork(each, count), exponent = count * Math.log10(each);
    return [
      { label: 'Chance that every qubit works', value: exponent < -4 ? `about 1 in 10^${Math.round(-exponent)}` : percent(all) },
      { label: 'Faulty qubits on an average chip', value: whole(expectedBad(each, count)) },
      { label: 'Chance each qubit needs, for half of all chips to be flawless', value: `${Number((100 * neededEach(0.5, count)).toPrecision(count >= 1e6 ? 8 : 5))}%` },
    ];
  },
};

const CHOICES = [['99.9%', 0.999], ['About 90%', 0.9], ['About 37%', 0.37]] as const;
const answer = allWork(0.999, 1000);
const nearest = CHOICES.reduce((best, c) => (Math.abs(c[1] - answer) < Math.abs(best[1] - answer) ? c : best));

export const guess = makeGuess({
  question: 'A chip has 1,000 qubits. Each one works with chance 99.9%, and faults are independent of each other. What is the chance that all 1,000 work?',
  choices: CHOICES.map((c) => c[0]),
  answer: CHOICES.indexOf(nearest),
  why: 'The chances multiply: 0.999 a thousand times over. The lab starts at this setting: read its first row.',
});
