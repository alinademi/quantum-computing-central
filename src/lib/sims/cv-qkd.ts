// Key per pulse for Gaussian-modulated coherent states on a link that only loses light (GG02):
// homodyne detection, reverse reconciliation, collective attacks, very long key.
// All noise variances are in shot-noise units (vacuum = 1).
import { makeGuess } from '../guess.ts';
import { parseDecimal, type MathLab } from './math-lab.ts';

/** Share of light left after km of fiber at 0.2 dB per km. */
export const arriving = (km: number): number => 10 ** (-0.02 * km);
/** Entropy in bits of a Gaussian mode with mean thermal photon number n. */
const entropy = (n: number): number => (n > 0 ? (Math.log1p(n) + n * Math.log1p(1 / n)) / Math.LN2 : 0);

export function rates(km: number, va: number, beta: number) {
  const eta = arriving(km);
  const iAB = Math.log1p(eta * va) / (2 * Math.LN2);
  // The spy holds the lost share. Given Bob's value, the variances are (1+V)/(1+ηV) and 1+(1−η)V.
  const nu = Math.sqrt(((1 + va) / (1 + eta * va)) * (1 + (1 - eta) * va));
  const chi = entropy(((1 - eta) * va) / 2) - entropy((nu - 1) / 2);
  return { eta, iAB, chi, key: beta * iAB - chi, limit: -Math.log1p(-eta) / Math.LN2 };
}

const show = (x: number): string => {
  let s = x.toPrecision(3);
  if (Math.abs(x) < 1e-4 && x !== 0) {
    const [digits, power] = x.toExponential(2).split('e');
    s = `${digits} × 10^${power}`;
  }
  return s.startsWith('-') ? '−' + s.slice(1) : s;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Fiber between Alice and Bob, km', initial: '100', hint: 'From 1 to 300, at 0.2 dB per km.' },
    { key: 'v', label: 'Signal strength V_A, in shot-noise units', initial: '4', hint: 'From 0.1 to 100. The spread of the values Alice picks.' },
    { key: 'beta', label: 'Error correction efficiency β, percent', initial: '95', hint: 'From 50 to 100. 100 is the ideal.' },
  ],
  run: ({ km, v, beta }) => {
    const r = rates(parseDecimal(km, 'Fiber length', 1, 300), parseDecimal(v, 'Signal strength', 0.1, 100), parseDecimal(beta, 'Efficiency', 50, 100) / 100);
    return [
      { label: 'Share of light that arrives', value: show(r.eta) },
      { label: 'Information Alice and Bob share, bit per pulse', value: show(r.iAB) },
      { label: 'Most the spy can know about Bob’s values, bit per pulse', value: show(r.chi) },
      { label: 'Secret key', value: r.key > 0 ? `${show(r.key)} bit per pulse` : `no key: the formula gives ${show(r.key)}` },
      { label: 'Limit for any protocol on this link', value: `${show(r.limit)} bit per pulse` },
    ];
  },
};

const good = rates(100, 4, 0.95).key, weak = rates(100, 4, 0.8).key;
export const guess = makeGuess({
  question: 'The fiber is 100 km long, so 1% of the light arrives, and the signal strength stays at 4. What does the loss-only formula give with error correction that is 95% efficient, and with 80%?',
  choices: ['A key with both', 'A key at 95% only', 'No key with either'],
  answer: good > 0 ? (weak > 0 ? 0 : 1) : 2,
  why: `At 95% it gives ${show(good)} bit per pulse. At 80% it gives ${show(weak)}, which means no key. The signal strength is fixed here; another strength can change the result.`,
});
