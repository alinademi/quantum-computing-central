// Fluxonium as a static circuit: H = 4 E_C n^2 + E_L phi^2 / 2 - E_J cos(phi - 2 pi flux), with the flux
// in flux quanta and energies over Planck's constant in GHz. phi runs over the whole line and is put on
// a grid, which makes H tridiagonal. No time, noise, loss, drive, readout or offset charge.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const DEVICES = [
  { id: 'somoroff', label: 'Device of 2021 (Somoroff and others)', ec: 1.08, el: 0.64, ej: 5.57 },
  { id: 'manucharyan', label: 'First device, 2009 (Manucharyan and others)', ec: 2.5, el: 0.52, ej: 9.0 },
];

const HALF_WIDTH = 10 * Math.PI, POINTS = 2001;
const STEP = (2 * HALF_WIDTH) / (POINTS - 1);

/** The three lowest levels in GHz. */
export function levels(ec: number, el: number, ej: number, flux: number): number[] {
  const hop = -4 * ec / STEP ** 2;
  const diagonal = Array.from({ length: POINTS }, (_, i) => {
    const phi = -HALF_WIDTH + i * STEP;
    return -2 * hop + (el * phi * phi) / 2 - ej * Math.cos(phi - 2 * Math.PI * flux);
  });
  // Sturm count: how many eigenvalues of the tridiagonal matrix lie below x.
  const below = (x: number) => {
    let count = 0, pivot = 1;
    for (let i = 0; i < POINTS; i++) {
      pivot = diagonal[i] - x - (i ? (hop * hop) / pivot : 0) || 1e-300;
      if (pivot < 0) count++;
    }
    return count;
  };
  return [0, 1, 2].map((k) => {
    let low = -ej - 1, high = 100;
    for (let i = 0; i < 50; i++) {
      const middle = (low + high) / 2;
      if (below(middle) > k) high = middle;
      else low = middle;
    }
    return low;
  });
}

const H = 6.62607015e-34, K = 1.380649e-23; // exact SI values

/** Share of time in the upper of two levels at rest, for a step in GHz and a temperature in kelvin. */
export const excitedShare = (ghz: number, kelvin: number) => 1 / (1 + Math.exp((H * ghz * 1e9) / (K * kelvin)));

const FLUXES = ['0', '0.25', '0.4', '0.45', '0.5'];
const signed = (x: number) => `${x < 0 ? '−' : '+'}${Math.abs(x).toFixed(2)}`;

function steps(device: string, flux: string): [number, number] {
  const d = DEVICES.find((x) => x.id === device);
  if (!d || !FLUXES.includes(flux)) throw new InputError('Choose from the menus.');
  const [a, b, c] = levels(d.ec, d.el, d.ej, Number(flux));
  return [b - a, c - b];
}

export const mathLab: MathLab = {
  controls: [
    { key: 'device', label: 'Circuit energies taken from', initial: 'somoroff', options: DEVICES.map((d) => ({ value: d.id, label: d.label })) },
    { key: 'flux', label: 'Magnetic flux through the loop, in flux quanta', initial: '0.5', options: FLUXES.map((value) => ({ value, label: value })) },
  ],
  run: ({ device, flux }) => {
    const [first, second] = steps(device, flux);
    return [
      { label: 'Step from level 0 to 1', value: `${first.toFixed(3)} GHz` },
      { label: 'Step from level 1 to 2', value: `${second.toFixed(2)} GHz` },
      { label: 'Anharmonicity (second step minus first)', value: `${signed(second - first)} GHz` },
      { label: 'Second step divided by first', value: (second / first).toFixed(1) },
      { label: 'Excited share if left alone at 25 mK', value: `${(100 * excitedShare(first, 0.025)).toFixed(1)}%` },
    ];
  },
};

const [first, second] = steps('somoroff', '0.5');
const TIMES = [1, 2, 30];
const nearest = TIMES.reduce((best, n) => (Math.abs(Math.log(second / first / n)) < Math.abs(Math.log(second / first / best)) ? n : best));

export const guess = makeGuess({
  question: 'This fluxonium has half a flux quantum through its loop. Compare the step from level 1 to 2 with the step from level 0 to 1. How much bigger is it?',
  choices: ['About the same', 'About 2 times', 'About 30 times'],
  answer: TIMES.indexOf(nearest),
  why: 'At half flux the two lowest levels form a close pair, far below the next one. The lab starts at this setting: read the first four rows.',
});
