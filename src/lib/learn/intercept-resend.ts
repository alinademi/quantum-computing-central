// "Be the spy": the reader picks a basis for each kept signal. No DOM.
// States 0 to 3 are |0⟩, |1⟩, |+⟩, |−⟩: basis = state >> 1 (0 is 0/1), bit = state & 1.
// Bob reads in Alice's basis (only kept signals). The other basis makes the spy's result a fair coin, and then Bob's too.

export const KET = ['|0⟩', '|1⟩', '|+⟩', '|−⟩'] as const;
export const BASIS = ['0/1', '+/−'] as const;
export const SIZE = 16;
export const MANY = 1000;

export type Read = { alice: number; basis: number; sent: number; bob: number; other: boolean; wrong: boolean };
export function read(alice: number, basis: number, rand: () => number): Read {
  const coin = () => (rand() < 0.5 ? 0 : 1);
  const sent = 2 * basis + (basis === alice >> 1 ? alice & 1 : coin());
  const bob = basis === alice >> 1 ? sent : 2 * (alice >> 1) + coin();
  return { alice, basis, sent, bob, other: basis !== alice >> 1, wrong: bob !== alice };
}
export const signals = (rand: () => number): number[] => Array.from({ length: SIZE }, () => Math.floor(rand() * 4));
export function tally(reads: Read[]) {
  const other = reads.filter((r) => r.other);
  return { read: reads.length, other: other.length, shown: other.filter((r) => r.wrong).length, same: reads.filter((r) => !r.other && r.wrong).length };
}
/** n signals, each sent and read in a basis picked at random. */
export const many = (rand: () => number, n: number = MANY) =>
  tally(Array.from({ length: n }, () => read(Math.floor(rand() * 4), rand() < 0.5 ? 0 : 1, rand)));

const n = (x: number) => x.toLocaleString('en-US');
export function report(reads: Read[]): string {
  const t = tally(reads);
  if (!t.read) return `Read 0 of ${SIZE}. Pick a basis for signal 1. You do not know what Alice sent.`;
  if (t.read < SIZE) return `Read ${t.read} of ${SIZE}. Other basis: ${t.other}. Of those, Bob wrong: ${t.shown}.`;
  return `All ${SIZE} read. Other basis: ${t.other}. Bob is wrong in ${t.shown} of those, in ${t.same} of the rest. Bob's result there is a coin flip: on average 1 read signal in 4 makes an error.`;
}
export function manyReport(t: ReturnType<typeof many>): string {
  return `${n(t.read)} read, basis at random. Other basis: ${n(t.other)}. Bob wrong in ${n(t.shown)} of those, in ${t.same} of the rest: ${((100 * t.shown) / t.read).toFixed(1)}% in all.`;
}
/** The longest report of each kind, for the room the lab keeps. */
export const reports = (): string[] => [
  report(Array.from({ length: SIZE }, () => ({ alice: 0, basis: 1, sent: 2, bob: 1, other: true, wrong: true }))),
  manyReport({ read: MANY, other: MANY, shown: MANY, same: 0 }),
];
