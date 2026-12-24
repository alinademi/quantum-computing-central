// A faint absorbing patch read with twin beams: how noisy the counts are, compared with laser light.
// Per mean photon counted in the reference beam. Twin pairs arrive at random (Poisson), and each photon is
// counted with chance eta, all losses after the object. No camera noise, extra source noise or picture.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Method = 'plain' | 'weighted';
export type Reference = 'same' | 'split' | 'perfect';

/** Noise variance of the absorption reading. Plain: object count taken from reference count. */
export function variance(eta: number, alpha: number, method: Method): number {
  return method === 'plain' ? alpha + 2 * (1 - eta) * (1 - alpha) : (1 - alpha) - (1 - alpha) ** 2 * eta ** 2;
}

/** Signal to noise of the twin beams divided by that of a laser-light reference, same light on the object. */
export function ratio(eta: number, alpha: number, method: Method, against: Reference): number {
  const reference = { same: 1 - alpha, split: 2 - alpha, perfect: eta * (1 - alpha) }[against];
  return Math.sqrt(reference / variance(eta, alpha, method));
}

const EFFICIENCIES = ['40', '50', '60', '70', '80', '90', '95', '100'];
const ABSORPTIONS = ['1', '5', '20', '50'];
const show = (x: number): string => `${x.toFixed(2)} times: ${x > 1.005 ? 'clearer' : x < 0.995 ? 'less clear' : 'about the same'}`;
const percent = (value: string) => ({ value, label: `${value}%` });

export const mathLab: MathLab = {
  controls: [
    { key: 'efficiency', label: 'Photons each detector counts', initial: '70', options: EFFICIENCIES.map(percent) },
    { key: 'absorption', label: 'Light the object absorbs', initial: '5', options: ABSORPTIONS.map(percent) },
    { key: 'method', label: 'How the reference is used', initial: 'plain', options: [{ value: 'plain', label: 'Subtract all of it' }, { value: 'weighted', label: 'Subtract the best fraction' }] },
  ],
  run: ({ efficiency, absorption, method }) => {
    if (!EFFICIENCIES.includes(efficiency) || !ABSORPTIONS.includes(absorption) || (method !== 'plain' && method !== 'weighted')) throw new InputError('Choose from the menus.');
    const eta = Number(efficiency) / 100, alpha = Number(absorption) / 100;
    return [
      { label: 'Against one laser beam, same detector', value: show(ratio(eta, alpha, method, 'same')) },
      { label: 'Against a split laser beam, same detector', value: show(ratio(eta, alpha, method, 'split')) },
      { label: 'Against one laser beam, perfect detector', value: show(ratio(eta, alpha, method, 'perfect')) },
    ];
  },
};

const faint = ratio(0.4, 0.01, 'plain', 'same');

export const guess = makeGuess({
  question: 'Each detector counts 40% of the photons. You subtract the whole reference count. For a faint object, how clear is the reading compared with one laser beam on the same detector?',
  choices: ['Clearer', 'About the same', 'Less clear'],
  answer: faint > 1.005 ? 0 : faint < 0.995 ? 2 : 1,
  why: 'Set the detectors to 40% and the object to 1%: the ratio is 0.91. Too many photons lose their partner, so subtracting adds more noise than it removes.',
});
