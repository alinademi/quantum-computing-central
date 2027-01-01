// "Change AND so you can undo it": arrows from inputs to outputs. The reader keeps input bits until no two lines meet, then
// chooses where the arrows go when the third bit starts at 1. No DOM.

export type Bit = 0 | 1;
/** Kept inputs, and the last output bit for t = 1, listed for ab = 00, 01, 10, 11. */
export type Table = { a: boolean; b: boolean; ones: [Bit, Bit, Bit, Bit] };
export const EMPTY: Table = { a: false, b: false, ones: [0, 0, 0, 0] };

const two = (n: number) => n.toString(2).padStart(2, '0');
/** Inputs are the bits a, b, t read as one number, 0 to 7. */
export const input = (k: number): string => k.toString(2).padStart(3, '0');
export const full = (t: Table): boolean => t.a && t.b;
/** Inputs with t = 1 take part once both inputs are kept. */
export const active = (t: Table): number[] => [0, 1, 2, 3, 4, 5, 6, 7].filter((k) => full(t) || k % 2 === 0);
/** What comes out of input k: the kept bits, then one more bit (a AND b where t = 0). */
export function output(t: Table, k: number): string {
  const a = k >> 2, b = (k >> 1) & 1, last = k & 1 ? t.ones[k >> 1] : a & b;
  return `${t.a ? a : ''}${t.b ? b : ''}${last}`;
}
/** Every output there is room for. */
export const slots = (t: Table): string[] => {
  const bits = 1 + Number(t.a) + Number(t.b);
  return Array.from({ length: 2 ** bits }, (_, i) => i.toString(2).padStart(bits, '0'));
};
/** The inputs that share an output, by output. */
export function meetings(t: Table): Map<string, number[]> {
  const to = new Map<string, number[]>();
  for (const k of active(t)) to.set(output(t, k), [...(to.get(output(t, k)) ?? []), k]);
  return new Map([...to].filter(([, ks]) => ks.length > 1));
}
export const solved = (t: Table): boolean => full(t) && meetings(t).size === 0;

export const START = 'This is AND: two bits in, one bit out.';

/** `tapped`: the reader has changed a t = 1 arrow. */
export function report(t: Table, tapped: boolean): string {
  if (!t.a && !t.b) return START;
  if (!full(t)) {
    const [out, ks] = [...meetings(t)][0];
    return `Keeping ${t.a ? 'a' : 'b'}: the inputs ${ks.map((k) => two(k >> 1)).join(' and ')} still meet at ${out}. You cannot tell them apart.`;
  }
  if (solved(t)) return 'No two lines meet, and no other choice does that: the last bit flips only when a and b are both 1. This is the Toffoli gate.';
  if (!tapped) return 'With t at 0 no lines meet. Now t may start at 1 too, and three of the new lines meet an old one: they are thick. Tap the input of a thick new line to move it.';
  const n = [...meetings(t).values()].reduce((sum, ks) => sum + ks.length, 0);
  return `${n} lines still meet in pairs: the thick ones. Each input needs its own output.`;
}

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [false, true].flatMap((a) => [false, true].flatMap((b) => Array.from({ length: 16 }, (_, m) =>
  [false, true].map((tapped) => report({ a, b, ones: [3, 2, 1, 0].map((i) => ((m >> i) & 1) as Bit) as Table['ones'] }, tapped))).flat()));
