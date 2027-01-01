// "Find the hidden angle": from clicks and blocks back to the photon's polarization angle. No DOM.
// Every photon has the same hidden linear angle θ. An ideal filter at a passes it with chance cos²(θ − a).
// The fit of θ to the results is the product of these chances (independent photons, no angle favored at the start).

export type Count = { axis: number; clicks: number; blocks: number };
export type Tally = Count[];
export const STEP = 5, MAX = 175;

const mod = (x: number, m = 180) => ((x % m) + m) % m;
/** Chance of a click; exactly 0 and 1 at whole degrees a quarter turn apart and aligned. */
export const passChance = (theta: number, axis: number): number => {
  const d = mod(theta - axis);
  return d === 90 ? 0 : d === 0 ? 1 : Math.cos((d * Math.PI) / 180) ** 2;
};

export function send(tally: Tally, axis: number, secret: number, n: number, rand: () => number): { tally: Tally; last: Count } {
  const p = passChance(secret, axis);
  let clicks = 0;
  for (let i = 0; i < n; i++) if (rand() < p) clicks++;
  const last = { axis, clicks, blocks: n - clicks };
  const old = tally.find((c) => c.axis === axis);
  const sum = old ? { axis, clicks: old.clicks + clicks, blocks: old.blocks + last.blocks } : last;
  return { tally: [...tally.filter((c) => c.axis !== axis), sum], last };
}

export const photons = (tally: Tally): number => tally.reduce((s, c) => s + c.clicks + c.blocks, 0);

/** ln of the fit of each whole degree 0…179; −Infinity where a result had no chance at all. */
function logs(tally: Tally): number[] {
  return Array.from({ length: 180 }, (_, t) => tally.reduce((s, { axis, clicks, blocks }) => {
    const p = passChance(t, axis), q = passChance(t, axis + 90);
    return s + (clicks ? clicks * Math.log(p) : 0) + (blocks ? blocks * Math.log(q) : 0);
  }, 0));
}

/** The fit of each whole degree, 1 for the best. */
export function fit(tally: Tally): number[] {
  const l = logs(tally), top = Math.max(...l);
  return l.map((x) => Math.exp(x - top));
}

/** The best-fitting angles, in whole degrees; neighbors that tie (the true top lies between them) count once. */
export function best(tally: Tally): number[] {
  const f = fit(tally), ties = f.flatMap((x, t) => (x > 1 - 1e-7 ? [t] : []));
  const groups: number[][] = [];
  for (const t of ties) {
    const g = groups.at(-1);
    if (g && t - g.at(-1)! <= 2) g.push(t);
    else groups.push([t]);
  }
  if (groups.length > 1 && groups[0][0] + 180 - groups.at(-1)!.at(-1)! <= 2) groups[0] = [...groups.pop()!.map((t) => t - 180), ...groups[0]];
  return groups.map((g) => mod(Math.round(g.reduce((s, t) => s + t, 0) / g.length))).sort((a, b) => a - b);
}

/** Found: one best angle, and every angle that still fits at least 5% as well is within 12° of it. */
export function narrow(tally: Tally): boolean {
  const top = best(tally);
  if (photons(tally) < 2 || top.length !== 1) return false;
  return fit(tally).every((x, t) => x < 0.05 || Math.min(mod(t - top[0]), mod(top[0] - t)) <= 12);
}

const some = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
const shownAs = (secret: number | null) => (secret === null ? '' : ` Secret: ${secret}°.`);

export const first = 'No photon sent yet, so every angle can still be it. Turn your filter, then send one.';

export function report(tally: Tally, last: Count | null, secret: number | null = null): string {
  const n = photons(tally);
  if (!n || !last) return first + shownAs(secret);
  if (n === 1) {
    const out = mod(last.clicks ? last.axis + 90 : last.axis);
    return `${last.clicks ? 'Click' : 'Blocked'} at filter ${last.axis}°. Only one angle is ruled out: ${out}°. One photon cannot tell you the angle.${shownAs(secret)}`;
  }
  const got = [last.clicks ? some(last.clicks, 'click') : '', last.blocks ? some(last.blocks, 'block') : ''].filter(Boolean).join(', ');
  return `${n} photons. At ${last.axis}°: ${got}. ${verdict(tally)}${shownAs(secret)}`;
}

function verdict(tally: Tally): string {
  const top = best(tally), axes = tally.length;
  if (narrow(tally)) return `Narrowed to about ${top[0]}° with ${some(axes, 'filter angle')}. One photon can't do that.`;
  if (top.length === 1) return `Best fit so far: ${top[0]}°, but other angles still fit too.`;
  if (top.length > 2) return 'Several angles tie. Try another filter angle.';
  const tie = `${top[0]}° and ${top[1]}° fit equally well`;
  if (axes === 1) return `${tie}: one filter angle cannot split them.`;
  const quarter = tally.every((c) => mod(c.axis - tally[0].axis, 90) === 0);
  return quarter ? `${tie}. A quarter turn cannot split them. Try ${mod(tally[0].axis + 45)}°.` : `${tie}. Try another filter angle.`;
}

/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [
  first,
  report([{ axis: 175, clicks: 1, blocks: 0 }], { axis: 175, clicks: 1, blocks: 0 }, 175),
  `9999 photons. At 175°: 10 clicks, 10 blocks. 179° and 179° fit equally well. A quarter turn cannot split them. Try 135°.${shownAs(175)}`,
];
