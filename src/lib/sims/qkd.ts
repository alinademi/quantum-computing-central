// Key per pulse against fiber length for BB84. The channel model is Eqs. (7) and (9) of Ma, Qi, Zhao and Lo
// (quant-ph/0503005v5), with the parameters their Table 1 takes from one older experiment (GYS). The rates
// are their Eq. (1) with decoy states and Eq. (3) without them, for runs of unlimited length.
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

/** dB per km, chance of the wrong detector, background clicks per pulse, Bob's efficiency, error correction cost. */
export const OLD = { lossPerKm: 0.21, wrong: 0.033, background: 1.7e-6, efficiency: 0.045, correction: 1.22 };
export type Source = 'single' | 'decoy' | 'plain';

export const entropy = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
/** Chance that one sent photon gives a click: the fiber and then Bob's side. */
export const reachChance = (km: number) => OLD.efficiency * 10 ** ((-OLD.lossPerKm * km) / 10);
/** Chance that a phase-randomized laser pulse of mean photon number mu holds two or more photons. */
export const multi = (mu: number) => -Math.expm1(-mu) - mu * Math.exp(-mu);

export type Link = { clicks: number; error: number; open: number; key: number };

export function link(source: Source, km: number, mu: number): Link {
  const { background: y0, wrong, correction: f } = OLD, eta = reachChance(km);
  const y1 = y0 + eta - y0 * eta, e1 = (0.5 * y0 + wrong * eta) / y1;
  // Uncertainty that is left about an error rate at or above one half: none to gain.
  const loss = (e: number) => (e >= 0.5 ? 1 : entropy(e));
  if (source === 'single') {
    return { clicks: y1, error: e1, open: 0, key: Math.max(0, 0.5 * y1 * (1 - f * loss(e1) - loss(e1))) };
  }
  const signal = -Math.expm1(-eta * mu), clicks = y0 + (1 - y0) * signal, error = (0.5 * y0 + wrong * signal) / clicks;
  const cost = f * loss(error) * clicks;
  if (source === 'decoy') {
    // Decoys are taken to give the single-photon numbers exactly.
    const one = y1 * mu * Math.exp(-mu);
    return { clicks, error, open: 1 - one / clicks, key: Math.max(0, 0.5 * (one * (1 - loss(e1)) - cost)) };
  }
  // Without decoys: every multi-photon pulse may be one of the clicks, and the spy may own it.
  const open = Math.min(1, multi(mu) / clicks);
  const rest = open < 1 ? (1 - open) * (1 - loss(error / (1 - open))) : 0;
  return { clicks, error, open, key: Math.max(0, 0.5 * (clicks * rest - cost)) };
}

/** Pulse strengths tried for "best found": 0.00001 to 1, a hundred per factor of ten. */
export const STRENGTHS = Array.from({ length: 501 }, (_, i) => 10 ** (-5 + i / 100));

export function best(source: Source, km: number, list: number[] = STRENGTHS): Link & { mu: number } {
  let out = { ...link(source, km, list[0]), mu: list[0] };
  for (const mu of list) {
    const l = link(source, km, mu);
    if (l.key > out.key) out = { ...l, mu };
  }
  return out;
}

/** The longest fiber, in steps of 0.5 km, at which the formula still gives a key. 0 if it never does. */
export function longest(source: Source, list: number[] = STRENGTHS): number {
  // The key only falls with distance at a fixed strength, so bisect between a yes and a no.
  let low = 0, high = 1000;
  const has = (half: number) => list.some((mu) => link(source, half / 2, mu).key > 0);
  if (!has(0)) return 0;
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (has(mid)) low = mid; else high = mid;
  }
  return low / 2;
}

const tiny = (x: number) => (x === 0 ? '0' : x >= 0.001 ? String(Number(x.toPrecision(3))) : x.toExponential(2).replace('e-', ' × 10^−'));
const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'source', label: 'Source', initial: 'plain', options: [
      { value: 'plain', label: 'Weak laser pulses, no decoys' }, { value: 'decoy', label: 'Weak laser pulses with decoys' },
      { value: 'single', label: 'Ideal single photons' }] },
    { key: 'km', label: 'Fiber length (km)', initial: '20', hint: '0 to 200' },
    { key: 'mu', label: 'Pulse strength (mean photons per pulse)', initial: 'best', options: [
      { value: 'best', label: 'Best found on a grid' }, ...['0.5', '0.1', '0.01', '0.001'].map((value) => ({ value, label: value }))] },
  ],
  run: ({ source, km, mu }) => {
    const kind = source as Source, length = parseDecimal(km, 'Fiber length', 0, 200);
    const list = mu === 'best' ? STRENGTHS : [Number(mu)];
    const out = best(kind, length, list);
    // With no key at any strength, "best" has nothing to choose: show the decoy paper's strength.
    const shown = out.key > 0 || mu !== 'best' ? out : { ...link(kind, length, 0.48), mu: 0.48 };
    const far = longest(kind, list);
    return [
      { label: 'Fiber loss', value: Number((OLD.lossPerKm * length).toPrecision(3)) + ' dB' },
      { label: 'Pulse strength used', value: kind === 'single' ? 'one photon in every pulse' : Number(shown.mu.toPrecision(3)) + ' photons on average' + (mu === 'best' && out.key === 0 ? ' (no strength tried gives a key)' : '') },
      { label: 'Chance of a click, per pulse sent', value: tiny(shown.clicks) },
      { label: 'Clicks with a wrong bit', value: percent(shown.error) },
      { label: 'Share of clicks the spy may know everything about', value: percent(shown.open) },
      { label: 'Key bits per pulse sent', value: out.key > 0 ? tiny(out.key) : 'none promised' },
      { label: 'Longest fiber with a key, using one older experiment’s numbers', value: far > 0 ? far + ' km' : 'none' },
    ];
  },
};

// The answer is computed from the two longest distances.
const ratio = longest('decoy') / longest('plain');
const answers = ['About the same distance', 'About one and a half times as far', 'More than three times as far'];
export const guess = makeGuess({
  question: 'Weak laser pulses, with the numbers of one older experiment. If decoy pulses are added, how much farther can the two sides still get a key?',
  choices: answers,
  answer: ratio > 3 ? 2 : ratio > 1.25 ? 1 : 0,
  why: `With the best pulse strength, the formulas give a key up to ${longest('plain')} km without decoys and ${longest('decoy')} km with them. Change “Source” in the lab to see both.`,
});
