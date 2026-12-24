// How long one derivative price would take, from a published count of T layers that run one after another.
// time = layers / layers per second. The layer counts are estimates from the papers; the rates are choices.
// Physical qubits, error correction details and the training of the loading circuit are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const ESTIMATES: Record<string, { label: string; layers: number; qubits: number }> = {
  // Chakrabarti and others, arXiv 2012.03819v3, Table 1.
  auto2021: { label: '2021: autocallable on 3 assets', layers: 54e6, qubits: 8000 },
  tarf2021: { label: '2021: target accrual forward on 1 asset', layers: 82e6, qubits: 11500 },
  // Stamatopoulos and Zeng, arXiv 2307.14310v2, page 11.
  auto2024: { label: '2024: autocallable on 3 assets', layers: 45e6, qubits: 4700 },
};

export const RATES = [1e4, 1e6, 1e7, 1e8];
const TARGET = 1; // seconds, the papers' authors' target

export function seconds(layers: number, rate: number): number {
  if (!Number.isFinite(rate) || rate <= 0) throw new InputError('The rate must be a positive number.');
  return layers / rate;
}

const two = (x: number): string => String(Number(x.toPrecision(2)));
export function duration(s: number): string {
  if (s < 100) return `${two(s)} seconds`;
  return s < 3600 ? `${two(s / 60)} minutes` : `${two(s / 3600)} hours`;
}

const millions = (n: number): string => (n < 1e6 ? n.toLocaleString('en-US') : `${n / 1e6} million`);

export const mathLab: MathLab = {
  controls: [
    { key: 'estimate', label: 'Published estimate', initial: 'auto2021', options: Object.entries(ESTIMATES).map(([value, e]) => ({ value, label: e.label })) },
    { key: 'rate', label: 'T layers the machine finishes each second', initial: '10000', options: RATES.map((r) => ({ value: String(r), label: millions(r) })) },
  ],
  run: ({ estimate, rate }) => {
    if (!Object.hasOwn(ESTIMATES, estimate) || !RATES.includes(Number(rate))) throw new InputError('Choose from the menus.');
    const { layers, qubits } = ESTIMATES[estimate];
    const time = seconds(layers, Number(rate));
    const over = Number((time / TARGET).toPrecision(2)).toLocaleString('en-US');
    return [
      { label: 'Time for one price', value: duration(time) },
      { label: "Against the authors' 1 second target", value: time <= TARGET ? 'within 1 second' : `${over} times too slow` },
      { label: 'Rate that would meet 1 second', value: `${millions(layers / TARGET)} layers a second` },
      { label: 'Logical qubits in the estimate', value: `${qubits.toLocaleString('en-US')}, not counting training of the loading circuit` },
    ];
  },
};

const slow = seconds(ESTIMATES.auto2021.layers, 1e4);

export const guess = makeGuess({
  question: 'One price needs 54 million T layers, one after another. A machine finishes 10,000 layers a second. How long does the price take?',
  choices: ['About 5 seconds', 'About 1.5 hours', 'About 1.5 years'],
  answer: slow < 60 ? 0 : slow < 86400 ? 1 : 2,
  why: 'Divide 54 million by 10,000: 5,400 seconds. Set the 2021 autocallable and 10,000 layers a second in the lab.',
});
