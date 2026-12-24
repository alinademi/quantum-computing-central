// One photon in two modes: the code says what the two modes are. A turn mixes the two polarizations and so
// acts only on the polarization code; a phase shifts one mode against the other in every code. Ideal values,
// no loss, nothing sampled.
import { makeGuess } from '../guess.ts';
import { ket0, ket1, plus, minus, apply1, probs, H, P, RY, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const CODES = ['polarization', 'time-bin', 'frequency-bin'] as const;
export const SENT = ['0', '1', 'plus', 'minus'] as const;
export const NOISE = ['none', 'turn45', 'turn90', 'phase90', 'phase180'] as const;
export type Code = (typeof CODES)[number];
export type Sent = (typeof SENT)[number];
export type Noise = (typeof NOISE)[number];

const STATES: Record<Sent, () => State> = { '0': ket0, '1': ket1, plus, minus };
const MODES: Record<Code, string> = {
  polarization: 'Horizontal and vertical polarization',
  'time-bin': 'Early and late arrival',
  'frequency-bin': 'Lower and higher frequency',
};

/** A polarization turn by angle a rotates the two amplitudes by a, which is RY(2a). */
export const turns = (code: Code, noise: Noise) => noise.startsWith('turn') && code === 'polarization';

export function arrive(code: Code, sent: Sent, noise: Noise): State {
  const state = STATES[sent]();
  if (noise.startsWith('phase')) return apply1(state, P(noise === 'phase90' ? Math.PI / 2 : Math.PI), 0);
  if (turns(code, noise)) return apply1(state, RY(noise === 'turn45' ? Math.PI / 2 : Math.PI), 0);
  return state;
}

/** Chance to get the sent bit when reading in the basis it was sent in. */
export function rightChance(code: Code, sent: Sent, noise: Noise): number {
  const state = arrive(code, sent, noise);
  const superposed = sent === 'plus' || sent === 'minus';
  return probs(superposed ? apply1(state, H, 0) : state)[sent === '1' || sent === 'minus' ? 1 : 0];
}

/** An early or late photon takes a short (0 steps) or long (1 step) path with equal chance: chance of each arrival slot, for an equal mix of early and late. */
export function slotChances(): [number, number, number] {
  const slots: [number, number, number] = [0, 0, 0];
  for (const sent of [0, 1]) for (const path of [0, 1]) slots[sent + path] += 0.25;
  return slots;
}

/** Share of photons whose arrival answers the question, with a passive interferometer for time-bin superpositions. */
export const usableShare = (code: Code, sent: Sent) => code === 'time-bin' && (sent === 'plus' || sent === 'minus') ? slotChances()[1] : 1;

const percent = (p: number) => String(Number((100 * p).toFixed(4))) + '%';
const option = <T extends string>(values: readonly T[], labels: Record<T, string>) => values.map((value) => ({ value, label: labels[value] }));

export const mathLab: MathLab = {
  controls: [
    { key: 'code', label: 'Code', initial: 'polarization', options: option(CODES, { polarization: 'Polarization', 'time-bin': 'Time-bin', 'frequency-bin': 'Frequency-bin' }) },
    { key: 'sent', label: 'State sent', initial: '0', options: option(SENT, { '0': '0', '1': '1', plus: '+ (0 plus 1)', minus: '− (0 minus 1)' }) },
    { key: 'noise', label: 'What happens on the way', initial: 'none', options: option(NOISE, { none: 'Nothing', turn45: 'Polarization turns by 45 degrees', turn90: 'Polarization turns by 90 degrees', phase90: 'Phase between the two modes shifts by 90 degrees', phase180: 'Phase between the two modes shifts by 180 degrees' }) },
  ],
  run: (values) => {
    const code = values.code as Code, sent = values.sent as Sent, noise = values.noise as Noise;
    if (!CODES.includes(code) || !SENT.includes(sent) || !NOISE.includes(noise)) throw new InputError('Choose from the menus.');
    const share = usableShare(code, sent);
    return [
      { label: 'What 0 and 1 are', value: MODES[code] },
      { label: 'Chance to read the bit that was sent', value: percent(rightChance(code, sent, noise)) },
      { label: 'Share of photons that give that reading', value: percent(share) + (share < 1 ? ': only the middle arrival slot, with a passive interferometer' : '') },
      { label: 'Does the change on the way act on this code?', value: noise.startsWith('turn') && !turns(code, noise) ? 'No: a polarization turn does not change the arrival time or the frequency' : noise === 'none' ? 'Nothing happens' : 'Yes' },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to four decimals.' },
    ];
  },
};

export const guess = makeGuess({
  question: 'A photon is sent with horizontal polarization, which means 0. The fiber turns its polarization by 45 degrees. You read it as horizontal or vertical. What is the chance to read 0?',
  choices: ['100%', '50%', '0%'],
  answer: [1, 0.5, 0].findIndex((p) => Math.abs(rightChance('polarization', '0', 'turn45') - p) < 1e-10),
  why: 'The turn makes it diagonal, an equal mix of horizontal and vertical. Choose that turn to see it.',
});
