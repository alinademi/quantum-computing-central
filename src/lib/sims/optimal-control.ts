// Designing a pulse for one two-level qubit by computer. In units of the largest allowed drive strength,
// H = (ux X + uy Y + offset Z) / 2 with ux² + uy² <= 1, constant within each of 16 equal slices.
// The goal is the X gate. A unitary is kept as four real numbers q: U = q0 I − i (qx X + qy Y + qz Z),
// and the error 1 − |tr(X U)|² / 4 is then 1 − qx².
// GRAPE updates all slices at once from the slope of the error: Machnes and others, arXiv:1011.4874v2, p. 2.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Quat = [number, number, number, number];
export type Pulse = [number, number][];

export const SLICES = 16;
export const SPREAD = [-0.2, -0.1, 0, 0.1, 0.2];
export const RANGE = [-0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2];

/** A after B. */
export const mul = (a: Quat, b: Quat): Quat => [
  a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
  a[0] * b[1] + b[0] * a[1] + a[2] * b[3] - a[3] * b[2],
  a[0] * b[2] + b[0] * a[2] + a[3] * b[1] - a[1] * b[3],
  a[0] * b[3] + b[0] * a[3] + a[1] * b[2] - a[2] * b[1],
];

/** One slice of length dt, and its exact derivatives with respect to ux and uy. */
export function slice(ux: number, uy: number, offset: number, dt: number) {
  const h = [ux, uy, offset], w = Math.hypot(ux, uy, offset);
  const cos = Math.cos((w * dt) / 2), s = w ? Math.sin((w * dt) / 2) / w : dt / 2;
  const ds = w ? ((dt / 2) * cos * w - Math.sin((w * dt) / 2)) / (w * w) : 0; // d s / d w
  const u: Quat = [cos, s * ux, s * uy, s * offset];
  const d = [0, 1].map((k): Quat => {
    const dw = w ? h[k] / w : 0;
    return [-Math.sin((w * dt) / 2) * (dt / 2) * dw, ...h.map((x, j) => (j === k ? s : 0) + x * ds * dw)] as Quat;
  });
  return { u, d };
}

const ONE: Quat = [1, 0, 0, 0];

export function error(pulse: Pulse, offset: number, time: number): number {
  const dt = time / pulse.length;
  let total = ONE;
  for (const [x, y] of pulse) total = mul(slice(x, y, offset, dt).u, total);
  return Math.max(0, 1 - total[1] ** 2); // rounding can leave a tiny negative number
}

export const meanError = (pulse: Pulse, offsets: number[], time: number) =>
  offsets.reduce((sum, o) => sum + error(pulse, o, time), 0) / offsets.length;

/** Slope of the mean error with respect to every ux and uy. */
export function gradient(pulse: Pulse, offsets: number[], time: number): Pulse {
  const dt = time / pulse.length, out: Pulse = pulse.map(() => [0, 0]);
  for (const offset of offsets) {
    const parts = pulse.map(([x, y]) => slice(x, y, offset, dt));
    const before: Quat[] = [ONE];
    for (const p of parts) before.push(mul(p.u, before[before.length - 1]));
    let after: Quat = ONE;
    for (let i = pulse.length - 1; i >= 0; i--) {
      for (const k of [0, 1]) out[i][k] += (-2 * before[pulse.length][1] * mul(after, mul(parts[i].d[k], before[i]))[1]) / offsets.length;
      after = mul(after, parts[i].u);
    }
  }
  return out;
}

const limit = ([x, y]: [number, number]): [number, number] => {
  const r = Math.hypot(x, y);
  return r > 1 ? [x / r, y / r] : [x, y];
};

/** The fixed starting pulse of the lab. */
export const START: Pulse = Array.from({ length: SLICES }, (_, i) => [0.6 * Math.cos(0.9 * i), 0.4 * Math.sin(1.7 * i + 0.3)]);

/** Go downhill: move all slices against the slope, cut each back to strength 1, keep the step only if the error falls.
 * It stops at 300 kept steps or when no step helps. What it returns is the best found from this start. */
export function optimize(start: Pulse, offsets: number[], time: number, most = 300) {
  let pulse = start, value = meanError(pulse, offsets, time), size = 1, steps = 0;
  while (steps < most) {
    const slope = gradient(pulse, offsets, time);
    let moved = false;
    while (!moved && size > 1e-6) {
      const next = pulse.map(([x, y], i) => limit([x - size * slope[i][0], y - size * slope[i][1]]));
      const nextValue = meanError(next, offsets, time);
      if (nextValue < value) { pulse = next; value = nextValue; size *= 1.5; moved = true; }
      else size /= 2;
    }
    if (!moved) break;
    steps++;
  }
  return { pulse, value, steps };
}

/** The plain pulse: full strength about X for the shortest time of a full flip, pi. */
export const plainError = (offset: number) => error([[1, 0]], offset, Math.PI);

/** No pulse of this length (in shortest full flips) can have a smaller error on any fixed offset. */
export const speedLimit = (length: number) => (length < 1 ? Math.cos((length * Math.PI) / 2) ** 2 : 0);

export const worst = (errorAt: (offset: number) => number) => Math.max(...RANGE.map(errorAt));

export function design(length: number, goal: 'one' | 'spread') {
  return optimize(START, goal === 'one' ? [0] : SPREAD, length * Math.PI);
}

const show = (x: number) => (x < 1e-6 ? 'under 0.000001' : String(Number(x.toPrecision(2))));
const list = (values: number[]) => values.map((v) => (Math.abs(v) < 0.005 ? '0' : v.toFixed(2).replace('-', '−'))).join(', ');

export const mathLab: MathLab = {
  controls: [
    { key: 'length', label: 'Time allowed', initial: '3', options: [
      { value: '0.5', label: 'Half a shortest full flip' }, { value: '1', label: 'One shortest full flip' },
      { value: '2', label: 'Twice as long' }, { value: '3', label: 'Three times as long' }] },
    { key: 'goal', label: 'Ask the computer to fix', initial: 'one', options: [
      { value: 'one', label: 'One qubit with no offset' }, { value: 'spread', label: 'Five offsets from −0.2 to 0.2' }] },
    { key: 'offset', label: 'Then test on a qubit with offset', initial: '0.2', options: ['-0.2', '-0.1', '0', '0.1', '0.2'].map((value) => ({ value, label: value.replace('-', '−') })) },
  ],
  run: ({ length, goal, offset }) => {
    const time = Number(length) * Math.PI, found = design(Number(length), goal as 'one' | 'spread');
    const at = (o: number) => error(found.pulse, o, time);
    return [
      { label: 'Best found from this start, after this many downhill steps', value: String(found.steps) },
      { label: 'Speed limit: at this length, the error with no offset cannot be under', value: speedLimit(Number(length)) ? show(speedLimit(Number(length))) : '0: there is time for a full flip' },
      { label: 'Error with no offset, computer pulse', value: show(at(0)) },
      { label: 'Error at the test offset, computer pulse', value: show(at(Number(offset))) },
      { label: 'Error at the test offset, plain pulse', value: show(plainError(Number(offset))) },
      { label: 'Worst error from −0.2 to 0.2, computer pulse', value: show(worst(at)) },
      { label: 'Worst error from −0.2 to 0.2, plain pulse', value: show(worst(plainError)) },
      { label: 'Computer pulse, X drive in the 16 slices', value: list(found.pulse.map((p) => p[0])) },
      { label: 'Computer pulse, Y drive in the 16 slices', value: list(found.pulse.map((p) => p[1])) },
    ];
  },
};

// The answer is computed: the pulse fitted to one qubit at three times the shortest flip, tested at offset 0.2.
const fitted = design(3, 'one');
const fittedError = error(fitted.pulse, 0.2, 3 * Math.PI);
const choices = ['Better than the plain pulse', 'About the same', 'Much worse'];
export const guess = makeGuess({
  question: 'A computer gets three times the shortest time and fits a pulse to one qubit, down to an error near zero. On a qubit whose offset is 0.2 (in units of the largest drive), how does that pulse compare with a plain full-strength flip?',
  choices,
  answer: fittedError > 3 * plainError(0.2) ? 2 : fittedError < plainError(0.2) / 1.5 ? 0 : 1,
  why: `It was asked about one qubit only, so nothing kept it good elsewhere. At offset 0.2 its error is ${show(fittedError)}, against ${show(plainError(0.2))} for the plain pulse. Ask for five offsets instead and test again.`,
});
