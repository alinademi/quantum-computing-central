// A half turn written as a list of samples, on the three-level model of Motzoi and others (arXiv:0901.0534v3):
// rotating frame at the drive frequency, rotating wave approximation, only neighbouring levels coupled.
// Each sample is held for one time step, so each step is exp(-iH dt) with a constant H. No noise or decay.
// Times are in ns and rates in rad/ns.
import { c, conj, type C, type Matrix, type State } from '../quantum.ts';
import { evolve } from './algorithm-walks.ts';
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

/** The paper's example anharmonicity, -400 MHz, and the coupling of the upper pair of levels. */
export const DELTA = -2 * Math.PI * 0.4, LAMBDA = Math.SQRT2;
export const SECOND = {
  none: { label: 'None: the smooth main signal alone', scale: 0, recipe: false },
  half: { label: 'Scale 0.5, drive frequency not shifted', scale: 0.5, recipe: false },
  one: { label: 'Scale 1, drive frequency not shifted', scale: 1, recipe: false },
  recipe: { label: 'Paper’s recipe: scale 1, shifted frequency, trimmed main signal', scale: 1, recipe: true },
};
export type Kind = keyof typeof SECOND;
export type Sample = { x: number; y: number; shift: number };

/** A Gaussian of width tg/2, lowered to start and end at zero (the paper's eq. 5), read at the middle of each step.
 * Its height makes the samples times the step add to π. The second signal follows its slope. */
export function samples(tg: number, dt: number, kind: Kind, lambda = LAMBDA): Sample[] {
  const n = Math.round(tg / dt), width = tg / 2, floor = Math.exp(-0.5);
  if (!(n >= 1) || Math.abs(n * dt - tg) > 1e-9) throw new RangeError('the step must divide the pulse length');
  const times = Array.from({ length: n }, (_, k) => (k + 0.5) * dt);
  const bell = (t: number) => Math.exp(-((t - width) ** 2) / (2 * width * width));
  const height = Math.PI / (times.reduce((s, t) => s + bell(t) - floor, 0) * dt);
  const { scale, recipe } = SECOND[kind], k = lambda * lambda - 4;
  return times.map((t) => {
    const e = height * (bell(t) - floor), slope = -height * bell(t) * (t - width) / (width * width);
    return {
      x: recipe ? e + (k * e ** 3) / (8 * DELTA * DELTA) : e,
      y: -scale * slope / DELTA,
      shift: recipe ? (k * e * e) / (4 * DELTA) : 0,
    };
  });
}

/** Eq. (3): levels 0, 1 and 2. */
export function hamiltonian({ x, y, shift }: Sample, lambda = LAMBDA): Matrix {
  const a = c(x / 2, -y / 2), b = c((lambda * x) / 2, (-lambda * y) / 2), o = c(0);
  return [[o, a, o], [conj(a), c(shift), b], [o, conj(b), c(DELTA + 2 * shift)]];
}

/** Where |0⟩ and |1⟩ end after the whole list. */
export function play(list: Sample[], dt: number, lambda = LAMBDA): [State, State] {
  const start = (i: number): State => [c(+(i === 0)), c(+(i === 1)), c(0)];
  const [zero, one] = [0, 1].map((i) => list.reduce((s, sample) => evolve(hamiltonian(sample, lambda), s, dt), start(i)));
  return [zero, one];
}

// Eq. (6): the average over the six states on the axes of the qubit's Bloch sphere, against the ideal flip X.
const R = Math.SQRT1_2;
const AXES: [C, C][] = [[c(1), c(0)], [c(0), c(1)], [c(R), c(R)], [c(R), c(-R)], [c(R), c(0, R)], [c(R), c(0, -R)]];
export function gateError([zero, one]: [State, State]): number {
  const fidelity = AXES.reduce((total, [a, b]) => {
    // The output is a U|0⟩ + b U|1⟩; the ideal output is (b, a). Take their overlap squared.
    const at = (i: number) => c(a.re * zero[i].re - a.im * zero[i].im + b.re * one[i].re - b.im * one[i].im,
      a.re * zero[i].im + a.im * zero[i].re + b.re * one[i].im + b.im * one[i].re);
    const u = at(0), v = at(1);
    const re = b.re * u.re + b.im * u.im + a.re * v.re + a.im * v.im, im = b.re * u.im - b.im * u.re + a.re * v.im - a.im * v.re;
    return total + re * re + im * im;
  }, 0);
  return 1 - fidelity / 6;
}

export function run(tg: number, dt: number, kind: Kind) {
  const list = samples(tg, dt, kind), [zero, one] = play(list, dt);
  const chance = (z: C) => z.re * z.re + z.im * z.im;
  return { list, error: gateError([zero, one]), flip: chance(zero[1]), leak: chance(zero[2]) };
}

const MHZ = 1000 / (2 * Math.PI);
const percent = (p: number) => Number((p * 100).toPrecision(p > 0.99 ? 6 : 2)) + '%';
export const mathLab: MathLab = {
  controls: [
    { key: 'length', label: 'Pulse length', initial: '6', options: ['6', '10', '20'].map((v) => ({ value: v, label: v + ' ns' })) },
    { key: 'second', label: 'Second signal', initial: 'none', options: (Object.keys(SECOND) as Kind[]).map((value) => ({ value, label: SECOND[value].label })) },
    { key: 'step', label: 'Time step of one sample', initial: '0.25', options: [{ value: '0.25', label: '0.25 ns' }, { value: '1', label: '1 ns' }] },
  ],
  run: ({ length, second, step }) => {
    const r = run(Number(length), Number(step), second as Kind);
    const top = (f: (s: Sample) => number) => Math.max(...r.list.map((s) => Math.abs(f(s)))) * MHZ;
    const show = (v: number) => (Math.round(v * MHZ * 10) / 10 || 0).toFixed(1);
    return [
      { label: 'Samples in the list', value: r.list.length + ' of ' + step + ' ns each' },
      { label: 'First three samples (main, second), as Rabi rates in MHz', value: r.list.slice(0, 3).map((s) => '(' + show(s.x) + ', ' + show(s.y) + ')').join(' ') },
      { label: 'Largest main sample, largest second sample', value: top((s) => s.x).toFixed(1) + ' MHz, ' + top((s) => s.y).toFixed(1) + ' MHz' },
      { label: 'Largest shift of the drive below the qubit frequency', value: top((s) => s.shift).toFixed(1) + ' MHz' },
      { label: 'Chance of level 1 after one pulse from 0', value: percent(r.flip) },
      { label: 'Chance of level 2 after one pulse from 0 (leakage)', value: percent(r.leak) },
      { label: 'Gate error: 1 minus the average over six starting states', value: percent(r.error) },
    ];
  },
};

// The answer compares the gate error with and without the second signal at scale 1, at 6 ns.
const plain = run(6, 0.25, 'none'), second = run(6, 0.25, 'one'), gain = plain.error / second.error;
export const guess = makeGuess({
  question: 'At 6 ns with 0.25 ns samples, adding the second signal at scale 1, with the drive frequency left alone, cuts the leakage more than a thousand times. What happens to the gate error?',
  choices: ['It also falls more than a thousand times', 'It falls only a little', 'It gets much worse'],
  answer: gain > 1000 ? 0 : gain >= 1 ? 1 : 2,
  why: 'Leakage is only one part of the error. The rest stays inside levels 0 and 1. Pick 6 ns and 0.25 ns, then compare “None” with “Scale 1”.',
});
