// One Bell program seen at six layers. The chip is made up: it has RZ (done in software, no pulse), SX (one pulse)
// and one two-qubit gate, CX or CZ (drawn as one pulse). The compiler here is two rewrite rules.
import { abs, apply1, basis, controlled, mul, readoutProbs, sub, H, RZ, X, Z, c, conj, type Matrix, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Native = 'CX' | 'CZ';
/** A one-qubit gate on wire q, or a two-qubit gate from q0 to q1. */
export type Gate = { name: 'H' | 'SX' | 'RZ' | 'CX' | 'CZ'; q?: 0 | 1; angle?: number };

const SX: Matrix = [[c(0.5, 0.5), c(0.5, -0.5)], [c(0.5, -0.5), c(0.5, 0.5)]];

export const CIRCUIT: Gate[] = [{ name: 'H', q: 0 }, { name: 'CX' }];

/** H is RZ(90°), SX, RZ(90°), up to a phase. CX is CZ with H before and after on the target. */
export function compile(native: Native): Gate[] {
  const h = (q: 0 | 1): Gate[] => [{ name: 'RZ', q, angle: Math.PI / 2 }, { name: 'SX', q }, { name: 'RZ', q, angle: Math.PI / 2 }];
  return CIRCUIT.flatMap((gate): Gate[] => {
    if (gate.name === 'H') return h(gate.q!);
    return native === 'CX' ? [gate] : [...h(1), { name: 'CZ' }, ...h(1)];
  });
}

/** The gates that take a pulse on this chip. */
export const pulses = (gates: Gate[]): Gate[] => gates.filter((gate) => gate.name !== 'RZ');

function after(gates: Gate[], start: number): State {
  return gates.reduce((s, gate) => {
    if (gate.name === 'CX') return controlled(s, X, [0], 1);
    if (gate.name === 'CZ') return controlled(s, Z, [0], 1);
    return apply1(s, gate.name === 'H' ? H : gate.name === 'SX' ? SX : RZ(gate.angle!), gate.q!);
  }, basis(2, start));
}

/** Ideal chances of 00, 01, 10, 11 from the start state 00. */
export const chances = (gates: Gate[]): number[] => readoutProbs(after(gates, 0));

/** True when the two lists act alike on every start state, up to one common phase. */
function sameAction(a: Gate[], b: Gate[]): boolean {
  const x = [0, 1, 2, 3].flatMap((start) => after(a, start)), y = [0, 1, 2, 3].flatMap((start) => after(b, start));
  const at = y.findIndex((v) => abs(v) > 0.1);
  // x[at] / y[at], with |y[at]|² taken out.
  const ratio = mul(x[at], conj(y[at]));
  const phase = c(ratio.re / abs(y[at]) ** 2, ratio.im / abs(y[at]) ** 2);
  return Math.abs(abs(phase) - 1) < 1e-9 && x.every((v, i) => abs(sub(v, mul(phase, y[i]))) < 1e-9);
}

export const LAYERS = [
  { value: 'app', label: 'Application' },
  { value: 'algorithm', label: 'Algorithm' },
  { value: 'circuit', label: 'Circuit' },
  { value: 'compiled', label: 'Compiled circuit' },
  { value: 'pulses', label: 'Control pulses' },
  { value: 'chip', label: 'Chip' },
] as const;
type Layer = (typeof LAYERS)[number]['value'];

const write = (gate: Gate) => (gate.name === 'CX' ? 'CX from q0 to q1' : gate.name === 'CZ' ? 'CZ on q0 and q1' : `${gate.name === 'RZ' ? 'RZ(90°)' : gate.name} on q${gate.q}`);
const list = (gates: Gate[]) => [...gates.map(write), 'measure q0 and q1'].join('; ');
const pulse = (gate: Gate) => (gate.q === undefined ? `${gate.name} pulse on both` : `${gate.name} pulse on q${gate.q}`);

/** What the layer works with, and what our request looks like there. */
export function layer(at: Layer, native: Native): [string, string] {
  const compiled = compile(native);
  switch (at) {
    case 'app': return ['A goal in everyday words', 'Get two random bits that always match'];
    case 'algorithm': return ['A method, in states and steps', 'Make the Bell state Φ+ = (|00⟩ + |11⟩)/√2, then measure both qubits'];
    case 'circuit': return ['Gates on wires, any gate you like', list(CIRCUIT)];
    case 'compiled': return ['Only the gates this chip has', list(compiled)];
    case 'pulses': return ['Signals sent to the qubits, in order', [...pulses(compiled).map(pulse), 'then readout'].join('; ')];
    case 'chip': return ['The qubits and the wiring between them', `Two linked qubits whose built-in two-qubit gate is ${native}`];
  }
}

const percent = (p: number[]) => ['00', '01', '10', '11'].map((bits, i) => `${bits} ${Math.round(100 * p[i])}%`).join(', ');

function check(at: Layer, native: Native): string {
  const compiled = compile(native);
  if (at === 'app' || at === 'algorithm') return 'No gates yet, so nothing to work out';
  if (at === 'circuit') return `Ideal results: ${percent(chances(CIRCUIT))}`;
  if (at === 'compiled') return `${sameAction(compiled, CIRCUIT) ? 'Same as' : 'Not the same as'} the circuit up to one overall phase. Ideal results: ${percent(chances(compiled))}`;
  if (at === 'pulses') return `${pulses(compiled).length} pulses; the ${compiled.length - pulses(compiled).length} RZ steps are done in software`;
  return `Ideal results of the compiled list: ${percent(chances(compiled))}`;
}

const NATIVE = [
  { value: 'CX', label: 'CX' },
  { value: 'CZ', label: 'CZ' },
];

export const mathLab: MathLab = {
  controls: [
    { key: 'layer', label: 'Layer', initial: 'circuit', options: LAYERS.map((l) => ({ ...l })) },
    { key: 'native', label: 'The chip’s two-qubit gate', initial: 'CZ', options: NATIVE },
  ],
  run: ({ layer: at, native }) => {
    if (!LAYERS.some((l) => l.value === at)) throw new InputError('Layer: choose one of the listed layers.');
    if (native !== 'CX' && native !== 'CZ') throw new InputError('Two-qubit gate: choose CX or CZ.');
    const here = at as Layer;
    const [works, request] = layer(here, native);
    const same = layer(here, 'CX').join() === layer(here, 'CZ').join();
    return [
      { label: 'This layer works with', value: works },
      { label: 'At this layer the program is', value: request },
      { label: 'With the other two-qubit gate, this layer is', value: same ? 'The same' : 'Different' },
      { label: 'Check', value: check(here, native) },
    ];
  },
};

const choices = ['Only the compiled circuit', 'The compiled circuit and the layers below it', 'Every layer'] as const;
const changed = LAYERS.map((l) => layer(l.value, 'CX').join() !== layer(l.value, 'CZ').join());
export const guess = makeGuess({
  question: 'The same program moves to a chip with a different two-qubit gate. Which layers change?',
  choices,
  answer: changed.every(Boolean) ? 2 : changed.filter(Boolean).length === 1 ? 0 : 1,
  why: 'Goal, method and circuit do not name the chip’s gates. The compiler does, so its output changes, and so do the pulses and the chip. Switch the gate on each layer in the lab.',
});
