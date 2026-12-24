// A count of one 100-qubit machine, after Litinski, arXiv:1808.02892v3, pages 3, 9 and 17 to 19.
// A tile is d by d data qubits and one time step is d rounds of checks. p = 0.0001 and one round per
// microsecond are the paper's assumptions. Factories never fail here.
import { makeGuess } from '../guess.ts';
import type { MathLab } from './math-lab.ts';

/** Data blocks for 100 logical qubits: tiles, and the most time steps one magic state takes. */
export const BLOCKS = {
  compact: { tiles: 153, steps: 9, name: 'Compact' },
  intermediate: { tiles: 204, steps: 5, name: 'Intermediate' },
  fast: { tiles: 231, steps: 1, name: 'Fast' },
} as const;
export type Block = keyof typeof BLOCKS;
const PAPER: Record<Block, number> = { compact: 1, intermediate: 2, fast: 11 };
const T_GATES = 1e8, ROUND_US = 1, FACTORY_TILES = 11, FACTORY_STEPS = 11;

export function machine({ block, factories, d, reactionUs, layers }: { block: Block; factories: number; d: number; reactionUs: number; layers: number }) {
  const b = BLOCKS[block];
  // The paper's fast setup gives each factory one storage tile; its other two setups count none.
  const tiles = b.tiles + factories * (FACTORY_TILES + (block === 'fast' ? 1 : 0));
  const supply = FACTORY_STEPS / factories;
  const stepsPerState = Math.max(b.steps, supply);
  const machineSeconds = (T_GATES * stepsPerState * d * ROUND_US) / 1e6;
  const floorSeconds = (layers * reactionUs) / 1e6;
  const seconds = Math.max(machineSeconds, floorSeconds);
  const pace = floorSeconds > machineSeconds ? 'waiting for answers'
    : supply > b.steps ? 'factories'
    : supply < b.steps ? 'data block, counted at its slowest'
    : 'factories and data block together';
  // Eq. 10, a fit; every tile is counted for every round of the run.
  const errors = tiles * ((seconds * 1e6) / ROUND_US) * 0.1 * (100 * 1e-4) ** ((d + 1) / 2);
  return {
    tiles, qubits: tiles * 2 * d * d, stepsPerState, machineSeconds, floorSeconds, seconds, pace, errors,
    // Our estimate: one result bit for each of d*d - 1 checks of each tile, every round.
    bitsPerSecond: (tiles * (d * d - 1) * 1e6) / ROUND_US,
    fromPaper: factories === PAPER[block],
  };
}

const short = (x: number, digits = 3) => x.toLocaleString('en-US', { maximumSignificantDigits: digits });

export function duration(s: number): string {
  if (s < 60) return `${short(s)} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`;
  if (s < 2 * 86_400) return `${short(s / 3600)} h`;
  return `${short(s / 86_400)} days`;
}

const options = (list: [string, string][]) => list.map(([value, label]) => ({ value, label }));

export const mathLab: MathLab = {
  controls: [
    { key: 'block', label: 'Data block (holds 100 logical qubits)', initial: 'compact', options: options(Object.entries(BLOCKS).map(([k, b]) => [k, b.name])) },
    { key: 'factories', label: 'Magic state factories', initial: '1', options: options(Array.from({ length: 11 }, (_, i) => [String(i + 1), String(i + 1)])) },
    { key: 'distance', label: 'Code distance d', initial: '13', options: options([['11', '11'], ['13', '13'], ['15', '15']]) },
    { key: 'reaction', label: 'Reaction time: from a measurement to the next move it decides', initial: '10', options: options([['1', '1 µs'], ['10', '10 µs'], ['100', '100 µs'], ['1000', '1 ms']]) },
    { key: 'layers', label: 'T layers (each waits for the one before)', initial: '1000000', options: options([['1000000', '1 million'], ['100000000', '100 million']]) },
  ],
  run: (v) => {
    const m = machine({ block: v.block as Block, factories: Number(v.factories), d: Number(v.distance), reactionUs: Number(v.reaction), layers: Number(v.layers) });
    return [
      { label: 'Tiles (data block, factories, storage)', value: short(m.tiles) },
      { label: 'Physical qubits', value: m.qubits.toLocaleString('en-US') },
      { label: 'Time steps charged per magic state', value: short(m.stepsPerState) },
      { label: 'Time for 100 million magic states', value: duration(m.machineSeconds) },
      { label: 'Time the waits for answers need at least', value: duration(m.floorSeconds) },
      { label: 'Run time', value: duration(m.seconds) },
      { label: 'What sets the pace', value: m.pace },
      { label: 'Chance of a logical error in the run', value: m.errors < 1 ? `at most about ${short(100 * m.errors, 2)}%` : `no limit from this formula (it expects ${short(m.errors, 2)} errors)` },
      { label: 'Check results for the decoder (our estimate)', value: `${short(m.bitsPerSecond / 1e9)} billion bits per second` },
      { label: 'Whose mix', value: m.fromPaper ? "one of Litinski's three setups" : "our count with Litinski's block sizes" },
    ];
  },
};

const choices = ['Yes: it halves to about 2 hours', 'No: it falls only to about 3.25 hours', 'No: it stays at about 4 hours'] as const;
const start = { block: 'compact', d: 13, reactionUs: 10, layers: 1e6 } as const;
const ratio = machine({ ...start, factories: 2 }).seconds / machine({ ...start, factories: 1 }).seconds;
export const guess = makeGuess({
  question: 'The smallest setup runs for about 4 hours with 1 factory. Add a second factory. Does the time halve?',
  choices,
  answer: ratio < 0.6 ? 0 : ratio < 0.95 ? 1 : 2,
  why: 'With 2 factories a state is ready every 5.5 steps, but the compact block is charged up to 9 steps to use one. Choose 2 factories in the lab.',
});
