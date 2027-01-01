// "Cover strips of a mirror": light goes from a source to a detector by way of 16 mirror strips, one arrow each. No DOM.
// Source (−10, 10), detector (10, 10), mirror on y = 0, wavelength 1. The arrow of the way by x turns once per
// wavelength of its length: angle 2π(L(x) − L(first strip)). Brightness is the length of the arrows' sum, squared.
export const SOURCE = [-10, 10] as const, DETECTOR = [10, 10] as const;
export const STRIPS = 16, WIDTH = 0.2;
/** Where each piece of mirror starts. */
export const PIECES = { side: 12, middle: -1.6 } as const;
export type Piece = keyof typeof PIECES;

export const where = (piece: Piece, k: number): number => PIECES[piece] + WIDTH * (k + 0.5);
export const length = (x: number): number => Math.hypot(x - SOURCE[0], SOURCE[1]) + Math.hypot(DETECTOR[0] - x, DETECTOR[1]);
/** The angles of the 16 arrows, in radians. */
export const angles = (piece: Piece): number[] => Array.from({ length: STRIPS }, (_, k) => 2 * Math.PI * (length(where(piece, k)) - length(where(piece, 0))));

export function sum(piece: Piece, open: readonly boolean[]): [number, number] {
  return angles(piece).reduce<[number, number]>(([x, y], a, k) => (open[k] ? [x + Math.cos(a), y + Math.sin(a)] : [x, y]), [0, 0]);
}
/** In units of one strip alone. */
export const brightness = (piece: Piece, open: readonly boolean[]): number => sum(piece, open).reduce((t, v) => t + v * v, 0);

export const ALL: readonly boolean[] = Array(STRIPS).fill(true);
/** The most any choice of strips can give (the test tries all 65,536). */
export const MOST: Record<Piece, number> = { side: 31.190694414280873, middle: brightness('middle', ALL) };
/** Bright enough to call the side piece bright. */
export const BRIGHT = 20;

export const shown = (b: number): string => (b === 0 ? '0' : b < 1 ? b.toFixed(2) : b < 100 ? b.toFixed(1) : b.toFixed(0));

export function report(piece: Piece, open: readonly boolean[]): string {
  const n = open.filter(Boolean).length, b = brightness(piece, open), all = brightness(piece, ALL);
  if (n === STRIPS) return piece === 'side'
    ? `All 16 ways are open, but the detector is nearly dark: ${shown(b)}, where one strip alone gives 1. Cover some strips.`
    : `All 16 ways are open here in the middle: brightness ${shown(b)}. Cover a strip and see what happens.`;
  if (!n) return 'All 16 strips are covered. No way is left, so there is no light: brightness 0.';
  const now = `${n} way${n === 1 ? '' : 's'} open: brightness ${shown(b)}`;
  if (piece === 'middle') return `${now}, down from ${shown(all)}. Here the arrows nearly line up, so each way adds light.`;
  if (b <= all) return `${now}, not more than with all 16. Look which way each arrow points.`;
  if (b < BRIGHT) return `${now}, up from ${shown(all)} with all 16. Can you pass ${BRIGHT}? Look which way each arrow points.`;
  const [x, y] = sum(piece, open), together = angles(piece).every((a, k) => !open[k] || x * Math.cos(a) + y * Math.sin(a) > 0);
  return `${now}, up from ${shown(all)}. Fewer ways, more light${together ? ': the open arrows point much the same way' : ''}.`;
}
