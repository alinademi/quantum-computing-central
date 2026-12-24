// The vacuum plus weak decoy method: how two users bound what single photons did from the click rates of
// pulses of different strength. The link model and the bounds are those of Ma, Qi, Zhao and Lo
// (quant-ph/0503005v5, eqs. 7 to 11 and 33 to 37), with the numbers their Table 1 takes from one older
// experiment. The rate is Lo, Ma and Chen, eq. 11, for runs of unlimited length.
import { OLD, entropy, reachChance } from './qkd.ts';
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

export const SIGNAL = 0.48;
/** Poisson chances of 0, 1, 2 ... photons in a pulse of mean strength mu. */
export function photons(mu: number): number[] {
  const p = [Math.exp(-mu)];
  for (let n = 1; n < 40; n++) p.push((p[n - 1] * mu) / n);
  return p;
}

/** For each photon number, the chance that the photons themselves give a click. */
export type Channel = (n: number) => number;
export const honest = (km: number): Channel => (n) => -Math.expm1(n * Math.log1p(-reachChance(km)));

/**
 * The photon number splitting spy: from a pulse with two or more photons she keeps one and sends the rest to
 * Bob with no line loss. She forwards only as many as keep the signal clicks unchanged, and lets single
 * photons through only if those are too few. null if even everything is too little.
 */
export function splitter(km: number, mu = SIGNAL) {
  const p = photons(mu), own = OLD.efficiency;
  const want = p.reduce((s, q, n) => s + q * honest(km)(n), 0);
  const multi = p.reduce((s, q, n) => (n < 2 ? s : s + q * -Math.expm1((n - 1) * Math.log1p(-own))), 0);
  const forwarded = Math.min(1, want / multi), singles = want > multi ? (want - multi) / (p[1] * own) : 0;
  if (singles > 1) return null;
  const channel: Channel = (n) => (n === 0 ? 0 : n === 1 ? singles * own : forwarded * -Math.expm1((n - 1) * Math.log1p(-own)));
  return { forwarded, singles, channel };
}

/** What the users count for pulses of strength mu: the share that click, and the share that click wrong. */
export function seen(channel: Channel, mu: number) {
  const p = photons(mu);
  const light = p.reduce((s, q, n) => s + q * channel(n), 0);
  return {
    clicks: p.reduce((s, q, n) => s + q * (1 - (1 - OLD.background) * (1 - channel(n))), 0),
    wrong: OLD.background / 2 + OLD.wrong * light,
  };
}

/** The chance that a single photon pulse gives a click: known to the simulation, not to the users. */
export const trueSingles = (channel: Channel) => 1 - (1 - OLD.background) * (1 - channel(1));

/** The users' bounds from the signal strength mu, the weak strength nu, and pulses with no light. */
export function bounds(channel: Channel, mu: number, nu: number) {
  const signal = seen(channel, mu), weak = seen(channel, nu), y0 = OLD.background;
  const y1 = Math.max(0, (mu / (mu * nu - nu * nu)) *
    (weak.clicks * Math.exp(nu) - (signal.clicks * Math.exp(mu) * nu * nu) / (mu * mu) - ((mu * mu - nu * nu) / (mu * mu)) * y0));
  // With no bound on the single photons, nothing is known about their errors either.
  const e1 = y1 > 0 ? Math.min(0.5, (weak.wrong * Math.exp(nu) - y0 / 2) / (y1 * nu)) : 0.5;
  const q1 = y1 * mu * Math.exp(-mu), error = signal.wrong / signal.clicks;
  const rate = 0.5 * (-OLD.correction * signal.clicks * entropy(error) + q1 * (1 - (e1 >= 0.5 ? 1 : entropy(e1))));
  return { signal, weak, error, y1, e1, rate, key: Math.max(0, rate) };
}

const tiny = (x: number) => (x === 0 ? '0' : x >= 0.001 ? String(Number(x.toPrecision(3))) : x.toExponential(2).replace('e-', ' × 10^−'));
const percent = (x: number) => Number((100 * x).toPrecision(3)) + '%';
const options = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber length (km)', initial: '50', hint: '0 to 200' },
    { key: 'spy', label: 'On the line', initial: 'none', options: options([['none', 'Only the fiber'], ['split', 'A spy who splits off photons']]) },
    { key: 'nu', label: 'Strength of the weak pulses (photons on average)', initial: '0.05', options: options([['0.05', '0.05'], ['0.1', '0.1'], ['0.2', '0.2']]) },
  ],
  run: ({ km, spy, nu }) => {
    const length = parseDecimal(km, 'Fiber length', 0, 200), split = spy === 'split' ? splitter(length) : undefined;
    if (split === null) {
      return [{ label: 'The spy', value: 'cannot keep the signal clicks the same on so short a fiber: she is found out at once' }];
    }
    const channel = split ? split.channel : honest(length), r = bounds(channel, SIGNAL, Number(nu));
    return [
      { label: 'Signal pulses (0.48 photons) that click', value: tiny(r.signal.clicks) },
      { label: 'Wrong bits among them', value: percent(r.error) },
      { label: 'Weak pulses that click', value: tiny(r.weak.clicks) },
      { label: 'Single photon pulses that click: at least, as the users work out', value: tiny(r.y1) },
      { label: 'Single photon pulses that click: true value, hidden from the users', value: tiny(trueSingles(channel)) },
      { label: 'Wrong bits from single photons: at most', value: r.y1 > 0 ? percent(r.e1) : 'no limit' },
      { label: 'Key bits per signal pulse', value: r.key > 0 ? tiny(r.key) : 'none promised' },
      { label: 'Single photons the spy lets through', value: split ? percent(split.singles) : 'there is no spy' },
    ];
  },
};

const quiet = seen(honest(50), 0.05).clicks, spied = seen(splitter(50)!.channel, 0.05).clicks;
const choices = ['They stay the same', 'They fall to about an eighth', 'They go up'] as const;
export const guess = makeGuess({
  question: 'At 50 km a spy splits off photons, and arranges that the strong signal pulses click exactly as often as before. What happens to the clicks of the weak pulses?',
  choices,
  answer: spied > 1.05 * quiet ? 2 : spied < 0.5 * quiet ? 1 : 0,
  why: 'Weak pulses rarely hold two photons, and those are all she passes on. Switch the spy on in the lab and compare the weak pulses.',
});
