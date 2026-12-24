// Two fiber links that meet at one repeater station. In each round both links try once; a link works with
// chance p. Without a memory both must work in the same round. With an ideal memory a link that worked
// waits for the other. Then the station swaps, with chance s; if the swap fails, all starts again.
// No memory decay, no errors, no time for signals.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const LOSS = 0.2; // dB per km
const chance = (x: number) => {
  if (!(x > 0 && x <= 1)) throw new InputError('A chance must be above 0 and at most 1.');
  return x;
};
const share = (km: number) => {
  if (!(Number.isFinite(km) && km >= 0)) throw new InputError('Fiber length cannot be negative.');
  return 10 ** (-(LOSS * km) / 10);
};

/** Chance a try of one link works: q without fiber loss, times the share of light that crosses half the fiber. */
export const linkChance = (km: number, q: number): number => chance(q) * Math.sqrt(share(km));
export const roundsWithout = (p: number): number => 1 / chance(p) ** 2;
/** Mean of the later of two geometric waits. */
export const roundsWithMemory = (p: number): number => (3 - 2 * chance(p)) / (p * (2 - p));
/** End-to-end pairs per round. */
export const perRound = (p: number, s: number, memory: boolean): number =>
  chance(s) / (memory ? roundsWithMemory(p) : roundsWithout(p));

const show = (n: number): string => {
  if (n >= 10) return Math.round(n).toLocaleString('en-US');
  if (n >= 0.001) return String(Number(n.toPrecision(3)));
  const [digits, power] = n.toExponential(2).split('e');
  return `${digits} × 10^${power}`;
};
const rounds = (n: number) => Number(n.toPrecision(3)).toLocaleString('en-US');
function compare(repeater: number, direct: number): string {
  const ratio = repeater / direct;
  const times = (x: number) => Number(x.toPrecision(2)).toLocaleString('en-US');
  if (ratio > 1.05) return `${times(ratio)} times more than direct`;
  if (ratio < 0.95) return `${times(1 / ratio)} times fewer than direct`;
  return 'about the same as direct';
}

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const LENGTHS = ['50', '100', '200', '400', '600'], DEVICES = ['0.01', '0.1', '0.5', '1'], SWAPS = ['0.5', '1'];

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber from end to end, km', initial: '200', options: options(LENGTHS) },
    { key: 'device', label: 'Chance a link try works, fiber loss aside', initial: '0.1', options: options(DEVICES) },
    { key: 'swap', label: 'Chance the swap works', initial: '0.5', options: options(SWAPS) },
  ],
  run: ({ km, device, swap }) => {
    if (!LENGTHS.includes(km) || !DEVICES.includes(device) || !SWAPS.includes(swap))
      throw new InputError('Choose from the menus.');
    const p = linkChance(Number(km), Number(device)), s = Number(swap), direct = share(Number(km));
    return [
      { label: 'Chance a try of one link works', value: show(p) },
      { label: 'Rounds until both links hold, no memory', value: rounds(roundsWithout(p)) },
      { label: 'Rounds until both links hold, ideal memory', value: rounds(roundsWithMemory(p)) },
      { label: 'End-to-end pairs per round, with memory', value: show(perRound(p, s, true)) },
      { label: 'Direct fiber: pairs per try, with a perfect source', value: show(direct) },
      { label: 'With memory, per round, against direct per try', value: compare(perRound(p, s, true), direct) },
      { label: 'Without memory, per round, against direct per try', value: compare(perRound(p, s, false), direct) },
    ];
  },
};

const held = roundsWithMemory(0.01), none = roundsWithout(0.01);
const CHOICES = [[150, 10_000], [100, 200], [50, 100]];

export const guess = makeGuess({
  question: 'Each of two links works 1 try in 100. About how many rounds until both hold, with a memory and without one?',
  choices: ['About 150 with memory, 10,000 without', 'About 100 with memory, 200 without', 'About 50 with memory, 100 without'],
  answer: CHOICES.findIndex(([a, b]) => Math.abs(held / a - 1) < 0.05 && Math.abs(none / b - 1) < 0.05),
  why: 'Without memory both must work at once, 1 time in 10,000. With memory you wait for one, then for the other. Set 200 km and 0.1 in the lab to see it at 1 try in 1,000.',
});
