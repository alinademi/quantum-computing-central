// Cutting a two-qubit gate exp(iθ Z⊗Z) into operations on one qubit at a time:
// Mitarai and Fujii, arXiv:1909.07534v2, Lemma 1. A circuit on qubits A and B is compared with the
// weighted sum of the circuits in which every such gate is replaced by one of six local choices.
import { makeGuess } from '../guess.ts';
import { rng } from '../quantum.ts';
import { type MathLab } from './math-lab.ts';

/** One qubit as (t, x, y, z): the operator (t I + x X + y Y + z Z) / 2. The trace t of a state is 1. */
export type Side = [number, number, number, number];
type Op = (s: Side) => Side;

const START: Side = [1, 0, 0, 1];
export const ry = (angle: number): Op => ([t, x, y, z]) =>
  [t, x * Math.cos(angle) + z * Math.sin(angle), y, z * Math.cos(angle) - x * Math.sin(angle)];
const keep: Op = (s) => s;
const flipZ: Op = ([t, x, y, z]) => [t, -x, -y, z];
/** exp(i b π Z / 4), with b = 1 or −1. */
const quarter = (b: number): Op => ([t, x, y, z]) => [t, b * y, -b * x, z];
/** Measure Z in the middle of the circuit and carry the sign of the outcome: P+ s P+ − P− s P−. */
export const signed: Op = ([t, , , z]) => [z, 0, 0, t];

export type Choice = { weight: number; a: Op; b: Op };
export function choices(angle: number): Choice[] {
  const c = Math.cos(angle), s = Math.sin(angle);
  return [
    { weight: c * c, a: keep, b: keep },
    { weight: s * s, a: flipZ, b: flipZ },
    ...[1, -1].flatMap((b) => [
      { weight: c * s * b, a: signed, b: quarter(b) },
      { weight: c * s * b, a: quarter(b), b: signed },
    ]),
  ];
}

/** The sum of the sizes of the weights of one cut gate. */
export const kappa = (angle: number) => choices(angle).reduce((sum, c) => sum + Math.abs(c.weight), 0);

// The circuit: before each gate, and once at the end, A turns about Y by TURN_A and B by TURN_B; then Z⊗Z is read.
export const TURN_A = 1.2, TURN_B = 1.0;

/** The expectation of Z⊗Z from the whole two-qubit state vector, without any cut. */
export function uncut(angle: number, gates: number): number {
  // Amplitudes of |00>, |01>, |10>, |11> as [re, im].
  let v: [number, number][] = [[1, 0], [0, 0], [0, 0], [0, 0]];
  const turn = (bit: number, by: number) => {
    const c = Math.cos(by / 2), s = Math.sin(by / 2), out = v.map((a) => [...a] as [number, number]);
    for (let i = 0; i < 4; i++) if (!(i & bit)) {
      const j = i | bit;
      for (const k of [0, 1]) { out[i][k] = c * v[i][k] - s * v[j][k]; out[j][k] = s * v[i][k] + c * v[j][k]; }
    }
    v = out;
  };
  const locals = () => { turn(2, TURN_A); turn(1, TURN_B); };
  for (let g = 0; g < gates; g++) {
    locals();
    v = v.map(([re, im], i) => {
      const phase = i === 0 || i === 3 ? angle : -angle, c = Math.cos(phase), s = Math.sin(phase);
      return [re * c - im * s, re * s + im * c];
    });
  }
  locals();
  return v.reduce((sum, [re, im], i) => sum + (i === 0 || i === 3 ? 1 : -1) * (re * re + im * im), 0);
}

export type Circuit = { weight: number; value: number; picks: number[] };
/** Every circuit of the cut version. The two qubits never meet, so each value is A's result times B's. */
export function circuits(angle: number, gates: number): Circuit[] {
  const options = choices(angle), out: Circuit[] = [];
  const walk = (g: number, a: Side, b: Side, weight: number, picks: number[]) => {
    const left = ry(TURN_A)(a), right = ry(TURN_B)(b);
    if (g === gates) { out.push({ weight, value: left[3] * right[3], picks }); return; }
    options.forEach((o, i) => walk(g + 1, o.a(left), o.b(right), weight * o.weight, [...picks, i]));
  };
  walk(0, START, START, 1, []);
  return out;
}

export const rebuilt = (angle: number, gates: number) => circuits(angle, gates).reduce((sum, c) => sum + c.weight * c.value, 0);

/** Each shot: draw a circuit with chance |weight| / total, run it once (outcome ±1), record ±total. */
export function estimate(list: Circuit[], shots: number, seed: number): number {
  const total = list.reduce((sum, c) => sum + Math.abs(c.weight), 0), random = rng(seed);
  let sum = 0;
  for (let n = 0; n < shots; n++) {
    let at = random() * total, i = 0;
    while (i < list.length - 1 && (at -= Math.abs(list[i].weight)) >= 0) i++;
    const outcome = random() < (1 + list[i].value) / 2 ? 1 : -1;
    sum += total * Math.sign(list[i].weight) * outcome;
  }
  return sum / shots;
}

/** Shots that keep the error under `within` except with chance `miss` (Hoeffding), for shot values of size `size`. */
export const shotsNeeded = (size: number, within = 0.05, miss = 0.05) =>
  Math.ceil((2 * size * size * Math.log(2 / miss)) / (within * within));

const show = (x: number) => (Math.abs(x) < 0.0005 ? '0.000' : x.toFixed(3).replace('-', '−'));
const count = (n: number) => n.toLocaleString('en-US');
const ANGLES: Record<string, number> = { '16': Math.PI / 16, '8': Math.PI / 8, '4': Math.PI / 4 };

export const mathLab: MathLab = {
  controls: [
    { key: 'angle', label: 'Angle of the cut gate', initial: '4', options: [
      { value: '4', label: 'π/4 (controlled-Z type)' }, { value: '8', label: 'π/8' }, { value: '16', label: 'π/16' }] },
    { key: 'gates', label: 'Number of gates, all cut', initial: '1', options: ['1', '2', '3'].map((value) => ({ value, label: value })) },
    { key: 'shots', label: 'Shots', initial: '10000', options: ['1000', '10000', '100000'].map((value) => ({ value, label: Number(value).toLocaleString('en-US') })) },
    { key: 'sample', label: 'Sample', initial: '1', options: ['1', '2', '3'].map((value) => ({ value, label: value })) },
  ],
  run: ({ angle, gates, shots, sample }) => {
    const theta = ANGLES[angle], k = Number(gates), n = Number(shots), list = circuits(theta, k);
    const exact = uncut(theta, k), size = kappa(theta) ** k;
    const whole: Circuit[] = [{ weight: 1, value: exact, picks: [] }];
    return [
      { label: 'Uncut circuit, exact value of Z⊗Z', value: show(exact) },
      { label: `All ${count(list.length)} cut circuits, added with their weights`, value: show(list.reduce((sum, c) => sum + c.weight * c.value, 0)) },
      { label: 'Uncut circuit, estimate from these shots', value: show(estimate(whole, n, Number(sample))) },
      { label: 'Cut circuits, estimate from the same number of shots', value: show(estimate(list, n, Number(sample))) },
      { label: 'Each cut shot counts as plus or minus', value: String(Number(size.toPrecision(3))) },
      { label: 'Uncut: shots that guarantee an error under 0.05, with 95% chance', value: count(shotsNeeded(1)) },
      { label: 'Cut: shots that guarantee an error under 0.05, with 95% chance', value: count(shotsNeeded(size)) },
    ];
  },
};

// The answer is computed: the guaranteed shot counts with and without one cut at π/4.
const ratio = Math.round(shotsNeeded(kappa(Math.PI / 4)) / shotsNeeded(1));
const answers = ['About 3 times', 'About 9 times', 'About 81 times'];
export const guess = makeGuess({
  question: 'You cut one controlled-Z gate instead of running it. For the same guaranteed error bound, how many times more shots do you need with the method of this lesson?',
  choices: answers,
  answer: answers.indexOf(`About ${ratio} times`),
  why: `The weights of one cut add up to ${Number(kappa(Math.PI / 4).toPrecision(3))} in size, so each shot counts as plus or minus that much. The shot bound grows with its square, ${ratio}.`,
});
