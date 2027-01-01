// "Tell the four Bell pairs apart": the reader builds a circuit that should tell the four Bell pairs apart from one 0/1 reading of each qubit. No DOM.
// The chance of result r for pair β is |⟨r|U|β⟩|². With the four pairs equally likely, the best guess is right
// with chance (1/4) Σ_r max_β of those chances.
import { H, apply1, cnot, probs, type State } from '../quantum.ts';
import { pct } from '../draw.ts';

export type Part = 'top' | 'bottom' | 'cnot';
export const PARTS: Record<Part, string> = { top: 'H on top', bottom: 'H below', cnot: 'CNOT' };
/** Gate places on the wires. */
export const PLACES = 4;
export const RESULTS = ['00', '01', '10', '11'] as const;
const s = Math.SQRT1_2;
export const PAIRS: readonly { name: string; state: State }[] = ([
  ['Φ+', [s, 0, 0, s]], ['Φ−', [s, 0, 0, -s]], ['Ψ+', [0, s, s, 0]], ['Ψ−', [0, s, -s, 0]],
] as const).map(([name, v]) => ({ name, state: v.map((re) => ({ re, im: 0 })) }));

const gate = (state: State, part: Part): State => (part === 'cnot' ? cnot(state, 0, 1) : apply1(state, H, part === 'top' ? 0 : 1));
// All chances here are 0, 1/4, 1/2 or 1: rounding removes the dust of √½ · √½.
const exact = (p: number): number => Math.round(p * 4) / 4;
/** Row per pair, column per result. */
export const table = (circuit: readonly Part[]): number[][] => PAIRS.map((p) => probs(circuit.reduce(gate, p.state)).map(exact));
export const score = (t: number[][]): number => RESULTS.reduce((sum, _, r) => sum + Math.max(...t.map((row) => row[r])), 0) / 4;
/** What each result tells: the one pair that can give it, else "?". */
export const says = (t: number[][]): string[] => RESULTS.map((_, r) => {
  const can = PAIRS.filter((_, i) => t[i][r] > 0);
  return can.length === 1 ? can[0].name : '?';
});

export function report(circuit: readonly Part[]): string {
  const t = table(circuit), right = pct(score(t));
  if (!circuit.length) return `No gate yet. Your best guess of the pair is right ${right} of the time. Add gates until it is ${pct(1)}.`;
  if (score(t) === 1) return `${right}: each result comes from one pair only. CNOT, then H on top, does it. Gates on one wire at a time, any at all, stop at ${pct(0.5)}.`;
  const many = t.filter((row) => row[0] > 0).length;
  const next = circuit.length === PLACES ? ' All places are full: take a gate off.' : '';
  const alone = !circuit.includes('cnot') && circuit.length > 1 ? ' No gate here joins the two wires. Try one that does.' : '';
  return `Your best guess is right ${right} of the time: each result can come from ${many === 4 ? 'any of the 4 pairs' : `${many} pairs`}.${alone}${next}`;
}

/** Every circuit of up to PLACES parts. */
export const circuits = (): Part[][] => Array.from({ length: PLACES }).reduce<Part[][]>(
  (all) => [[], ...all.flatMap((c) => (Object.keys(PARTS) as Part[]).map((p) => [p, ...c]))], [[]]);
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [...new Set(circuits().map(report))];
