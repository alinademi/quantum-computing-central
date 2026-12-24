// Three light pulses at times 0, T and 2T. With pulses much shorter than T, constant
// acceleration and no rotation, the size of the phase is k a T^2.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Two opposite beams on rubidium's 780 nm line: the atom is kicked by two photons. */
export const K_EFF = (4 * Math.PI) / 780e-9;
const G = 9.81;
export const WAITS = [0.01, 0.05, 0.1, 0.2, 0.5];
const NOISES = [0.001, 0.01, 0.1];

/** Size of the phase in radians, for acceleration a in m/s^2 and wait T in seconds. */
export const phase = (T: number, a = G): number => K_EFF * a * T * T;
/** The acceleration whose phase is as large as the phase noise. */
export const smallestChange = (noise: number, T: number): number => noise / (K_EFF * T * T);
/** Drop from rest during 2T, without air. */
export const fallDistance = (T: number): number => (G * (2 * T) ** 2) / 2;

const whole = (x: number) => Number(x.toPrecision(3)).toLocaleString('en-US');
const power = (x: number) => {
  const [mantissa, exponent] = x.toExponential(2).split('e');
  const up = [...String(Number(exponent))].map((c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)])).join('');
  return mantissa + ' × 10' + up;
};
const length = (m: number) => (m < 1 ? Number((m * 100).toPrecision(3)) + ' cm' : Number(m.toPrecision(3)) + ' m');

export const mathLab: MathLab = {
  controls: [
    { key: 'wait', label: 'Wait T between pulses', initial: '0.1', options: WAITS.map((T) => ({ value: String(T), label: T + ' s' })) },
    { key: 'noise', label: 'Phase noise of one shot', initial: '0.01', options: NOISES.map((n) => ({ value: String(n), label: n * 1000 + ' mrad' })) },
  ],
  run: ({ wait, noise }) => {
    const T = WAITS.find((x) => String(x) === wait);
    const n = NOISES.find((x) => String(x) === noise);
    if (T === undefined || n === undefined) throw new InputError('Choose one of the listed settings.');
    const size = phase(T), change = smallestChange(n, T);
    return [
      { label: 'Size of the phase from gravity, k g T²', value: whole(size) + ' radians' },
      { label: 'That is this many full turns', value: 'about ' + whole(size / (2 * Math.PI)) },
      { label: 'Change in g, noise ÷ (k T²), one shot, full contrast', value: power(change) + ' m/s²' },
      { label: 'The same as a share of g', value: power(change / G) },
      { label: 'An atom dropped from rest falls this far in 2T', value: length(fallDistance(T)) },
      { label: 'What this leaves out', value: 'Lost contrast, laser errors, rotation, real vibration, the dead time between shots and pulses that take time. Only the size of the phase is shown: its sign depends on which way the axis and the kick point.' },
    ];
  },
};

const ratio = Math.round(phase(0.2) / phase(0.1)), times = [2, 4, 8];
export const guess = makeGuess({
  question: 'You double the wait T between the light pulses. How many times larger is the phase from gravity?',
  choices: times.map((n) => n + ' times'),
  answer: times.indexOf(ratio),
  why: 'The phase is k g T², so it grows with the square of the wait. Set the wait to 0.1 s and then to 0.2 s.',
});
