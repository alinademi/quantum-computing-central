// Loss in optical fiber: the share of photons that arrives, and the most secret bits
// per use that two ends can get from such a link with no station in between.
// Ideal formulas only: no detectors, noise or splices.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

export const LOSSES = [
  { value: '0.2', label: '0.2 dB/km: usual telecom fiber, 1550 nm' },
  { value: '0.35', label: '0.35 dB/km: usual telecom fiber, 1310 nm' },
  { value: '2', label: '2 dB/km: light of 800 nm' },
  { value: '0.091', label: '0.091 dB/km: a hollow-core fiber, measured over 15 km' },
];
const MEASURED_KM = 15; // length behind the 0.091 figure
export const PHOTONS_PER_SECOND = 1e9;
const YEAR = 365.25 * 86400;

export const lossDb = (km: number, perKm: number): number => km * perKm;
/** Share of photons that arrive: every 10 dB leaves one tenth. */
export const share = (km: number, perKm: number): number => 10 ** (-lossDb(km, perKm) / 10);
/** Pirandola and others: at most -log2(1 - eta) secret bits per use of a pure-loss link. */
export const bound = (eta: number): number => -Math.log1p(-eta) / Math.LN2;

export function show(x: number): string {
  if (x === 0) return '0';
  if (x >= 0.001 && x < 1e6) return Number(x.toPrecision(3)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  const [m, e] = x.toExponential(2).split('e');
  return `${Number(m)} × 10^${Number(e)}`.replace('^-', '^−');
}

export function wait(seconds: number): string {
  if (seconds < 120) return `${show(seconds)} seconds`;
  if (seconds < 7200) return `${show(seconds / 60)} minutes`;
  if (seconds < 2 * 86400) return `${show(seconds / 3600)} hours`;
  if (seconds < 2 * YEAR) return `${show(seconds / 86400)} days`;
  return `${show(seconds / YEAR)} years`;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'km', label: 'Length of the fiber in km (1 to 1002)', initial: '50' },
    { key: 'perKm', label: 'Loss of the fiber', initial: '0.2', options: LOSSES },
  ],
  run: ({ km, perKm }) => {
    if (!LOSSES.some((l) => l.value === perKm)) throw new InputError('Choose a listed loss.');
    const length = parseBoundedDecimal(km, 'Length in km', 1, 1002, 8);
    const loss = Number(perKm), eta = share(length, loss);
    const rows = [
      { label: 'Total loss', value: `${show(lossDb(length, loss))} dB` },
      { label: 'Share of the photons that arrives', value: show(eta) },
      { label: 'Photons sent for each one that arrives, on average', value: show(1 / eta) },
      { label: 'Time between arrivals at 1 billion photons a second, on average', value: wait(1 / (eta * PHOTONS_PER_SECOND)) },
      { label: 'Most secret bits per use with no station in between', value: show(bound(eta)) },
    ];
    if (perKm === '0.091' && length > MEASURED_KM)
      rows.push({ label: 'Careful', value: `This loss was measured over ${MEASURED_KM} km. For a longer fiber the numbers only suppose it stays the same.` });
    return rows;
  },
};

const choices = ['About 1 in 20', 'About 1 in 100', 'About 1 in 1000'] as const;
const at100 = 1 / share(100, 0.2);
export const guess = makeGuess({
  question: 'Through 50 km of usual fiber, about 1 photon in 10 arrives. What arrives through 100 km?',
  choices,
  answer: at100 < 50 ? 0 : at100 < 500 ? 1 : 2,
  why: 'Each 50 km lets 1 in 10 through, so two such pieces let 1 in 100 through. Set the length to 100 and see.',
});
