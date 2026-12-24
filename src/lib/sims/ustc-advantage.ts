// One mode of squeezed light that loses photons on the way. Quadrature variances are in units of the vacuum's.
// The light that arrives splits into a pure squeezed part and ordinary (classical) noise; we keep the smallest
// squeezed part, as Oh and coauthors do for many modes (arXiv 2306.03709). Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

/** Variances of the two quadratures after a share t of the light survives. */
export const variances = (r: number, t: number): [number, number] => [t * Math.exp(-2 * r) + 1 - t, t * Math.exp(2 * r) + 1 - t];
/** Squeezing of the smallest pure part: exp(−2s) equals the smaller variance. */
export const squeezingLeft = (r: number, t: number) => -Math.log(variances(r, t)[0]) / 2;
export const arriving = (r: number, t: number) => t * Math.sinh(r) ** 2;
export const squeezed = (r: number, t: number) => Math.sinh(squeezingLeft(r, t)) ** 2;
/** The most squeezed photons at this share, however large r is. */
export const cap = (t: number) => (t * t) / (4 * (1 - t));

const show = (v: number) => (Math.abs(v) < 1e-9 ? '0' : v.toLocaleString('en-US', { maximumSignificantDigits: 3 }));
const options = (list: string[]) => list.map((value) => ({ value, label: value }));

export const mathLab: MathLab = {
  controls: [
    { key: 'r', label: 'Squeezing r of the source', initial: '1', options: options(['0', '0.5', '1', '1.5', '2', '3']) },
    { key: 't', label: 'Share of the light that arrives', initial: '0.5', options: options(['0.1', '0.3', '0.5', '0.7', '0.9', '1']) },
  ],
  run: (values) => {
    const r = Number(values.r), t = Number(values.t);
    return [
      { label: 'Photons the source makes, on average', value: show(Math.sinh(r) ** 2) },
      { label: 'Photons that arrive', value: show(arriving(r, t)) },
      { label: 'Squeezed photons left', value: show(squeezed(r, t)) },
      { label: 'Ordinary noise photons', value: show(Math.max(0, arriving(r, t) - squeezed(r, t))) },
      { label: 'Most squeezed photons at this share, however hard the source is driven', value: t === 1 ? 'No limit without loss' : show(cap(t)) },
    ];
  },
};

const behaviour = ['Grow without end', 'Level off', 'Stay at zero'];
const late = squeezed(8, 0.5), later = squeezed(10, 0.5);
export const guess = makeGuess({
  question: 'Half the light is lost. As the source is driven harder, the squeezed photons that are left…',
  choices: behaviour,
  answer: later - late > 1e-3 ? 0 : later > 1e-3 ? 1 : 2,
  why: 'They stay below 0.125 photons. Keep the share at 0.5 and raise the squeezing r.',
});
