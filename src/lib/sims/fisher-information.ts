// One qubit carries a phase on the equator of the Bloch sphere. Its Bloch arrow has length r (1 is a
// pure state). It is read along an equatorial axis at angle d from the arrow. Few shots, finding a
// good axis and states of many qubits are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const length = (r: number) => {
  if (!(r > 0 && r <= 1)) throw new InputError('The arrow length must be above 0 and at most 1.');
  return r;
};

/** Chance of the + outcome. */
export function chance(r: number, degrees: number): number {
  if (!Number.isFinite(degrees)) throw new InputError('The angle must be a number.');
  return (1 + length(r) * Math.cos((degrees * Math.PI) / 180)) / 2;
}

/** Fisher information of this readout about the phase, per shot. */
export function fisher(r: number, degrees: number): number {
  const p = chance(r, degrees), slope = (r * Math.sin((degrees * Math.PI) / 180)) / 2;
  if (p * (1 - p) === 0) throw new InputError('One outcome is certain here; the value is only a limit.');
  return slope ** 2 / (p * (1 - p));
}

/** Quantum Fisher information of the same qubit: the most any readout can give. */
export const quantumFisher = (r: number): number => length(r) ** 2;

const show = (n: number) => String(Number(n.toPrecision(3)));
const options = (values: string[], label = (v: string) => v) => values.map((value) => ({ value, label: label(value) }));
const LENGTHS = ['1', '0.95', '0.8', '0.5'], ANGLES = ['90', '60', '30', '10'], RUNS = ['100', '10000'];

export const mathLab: MathLab = {
  controls: [
    { key: 'r', label: 'Contrast of the qubit (1 is perfect)', initial: '1', options: options(LENGTHS) },
    { key: 'angle', label: 'Angle between the state and the readout axis, degrees', initial: '90', options: options(ANGLES) },
    { key: 'runs', label: 'Repeats', initial: '10000', options: options(RUNS, (v) => Number(v).toLocaleString('en-US')) },
  ],
  run: ({ r, angle, runs }) => {
    if (!LENGTHS.includes(r) || !ANGLES.includes(angle) || !RUNS.includes(runs)) throw new InputError('Choose from the menus.');
    const f = fisher(Number(r), Number(angle)), best = quantumFisher(Number(r)), n = Number(runs);
    return [
      { label: 'Chance of the + outcome', value: show(chance(Number(r), Number(angle))) },
      { label: 'Fisher information of this readout, per repeat', value: show(f) },
      { label: 'Quantum Fisher information, per repeat', value: show(best) },
      { label: 'Share of the quantum value this readout gets', value: `${Math.round((100 * f) / best)}%` },
      { label: 'Smallest standard error with this readout (unbiased)', value: `${show(1 / Math.sqrt(n * f))} rad` },
      { label: 'Smallest standard error with the best readout', value: `${show(1 / Math.sqrt(n * best))} rad` },
    ];
  },
};

const lost = 1 - fisher(1, 30) / fisher(1, 90);

export const guess = makeGuess({
  question: 'A perfect qubit carries a phase. You read it along an axis 30° from the state instead of the best 90°. How much of the Fisher information do you lose?',
  choices: ['None', 'A quarter', 'Three quarters'],
  answer: lost < 0.1 ? 0 : lost < 0.5 ? 1 : 2,
  why: 'At 30° the chance changes more slowly, but the answers are also less noisy, and for a perfect qubit the two cancel. Set contrast 0.8 in the lab to see the loss appear.',
});
