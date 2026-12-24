// Gravity gradient read by two clouds above a long round empty tunnel (a line of missing mass).
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const G = 6.6743e-11;
export const RHO = 1800; // kg/m³, the soil density the survey paper expects
export const LOWER = 0.5, UPPER = 1.5; // cloud heights above the ground, m

/** Earth's own gradient 2g/r in E. */
export const EARTH_E = (2 * 9.81) / 6.371e6 / 1e-9;

/** What the empty tunnel takes away from (g_lower - g_upper)/d, in E, x metres to the side. Negative beyond sqrt(h1 h2). */
export function tunnelE(depth: number, side: number, x: number): number {
  const area = side * side;
  if (!(depth > Math.sqrt(area / Math.PI)) || !(side > 0)) throw new InputError('This tunnel would break the ground surface. Choose a deeper or a narrower one.');
  const lambda = RHO * area;
  const down = (h: number) => (2 * G * lambda * h) / (x * x + h * h);
  return (down(depth + LOWER) - down(depth + UPPER)) / (UPPER - LOWER) / 1e-9;
}

const option = (v: number, unit: string) => ({ value: String(v), label: `${v} ${unit}` });

export const mathLab: MathLab = {
  controls: [
    { key: 'depth', label: 'Depth of the tunnel centre', initial: '1.89', options: [1.89, 2, 4.5, 8].map((v) => option(v, 'm')) },
    { key: 'side', label: 'Width of the tunnel (same area as a square)', initial: '2', options: [1, 2, 4].map((v) => option(v, 'm')) },
    { key: 'noise', label: 'Noise left after averaging', initial: '20', options: [5, 20, 100].map((v) => option(v, 'E')) },
  ],
  run: (values) => {
    const depth = Number(values.depth), side = Number(values.side), noise = Number(values.noise);
    if (!(noise > 0)) throw new InputError('Choose a noise level above zero.');
    const at = (x: number) => tunnelE(depth, side, x);
    return [
      ...[0, 2, 4].map((x) => ({ label: x ? `Taken away ${x} m to the side` : 'Taken away right above', value: `${at(x).toFixed(1)} E` })),
      { label: 'Size right above, over noise', value: (at(0) / noise).toFixed(1) },
      { label: 'Earth’s own gradient, for scale', value: `${EARTH_E.toFixed(0)} E` },
    ];
  },
};

const ratio = tunnelE(4.5, 2, 0) / tunnelE(2, 2, 0);
const CHOICES = ['Half of what it was', 'Less than a third', 'The same'];
export const guess = makeGuess({
  question: 'A 2 m tunnel’s centre moves from 2.5 m to 5 m below the lower cloud. The signal right above it becomes…',
  choices: CHOICES,
  answer: ratio < 1 / 3 ? 1 : 0,
  why: 'It goes like one over the product of the two clouds’ distances. Compare depth 2 m with depth 4.5 m.',
});
