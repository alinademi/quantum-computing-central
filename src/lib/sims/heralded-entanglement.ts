// Two distant memories and a station halfway along the fiber. eta is the chance that a photon sent by one
// node is detected at the station. Ideal physics apart from loss: identical photons, a known optical phase,
// detectors that click without counting, no dark counts, no memory decay.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const SPEED = 2e8; // light in fiber, m/s
const LOSS = 0.2; // dB per km
const chance = (x: number) => {
  if (!(x > 0 && x <= 1)) throw new InputError('A chance must be above 0 and at most 1.');
  return x;
};

/** km is the fiber between the two nodes; each photon crosses half of it. */
export function armEfficiency(km: number, device: number): number {
  if (!(Number.isFinite(km) && km >= 0)) throw new InputError('Fiber length cannot be negative.');
  return chance(device) * 10 ** (-(LOSS * km) / 2 / 10);
}

/** Both nodes send a photon. Linear optics can tell the pair apart in half of the cases where both arrive. */
export const twoPhoton = (etaA: number, etaB: number): number => (chance(etaA) * chance(etaB)) / 2;

/** Each node sends a photon with chance a, and one click heralds. Both nodes have the same a and eta.
 *  p counts clicks in either of the two detectors; fidelity is that of the heralded pair. */
export function onePhoton(a: number, eta: number): { p: number; fidelity: number } {
  const x = chance(a) * chance(eta);
  return { p: x * (2 - x), fidelity: (2 * (1 - a)) / (2 - x) };
}

/** Each try waits for the answer: light to the station and the answer back take km of fiber in all. */
export function triesPerSecond(km: number): number {
  if (!(Number.isFinite(km) && km > 0)) throw new InputError('Fiber length must be above zero.');
  return SPEED / (km * 1000);
}

const show = (n: number): string => {
  if (n >= 100) return Number(n.toPrecision(3)).toLocaleString('en-US');
  if (n >= 0.001 || n === 0) return String(Number(n.toPrecision(3)));
  const [digits, power] = n.toExponential(2).split('e');
  return `${digits} × 10^${power}`;
};

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const SCHEMES = ['two', 'one'], LENGTHS = ['1', '10', '25', '50', '110'], DEVICES = ['0.01', '0.1', '0.5'], BRIGHT = ['0.05', '0.1', '0.3'];

export const mathLab: MathLab = {
  controls: [
    { key: 'scheme', label: 'Scheme', initial: 'two', options: [{ value: 'two', label: 'Two photons: each node sends one, two clicks herald' }, { value: 'one', label: 'One photon: each node may send one, one click heralds' }] },
    { key: 'km', label: 'Fiber between the two nodes, km', initial: '10', options: options(LENGTHS) },
    { key: 'device', label: 'Chance a sent photon is caught and detected, fiber loss aside', initial: '0.1', options: options(DEVICES) },
    { key: 'a', label: 'One-photon scheme only: chance each node sends a photon', initial: '0.1', options: options(BRIGHT) },
  ],
  run: ({ scheme, km, device, a }) => {
    if (!SCHEMES.includes(scheme) || !LENGTHS.includes(km) || !DEVICES.includes(device) || !BRIGHT.includes(a))
      throw new InputError('Choose from the menus.');
    const eta = armEfficiency(Number(km), Number(device));
    const { p, fidelity } = scheme === 'one' ? onePhoton(Number(a), eta) : { p: twoPhoton(eta, eta), fidelity: 1 };
    const tries = triesPerSecond(Number(km));
    return [
      { label: 'Chance one sent photon is detected at the station', value: show(eta) },
      { label: 'Chance a try is heralded', value: show(p) },
      { label: 'Fidelity of a heralded pair', value: scheme === 'one' ? show(fidelity) : '1 (ideal)' },
      { label: 'Tries per second, at most', value: show(tries) },
      { label: 'Heralded pairs per second, at most', value: show(p * tries) },
    ];
  },
};

const fall = {
  two: twoPhoton(0.01, 0.01) / twoPhoton(0.001, 0.001),
  one: onePhoton(0.1, 0.01).p / onePhoton(0.1, 0.001).p,
};
const tens = (x: number) => Math.round(Math.log10(x)); // 1 for about 10 times, 2 for about 100

export const guess = makeGuess({
  question: 'More fiber is added, so each photon now reaches the station 10 times less often. How much does the chance of a herald drop?',
  choices: ['10 times in both schemes', '100 times with two photons, about 10 times with one', '100 times in both schemes'],
  answer: tens(fall.two) === 2 ? (tens(fall.one) === 1 ? 1 : 2) : 0,
  why: 'The two-photon scheme needs both photons to arrive, the one-photon scheme needs one. In the lab, go from 10 km to 110 km in each scheme.',
});
