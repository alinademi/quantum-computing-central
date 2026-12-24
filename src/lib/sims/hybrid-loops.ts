// One qubit, energy <Z> = cos θ after RY(θ). Gradient descent where each of the two shifted circuits is measured N times.
// θ only takes the values start + rate·m/N with m a whole number, so every shot outcome fits in one table over m.
// Ideal gates, independent shots. No device noise, queue or mitigation.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const rate = 0.5;

/** Chances of reading 0..shots ones, each with chance p. */
function ones(shots: number, p: number) {
  const out = new Float64Array(shots + 1);
  out[0] = 1;
  for (let i = 0; i < shots; i++) for (let k = i + 1; k >= 0; k--) out[k] = out[k] * (1 - p) + (k ? out[k - 1] * p : 0);
  return out;
}

/** Chances of q = (ones at θ+π/2) − (ones at θ−π/2), stored at q + shots. The new angle is θ + rate·q/shots. */
function step(theta: number, shots: number) {
  const up = ones(shots, Math.sin((theta + Math.PI / 2) / 2) ** 2), down = ones(shots, Math.sin((theta - Math.PI / 2) / 2) ** 2);
  const out = new Float64Array(2 * shots + 1);
  for (let i = 0; i <= shots; i++) for (let j = 0; j <= shots; j++) out[i - j + shots] += up[i] * down[j];
  return out;
}

/** Every angle the loop can end on, with its chance. */
export function spread(start: number, shots: number, steps: number) {
  const zero = shots * steps, angle = (i: number) => start + rate * (i - zero) / shots, moves = new Map<number, Float64Array>();
  let now = new Float64Array(2 * zero + 1);
  now[zero] = 1;
  for (let k = 0; k < steps; k++) {
    const next = new Float64Array(now.length);
    now.forEach((weight, i) => {
      if (!weight) return;
      let move = moves.get(i);
      if (!move) moves.set(i, (move = step(angle(i), shots)));
      for (let q = -shots; q <= shots; q++) next[i + q] += weight * move[q + shots];
    });
    now = next;
  }
  return Array.from(now, (chance, i) => ({ theta: angle(i), chance })).filter((x) => x.chance > 0);
}

/** The angle after the same steps with exact gradients, −sin θ. */
export function noiseless(start: number, steps: number) {
  let theta = start;
  for (let k = 0; k < steps; k++) theta += rate * Math.sin(theta);
  return theta;
}

const energy = (x: number) => (Math.abs(x) < 0.0005 ? '0.000' : x.toFixed(3).replace('-', '−'));
const percent = (p: number) => (p < 1e-12 ? '0%' : p < 0.0005 ? 'under 0.1%' : p > 1 - 1e-12 ? '100%' : p > 0.9995 ? 'over 99.9%' : `${(100 * p).toFixed(1)}%`);

const starts = ['0', '1', '2'], shotChoices = ['1', '10', '100'], stepChoices = ['1', '5', '10', '20'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

export const mathLab: MathLab = {
  controls: [
    { key: 'start', label: 'Starting angle θ, in radians', initial: '0', options: options(starts) },
    { key: 'shots', label: 'Shots for each circuit', initial: '10', options: options(shotChoices) },
    { key: 'steps', label: 'Number of steps', initial: '20', options: options(stepChoices) },
  ],
  run: (values) => {
    if (!starts.includes(values.start) || !shotChoices.includes(values.shots) || !stepChoices.includes(values.steps)) throw new InputError('Choose from the menus.');
    const start = Number(values.start), shots = Number(values.shots), steps = Number(values.steps);
    const all = spread(start, shots, steps), sum = (f: (x: (typeof all)[number]) => number) => all.reduce((s, x) => s + f(x), 0);
    return [
      { label: 'Energy with exact gradients', value: energy(Math.cos(noiseless(start, steps))) },
      { label: 'Average energy with shots, over every possible set of outcomes', value: energy(sum((x) => x.chance * Math.cos(x.theta))) },
      { label: 'Chance the energy ends at −0.9 or lower (the lowest is −1)', value: percent(sum((x) => (Math.cos(x.theta) <= -0.9 ? x.chance : 0))) },
      { label: 'Chance the first step moves θ', value: percent(1 - step(start, shots)[shots]) },
      { label: 'Shots used (2 circuits × shots × steps)', value: (2 * shots * steps).toLocaleString('en-US') },
    ];
  },
};

const moved = `${Math.round(100 * (1 - step(0, 10)[10]))}%`;
const choices = ['0%', '50%', '82%'];

export const guess = makeGuess({
  question: 'The loop starts at θ = 0, the top of the energy curve, where the exact slope is zero. With 10 shots for each circuit, what is the chance that the first step moves θ?',
  choices,
  answer: choices.indexOf(moved),
  why: 'The step is zero only when both circuits give the same number of 1s. Each gives 1 with chance one half, so that happens 17.6% of the time.',
});
