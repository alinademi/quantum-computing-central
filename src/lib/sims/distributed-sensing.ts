// Sensors at n sites, m qubit probes at each, one run. The wanted number is the average of the n site
// phases. eta is the share of its phase contrast each probe keeps. Errors are at the best point of the
// fringe. Photon or probe loss, state preparation and an unknown starting phase are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export function variances(n: number, m: number, eta: number): { separate: number; perSite: number; across: number } {
  const count = (x: number) => Number.isInteger(x) && x >= 1;
  if (!count(n) || !count(m)) throw new InputError('Use whole numbers of sites and probes.');
  if (!(eta > 0 && eta <= 1)) throw new InputError('The share of contrast kept must be above 0 and at most 1.');
  return {
    separate: 1 / (n * m * eta ** 2), // n*m lone probes: averaging gives the 1/(n*m)
    perSite: 1 / (n * m ** 2 * eta ** (2 * m)), // one GHZ state at each site, then averaged
    across: 1 / ((n * m) ** 2 * eta ** (2 * n * m)), // one GHZ state over all sites
  };
}

const rad = (variance: number) => `${Number(Math.sqrt(variance).toPrecision(3)).toLocaleString('en-US')} rad`;
function compare(across: number, separate: number): string {
  const ratio = separate / across;
  const times = (x: number) => Number(x.toPrecision(2)).toLocaleString('en-US');
  if (ratio > 1.05) return `error variance ${times(ratio)} times smaller across sites`;
  if (ratio < 0.95) return `error variance ${times(1 / ratio)} times larger across sites`;
  return 'about the same';
}

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const SITES = ['2', '4', '10'], PROBES = ['1', '4'], KEPT = ['1', '0.95', '0.9', '0.7'];

export const mathLab: MathLab = {
  controls: [
    { key: 'sites', label: 'Sites', initial: '4', options: options(SITES) },
    { key: 'probes', label: 'Probes at each site', initial: '1', options: options(PROBES) },
    { key: 'eta', label: 'Share of phase contrast each probe keeps', initial: '1', options: options(KEPT) },
  ],
  run: ({ sites, probes, eta }) => {
    if (!SITES.includes(sites) || !PROBES.includes(probes) || !KEPT.includes(eta)) throw new InputError('Choose from the menus.');
    const n = Number(sites), m = Number(probes);
    const v = variances(n, m, Number(eta));
    return [
      { label: 'Probes in all, the same for every row below', value: String(n * m) },
      { label: 'Standard error, no entanglement', value: rad(v.separate) },
      { label: 'Standard error, entangled inside each site', value: rad(v.perSite) },
      { label: 'Standard error, entangled across all sites', value: rad(v.across) },
      { label: 'Across all sites against no entanglement', value: compare(v.across, v.separate) },
    ];
  },
};

const clean = variances(4, 1, 1);
const gain = Math.round(clean.separate / clean.across);

export const guess = makeGuess({
  question: 'Four sites with one qubit each, no noise. Entangling across the sites makes the error variance of the average how many times smaller?',
  choices: ['2 times', '4 times', '16 times'],
  answer: gain === 2 ? 0 : gain === 4 ? 1 : 2,
  why: 'Averaging four lone qubits gives a variance of 1/4. One entangled state over all four gives 1/16. Set 4 sites, 1 probe, share 1.',
});
