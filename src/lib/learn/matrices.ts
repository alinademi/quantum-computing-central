// "Cover the faint tile": the reader sets a 2×2 matrix; its columns are where the corners (1, 0) and (0, 1) land. No DOM.
// M(x, y) = x·(first column) + y·(second column), so the two corners fix the whole tile and every line of its letter.
export type Matrix2 = readonly [number, number, number, number]; // rows: (a, b), (c, d)
export const START: Matrix2 = [1, 0, 0, 1];
export const RANGE = { min: -1, max: 2 } as const;
/** Slant: (x + y, y). Tall: (x, 2y). */
export const TILES: readonly { matrix: Matrix2; done: string }[] = [
  { matrix: [1, 1, 0, 1], done: 'Covered. Each column is the place of one corner: the first of the round one, the second of the square one.' },
  { matrix: [1, 1, 0, 2], done: 'Covered. This tile was slanted first, then made twice as tall. Tile 3 has the same two steps in the other order.' },
  { matrix: [1, 2, 0, 2], done: 'Covered. This tile was made twice as tall first, then slanted: the two steps of tile 2 in the other order, and another matrix.' },
];
export const apply = ([a, b, c, d]: Matrix2, [x, y]: readonly [number, number]): [number, number] => [a * x + b * y, c * x + d * y];
export const covers = (tile: number, m: Matrix2): boolean => TILES[tile].matrix.every((v, i) => v === m[i]);
/** One entry up or down by one, within the range. */
export const step = (m: Matrix2, i: number, by: 1 | -1): Matrix2 =>
  m.map((v, j) => (j === i ? Math.min(RANGE.max, Math.max(RANGE.min, v + by)) : v)) as unknown as Matrix2;

export const num = (n: number): string => (n < 0 ? `−${-n}` : `${n}`);
export const report = (tile: number, m: Matrix2): string => covers(tile, m) ? TILES[tile].done
  : `Not covered yet. ${['round', 'square'].map((mark, i) => `The ${mark} corner is at (${num(m[i])}, ${num(m[i + 2])}): ${TILES[tile].matrix[i] === m[i] && TILES[tile].matrix[i + 2] === m[i + 2] ? 'in place' : 'not yet right'}.`).join(' ')} Change a number and see what moves.`;
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(0, [-1, -1, -1, -1]), ...TILES.map((t) => t.done)];

/** The tile and a letter F in it, which looks different after a flip or a turn. */
export const TILE = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;
export const LETTER = [[[0.32, 0.18], [0.32, 0.82], [0.72, 0.82]], [[0.32, 0.5], [0.62, 0.5]]] as const;
/** As an SVG path; up is up, one unit is `unit` wide. */
export const path = (m: Matrix2, points: readonly (readonly [number, number])[], unit: number, close = false): string =>
  'M' + points.map((p) => { const [x, y] = apply(m, p); return `${+(x * unit).toFixed(2)} ${+(-y * unit).toFixed(2)}`; }).join('L') + (close ? 'Z' : '');
