// "Replace many turns with one gate": a box with the six Pauli states on its faces. X, Y and Z turn it by half a turn. No DOM.
// Up to a global phase a Pauli gate only changes signs of the Bloch coordinates, so a pose is three signs.
export const GATES = ['I', 'X', 'Y', 'Z'] as const;
export type Gate = (typeof GATES)[number];
export type Pose = readonly [number, number, number];
export const TURN: Record<Gate, Pose> = { I: [1, 1, 1], X: [1, -1, -1], Y: [-1, 1, -1], Z: [-1, -1, 1] };

export const pose = (row: readonly Gate[]): Pose => row.reduce<Pose>((p, g) => [p[0] * TURN[g][0], p[1] * TURN[g][1], p[2] * TURN[g][2]], TURN.I);
/** The one gate that leaves the box in the same pose as the whole row. */
export const single = (row: readonly Gate[]): Gate => GATES.find((g) => String(TURN[g]) === String(pose(row)))!;

/** The states on the three faces in view: front left, front right, top. */
const SIDES = [['|−⟩', '|+⟩'], ['|−i⟩', '|+i⟩'], ['|1⟩', '|0⟩']] as const;
export const inView = (row: readonly Gate[]): string[] => pose(row).map((s, i) => SIDES[i][s > 0 ? 1 : 0]);

/** So many rows the reader matches before the finding. */
export const ENOUGH = 3;
const SHOWN = 4;
export const first = (): string => 'Turn the left box: press X, then Z. Which one gate brings the right box to the same pose?';
export function report(row: readonly Gate[], note: Gate, solved: number): string {
  if (!row.length) return note === 'I' ? first() : `Only the right box turned, by ${note}. Now turn the left box too: press X, then Z.`;
  const gates = `Left: ${row.length > SHOWN ? '… ' : ''}${row.slice(-SHOWN).join(', ')}.`, n = row.length;
  if (single(row) !== note) return `${gates} The boxes differ. Find the one gate for the right box that makes them equal.`;
  const same = n === 1 ? `${gates} Equal, of course. Add another turn on the left.` : `${gates} ${note === 'I' ? 'Equal with I: no turn at all.' : `One ${note} does the same.`}`;
  return n > 1 && solved >= ENOUGH ? `${same} The box has only four poses, so one gate is always enough.` : same;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [first(), ...(['I', 'X'] as const).flatMap((g) => [report(Array(8).fill('X'), g, 9), report([...Array(8).fill('X'), 'X'], g, 9)])];

// ---- The picture, 240 wide. x points to the front left, y to the front right, z up.
type V = [number, number, number];
const SIZE = 46;
export const at = ([x, y, z]: V): [number, number] => [+(120 + (SIZE * (y - x)) / Math.SQRT2).toFixed(1), +(118 + (SIZE * (x + y - 2 * z)) / Math.sqrt(6)).toFixed(1)];
/** The point v of the box in this pose, turned further about one axis by some degrees. */
export function turned(v: V, p: Pose, axis: number, degrees: number): V {
  const w: V = [v[0] * p[0], v[1] * p[1], v[2] * p[2]], a = (degrees * Math.PI) / 180, i = (axis + 1) % 3, j = (axis + 2) % 3;
  const out: V = [...w];
  out[i] = w[i] * Math.cos(a) - w[j] * Math.sin(a); out[j] = w[i] * Math.sin(a) + w[j] * Math.cos(a);
  return out;
}
/** The six faces: the state on it, its corners and its middle, and if we see it. */
export function faces(p: Pose, axis = 2, degrees = 0): { state: string; path: string; middle: [number, number]; seen: boolean }[] {
  return [0, 1, 2].flatMap((k) => [1, -1].map((s) => {
    const corner = (a: number, b: number): V => { const v: V = [0, 0, 0]; v[k] = s; v[(k + 1) % 3] = a; v[(k + 2) % 3] = b; return turned(v, p, axis, degrees); };
    const middle = turned([k === 0 ? s : 0, k === 1 ? s : 0, k === 2 ? s : 0], p, axis, degrees);
    return { state: SIDES[k][s > 0 ? 1 : 0], path: `M${[corner(1, 1), corner(1, -1), corner(-1, -1), corner(-1, 1)].map((v) => at(v)).join('L')}Z`, middle: at(middle), seen: middle[0] + middle[1] + middle[2] > 1e-6 };
  }));
}
