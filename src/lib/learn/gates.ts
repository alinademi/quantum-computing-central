// "Make your own gate": the reader fills a 2×2 table of real numbers. No DOM.
// A table takes (x, y), the amounts of 0 and 1, to (a·x + b·y, c·x + d·y). It is a gate when every state keeps total 1:
// total(cos θ, sin θ) = p·cos²θ + q·sin²θ + 2r·cos θ·sin θ, with p, q the column totals and r = a·b + c·d, so p = q = 1 and r = 0.

const R = Math.SQRT1_2;
export const VALUES = [0, 1, -1, R, -R] as const;
export const LABELS = ['0', '1', '−1', '1/√2', '−1/√2'] as const;
/** The cells a, b, c, d as places in VALUES. Start: the table that keeps only the 0 part. */
export const START: Table = [1, 0, 0, 0];
export type Table = readonly [number, number, number, number];
export const STARTS = [
  { name: '0', state: [1, 0] }, { name: '1', state: [0, 1] },
  { name: '+', state: [R, R] }, { name: '−', state: [R, -R] },
] as const;

const exact = (x: number): number => { const n = Math.round(x * 2) / 2; return Math.abs(x - n) < 1e-12 ? n : x; };
export function goes(t: Table, [x, y]: readonly number[]): [number, number] {
  const [a, b, c, d] = t.map((i) => VALUES[i]);
  return [exact(a * x + b * y), exact(c * x + d * y)];
}
export const total = (t: Table, s: readonly number[]): number => { const [x, y] = goes(t, s); return exact(x * x + y * y); };
export const word = (n: number): string => (Math.abs(n - 1) < 1e-12 ? 'stays 1' : n > 1 ? 'too long' : 'too short');
export const isGate = (t: Table): boolean => STARTS.every((s) => word(total(t, s.state)) === 'stays 1');

/** A gate that sends 0 to 1, or + to 0 (a minus sign on the whole state does not matter). */
export const goals = (t: Table): [boolean, boolean] => [
  isGate(t) && Math.abs(Math.abs(goes(t, STARTS[0].state)[1]) - 1) < 1e-12,
  isGate(t) && Math.abs(Math.abs(goes(t, STARTS[2].state)[0]) - 1) < 1e-12,
];

/** Two decimals at most, a real minus sign, never "−0". */
export const num = (x: number): string => { const n = +Math.abs(x).toFixed(2); return x < 0 && n ? `−${n}` : String(n); };

export function report(t: Table): string {
  if (isGate(t)) return 'Every state keeps total 1, so this is a gate and can be undone. Its two columns have length 1 and are at right angles.';
  const column = [0, 1].find((i) => word(total(t, STARTS[i].state)) !== 'stays 1');
  if (column !== undefined) {
    const n = total(t, STARTS[column].state);
    return `Not a gate: start ${column} ends with total ${num(n)}, not 1. The column "from ${column}" is ${word(n)}.`;
  }
  const n = total(t, STARTS[2].state);
  return `Not a gate, though 0 and 1 keep total 1: + ends with total ${num(n)}. The two columns are not at right angles.`;
}
/** The longest report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [report([1, 0, 0, 1]), report(START), report([3, 3, 3, 3])];
