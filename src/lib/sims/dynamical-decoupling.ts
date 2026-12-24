// One qubit whose phase is turned by a field, with ideal π pulses that flip the sign of what it collects.
// Time u runs from 0 to 1 (one window). Pulses sit at (j - 1/2)/n, the timing the error-suppression lab uses.
// Assumes phase coupling only, instant perfect pulses, no decay. Not a model of pulse errors or changing noise.
import { makeGuess } from '../guess.ts';
import { InputError, parseDecimal, type MathLab, type MathValues } from './math-lab.ts';

export const PULSES = [0, 1, 2, 4, 8, 16];

/** ∫0^1 s(u) cos(2πcu + alpha) du, with s = +1 at the start and a sign change at each pulse. Exact segment sum. */
export function response(n: number, c: number, alpha: number) {
  const edges = [0, ...Array.from({ length: n }, (_, j) => (j + 0.5) / n), 1];
  const w = 2 * Math.PI * c;
  let sum = 0;
  for (let k = 0; k + 1 < edges.length; k++) {
    const u = edges[k], v = edges[k + 1];
    const part = c === 0 ? (v - u) * Math.cos(alpha) : (Math.sin(w * v + alpha) - Math.sin(w * u + alpha)) / w;
    sum += k % 2 ? -part : part;
  }
  return sum;
}

/** The largest response at this frequency over all start phases of the signal. */
export const bestResponse = (n: number, c: number) => Math.hypot(response(n, c, 0), response(n, c, Math.PI / 2));

const fixed = (x: number) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(4);
const PHASES = [0, 45, 90, 180];

export const mathLab: MathLab = {
  controls: [
    { key: 'pulses', label: 'π pulses in the window', initial: '8', options: PULSES.map((n) => ({ value: String(n), label: String(n) })) },
    { key: 'cycles', label: 'Signal cycles per window', initial: '4', hint: 'A decimal from 0 to 64. 0 is a steady field.' },
    { key: 'start', label: 'Signal start phase', initial: '0', options: PHASES.map((d) => ({ value: String(d), label: `${d} degrees` })) },
    { key: 'strength', label: 'Signal strength θ (rad)', initial: '1', hint: 'The phase a steady field with the same peak would build with no pulses. 0 to 20.' },
    { key: 'offset', label: 'Steady offset (rad)', initial: '0.5', hint: 'The phase a fixed offset would build with no pulses. -20 to 20.' },
  ],
  run(values: MathValues) {
    const n = Number(values.pulses), start = Number(values.start);
    if (!PULSES.includes(n) || !PHASES.includes(start)) throw new InputError('Choose a listed pulse count and start phase.');
    const c = parseDecimal(values.cycles, 'Signal cycles per window', 0, 64);
    const theta = parseDecimal(values.strength, 'Signal strength', 0, 20);
    const offset = parseDecimal(values.offset, 'Steady offset', -20, 20);
    const w = response(n, c, (start * Math.PI) / 180);
    const fromOffset = offset * response(n, 0, 0);
    return [
      { label: 'Frequency the pulse train is matched to', value: n ? `${n / 2} ${n === 2 ? 'cycle' : 'cycles'} per window` : 'none: no pulses' },
      { label: 'Response to the signal', value: fixed(w) },
      { label: 'Largest response at this frequency, over all start phases', value: fixed(bestResponse(n, c)) },
      { label: 'Phase from the signal (rad)', value: fixed(theta * w) },
      { label: 'Phase from the steady offset (rad)', value: fixed(fromOffset) },
      { label: 'Chance of reading 1', value: fixed((1 + Math.sin(theta * w + fromOffset)) / 2) },
    ];
  },
};

const matched = response(8, 4, 0);
export const guess = makeGuess({
  question: 'Eight pulses are timed to a swinging field, so that each flip comes as the field changes direction. Compared with a steady field of the same peak and no pulses, how much phase does the qubit collect?',
  choices: ['All of it', 'About 64%', 'None: the pulses cancel it'],
  answer: Math.abs(matched - 1) < 0.01 ? 0 : Math.abs(matched) < 0.01 ? 2 : 1,
  why: 'With 8 pulses, 4 cycles per window and start phase 0, the response is 0.6366, which is 2/π. Every half swing counts the same way, but a swing is below its peak most of the time.',
});
