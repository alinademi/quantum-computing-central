// Abelian anyons: exchanging two of a kind multiplies the wave function by e^(iθ), so one walking
// counterclockwise around n of its kind picks up e^(2inθ). Only this statistics phase is modeled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Exchange angle θ in degrees. `third` is the quasiparticle of the ν = 1/3 quantum Hall state. */
const THETA: Record<string, number> = { boson: 0, fermion: 180, third: 60 };
const INSIDE = ['0', '1', '2', '3'];

/** Phase of the loop in degrees, and the chance at one output of an ideal two-path interferometer. */
export function loop(kind: string, inside: number) {
  const phase = (2 * THETA[kind] * inside) % 360;
  return { phase, output: (1 + Math.cos((phase * Math.PI) / 180)) / 2 };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'kind', label: 'Kind of particle', initial: 'third', options: [{ value: 'boson', label: 'Boson' }, { value: 'fermion', label: 'Fermion' }, { value: 'third', label: 'Anyon with exchange angle π/3' }] },
    { key: 'inside', label: 'How many of the same kind are inside the loop', initial: '1', options: INSIDE.map((value) => ({ value, label: value })) },
  ],
  run: ({ kind, inside }) => {
    if (!(kind in THETA)) throw new InputError('Kind: choose one of the listed particles.');
    if (!INSIDE.includes(inside)) throw new InputError('Inside: choose 0, 1, 2 or 3.');
    const { phase, output } = loop(kind, Number(inside));
    return [
      { label: 'Phase from the loop, counterclockwise', value: phase + '°' },
      { label: 'Chance at the first output of an ideal two-path interferometer', value: Math.round(100 * output) + '%' },
      { label: 'Shape of the loop', value: 'Does not change this statistics phase. Only the number inside does.' },
      { label: 'Precision', value: 'Ideal abelian model. Every other phase of the interferometer is set to zero.' },
    ];
  },
};

const choices = ['The same as with nothing inside', 'The other output, every time', 'Something in between'] as const;
const three = loop('third', 3).output;
export const guess = makeGuess({
  question: 'An anyon with exchange angle π/3 goes around three of its own kind. What does the interferometer show?',
  choices,
  answer: Math.abs(three - loop('third', 0).output) < 1e-9 ? 0 : three < 1e-9 ? 1 : 2,
  why: 'Each one inside adds 2 × 60 = 120°. Three add 360°, a full turn.',
});
