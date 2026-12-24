// What an error in an energy does to an Arrhenius rate and to a voltage. CODATA 2022 constants.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const NA = 6.02214076e23, K = 1.380649e-23, E = 1.602176634e-19, HARTREE = 4.3597447222060e-18, KCAL = 4184;

export function energyError(kcalPerMol: number, kelvin: number): { millihartree: number; rateFactor: number; millivolts: number } {
  if (!(kcalPerMol >= 0 && kelvin > 0)) throw new InputError('The error cannot be negative, and the temperature must be above zero.');
  const joules = (kcalPerMol * KCAL) / NA;
  return {
    millihartree: (joules / HARTREE) * 1000,
    rateFactor: Math.exp(joules / (K * kelvin)),
    millivolts: (joules / E) * 1000,
  };
}

const show = (x: number) => (x >= 1000 ? x.toExponential(1) : Number(x.toPrecision(2)).toLocaleString('en-US'));
const options = (values: string[], unit: string) => values.map((v) => ({ value: v, label: `${v} ${unit}` }));

export const mathLab: MathLab = {
  controls: [
    { key: 'e', label: 'Error in the energy', initial: '1', options: options(['0.1', '0.5', '1', '2', '5'], 'kcal/mol') },
    { key: 't', label: 'Temperature', initial: '298', options: options(['200', '298', '400', '700'], 'K') },
  ],
  run: (values) => {
    const r = energyError(Number(values.e), Number(values.t));
    return [
      { label: 'The same error in millihartree', value: show(r.millihartree) },
      { label: 'Predicted rate is off by a factor of', value: show(r.rateFactor) },
      { label: 'Voltage error, per electron moved', value: `${show(r.millivolts)} mV` },
    ];
  },
};

const room = energyError(1, 298).rateFactor;
export const guess = makeGuess({
  question: 'An energy hill is wrong by 1 kcal/mol at room temperature. The predicted reaction rate is off by about…',
  choices: ['1 percent', '5 times', '1,000 times'],
  answer: room > 2 && room < 10 ? 1 : 0,
  why: 'The rate depends on the energy through an exponential. At 298 K, 1 kcal/mol changes it about 5.4 times.',
});
