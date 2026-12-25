// The slope of E(θ) = cos θ from two shifted runs, with a finite number of shots each.
import { apply1, basis, readoutProbs, rng, sample, RY } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const exactSlope = (theta: number): number => -Math.sin(theta);
/** Standard error of the two-shift estimate with `shots` shots for each shifted circuit. */
export const spread = (theta: number, shots: number): number => Math.abs(Math.cos(theta)) / Math.sqrt(2 * shots);

/** One estimate: (E at θ + π/2 minus E at θ − π/2) / 2, each E from its own shots. */
export function estimate(theta: number, shots: number, run: number): number {
  const rand = rng(run);
  const mean = (angle: number) => {
    const [zeros, ones] = sample(readoutProbs(apply1(basis(1, 0), RY(angle), 0)), shots, rand);
    return (zeros - ones) / shots;
  };
  return (mean(theta + Math.PI / 2) - mean(theta - Math.PI / 2)) / 2;
}

const ANGLES = ['0', '0.5', '1', '1.5'], SHOTS = ['100', '1000', '10000'], RUNS = ['1', '2', '3', '4', '5'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const show = (x: number) => (Math.abs(x) < 0.0005 ? '0.000' : x.toFixed(3)).replace('-', '−');

export const mathLab: MathLab = {
  controls: [
    { key: 'angle', label: 'Angle θ, in radians', initial: '1', options: options(ANGLES) },
    { key: 'shots', label: 'Shots for each of the two circuits', initial: '1000', options: options(SHOTS) },
    { key: 'run', label: 'Run number', initial: '1', options: options(RUNS) },
  ],
  run: ({ angle, shots, run }) => {
    if (!ANGLES.includes(angle)) throw new InputError('Angle: choose one of the listed values.');
    if (!SHOTS.includes(shots)) throw new InputError('Shots: choose 100, 1000 or 10000.');
    if (!RUNS.includes(run)) throw new InputError('Run number: choose 1 to 5.');
    const theta = Number(angle), n = Number(shots), e = estimate(theta, n, Number(run));
    return [
      { label: 'Exact slope', value: show(exactSlope(theta)) },
      { label: 'Estimate from this run', value: show(e) },
      { label: 'Estimate minus exact', value: show(e - exactSlope(theta)) },
      { label: 'Typical spread (standard error)', value: show(spread(theta, n)) },
    ];
  },
};

const sizes = [0.0001, 0.01, 0.3], typical = spread(1, 1000);
export const guess = makeGuess({
  question: 'At θ = 1 radian the exact slope is −0.841. With 1000 shots for each of the two circuits, about how far from it does an estimate usually land?',
  choices: ['About 0.0001', 'About 0.01', 'About 0.3'],
  answer: sizes.reduce((best, x, i) => (Math.abs(Math.log(x / typical)) < Math.abs(Math.log(sizes[best] / typical)) ? i : best), 0),
  why: 'The standard error is |cos θ| / √(2 × 1000), about 0.012 here. Four times the shots halves it.',
});
