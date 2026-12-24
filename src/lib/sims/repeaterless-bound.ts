// The most secret key a link that only loses light can give, with and without one station in the middle.
// These are published limits evaluated as formulas; no protocol is run.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

export const share = (km: number, dB: number): number => 10 ** (-(km * dB) / 10);
/** -log2(1 - x), in secret bits per use. log1p keeps it exact for tiny x. */
export const direct = (x: number): number => -Math.log1p(-x) / Math.LN2;
export const oneStation = (x: number): number => direct(Math.sqrt(x));

/** Liu and others, 2023: 1002 km, 156.5 dB, secret bits per pulse in the limit of very long runs. */
const RECORD = { x: 10 ** -15.65, rate: 9.53e-12 };
const LOSSES = ['0.1562', '0.2', '0.35'];

const show = (n: number): string => {
  if (!Number.isFinite(n)) return 'no limit from loss';
  if (n >= 0.001) return String(Number(n.toPrecision(3)));
  const [digits, power] = n.toExponential(2).split('e');
  return `${digits} × 10^${power}`;
};
const about = (n: number): string => Number(n.toPrecision(1)).toLocaleString('en-US');

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber between Alice and Bob, km', initial: '100', hint: 'From 0 to 2000.' },
    { key: 'loss', label: 'Fiber loss, dB per km', initial: '0.2', options: LOSSES.map((value) => ({ value, label: value })) },
  ],
  run: ({ km, loss }) => {
    const length = parseDecimal(km, 'Fiber length', 0, 2000);
    if (!LOSSES.includes(loss)) throw new InputError('Choose a listed fiber loss.');
    const x = share(length, Number(loss));
    return [
      { label: 'Share of light that arrives', value: show(x) },
      { label: 'No station: most secret bits per use', value: show(direct(x)) },
      { label: 'Rule of thumb, 1.44 times the share', value: show((1 / Math.LN2) * x) },
      { label: 'One station in the middle: most secret bits per use', value: show(oneStation(x)) },
      { label: 'Reported rate over 1002 km (asymptotic, 156.5 dB)', value: `${show(RECORD.rate)} per pulse; with finite run length the longest distance was 952 km` },
      { label: 'That rate against the two limits at 156.5 dB', value: `about ${about(RECORD.rate / direct(RECORD.x))} times the no-station limit, about ${about(oneStation(RECORD.x) / RECORD.rate)} times under the one-station limit` },
    ];
  },
};

const fall = oneStation(1e-4) / oneStation(1e-6);
export const guess = makeGuess({
  question: 'There is one station in the middle. The share of light that gets through the whole link falls 100 times. About how much does the key limit fall?',
  choices: ['About 10 times', 'About 100 times', 'About 10,000 times'],
  answer: Math.abs(Math.log10(fall) - 1) < 0.5 ? 0 : Math.abs(Math.log10(fall) - 2) < 0.5 ? 1 : 2,
  why: 'With one station the limit follows the square root of the share. Set 0.2 dB per km, then go from 200 km to 300 km and watch the two limits.',
});
