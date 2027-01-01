// "Turn the second arrow": two arrows of length 5, tip to tail; how long is their sum? No DOM.
// v = (5, 0), w = 5(cos φ, sin φ). |v + w|² = 25 + 25 + 50 cos φ = 100 cos²(φ/2), so |v + w| = 10 cos(φ/2) for φ from 0 to 180 degrees.
export const LONG = 5;
export const TURN = { min: 0, max: 180, step: 15 } as const;
export const START = 0;

const rad = (deg: number) => (deg * Math.PI) / 180;
export const second = (turn: number): [number, number] => [LONG * Math.cos(rad(turn)), LONG * Math.sin(rad(turn))];
/** Length of the sum. The three places on the dial with a whole-number answer are exact. */
export const sum = (turn: number): number => (turn === 180 ? 0 : turn === 120 ? LONG : 2 * LONG * Math.cos(rad(turn / 2)));

export function report(turn: number): string {
  if (turn === 0) return 'The sum is 10 long. Both arrows point the same way, so their lengths add up. Now turn the second arrow.';
  if (turn === 180) return 'The sum is 0. The arrows point in opposite ways, and you end where you started.';
  if (turn === 120) return 'The sum is 5 long, exactly as long as each arrow: the three make a triangle with equal sides. The turn decides the length, anything from 0 to 10.';
  const s = sum(turn);
  return `The sum is about ${s.toFixed(2)} long, ${s > LONG ? 'longer' : 'shorter'} than one arrow. Can you make it exactly as long as one?`;
}
/** Every report, for the room the lab keeps. */
export const reports = (): string[] => Array.from({ length: TURN.max / TURN.step + 1 }, (_, i) => report(i * TURN.step));
