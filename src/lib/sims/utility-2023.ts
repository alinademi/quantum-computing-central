// Which qubits of the 127-qubit kicked Ising circuit can affect a readout (Kim and others, Nature 618, 500).
// Each step turns every qubit (X rotation), then entangles every linked pair (ZZ rotation).
// The links are those of ibm_kyiv (qiskit-ibm-runtime 0.53.0, conf_kyiv.json); the test compares all 144.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

type Links = readonly (readonly [number, number])[];
const ROWS = [[0, 13], [18, 32], [37, 51], [56, 70], [75, 89], [94, 108], [113, 126]];
// Bridge qubit: the two row qubits it joins.
const BRIDGES: Record<number, [number, number]> = {
  14: [0, 18], 15: [4, 22], 16: [8, 26], 17: [12, 30], 33: [20, 39], 34: [24, 43], 35: [28, 47], 36: [32, 51],
  52: [37, 56], 53: [41, 60], 54: [45, 64], 55: [49, 68], 71: [58, 77], 72: [62, 81], 73: [66, 85], 74: [70, 89],
  90: [75, 94], 91: [79, 98], 92: [83, 102], 93: [87, 106], 109: [96, 114], 110: [100, 118], 111: [104, 122], 112: [108, 126],
};
export const LINKS: Links = [
  ...ROWS.flatMap(([from, to]) => Array.from({ length: to - from }, (_, i): [number, number] => [from + i, from + i + 1])),
  ...Object.entries(BRIDGES).flatMap(([q, [a, b]]): [number, number][] => [[a, Number(q)], [Number(q), b]]),
];

type Letters = Record<number, string>;

/** Carry Z on one qubit through the circuit at the special angle pi/2, where it stays one product of letters. */
export function carriedReadout(start: number, steps: number, extraTurn: boolean): Letters {
  const x = new Set<number>(), z = new Set([start]);
  const flip = (set: Set<number>, q: number) => { if (!set.delete(q)) set.add(q); };
  const turn = () => { for (const q of z) flip(x, q); };
  for (let step = 0; step < steps; step++) {
    turn();
    const flips = LINKS.filter(([a, b]) => x.has(a) !== x.has(b));
    for (const [a, b] of flips) { flip(z, a); flip(z, b); }
  }
  if (extraTurn) turn();
  return Object.fromEntries([...new Set([...x, ...z])].map((q) => [q, x.has(q) ? (z.has(q) ? 'Y' : 'X') : 'Z']));
}

type Readout = { name: string; letters: Letters; turn: boolean };
export const READOUTS: Record<'single' | 'ten' | 'seventeen' | 'extra', Readout> = {
  single: { name: 'Qubit 62 alone (Fig. 4b)', letters: { 62: 'Z' }, turn: false },
  ten: { name: 'Product over 10 qubits (Fig. 3b)', letters: carriedReadout(13, 5, false), turn: false },
  seventeen: { name: 'Product over 17 qubits (Fig. 3c)', letters: carriedReadout(58, 5, false), turn: false },
  extra: { name: '17 qubits, one more turn (Fig. 4a)', letters: carriedReadout(58, 5, true), turn: true },
};

const grow = (from: Set<number>, to: Set<number>, links: Links) => {
  const next = new Set(to);
  for (const [a, b] of links) { if (from.has(a)) next.add(b); if (from.has(b)) next.add(a); }
  return next;
};

/**
 * Count the qubits that can affect a readout after some steps, going backwards from the readout.
 * every: each step can pass the reach along every link.
 * skipping: the first ZZ gates met commute with a Z in the readout, so a Z passes nothing there.
 * After that each X rotation has turned every reached qubit, so all links pass it on.
 */
export function reach(readout: Readout, steps: number, links: Links = LINKS): { every: number; skipping: number } {
  const start = new Set(Object.keys(readout.letters).map(Number));
  const spreads = new Set([...start].filter((q) => readout.turn || readout.letters[q] !== 'Z'));
  let every = start, skipping = grow(spreads, start, links);
  for (let step = 0; step < steps; step++) every = grow(every, every, links);
  for (let step = 1; step < steps; step++) skipping = grow(skipping, skipping, links);
  return { every: every.size, skipping: skipping.size };
}

export const stateBytes = (qubits: number): bigint => 16n * (1n << BigInt(qubits));

const sup = (n: number) => String(n).replace(/\d/g, (d) => '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[Number(d)]);
function size(bytes: bigint): string {
  const digits = bytes.toString().length;
  if (digits <= 9) return Number(bytes).toLocaleString('en-US') + ' bytes';
  if (digits <= 12) return Math.round(Number(bytes) / 1e9).toLocaleString('en-US') + ' GB';
  const power = digits - 1;
  return 'about ' + (Number(bytes) / 10 ** power).toFixed(1) + ' \u00d7 10' + sup(power) + ' bytes';
}

const STEPS = Array.from({ length: 20 }, (_, i) => String(i + 1));

export const mathLab: MathLab = {
  controls: [
    { key: 'readout', label: 'Readout', initial: 'single', options: Object.entries(READOUTS).map(([value, { name }]) => ({ value, label: name })) },
    { key: 'steps', label: 'Steps', initial: '5', options: STEPS.map((value) => ({ value, label: value })) },
  ],
  run: ({ readout, steps }) => {
    if (!Object.hasOwn(READOUTS, readout)) throw new InputError('Readout: choose one of the listed readouts.');
    if (!STEPS.includes(steps)) throw new InputError('Steps: choose a whole number from 1 to 20.');
    const chosen = READOUTS[readout as keyof typeof READOUTS];
    const { every, skipping } = reach(chosen, Number(steps));
    return [
      { label: 'Qubits in the readout', value: String(Object.keys(chosen.letters).length) },
      { label: 'Qubits that can affect it, every gate counted', value: every + ' of 127' },
      { label: 'With gates that commute left out', value: skipping + ' of 127' },
      { label: 'Memory for a full state of that many qubits', value: size(stateBytes(skipping)) },
      { label: 'Within the 30 qubits the paper used for brute force?', value: skipping <= 30 ? 'yes' : 'no' },
    ];
  },
};

const answer = reach(READOUTS.single, 20).skipping, choices = [1, 20, 127];
export const guess = makeGuess({
  question: 'After 20 steps, how many of the 127 qubits can affect the readout of qubit 62 alone?',
  choices: ['Only qubit 62', 'About 20', 'All 127'],
  answer: choices.indexOf(answer),
  why: 'Each step can pass the reach one link further, and on this map qubit 62 reaches all 127 within 15 steps. Choose qubit 62 and set the steps to 20.',
});
