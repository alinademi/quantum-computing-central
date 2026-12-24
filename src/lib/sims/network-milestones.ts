// Light lost in the fiber of three real links. Lengths and losses are the papers' numbers; the rest is the dB rule.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Elliott and others, quant-ph/0503058v2, PDF pp. 10-11; Knaut and others, arXiv:2310.01316v2, PDF p. 2. */
export const LINKS: Record<string, { name: string; km: number; db: number }> = {
  'harvard-bbn': { name: 'DARPA network: Harvard to BBN (2005 report)', km: 10.2, db: 5.1 },
  'bbn-bu': { name: 'DARPA network: BBN to Boston University (2005 report)', km: 19.6, db: 11.5 },
  boston: { name: 'Boston memory experiment: city fiber loop (2024)', km: 35, db: 17 },
};

/** Share of the light that comes out after a loss of db decibels. */
export const arriving = (db: number): number => 10 ** (-db / 10);
/** Length of fiber at 0.21 dB per km that would lose as much. */
export const sameLossKm = (db: number): number => db / 0.21;

const two = (v: number) => Number(v.toPrecision(2)).toLocaleString('en-US');

export const mathLab: MathLab = {
  controls: [{ key: 'link', label: 'Link', initial: 'harvard-bbn', options: Object.entries(LINKS).map(([value, { name }]) => ({ value, label: name })) }],
  run: ({ link }) => {
    if (!Object.hasOwn(LINKS, link)) throw new InputError('Link: choose one of the listed links.');
    const { km, db } = LINKS[link];
    return [
      { label: 'Real length of the fiber', value: km + ' km' },
      { label: 'Measured loss reported for it', value: db + ' dB' },
      { label: 'Light that comes out', value: two(100 * arriving(db)) + '%' },
      { label: 'On average', value: '1 photon in ' + two(1 / arriving(db)) },
      { label: 'Standard fiber with the same loss', value: Math.round(sameLossKm(db)) + ' km: a comparison at 0.21 dB per km, not the length of this link' },
      { label: 'Precision', value: 'Fiber loss only, two digits. Detectors, frequency conversion and errors are not counted.' },
    ];
  },
};

const choices = ['About 500', 'About 170', 'About 20'] as const;
const out = 1000 * arriving(LINKS.boston.db);
export const guess = makeGuess({
  question: 'The city fiber loop in Boston loses 17 dB. You send 1,000 photons into it. About how many come out the other end?',
  choices,
  answer: [500, 170, 20].reduce((best, v, i, all) => Math.abs(v - out) < Math.abs(all[best] - out) ? i : best, 0),
  why: 'Each 10 dB leaves one tenth. 17 dB leaves about 2 in 100, so about 20 of 1,000. Choose the Boston link in the lab.',
});
