// A source of pairs between two ends: how many pairs arrive, and how chance counts spoil them.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

const SOURCE = 1e7, WINDOW = 1e-9;
const passed = (km: number, dB: number): number => 10 ** (-(km * dB) / 10);

/** a and b are fiber lengths in km, dB the loss per km, dark the dark counts per second at each end. */
export function link(a: number, b: number, dB: number, dark: number) {
  const pairs = SOURCE * passed(a, dB) * passed(b, dB);
  const chance = (SOURCE * passed(a, dB) + dark) * (SOURCE * passed(b, dB) + dark) * WINDOW;
  const visibility = pairs / (pairs + chance);
  return { pairs, chance, visibility, score: 2 * Math.SQRT2 * visibility };
}

const count = (n: number): string => (n >= 100 ? Math.round(n).toLocaleString('en-US') : n >= 0.001 ? String(Number(n.toPrecision(3))) : n.toExponential(2));
const LOSSES = ['0.16', '0.2', '0.35'], DARKS = ['0', '10', '100', '1000'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'Fiber from the source to Alice, km', initial: '50', hint: 'From 0 to 500.' },
    { key: 'b', label: 'Fiber from the source to Bob, km', initial: '50', hint: 'From 0 to 500.' },
    { key: 'loss', label: 'Fiber loss, dB per km', initial: '0.2', options: options(LOSSES) },
    { key: 'dark', label: 'Dark counts per second at each end', initial: '100', options: options(DARKS) },
  ],
  run: ({ a, b, loss, dark }) => {
    const toA = parseDecimal(a, 'Fiber to Alice', 0, 500), toB = parseDecimal(b, 'Fiber to Bob', 0, 500);
    if (!LOSSES.includes(loss) || !DARKS.includes(dark)) throw new InputError('Choose a listed loss and dark count rate.');
    const run = link(toA, toB, Number(loss), Number(dark));
    return [
      { label: 'Loss on the two arms together', value: Number(((toA + toB) * Number(loss)).toFixed(2)) + ' dB' },
      { label: 'Pairs arriving at both ends, each second', value: count(run.pairs) },
      { label: 'Chance pairs, each second', value: count(run.chance) },
      { label: 'Visibility', value: run.visibility.toFixed(3) },
      { label: 'Largest Bell score S', value: run.score.toFixed(3) },
      { label: 'Can S pass 2?', value: run.score > 2 ? 'Yes, in this model' : 'No' },
      { label: 'Held fixed', value: '10 million pairs a second at the source and a 1 ns time window.' },
    ];
  },
};

const far = link(100, 0, 0.2, 0).pairs, middle = link(50, 50, 0.2, 0).pairs;
export const guess = makeGuess({
  question: 'A source sits at one end of 100 km of fiber, next to Alice. It moves to the middle. What happens to the number of pairs that arrive?',
  choices: ['It grows', 'It stays the same', 'It falls'],
  answer: Math.abs(far - middle) < 1e-9 * middle ? 1 : far < middle ? 0 : 2,
  why: 'Both photons must survive, and the two chances multiply, so only the total length counts. Try arms of 100 and 0, then 50 and 50.',
});
