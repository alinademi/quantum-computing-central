// "Add Z gates to stop reading 1": two X quarter turns with three gaps for Z gates, and the same job done by turning later pulses. No DOM.
// A pulse about an axis at angle γ is RZ(γ) RX(90°) RZ(−γ). RX(90°) RZ(φ) = RZ(φ) [pulse with axis −φ], so a Z moves to the
// end past every later pulse and turns its axis back by φ. The RZ left at the end does not change the odds of 0 and 1.
import { ket0, matMul, matVec, probs, P, RX, RZ, type Matrix, type State } from '../quantum.ts';
import { pct } from '../draw.ts';

/** A gap is empty (0) or holds T, S or Z. */
export const CARDS = [0, 45, 90, 180] as const;
export const NAMES: Record<number, string> = { 45: 'T', 90: 'S', 180: 'Z' };
/** Z angles in degrees: before the first pulse, between the two, just before reading. */
export type Gaps = [number, number, number];
export const next = (angle: number): number => CARDS[(CARDS.indexOf(angle as 45) + 1) % CARDS.length];

const rad = (d: number) => (d * Math.PI) / 180;
export const pulse = (axis: number): Matrix => matMul(RZ(rad(axis)), matMul(RX(rad(90)), RZ(-rad(axis))));
/** The axis of each pulse on the chip: minus the sum of the Z angles before it. A full turn is no turn. */
export const axes = ([before, between]: Gaps): [number, number] => [0 - before, 0 - ((before + between) % 360)];
const one = (s: State): number => { const p = probs(s)[1]; return p < 1e-12 ? 0 : p > 1 - 1e-12 ? 1 : p; };
const run = (gates: Matrix[]): number => one(gates.reduce((s, g) => matVec(g, s), ket0()));
/** Chance of reading 1 when the qubit gets the Z gates themselves. */
export const felt = ([a, b, c]: Gaps): number => run([P(rad(a)), pulse(0), P(rad(b)), pulse(0), P(rad(c))]);
/** Chance of reading 1 when the chip sends only two turned pulses. */
export const chip = (g: Gaps): number => run(axes(g).map(pulse));

export const START = 'With no Z gate, two quarter turns take 0 to 1: you read 1 every time. On the chip, both pulses turn about the same axis. Tap a gap.';

/** `tried[i]`: the reader has put a gate in gap i at some time. */
export function report(g: Gaps, tried: boolean[]): string {
  if (!tried.some(Boolean)) return START;
  const [before, between, after] = g, p = chip(g);
  const head = p === 0 ? '1 never comes now.' : `You read 1 in ${pct(p)} of runs.`;
  let why = 'No Z gate is in a gap.';
  if (between) why = `The chip sends no Z pulse. It sends ${!before ? 'the second pulse' : axes(g)[1] ? 'the two pulses' : 'the first pulse'} about ${before && axes(g)[1] ? 'two other axes' : 'another axis'}.${before || after ? ' Only the Z in the middle counts here.' : ''}`;
  else if (before && after) why = 'The first Z turns both pulses alike, and no pulse comes after the last Z. The odds stay.';
  else if (after) why = 'The Z just before Read changes nothing: no pulse comes after it.';
  else if (before) why = 'The first Z turns both pulses alike, so the odds stay.';
  let then: string;
  if (p !== 0) then = 'Can you still make 1 never come?';
  else if (!tried[2]) then = 'Goal reached. Now try the gap just before Read.';
  else then = 'Goal reached. A Z only matters to the pulses after it.';
  return `${head} ${why} ${then}`;
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => {
  const all = [START];
  for (const a of CARDS) for (const b of CARDS) for (const c of CARDS) for (const end of [false, true]) all.push(report([a, b, c], [true, false, end]));
  return all;
};
