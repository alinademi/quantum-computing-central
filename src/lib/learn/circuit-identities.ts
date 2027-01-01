// "Move a gate past a CNOT": an X or Z stands before a CNOT; the reader puts gates after the CNOT and tests inputs one by one. No DOM.
// Time runs left to right. q0, the top wire, is the control and the left bit of a ket.
import { basis, apply1, cnot, X, Z, type State } from '../quantum.ts';

export type Gate = '' | 'X' | 'Z';
export const GATES: Gate[] = ['', 'X', 'Z'];
export const nextGate = (g: Gate): Gate => GATES[(GATES.indexOf(g) + 1) % GATES.length];
/** The gate before the CNOT in the upper circuit, and the wire it sits on. */
export type Level = { name: string; gate: 'X' | 'Z'; wire: 0 | 1; rule: string };
export const LEVELS: Level[] = [
  { name: 'X top', gate: 'X', wire: 0, rule: 'An X on the top wire comes out as two X gates.' },
  { name: 'X bottom', gate: 'X', wire: 1, rule: 'An X on the bottom wire passes as it is.' },
  { name: 'Z top', gate: 'Z', wire: 0, rule: 'A Z on the top wire passes as it is.' },
  { name: 'Z bottom', gate: 'Z', wire: 1, rule: 'A Z on the bottom wire comes out as two Z gates.' },
];
/** The gates after the CNOT in the lower circuit: top wire, bottom wire. */
export type After = [Gate, Gate];
export const INPUTS = ['00', '01', '10', '11'];

const put = (s: State, g: Gate, wire: number) => (g ? apply1(s, g === 'X' ? X : Z, wire) : s);
export const upper = (level: Level, input: number): State => cnot(put(basis(2, input), level.gate, level.wire), 0, 1);
export const lower = ([top, bottom]: After, input: number): State => put(put(cnot(basis(2, input), 0, 1), top, 0), bottom, 1);
/** A state that is one ket with a sign, as words: "|10⟩" or "−|10⟩". */
export const word = (s: State): string => {
  const i = s.findIndex((a) => a.re !== 0);
  return `${s[i].re < 0 ? '−' : ''}|${INPUTS[i]}⟩`;
};
export const same = (level: Level, after: After, input: number): boolean => word(upper(level, input)) === word(lower(after, input));

export const START = 'No gates after the CNOT yet. Tap the two empty boxes to add gates, then test inputs.';
export const CHANGED = 'New gates. Test the inputs: all four must match.';

/** `tested`: the inputs tried with these gates, in order. */
export function report(level: Level, after: After, tested: number[]): string {
  if (!tested.length) return CHANGED;
  const last = tested[tested.length - 1], wrong = tested.find((i) => !same(level, after, i));
  const got = `Input ${INPUTS[last]}: upper ${word(upper(level, last))}, lower ${word(lower(after, last))}.`;
  if (wrong !== undefined) {
    if (!tested.some((i) => same(level, after, i))) return `${got} Not equal. Change a gate.`;
    return `${got} It matches on some inputs and fails on ${INPUTS[wrong]}: not equal.`;
  }
  if (tested.length < 4) return `${got} Match. Tested ${tested.length} of 4: not proven yet.`;
  return `${got} All four match: the circuits are equal. ${level.rule}`;
}
/** A new test goes to the end of the list; a repeat moves there. */
export const test = (tested: number[], input: number): number[] => [...tested.filter((i) => i !== input), input];

/** The longest report of every kind, for the room the lab keeps. */
export const reports = (): string[] => [START, ...LEVELS.flatMap((level) => GATES.flatMap((t) => GATES.flatMap((b) => {
  const after: After = [t, b];
  const all = [0, 1, 2, 3];
  return [[], ...all.map((i) => [i]), ...all.map((i) => [...all.filter((j) => j !== i), i])].map((tested) => report(level, after, tested));
})))];
