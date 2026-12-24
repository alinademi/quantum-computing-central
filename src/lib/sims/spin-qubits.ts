// Two electron spins coupled by exchange: H/h = J S1·S2 + D (S1z - S2z)/2, with J and D in MHz.
// Up-down and down-up form a two-level system; up-up is an eigenstate. No noise, readout or electron motion.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab } from './math-lab.ts';

/** The largest chance that up-down ever turns into down-up. */
export const largest = (j: number, d: number) => (j * j) / (j * j + d * d);

/** The chance after ns nanoseconds. */
export const swapChance = (j: number, d: number, ns: number) => largest(j, d) * Math.sin(Math.PI * (ns / 1000) * Math.hypot(j, d)) ** 2;

const exchanges = ['1', '3', '10', '19'], differences = ['0', '10', '100', '300'];
const percent = (x: number) => (x > 0.9999 ? '100%' : x < 1e-7 ? '0%' : x < 0.01 ? `${(100 * x).toPrecision(2)}%` : `${(100 * x).toFixed(1)}%`);
const NOTHING = 'Nothing to swap: both stay up';

export const mathLab: MathLab = {
  controls: [
    { key: 'exchange', label: 'Exchange strength J', initial: '10', options: exchanges.map((value) => ({ value, label: `${value} MHz` })) },
    { key: 'difference', label: 'Difference between the two spins’ own frequencies', initial: '0', options: differences.map((value) => ({ value, label: `${value} MHz` })) },
    { key: 'time', label: 'How long exchange is switched on, in nanoseconds', initial: '50', hint: 'A number from 0 to 1000.' },
    { key: 'start', label: 'Start', initial: 'up-down', options: [{ value: 'up-down', label: 'Up-down (left is up)' }, { value: 'up-up', label: 'Up-up (both are up)' }] },
  ],
  run: (values) => {
    if (!exchanges.includes(values.exchange) || !differences.includes(values.difference) || !['up-down', 'up-up'].includes(values.start)) throw new InputError('Choose from the menus.');
    const ns = parseDecimal(values.time, 'The time', 0, 1000);
    const j = Number(values.exchange), d = Number(values.difference), up = values.start === 'up-up';
    return [
      { label: up ? 'Chance the two spins have swapped, starting up-up' : 'Chance up-down has turned into down-up', value: up ? NOTHING : percent(swapChance(j, d, ns)) },
      { label: 'Largest swap chance any time can give', value: up ? NOTHING : percent(largest(j, d)) },
      { label: 'Time of the first largest swap chance', value: up ? NOTHING : `${Number((500 / Math.hypot(j, d)).toPrecision(3))} ns` },
    ];
  },
};

const tenfold = largest(1, 10);

export const guess = makeGuess({
  question: 'Two spins start up-down. Their own frequencies differ by 10 times the exchange strength. What is the largest chance that exchange ever swaps them?',
  choices: ['About 1 in 2', 'About 1 in 10', 'About 1 in 100'],
  answer: tenfold > 0.3 ? 0 : tenfold > 0.03 ? 1 : 2,
  why: 'The chance can reach at most J squared over J squared plus the difference squared, here 1 in 101.',
});
