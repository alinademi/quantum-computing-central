// Parity flips as a two-way random switch. Both preprints quoted here give a mean time between flips (a dwell time):
// arXiv:2507.08795v2 (InAs-Al) and arXiv:2606.03884v2 (InAs-Pb). This lab assumes both directions flip at the same
// rate and flips come at random (Poisson). It does not model measurement errors or any qubit operation.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

/** Mean times between flips, in seconds. `x: null` means the preprint read gives none. */
export const DEVICES = {
  al: { label: 'InAs-Al device, preprint of 2025', z: 12.4e-3, x: 14.5e-6 },
  pb: { label: 'InAs-Pb device, preprint of June 2026', z: 22, x: null },
} as const;

export const WAITS = [1e-6, 1e-5, 1e-4, 1e-3, 1e-2, 1, 22];
const WAIT_LABELS = ['1 µs', '10 µs', '100 µs', '1 ms', '10 ms', '1 s', '22 s'];

/** Chance that no flip at all happens in a wait of t, for a mean time tau between flips. */
export const noFlip = (t: number, tau: number) => Math.exp(-t / tau);
/** Chance of reading the starting value after t: an even number of flips, since a second flip undoes the first. */
export const sameValue = (t: number, tau: number) => (1 + Math.exp((-2 * t) / tau)) / 2;

export function percent(p: number) {
  if (p < 1e-5) return 'below 0.001%';
  if (p > 1 - 1e-5) return 'above 99.999%';
  return `${Number((100 * p).toPrecision(3))}%`;
}

const NONE = 'none given in the preprint read';

export const mathLab: MathLab = {
  controls: [
    { key: 'device', label: 'Reported times from', initial: 'al', options: Object.entries(DEVICES).map(([value, d]) => ({ value, label: d.label })) },
    { key: 'wait', label: 'Wait for', initial: '0.001', options: WAITS.map((t, i) => ({ value: String(t), label: WAIT_LABELS[i] })) },
  ],
  run(values: MathValues) {
    const device = DEVICES[values.device as keyof typeof DEVICES];
    const t = Number(values.wait);
    if (!device) throw new InputError('Choose one of the two devices.');
    if (!WAITS.includes(t)) throw new InputError('Choose one of the listed waits.');
    const rows = (name: string, tau: number | null) => [
      { label: `${name} flips: chance of none in the wait`, value: tau === null ? NONE : percent(noFlip(t, tau)) },
      { label: `${name} value: chance it reads as at the start`, value: tau === null ? NONE : percent(sameValue(t, tau)) },
    ];
    return [...rows('Z', device.z), ...rows('X', device.x)];
  },
};

export const guess = makeGuess({
  question: 'A June 2026 preprint reports that parity in one measurement loop went about 22 seconds between flips. How long does that qubit keep its state?',
  choices: ['About 22 seconds', 'About half as long, 11 seconds', 'This number alone cannot tell'],
  answer: DEVICES.pb.x === null ? 2 : 0,
  why: 'A qubit can be damaged in two ways, here called Z and X. The 22 seconds is for Z only, and the preprint read gives no X time for that device.',
});
