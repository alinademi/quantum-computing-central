// The loading bill: idealized step counts for a quantum method against one classical pass over N numbers.
// Each quantum run gives one output number. It takes one step per doubling of N once the data is in place,
// plus N steps if the run has to load the data number by number. Step length, error correction and
// classical methods that sample the data are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Data = 'load' | 'ready';
export const SIZES = [1e3, 1e6, 1e9];

export function bill(n: number, data: Data, outputs: number): { quantum: number; classical: number } {
  const whole = (x: number) => Number.isInteger(x) && x >= 1;
  if (!whole(n) || !whole(outputs) || outputs > n) throw new InputError('Use whole numbers, and no more outputs than inputs.');
  const run = (data === 'load' ? n : 0) + Math.ceil(Math.log2(n));
  return { quantum: outputs * run, classical: n };
}

const round = (x: number): string => Number(x.toPrecision(2)).toLocaleString('en-US');
function compare(quantum: number, classical: number): string {
  const ratio = quantum / classical;
  if (ratio > 1.05) return `quantum needs ${round(ratio)} times more`;
  if (ratio < 0.95) return `quantum needs ${round(1 / ratio)} times fewer`;
  return 'about the same';
}

export const mathLab: MathLab = {
  controls: [
    { key: 'size', label: 'Numbers in the data', initial: '1000000', options: SIZES.map((n) => ({ value: String(n), label: n.toLocaleString('en-US') })) },
    { key: 'data', label: 'How the data gets in', initial: 'load', options: [{ value: 'load', label: 'Loaded number by number in every run' }, { value: 'ready', label: 'Already in quantum memory (assumed)' }] },
    { key: 'outputs', label: 'Numbers you need back', initial: '1', options: [{ value: '1', label: 'One' }, { value: '100', label: '100' }, { value: 'all', label: 'As many as went in' }] },
  ],
  run: ({ size, data, outputs }) => {
    if (!SIZES.includes(Number(size)) || (data !== 'load' && data !== 'ready') || !['1', '100', 'all'].includes(outputs)) throw new InputError('Choose from the menus.');
    const n = Number(size);
    const { quantum, classical } = bill(n, data, outputs === 'all' ? n : Number(outputs));
    return [
      { label: 'Quantum steps', value: quantum.toLocaleString('en-US') },
      { label: 'Classical steps, one pass over the data', value: classical.toLocaleString('en-US') },
      { label: 'Compared', value: compare(quantum, classical) },
    ];
  },
};

const fresh = bill(1e6, 'load', 1).quantum;

export const guess = makeGuess({
  question: 'A million numbers must be loaded one by one. After that the quantum method needs only 20 steps. About how many steps in all?',
  choices: ['About 20', 'About 1,000', 'About a million'],
  answer: fresh < 100 ? 0 : fresh < 100_000 ? 1 : 2,
  why: 'Loading costs a million steps and the rest adds 20. Set a million numbers, loaded in every run, in the lab.',
});
