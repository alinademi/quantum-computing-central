// Three toy scores for one made-up chip. They are not the real protocol of CLOPS, layer fidelity or #AQ:
// the two quality scores multiply independent gate successes, the speed score only adds up times.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Chance that all n−1 two-qubit gates of one layer on a chain of n qubits work. */
export const cleanLayer = (error: number, qubits: number): number => (1 - error) ** (qubits - 1);

/** Largest m with all m² two-qubit gates working more often than 1/e. */
export function size(error: number): number {
  let m = 0;
  while ((1 - error) ** ((m + 1) ** 2) > 1 / Math.E) m++;
  return m;
}

/** Layers per second when each shot takes a fixed time plus depth layers. */
export const speed = (depth: number, layer: number, between: number): number => depth / (between + depth * layer);

// ---- The lab

const DEPTH = 100;
const ERRORS: Record<string, string> = { '0.001': '0.1%', '0.005': '0.5%', '0.01': '1%' };
const QUBITS = ['10', '50', '100'];
const LAYERS: Record<string, string> = { '5e-8': '50 ns', '1e-7': '100 ns', '5e-7': '500 ns' };
const BETWEEN: Record<string, string> = { '0.000001': '1 µs', '0.00025': '250 µs', '0.001': '1000 µs' };
const list = (o: Record<string, string>) => Object.entries(o).map(([value, label]) => ({ value, label }));
const percent = (v: number) => (100 * v).toLocaleString('en-US', { maximumSignificantDigits: 2 }) + '%';

export const mathLab: MathLab = {
  controls: [
    { key: 'error', label: 'Chance one two-qubit gate goes wrong (e)', initial: '0.01', options: list(ERRORS) },
    { key: 'qubits', label: 'Qubits in the chain', initial: '100', options: QUBITS.map((value) => ({ value, label: value })) },
    { key: 'layer', label: 'Time for one layer of gates', initial: '1e-7', options: list(LAYERS) },
    { key: 'between', label: 'Extra time per shot (reset, readout)', initial: '0.00025', options: list(BETWEEN) },
  ],
  run: ({ error, qubits, layer, between }) => {
    if (!Object.hasOwn(ERRORS, error)) throw new InputError('Gate error: choose one of the listed values.');
    if (!QUBITS.includes(qubits)) throw new InputError('Qubits: choose one of the listed numbers.');
    if (!Object.hasOwn(LAYERS, layer)) throw new InputError('Layer time: choose one of the listed values.');
    if (!Object.hasOwn(BETWEEN, between)) throw new InputError('Time per shot: choose one of the listed values.');
    const e = Number(error);
    return [
      { label: 'Toy layer fidelity: chance one whole layer of the chain is clean (gate errors only)', value: percent(cleanLayer(e, Number(qubits))) },
      { label: 'Toy size score: largest m where m² gates all work with a chance above 1/e ≈ 0.37 (gate errors only)', value: String(size(e)) },
      { label: 'Toy speed: layers per second, for circuits of 100 layers (times only)', value: speed(DEPTH, Number(layer), Number(between)).toLocaleString('en-US', { maximumSignificantDigits: 3 }) },
    ];
  },
};

const CHOICES = ['99%', '37%', '1%'];
export const guess = makeGuess({
  question: 'One layer on a chain of 100 qubits has 99 two-qubit gates. Each gate works 99 times in 100. How often is the whole layer clean?',
  choices: CHOICES,
  answer: CHOICES.indexOf(percent(cleanLayer(0.01, 100))),
  why: 'The chances multiply: 0.99⁹⁹ is about 0.37. See the first result with e = 1% and 100 qubits.',
});
