// "Turn one onto the other": two one-qubit states A and B. The reader turns both arrows of A by the same angle. No DOM.
// An amplitude is a size and an angle. All sizes here are 1/√2, so an arrow is its angle in degrees: [angle of 0, angle of 1].
// A turned by g is e^(ig)A. It lands on B for some g exactly when A and B differ by a global phase.

export type Arrows = readonly [number, number];
export const STEP = 15;
export const PAIRS: readonly { a: Arrows; b: Arrows; aKet: string; bKet: string }[] = [
  { a: [0, 0], b: [180, 180], aKet: '(|0⟩ + |1⟩)/√2', bKet: '(−|0⟩ − |1⟩)/√2' },
  { a: [0, 0], b: [90, 270], aKet: '(|0⟩ + |1⟩)/√2', bKet: '(i|0⟩ − i|1⟩)/√2' },
  { a: [0, 90], b: [90, 180], aKet: '(|0⟩ + i|1⟩)/√2', bKet: '(i|0⟩ − |1⟩)/√2' },
  { a: [0, 90], b: [90, 0], aKet: '(|0⟩ + i|1⟩)/√2', bKet: '(i|0⟩ + |1⟩)/√2' },
];
/** Three questions a lab can ask, each by its first answer. */
export const TESTS = ['0 or 1', '+ or −', '+i or −i'] as const;

const same = (x: number, y: number) => (((x - y) % 360) + 360) % 360 === 0;
/** Which arrows of A, turned by g degrees, lie on B's. */
export const matches = ({ a, b }: { a: Arrows; b: Arrows }, g: number): [boolean, boolean] => [same(a[0] + g, b[0]), same(a[1] + g, b[1])];
/** Chance of the first answer of each question: |α|², |α + β|²/2 and |α − iβ|²/2 with |α| = |β| = 1/√2. */
export function odds([p, q]: Arrows): [number, number, number] {
  const d = ((q - p) * Math.PI) / 180, round = (v: number) => Math.round(v * 1e9) / 1e9;
  return [0.5, round((1 + Math.cos(d)) / 2), round((1 + Math.sin(d)) / 2)];
}
/** The first question whose odds differ, or none. */
export function telling(pair: { a: Arrows; b: Arrows }): number {
  const a = odds(pair.a), b = odds(pair.b);
  return a.findIndex((p, i) => p !== b[i]);
}

export function report(pair: number, g: number): string {
  const p = PAIRS[pair], [zero, one] = matches(p, g);
  if (zero && one) return 'Both arrows of A lie on B. No test can tell them apart: they are the same state.';
  if (!zero && !one) return 'No arrow of A lies on B yet. Turn both arrows of A, and try to fit both.';
  const t = telling(p), name = TESTS[t], [first] = name.split(' or ');
  return `Only the arrow of ${zero ? 0 : 1} fits, so no turn fits both: two different states. Asked "${name}", A says ${first} ${odds(p.a)[t] * 100}% of the time, B ${odds(p.b)[t] * 100}%.`;
}
/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => PAIRS.flatMap((_, i) => Array.from({ length: 360 / STEP }, (_, k) => report(i, k * STEP)));
