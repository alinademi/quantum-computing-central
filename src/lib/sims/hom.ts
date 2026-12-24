// Two photons, one into each input of a lossless beam splitter that passes the share T.
// Each photon carries a polarization and an arrival time. Both are written as vectors, and the chance of one photon
// at each output is the squared length of T·(a, b) − (1 − T)·(b, a). Nothing is sampled.
import { c, inner, norm2, scale, sub, tensor, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

/** Overlap of two equal Gaussian pulses, one delayed by `delay` pulse widths. One width is the standard deviation
 * of the photon's arrival time, so |f(t)|² is proportional to exp(−t²/2). */
export const timeAmplitude = (delay: number) => Math.exp(-(delay * delay) / 8);

const arrival = (delay: number): State => { const a = timeAmplitude(delay); return [c(a), c(Math.sqrt(1 - a * a))]; };
const polarized = (degrees: number): State => [c(Math.cos((degrees * Math.PI) / 180)), c(Math.sin((degrees * Math.PI) / 180))];
/** Each photon's polarization states, with their chances. Random means H or V, half each. */
const ensemble = (angle: number, random: boolean): [number, State][] =>
  random ? [[0.5, polarized(0)], [0.5, polarized(90)]] : [[1, polarized(angle)]];

export function coincidence(T: number, delay: number, angle: number, random: boolean): number {
  let total = 0;
  for (const [p, first] of ensemble(0, random)) for (const [q, second] of ensemble(angle, random)) {
    const a = tensor(first, arrival(0)), b = tensor(second, arrival(delay));
    const ab = tensor(a, b), ba = tensor(b, a);
    total += p * q * norm2(ab.map((x, i) => sub(scale(x, T), scale(ba[i], 1 - T))));
  }
  return total;
}

/** How alike the two photons are: 1 for photons alike in every way, 0 for photons that can be told apart for sure. */
export function likeness(delay: number, angle: number, random: boolean): number {
  let x = 0;
  for (const [p, first] of ensemble(0, random)) for (const [q, second] of ensemble(angle, random)) {
    const overlap = inner(tensor(first, arrival(0)), tensor(second, arrival(delay)));
    x += p * q * (overlap.re ** 2 + overlap.im ** 2);
  }
  return x;
}

const farApart = (T: number) => T * T + (1 - T) * (1 - T);
export const visibility = (T: number, delay: number, angle: number, random: boolean) => 1 - coincidence(T, delay, angle, random) / farApart(T);
/** Two weak laser pulses of equal brightness with a random phase between them. */
export const laserVisibility = (T: number, delay: number, angle: number, random: boolean) => 2 * T * (1 - T) * likeness(delay, angle, random);

const percent = (v: number) => Number((100 * v).toPrecision(3)) + '%';
const clean = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v);
const splitters = { half: 1 / 2, twothirds: 2 / 3 } as const;
const options = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));
export const mathLab: MathLab = {
  controls: [
    { key: 'light', label: 'What goes in', initial: 'photons', options: options([['photons', 'One photon into each side'], ['laser', 'Two weak laser pulses, random phase']]) },
    { key: 'splitter', label: 'Share that the splitter passes', initial: 'half', options: options([['half', '1/2'], ['twothirds', '2/3']]) },
    { key: 'delay', label: 'Delay, in pulse widths', initial: '0', options: options([['0', '0'], ['1', '1'], ['2', '2'], ['4', '4']]) },
    { key: 'angle', label: 'Angle between the polarizations', initial: '0', options: options([['0', '0°'], ['45', '45°'], ['90', '90°']]) },
    { key: 'mixing', label: 'Polarization of each input', initial: 'fixed', options: options([['fixed', 'Fixed'], ['random', 'Random, each on its own']]) },
  ],
  run: ({ light, splitter, delay, angle, mixing }) => {
    const T = splitters[splitter as keyof typeof splitters], d = Number(delay), a = Number(angle), random = mixing === 'random';
    const x = likeness(d, a, random), note = random ? 'Random polarization, so the angle has no effect.' : 'Fixed polarization.';
    if (light === 'laser') {
      const v = clean(laserVisibility(T, d, a, random));
      return [
        { label: 'How alike the two pulses are, from 0 to 1', value: x.toFixed(3) },
        { label: 'Polarization', value: note },
        { label: 'Both detectors click, compared with pulses far apart in time', value: percent(1 - v) },
        { label: 'Visibility of the dip', value: percent(v) },
        { label: 'Most that classical waves with a random phase can reach on this splitter', value: percent(2 * T * (1 - T)) },
      ];
    }
    const p = clean(coincidence(T, d, a, random));
    return [
      { label: 'How alike the two photons are, from 0 to 1', value: x.toFixed(3) },
      { label: 'Polarization', value: note },
      { label: 'Chance of one photon at each output', value: percent(p) },
      { label: 'The same chance with the photons far apart in time', value: percent(farApart(T)) },
      { label: 'Chance that both leave by the same output', value: percent(1 - p) },
      { label: 'Visibility of the dip', value: percent(clean(visibility(T, d, a, random))) },
    ];
  },
};

const options9 = [0, 1 / 9, 5 / 9];
export const guess = makeGuess({
  question: 'Two photons alike in every way meet on a splitter that passes 2/3 of the light. What is the chance of one photon at each output?',
  choices: ['0', '1/9', '5/9'],
  answer: options9.findIndex((v) => Math.abs(v - coincidence(2 / 3, 0, 0, false)) < 1e-9),
  why: 'The two ways no longer cancel fully: (2/3 − 1/3)² = 1/9. Set the share to 2/3 and read the chance.',
});
