// Two clocks at rest near the ground, one higher than the other by h. To first order in the weak field of the Earth
// the higher one ticks faster by the difference in gravity potential over c², about g·h/c² for small h.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export const C = 299792458; // m/s, exact
export const G = 9.80665; // m/s², standard gravity
const YEAR = 365.25 * 86400; // s

/** Fractional rate difference for a height difference in metres. */
export const shift = (metres: number, g = G) => (g * metres) / C ** 2;
/** The height at which the shift equals a given fractional uncertainty. */
export const smallestHeight = (uncertainty: number, g = G) => (uncertainty * C ** 2) / g;

const raised = (n: number) => [...String(n)].map((ch) => (ch === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(ch)])).join('');
function power(x: number): string {
  const [mantissa, exponent] = x.toExponential(2).split('e');
  return mantissa + ' × 10' + raised(Number(exponent));
}
const two = (x: number) => String(Number(x.toPrecision(2)));

function duration(seconds: number): string {
  if (!seconds) return 'nothing';
  const [size, unit] = ([[1e-6, 'µs'], [1e-9, 'ns'], [1e-12, 'ps'], [1e-15, 'fs']] as const).find(([s]) => seconds >= s) ?? [1e-15, 'fs'];
  return 'about ' + two(seconds / size) + ' ' + unit;
}
const length = (metres: number) =>
  metres < 0.01 ? two(metres * 1000) + ' mm' : metres < 1 ? two(metres * 100) + ' cm' : two(metres) + ' m';

export const mathLab: MathLab = {
  controls: [
    { key: 'height', label: 'Height difference in centimetres', initial: '1', hint: '0 to 100000 (1 km), at most one decimal.' },
    { key: 'uncertainty', label: 'Uncertainty of the comparison of the two clocks', initial: '18', hint: 'Settings to try, not a list of what exists.', options: [
      { value: '16', label: '1 part in 10¹⁶ (about the level of the best cesium clocks)' },
      { value: '18', label: '1 part in 10¹⁸' },
      { value: '19', label: '1 part in 10¹⁹' }] },
  ],
  run: ({ height, uncertainty }) => {
    const text = numericInput(height), cm = Number(text);
    if (!/^\d{1,6}(\.\d)?$/.test(text) || cm > 100000)
      throw new InputError('Height difference: enter centimetres from 0 to 100000, with at most one decimal.');
    const u = Number('1e-' + uncertainty), s = shift(cm / 100);
    return [
      { label: 'Fractional rate difference', value: s ? 'g × h / c² = ' + power(s) : '0' },
      { label: 'Which clock ticks faster', value: s ? 'The higher one.' : 'Neither: they are at the same height.' },
      { label: 'Time the higher clock gains in a year', value: duration(s * YEAR) },
      { label: 'Height where the shift equals the uncertainty', value: 'about ' + length(smallestHeight(u)) + '. A rule of thumb, not a detection limit.' },
      { label: 'Is your height above that?', value: s > u ? 'Yes: the shift is larger than the uncertainty.' : 'No: the shift is not larger than the uncertainty.' },
    ];
  },
};

// The Guess: the sign and the size of the shift for 1 cm.
const oneCm = shift(0.01);
export const guess = makeGuess({
  question: 'Two identical clocks. One is 1 cm higher. Compared through a link, the higher one runs how?',
  choices: ['Faster, by about 1 part in 10' + raised(-Math.round(Math.log10(oneCm))), 'Slower, by about 1 part in 10¹⁸', 'At the same rate: 1 cm changes nothing'],
  answer: oneCm > 0 ? 0 : oneCm < 0 ? 1 : 2,
  why: 'A clock higher up ticks a little faster: ' + power(oneCm) + ' for 1 cm. Set the height to 1 in the lab.',
});
