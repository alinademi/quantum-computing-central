// "Build the product": lay copies of z = 2 + i and of iz tip to tail until the walk ends at wz. No DOM.
// (u + iv)·z = u·z + v·(iz), by the distributive law; iz = −1 + 2i is z after a quarter turn to the left.
export type Pair = readonly [number, number]; // real part, imaginary part
export const Z: Pair = [2, 1];
export const IZ: Pair = [-1, 2];
export const RANGE = { min: -2, max: 2 } as const;
export const JOBS: readonly { w: Pair; name: string; done: string }[] = [
  { w: [1, 1], name: '(1 + i)·z', done: 'There: (1 + i)·z = 1 + 3i. One copy of z for the 1, one copy of iz for the i. The copies you need are the parts of the number you multiply by.' },
  { w: [2, 1], name: 'z·z', done: 'There: z·z = 3 + 4i. Two copies of z for the 2, one copy of iz for the i. The end is 5 from the start, but not on the flat line.' },
  { w: [2, -1], name: '(2 − i)·z', done: 'There: (2 − i)·z = 5. The number 2 − i is the mirror image of z. A number times its mirror image lands on the flat line, at its size squared: 2² + 1² = 5.' },
];
/** Where the walk ends with u copies of z and v copies of iz. */
export const end = ([u, v]: Pair): Pair => [u * Z[0] + v * IZ[0], u * Z[1] + v * IZ[1]];

const n = (k: number) => (k < 0 ? `−${-k}` : `${k}`);
export function show([re, im]: Pair): string {
  if (!im) return n(re);
  const i = Math.abs(im) === 1 ? 'i' : `${Math.abs(im)}i`;
  return re ? `${n(re)} ${im < 0 ? '−' : '+'} ${i}` : `${im < 0 ? '−' : ''}${i}`;
}
export { n as num };
export const there = (job: number, at: Pair): boolean => JOBS[job].w[0] === at[0] && JOBS[job].w[1] === at[1];
export const report = (job: number, at: Pair): string => there(job, at) ? JOBS[job].done
  : at[0] || at[1] ? `You are at ${show(end(at))}. The ring is at ${show(end(JOBS[job].w))}. Add or take away copies until you stand in it.`
  : `You are at 0, the start. The ring is at ${show(end(JOBS[job].w))}. Which copies of z and iz lead there?`;
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(1, [-2, -2]), ...JOBS.map((j) => j.done)];

/** The walk as arrows, from tip to tail: first the copies of z, then those of iz. A count below 0 turns the copy round. */
export function walk([u, v]: Pair): { kind: 'z' | 'iz'; from: Pair; to: Pair }[] {
  const steps: { kind: 'z' | 'iz'; from: Pair; to: Pair }[] = [];
  let at: Pair = [0, 0];
  for (const [kind, count, [x, y]] of [['z', u, Z], ['iz', v, IZ]] as const) for (let i = 0; i < Math.abs(count); i++) {
    const to: Pair = [at[0] + Math.sign(count) * x, at[1] + Math.sign(count) * y];
    steps.push({ kind, from: at, to });
    at = to;
  }
  return steps;
}
