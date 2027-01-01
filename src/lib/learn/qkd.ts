// "Choose which clicks count": real photons arrive close to their time, false clicks at any time, and Ben counts only a window. No DOM.
// The key is the lesson's formula for ideal single photons. Two values are our own round ones: arrival times with a bell shape
// 0.5 ns wide at half height, and 1.7 false clicks per million pulses for each ns of window.
import { OLD, entropy, reachChance } from '../sims/qkd.ts';

export const KM = { min: 100, max: 190, step: 10, start: 150 } as const;
/** Window widths in tenths of a ns. */
export const WINDOW = { min: 1, max: 40, start: 25 } as const;
export const FULL = 0.5, SIGMA = FULL / (2 * Math.sqrt(2 * Math.log(2)));
export const FLOOR = OLD.background;

export const bell = (t: number): number => Math.exp((-t * t) / (2 * SIGMA * SIGMA)) / (SIGMA * Math.sqrt(2 * Math.PI));
/** Share of the real photons inside a window of w ns, by Simpson's rule. */
export function kept(w: number): number {
  const n = 200, h = w / n;
  let sum = 0;
  for (let i = 0; i <= n; i++) sum += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * bell(-w / 2 + i * h);
  return Math.min(1, (sum * h) / 3);
}
export type Line = { kept: number; error: number; key: number };
export function line(km: number, tenths: number): Line {
  const w = tenths / 10, share = kept(w), real = reachChance(km) * share, noise = FLOOR * w;
  const clicks = real + noise - real * noise, error = (noise / 2 + OLD.wrong * real) / clicks;
  return { kept: share, error, key: Math.max(0, 0.5 * clicks * (1 - (1 + OLD.correction) * entropy(Math.min(error, 0.5)))) };
}
const widths = Array.from({ length: WINDOW.max - WINDOW.min + 1 }, (_, i) => WINDOW.min + i);
/** The width with the most key at this length, or 0 when no width gives one. */
export const best = (km: number): number => widths.reduce((b, w) => (line(km, w).key > (b ? line(km, b).key : 0) ? w : b), 0);

const ns = (tenths: number) => `${(tenths / 10).toFixed(1)} ns`;
/** Key bits from a thousand million pulses. */
export const bits = (key: number): string => Math.round(key * 1e9).toLocaleString('en-US');
export const first = (): string => 'Real photons come close to time 0, false clicks at any time. Only clicks in the window count. Find the window that gives the most key.';
/** `found`: the best widths the reader has found, by length. */
export function report(km: number, tenths: number, found: ReadonlyMap<number, number>): string {
  const l = line(km, tenths), top = best(km), head = `${Math.round(l.kept * 100)}% of the real clicks counted, ${(l.error * 100).toFixed(1)}% of the bits wrong:`;
  const key = l.key > 0 ? `${bits(l.key)} key bits per billion pulses.` : 'no key.';
  if (!top) return `${head} no key. At ${km} km no window gives one: too few photons arrive.`;
  if (tenths !== top) return `${head} ${key} ${l.key > 0 ? 'Can you get more?' : 'Try a narrower window.'}`;
  const lengths = [...found.keys()].sort((a, b) => a - b), near = lengths[0], far = lengths.at(-1)!;
  return lengths.length > 1 && found.get(near) !== found.get(far)
    ? `${key.replace('.', '')}, the most at ${km} km. Best window: ${ns(found.get(near)!)} at ${near} km, ${ns(found.get(far)!)} at ${far} km. A longer fiber needs a narrower one.`
    : `${head} ${key} This is the best window at ${km} km. Now change the fiber.`;
}
/** Every kind of report, for the room the lab keeps. */
export const reports = (): string[] => {
  const all = new Map([[100, 12], [180, 3]]), out = [first()];
  for (let km = KM.min; km <= KM.max; km += KM.step) for (const w of [1, 5, 25, 40, best(km) || 1]) out.push(report(km, w, all), report(km, w, new Map()));
  return out;
};

// ---- The picture, 360 wide: time from −2 to 2 ns, height 0 to 1 as a share of the highest point.
export const x = (t: number): number => +(180 + t * 84).toFixed(1);
export const y = (v: number): number => +(150 - v * 120).toFixed(1);
/** The floor of false clicks and the bell of real ones on top, per ns, as shares of the peak. */
export function shape(km: number): { floor: number; path: string } {
  const eta = reachChance(km), peak = eta * bell(0) + FLOOR, floor = FLOOR / peak;
  const points = Array.from({ length: 161 }, (_, i) => -2 + i * 0.025).map((t) => `${x(t)} ${y((eta * bell(t) + FLOOR) / peak)}`);
  return { floor, path: `M${points.join('L')}` };
}
