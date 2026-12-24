// A three-level qubit under a shaped pulse, with decay, solved step by step.
// The Hamiltonian is eq. (3) of Motzoi and others (arXiv:0901.0534v3): rotating frame at the drive frequency,
// only neighbouring levels coupled. The decay terms are the Lindblad equation. Times in ns, rates in rad/ns.
// The model is the one the pulse control lesson uses; it is written again here and tested against its numbers.
import { makeGuess } from '../guess.ts';
import type { MathLab } from './math-lab.ts';

const DELTA = -2 * Math.PI * 0.4, LAMBDA = Math.SQRT2;
export type Drive = { x: number; y: number; shift: number };
/** A density matrix of three levels: row by row, each entry as real then imaginary part. */
export type Rho = Float64Array;
/** T1 and T2 in ns. Infinity means no decay. */
export type Decay = { t1: number; t2: number };
export const NONE: Decay = { t1: Infinity, t2: Infinity };

/** d rho / dt. Level 1 falls to 0 at rate 1/T1 and level 2 to 1 at rate 2/T1. Pure dephasing goes by level number. */
export function slope(rho: Rho, { x, y, shift }: Drive, { t1, t2 }: Decay): Rho {
  const down = 1 / t1, dephase = 1 / t2 - down / 2;
  // H as nine [re, im] pairs.
  const h = [
    [0, 0], [x / 2, -y / 2], [0, 0],
    [x / 2, y / 2], [shift, 0], [(LAMBDA * x) / 2, (-LAMBDA * y) / 2],
    [0, 0], [(LAMBDA * x) / 2, (LAMBDA * y) / 2], [DELTA + 2 * shift, 0],
  ];
  const out = new Float64Array(18);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    let re = 0, im = 0; // H rho - rho H
    for (let k = 0; k < 3; k++) {
      const [a, b] = h[3 * i + k], [c, d] = h[3 * k + j];
      const kj = 2 * (3 * k + j), ik = 2 * (3 * i + k);
      re += a * rho[kj] - b * rho[kj + 1] - (rho[ik] * c - rho[ik + 1] * d);
      im += a * rho[kj + 1] + b * rho[kj] - (rho[ik] * d + rho[ik + 1] * c);
    }
    const at = 2 * (3 * i + j), lost = (down * (i + j)) / 2 + dephase * (i - j) ** 2;
    out[at] = im - lost * rho[at]; // times -i
    out[at + 1] = -re - lost * rho[at + 1];
    if (i < 2 && j < 2) { // what arrives from the level above, with a = |0⟩⟨1| + √2 |1⟩⟨2|
      const from = 2 * (3 * (i + 1) + j + 1), weight = down * Math.sqrt((i + 1) * (j + 1));
      out[at] += weight * rho[from];
      out[at + 1] += weight * rho[from + 1];
    }
  }
  return out;
}

const plus = (a: Rho, b: Rho, c: number) => a.map((v, i) => v + c * b[i]);

/** Takes equal steps of about `step` ns. 'rk4' is the classic fourth-order Runge-Kutta rule; 'euler' is the simplest rule. */
export function evolve(rho: Rho, length: number, drive: (t: number) => Drive, decay: Decay, step: number, rule: 'rk4' | 'euler'): Rho {
  const n = Math.max(1, Math.round(length / step)), h = length / n;
  let r = rho;
  for (let i = 0; i < n; i++) {
    const t = i * h;
    if (rule === 'euler') { r = plus(r, slope(r, drive(t + h / 2), decay), h); continue; }
    const mid = drive(t + h / 2);
    const k1 = slope(r, drive(t), decay), k2 = slope(plus(r, k1, h / 2), mid, decay);
    const k3 = slope(plus(r, k2, h / 2), mid, decay), k4 = slope(plus(r, k3, h), drive(t + h), decay);
    r = r.map((v, j) => v + (h / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  return r;
}

/** A Gaussian of width length/2, lowered to start and end at zero, with area π (the paper's eq. 5).
 * With the second signal it follows the paper's full recipe. */
export function pulse(length: number, second: boolean): (t: number) => Drive {
  const width = length / 2, bell = (t: number) => Math.exp(-((t - width) ** 2) / (2 * width * width));
  const floor = bell(0), points = 2000;
  let area = 0;
  for (let i = 0; i < points; i++) area += (bell(((i + 0.5) * length) / points) - floor) * (length / points);
  const height = Math.PI / area, k = LAMBDA * LAMBDA - 4;
  return (t) => {
    const e = height * (bell(t) - floor);
    if (!second) return { x: e, y: 0, shift: 0 };
    const rise = -height * bell(t) * (t - width) / (width * width);
    return { x: e + (k * e ** 3) / (8 * DELTA * DELTA), y: -rise / DELTA, shift: (k * e * e) / (4 * DELTA) };
  };
}

// The six states on the axes of the qubit's Bloch sphere, as [amplitude of 0, amplitude of 1], each [re, im].
const R = Math.SQRT1_2;
export const AXES: [[number, number], [number, number]][] = [
  [[1, 0], [0, 0]], [[0, 0], [1, 0]], [[R, 0], [R, 0]], [[R, 0], [-R, 0]], [[R, 0], [0, R]], [[R, 0], [0, -R]],
];

export function density(a: [number, number], b: [number, number]): Rho {
  const v = [a, b, [0, 0]], rho = new Float64Array(18);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    rho[2 * (3 * i + j)] = v[i][0] * v[j][0] + v[i][1] * v[j][1];
    rho[2 * (3 * i + j) + 1] = v[i][1] * v[j][0] - v[i][0] * v[j][1];
  }
  return rho;
}

/** ⟨ψ|rho|ψ⟩ for ψ = a|0⟩ + b|1⟩. */
export function overlap(rho: Rho, a: [number, number], b: [number, number]): number {
  const v = [a, b, [0, 0]];
  let sum = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const at = 2 * (3 * i + j);
    const re = v[i][0] * v[j][0] + v[i][1] * v[j][1], im = v[i][0] * v[j][1] - v[i][1] * v[j][0]; // conj(v_i) v_j
    sum += re * rho[at] - im * rho[at + 1];
  }
  return sum;
}

/** Averages over the six starting states of a half turn about x. */
export function average(run: (start: Rho) => Rho, target: 'flip' | 'stay' = 'flip') {
  let fidelity = 0, leak = 0, total = 0, lowest = 1;
  for (const [a, b] of AXES) {
    const end = run(density(a, b));
    fidelity += target === 'flip' ? overlap(end, b, a) : overlap(end, a, b);
    leak += end[16];
    total += end[0] + end[8] + end[16];
    lowest = Math.min(lowest, end[0], end[8], end[16]);
  }
  return { error: 1 - fidelity / 6, leak: leak / 6, total: total / 6, lowest };
}

export const SOLVERS = { fine: { step: 0.05, rule: 'rk4' }, crude: { step: 0.01, rule: 'euler' } } as const;
export type Solver = keyof typeof SOLVERS;

/** t is T1 and T2 together, in ns. */
export function gate(length: number, { second = true, t = Infinity, solver = 'fine' as Solver, step = SOLVERS[solver].step as number } = {}) {
  const drive = pulse(length, second), decay = { t1: t, t2: t };
  const result = average((start) => evolve(start, length, drive, decay, step, SOLVERS[solver].rule));
  return { ...result, steps: Math.round(length / step) };
}

/** Error of a qubit left alone for a time t, by the formula F = 1/2 + e^(-t/T1)/6 + e^(-t/T2)/3. */
export const idleError = (time: number, { t1, t2 }: Decay) => 0.5 - Math.exp(-time / t1) / 6 - Math.exp(-time / t2) / 3;

const percent = (p: number) => Number((100 * p).toPrecision(3)).toString().replace('-', '−') + '%';
const options = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));

export const mathLab: MathLab = {
  controls: [
    { key: 'length', label: 'Pulse length', initial: '40', options: options(['6', '10', '20', '30', '40', '60', '80'].map((v) => [v, v + ' ns'])) },
    { key: 'decay', label: 'Decay (T1 = T2)', initial: '20000', options: options([['none', 'None'], ['100000', '100 µs'], ['20000', '20 µs']]) },
    { key: 'second', label: 'Second signal (DRAG)', initial: 'off', options: options([['off', 'Off'], ['on', 'On']]) },
    { key: 'solver', label: 'Solver', initial: 'fine', options: options([['fine', 'Fourth-order rule, 0.05 ns steps'], ['crude', 'Simplest rule, 0.01 ns steps']]) },
  ],
  run: ({ length, decay, second, solver }) => {
    const r = gate(Number(length), { second: second === 'on', t: decay === 'none' ? Infinity : Number(decay), solver: solver as Solver });
    return [
      { label: 'Steps taken', value: r.steps.toLocaleString('en-US') },
      { label: 'Gate error', value: percent(r.error) },
      { label: 'Level 2 at the end, average of six starts (leakage)', value: percent(r.leak) },
      { label: 'Total of the three chances', value: percent(r.total) },
      { label: 'Is any chance below zero?', value: r.lowest < -1e-9 ? `Yes, ${percent(r.lowest)}: the numbers are wrong` : 'No' },
    ];
  },
};

const choices = ['It falls to about a quarter', 'It goes up', 'It stays about the same'] as const;
const short = gate(40, { second: false, t: 20_000 }).error, long = gate(80, { second: false, t: 20_000 }).error;
export const guess = makeGuess({
  question: 'With decay of 20 µs and the second signal off, make the pulse twice as long, from 40 to 80 ns. What does the gate error do?',
  choices,
  answer: long < short / 2 ? 0 : long > short * 1.1 ? 1 : 2,
  why: 'The longer pulse leaks less, but decay has twice the time to act. Choose 80 ns, then set decay to None to see the other half.',
});
