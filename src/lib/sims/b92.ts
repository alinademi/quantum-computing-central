// B92: Alice sends one of two states whose overlap is c = cos θ, one for bit 0 and one for bit 1.
// Bob tests, half the time each, the state at right angles to one of them, and keeps a signal only on a click.
// Two spies, both with a lossless line of their own and ideal devices, one signal at a time. Exact chances.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const ANGLES = [30, 45, 60, 75];
export const LINES = [1, 0.5, 0.29, 0.2, 0.1];
export type Spy = 'none' | 'guess' | 'sure';

export const overlap = (degrees: number): number => Math.cos((degrees * Math.PI) / 180);
/** Share of the arriving signals Bob keeps with his two tests; the same for either bit. */
export const keptSimple = (degrees: number): number => (1 - overlap(degrees) ** 2) / 2;

/** The line transmission at or below which the spy who passes on only sure signals gets every kept bit. */
export function fullFrom(degrees: number): { line: number; loss: number } {
  const line = 1 - overlap(degrees);
  return { line, loss: -10 * Math.log10(line) };
}

/** What happens when a share `line` of the signals reaches Bob on the honest line, and what the spy gets. */
export function attack(degrees: number, spy: Spy, line: number) {
  if (!(line > 0 && line <= 1)) throw new RangeError('The line must pass more than none and at most all of the signals.');
  const c = overlap(degrees);
  const same = { arrive: line, kept: line * keptSimple(degrees) };
  if (spy === 'none') return { ...same, error: 0, known: 0, guess: 0.5 };
  if (spy === 'guess') {
    // She measures halfway between the states, resends the likelier one and drops signals at random to match the line.
    const error = (1 - Math.sqrt(1 - c * c)) / 2;
    return { ...same, error, known: 0, guess: 1 - error };
  }
  if (spy !== 'sure') throw new RangeError('Unknown spy.');
  // She measures a share g of the signals and passes on the true state only when she is sure (chance 1 − c);
  // the rest go through untouched. 1 − g·c arrive, and she drops more if that is still above the honest line.
  const g = Math.min(1, (1 - line) / c);
  const known = (g * (1 - c)) / (g * (1 - c) + (1 - g)); // exactly 1 when g is 1
  return { ...same, error: 0, known, guess: (1 + known) / 2 };
}

const percent = (x: number) => (x > 0.999 && x < 1 ? 'over 99.9%' : Number((100 * x).toPrecision(3)) + '%');

export const mathLab: MathLab = {
  controls: [
    { key: 'angle', label: 'Angle between Alice’s two state vectors', initial: '45',
      options: ANGLES.map((a) => ({ value: String(a), label: a === 45 ? '45°, as for |0⟩ and |+⟩' : `${a}°` })) },
    { key: 'spy', label: 'The spy', initial: 'sure', options: [
      { value: 'none', label: 'No spy' }, { value: 'guess', label: 'Guesses every signal and sends her guess' },
      { value: 'sure', label: 'Sends on only what she is sure of' }] },
    { key: 'line', label: 'Signals that reach Bob on the honest line', initial: '0.5', options: LINES.map((l) => ({ value: String(l), label: percent(l) })) },
  ],
  run: ({ angle, spy, line }) => {
    const degrees = Number(angle), t = Number(line);
    if (!ANGLES.includes(degrees) || !LINES.includes(t) || !['none', 'guess', 'sure'].includes(spy)) throw new InputError('Choose listed settings.');
    const result = attack(degrees, spy as Spy, t), full = fullFrom(degrees);
    return [
      { label: 'Overlap c of the two states', value: overlap(degrees).toFixed(3) },
      { label: 'Signals that reach Bob, per signal sent', value: percent(result.arrive) },
      { label: 'Bob keeps, per signal that arrives', value: percent(result.kept / result.arrive) },
      { label: 'Kept bits per signal sent', value: percent(result.kept) },
      { label: 'Error rate in the kept bits', value: percent(result.error) },
      { label: 'Share of Bob’s kept bits she knows for sure', value: percent(result.known) },
      { label: 'Her chance to guess a kept bit right', value: percent(result.guess) },
      { label: 'Loss at which sending only sure signals gives her every bit', value: `${full.loss.toFixed(2)} dB or more (${percent(full.line)} or less arrives). With less loss, but some, she still learns some bits.` },
      { label: 'Kept by a best never-wrong measurement, per arriving signal', value: percent(1 - overlap(degrees)) },
      { label: 'Precision', value: 'Ideal chances, one photon per signal, no shots. Rounded to three digits.' },
    ];
  },
};

const choices = ['Yes, every one', 'No, she must cause some errors', 'No, states that are not at right angles can never be told for sure'] as const;
const low = attack(45, 'sure', 0.2);
export const guess = makeGuess({
  question: 'Alice uses |0⟩ and |+⟩, and only 20 of every 100 signals reach Bob. Can a spy learn every kept bit, with no errors and no fewer kept bits?',
  choices,
  answer: low.known === 1 && low.error === 0 ? 0 : low.error > 0 ? 1 : 2,
  why: 'She can be sure about 29% of signals, send only those on a perfect line, and Bob still gets the 20% he expects. The lab shows it with 20% arriving.',
});
