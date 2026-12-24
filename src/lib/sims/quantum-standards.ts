// Converts a number stated on the 1990 volt or ohm into today's SI units. Same voltage
// or resistance, different number. h and e are exact in the SI since 20 May 2019.
import { makeGuess } from '../guess.ts';
import { InputError, parseBoundedDecimal, type MathLab } from './math-lab.ts';

const H = 6.62607015e-34, E = 1.602176634e-19;
/** Hz per volt and ohms. Exact numbers, resting on K_J = 2e/h and R_K = h/e^2. */
export const K_J = (2 * E) / H;
export const R_K = H / (E * E);
const K_J_1990 = 483597.9e9, R_K_1990 = 25812.807;

type Quantity = 'volt' | 'ohm';
const FACTOR: Record<Quantity, number> = { volt: K_J_1990 / K_J, ohm: R_K / R_K_1990 };
export const today = (quantity: Quantity, value1990: number): number => value1990 * FACTOR[quantity];

const UNITS: Record<Quantity, { symbol: string; step: string; page: number }> = {
  volt: { symbol: 'V', step: '106.665 × 10⁻⁹', page: 2 },
  ohm: { symbol: 'Ω', step: '17.793 × 10⁻⁹', page: 3 },
};

export const mathLab: MathLab = {
  controls: [
    { key: 'quantity', label: 'Quantity', initial: 'volt', options: [{ value: 'volt', label: 'Voltage' }, { value: 'ohm', label: 'Resistance' }] },
    { key: 'value', label: 'Number stated on the 1990 value', initial: '10', hint: 'From 0 to 100000, in volts or ohms.' },
  ],
  run: ({ quantity, value }) => {
    if (quantity !== 'volt' && quantity !== 'ohm') throw new InputError('Choose voltage or resistance.');
    const old = parseBoundedDecimal(value, 'Number', 0, 100000, 16);
    const unit = UNITS[quantity];
    const change = old * (FACTOR[quantity] - 1) * 1e6;
    return [
      { label: 'Stated on the 1990 value', value: old + ' ' + unit.symbol },
      { label: 'Same ' + (quantity === 'volt' ? 'voltage' : 'resistance') + ' in today’s SI', value: today(quantity, old).toFixed(9) + ' ' + unit.symbol },
      { label: 'Change in the number', value: '+' + change.toLocaleString('en-US', { maximumSignificantDigits: 4 }) + ' µ' + unit.symbol },
      { label: 'Why it goes up', value: 'The 1990 ' + quantity + ' was a little larger than the SI ' + quantity + ', so the same thing is slightly more SI ' + quantity + 's.' },
      { label: 'Step used, as a fraction', value: unit.step + ' (BIPM mise en pratique, PDF p. ' + unit.page + ')' },
      { label: 'What this leaves out', value: 'No experiment, no uncertainty and no real instrument. It only converts a number.' },
    ];
  },
};

const changeAtTen = today('volt', 10) - 10, scales = [1e-9, 1e-6, 1e-3];
export const guess = makeGuess({
  question: 'A voltage was stated as 10 V on the 1990 value. About how much does its number change in today’s SI?',
  choices: ['about 1 nanovolt', 'about 1 microvolt', 'about 1 millivolt'],
  answer: scales.findIndex((s) => Math.abs(Math.log10(changeAtTen / s)) < 1.5),
  why: 'The two volts differ by about 1 part in 10 million, and 10 V times that is about a microvolt. Set the lab to voltage and 10.',
});
