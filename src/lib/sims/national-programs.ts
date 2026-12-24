// Government money figures, each with its currency, years, kind and coverage. Two figures may be
// added only when all but the years agree. Sources are in the lesson; all read 2026-12-24.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Kind = 'spent' | 'enacted' | 'committed' | 'expected' | 'approved' | 'released' | 'proposed' | 'ceiling';
export type Figure = { id: string; name: string; currency: string; millions: number; years: string; kind: Kind; covers: string };

const usResearch = 'US federal agencies, quantum information research';
export const FIGURES: readonly Figure[] = [
  { id: 'us22', name: 'US, $1,041 million (FY2022)', currency: 'US dollars', millions: 1041, years: 'FY2022', kind: 'spent', covers: usResearch },
  { id: 'us23', name: 'US, $1,036 million (FY2023)', currency: 'US dollars', millions: 1036, years: 'FY2023', kind: 'spent', covers: usResearch },
  { id: 'us24', name: 'US, $1,006 million (FY2024)', currency: 'US dollars', millions: 1006, years: 'FY2024', kind: 'enacted', covers: usResearch },
  { id: 'uk', name: 'UK, £2.5 billion', currency: 'pounds', millions: 2500, years: 'ten years from 2024', kind: 'committed', covers: 'UK government, quantum technologies' },
  { id: 'eu', name: 'EU, €1 billion', currency: 'euros', millions: 1000, years: 'ten years from 2018', kind: 'expected', covers: 'the EU budget share of the Quantum Flagship' },
  { id: 'ca', name: 'Canada, C$360 million', currency: 'Canadian dollars', millions: 360, years: 'seven years from 2021–22', kind: 'proposed', covers: 'National Quantum Strategy' },
  { id: 'in', name: 'India, Rs 6,003.65 crore', currency: 'rupees', millions: 60036.5, years: '2023–24 to 2030–31', kind: 'approved', covers: 'National Quantum Mission' },
  { id: 'inr', name: 'India, Rs 450.99 crore released', currency: 'rupees', millions: 4509.9, years: '2025–26, as listed in December 2025', kind: 'released', covers: 'institutes in the mission’s hubs' },
  { id: 'qbi', name: 'DARPA, up to $300 million', currency: 'US dollars', millions: 300, years: 'not stated', kind: 'ceiling', covers: 'one team in the last stage of one program' },
];

export function figure(id: string): Figure {
  const f = FIGURES.find((x) => x.id === id);
  if (!f) throw new InputError('Choose a figure from the list.');
  return f;
}

/** Why the two figures cannot be added. Empty when they can. */
export function blockers(a: Figure, b: Figure): string[] {
  if (a.id === b.id) return ['it is the same figure twice'];
  return (['currency', 'kind', 'covers'] as const).filter((k) => a[k] !== b[k]).map((k) => (k === 'covers' ? 'coverage' : k));
}

const options = FIGURES.map((f) => ({ value: f.id, label: f.name }));
export const mathLab: MathLab = {
  controls: [
    { key: 'a', label: 'First figure', initial: 'us23', options },
    { key: 'b', label: 'Second figure', initial: 'uk', options },
  ],
  run: (values) => {
    const a = figure(values.a), b = figure(values.b), why = blockers(a, b);
    return [
      { label: 'First: kind and years', value: `${a.kind}, ${a.years}` },
      { label: 'Second: kind and years', value: `${b.kind}, ${b.years}` },
      { label: 'May they be added?', value: why.length ? 'No' : 'Yes' },
      why.length
        ? { label: 'What differs', value: why.join(', ') }
        : { label: 'Sum', value: `${(a.millions + b.millions).toLocaleString('en-US')} million ${a.currency}` },
    ];
  },
};

const choices = ['£2.5 billion, UK', '$1,036 million, US', '€1 billion, EU'];
const asked = ['uk', 'us23', 'eu'];
export const guess = makeGuess({
  question: 'Which of these is money already spent?',
  choices,
  answer: asked.findIndex((id) => figure(id).kind === 'spent'),
  why: 'The US report gives $1,036 million as actual spending in fiscal 2023. The UK figure is a commitment and the EU figure is an expected budget, both over ten years.',
});
