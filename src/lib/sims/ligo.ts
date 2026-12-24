// Quantum noise of an ideal, lossless interferometer with squeezed light sent in (Kimble and others).
// K says how strongly the light pushes the mirrors at one frequency: large at low frequencies, small at
// high ones. Loss, other noise, the true K of each frequency and the filter cavity are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Noise amplitude in units of the standard quantum limit, with db decibels of squeezing sent in. */
export function noise(K: number, db: number, turned: boolean): number {
  if (!(Number.isFinite(K) && K > 0 && Number.isFinite(db) && db >= 0)) throw new InputError('K must be above zero and the squeezing zero or more.');
  const quiet = 10 ** (-db / 10); // factor on the noise power of the quiet quadrature
  return Math.sqrt(turned ? (quiet * (1 / K + K)) / 2 : (quiet / K + K / quiet) / 2);
}

const show = (n: number) => String(Number(n.toFixed(2)));
const KS = ['0.1', '1', '10'], DBS = ['0', '6', '10'], ANGLES = ['fixed', 'turned'];
const options = (values: string[], label: (v: string) => string) => values.map((value) => ({ value, label: label(value) }));

export const mathLab: MathLab = {
  controls: [
    { key: 'K', label: 'Frequency', initial: '0.1', options: options(KS, (v) => ({ '0.1': 'High: little mirror push (K = 0.1)', '1': 'Middle (K = 1)', '10': 'Low: strong mirror push (K = 10)' })[v]!) },
    { key: 'db', label: 'Squeezing sent in, decibels', initial: '6', options: options(DBS, (v) => v) },
    { key: 'angle', label: 'Squeeze angle', initial: 'fixed', options: options(ANGLES, (v) => (v === 'fixed' ? 'The same at all frequencies' : 'Turned to suit the frequency')) },
  ],
  run: ({ K, db, angle }) => {
    if (!KS.includes(K) || !DBS.includes(db) || !ANGLES.includes(angle)) throw new InputError('Choose from the menus.');
    const before = noise(Number(K), 0, false), after = noise(Number(K), Number(db), angle === 'turned');
    const ratio = after / before;
    return [
      { label: 'Quantum noise without squeezing, as a multiple of the standard quantum limit', value: show(before) },
      { label: 'Quantum noise with this squeezing, same unit', value: show(after) },
      { label: 'Effect of the squeezing', value: Math.abs(ratio - 1) < 1e-9 ? 'No change' : `${show(ratio)} times as large: ${ratio < 1 ? 'quieter' : 'louder'}` },
    ];
  },
};

const ratio = noise(10, 6, false) / noise(10, 0, false);

export const guess = makeGuess({
  question: 'In an ideal detector, take a low frequency where the light’s push on the mirrors dominates (K = 10). You send in 6 dB of squeezing with the angle that suits high frequencies. What happens to the quantum noise?',
  choices: ['It about halves', 'It stays about the same', 'It about doubles'],
  answer: ratio < 0.75 ? 0 : ratio < 1.5 ? 1 : 2,
  why: 'That angle quiets the graininess of the light by making the push on the mirrors rougher. Set the lab to low frequency to compare the two angles.',
});
