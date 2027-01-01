// "Measure the turn with the radius": walk along a circle, lay the walk out straight, count radius lengths. No DOM.
// Angle in radians = path walked / radius. Both grow alike with the circle, so the count does not depend on its size.
export const SIZES = [{ name: 'Small', r: 28 }, { name: 'Medium', r: 40 }, { name: 'Large', r: 50 }] as const; // in units of the picture
export const START = { size: 1, tenths: 0 } as const;
/** The walk, in tenths of a radius length; the last stop is just past a full turn. */
export const WALK = { min: 0, max: 63, step: 1 } as const;

/** Path walked, in units of the picture. */
export const path = (size: number, tenths: number): number => (tenths / 10) * SIZES[size].r;
export const degrees = (tenths: number): number => (tenths * 18) / Math.PI;
/** The place on the circle, center at 0, up positive. */
export const spot = (size: number, tenths: number): [number, number] => [SIZES[size].r * Math.cos(tenths / 10), SIZES[size].r * Math.sin(tenths / 10)];

export const lengths = (tenths: number): string => `${tenths / 10} radius length${tenths === 10 ? '' : 's'}`;
export function report(tenths: number, resized = false): string {
  if (!tenths) return 'You stand at the start. How many radius lengths is it all the way round? Take a guess, then walk.';
  const head = `You walked ${lengths(tenths)}: the angle is ${tenths / 10} radian${tenths === 10 ? '' : 's'}, about ${degrees(tenths).toFixed(1)}°.`;
  if (resized) return `${head} The circle changed, and the walk with it. The count did not.`;
  if (tenths === 10) return `${head} One radius length along the circle is a turn of one radian.`;
  if (tenths === 31) return `${head} Just short of half a turn, which is π, about 3.14.`;
  if (tenths === 62) return `${head} Almost round.`;
  if (tenths === 63) return `${head} Just past the start. All the way round is 2π, about 6.28 radius lengths, on every circle.`;
  return head;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(0), report(10), report(31), report(63), report(62, true)];
