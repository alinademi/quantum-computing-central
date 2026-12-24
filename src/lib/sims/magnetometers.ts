// An ideal two-junction SQUID and the precession of rubidium-87 spins in the same field.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const PHI0 = 6.62607015e-34 / (2 * 1.602176634e-19); // Wb, exact SI values
export const RB87_HZ_PER_NT = 7;

/** Critical current as a share of its largest, at this flux in flux quanta. */
export const current = (quanta: number) => Math.abs(Math.cos(Math.PI * quanta));
/** Flux quanta through a loop of this area (m²) for a uniform field (T) at right angles to it. */
export const quanta = (field: number, area: number) => (field * area) / PHI0;

const FIELDS = [
  { value: '1e-13', label: '100 fT (brain signal)' },
  { value: '1.5e-9', label: '1.5 nT' },
  { value: '2.5e-8', label: '25 nT' },
  { value: '5e-5', label: '50,000 nT (Earth)' },
];
const AREAS = [{ value: '1e-6', label: '1 mm²' }, { value: '1e-4', label: '1 cm²' }];
const EXTRA = [0, 0.25, 0.5, 1].map((v) => ({ value: String(v), label: String(v) }));

const small = (n: number) => {
  if (n !== 0 && Math.abs(n) < 0.001) return n.toExponential(2);
  const r = Number(n.toPrecision(3));
  return Math.abs(r) < 1000 ? String(r) : r.toLocaleString('en-US');
};

export const mathLab: MathLab = {
  controls: [
    { key: 'field', label: 'Field to read', initial: '1e-13', options: FIELDS },
    { key: 'area', label: 'SQUID loop area', initial: '1e-4', options: AREAS },
    { key: 'extra', label: 'Flux already in the loop, in flux quanta', initial: '0.25', options: EXTRA },
  ],
  run: (values) => {
    const field = Number(values.field), area = Number(values.area), extra = Number(values.extra);
    if (!(field >= 0 && area > 0 && extra >= 0)) throw new InputError('Choose values from the lists.');
    const f = quanta(field, area);
    return [
      { label: 'Flux the field puts through the loop', value: `${small(f)} flux quanta` },
      { label: 'SQUID current limit before the field', value: `${current(extra).toFixed(4)} of its largest` },
      { label: 'SQUID current limit with the field', value: `${current(extra + f).toFixed(4)} of its largest` },
      { label: 'Rubidium-87 precession from the field', value: `${small(RB87_HZ_PER_NT * field * 1e9)} Hz` },
    ];
  },
};

const CHOICES = ['The same as before', 'Twice as large', 'Zero'];
export const guess = makeGuess({
  question: 'Add exactly one flux quantum through the SQUID loop. Its current limit is…',
  choices: CHOICES,
  answer: Math.abs(current(1.25) - current(0.25)) < 1e-12 ? 0 : 1,
  why: 'The limit repeats every flux quantum, so a single reading cannot tell how many whole quanta are inside.',
});
