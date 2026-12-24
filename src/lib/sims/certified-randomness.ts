// Why a cross-entropy score alone proves nothing: three ways a server can answer one random circuit.
// The circuit is simulated exactly. No time limit, no cost model, no extractor and no security proof.
import { makeGuess } from '../guess.ts';
import { apply1, basis, controlled, probs, rng, RY, RZ, Z, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Gate = { kind: 'turn'; wire: number; a: number; b: number; c: number } | { kind: 'cz'; wire: number };

/** A line of n qubits: 4n layers of random one-qubit turns, each followed by CZ on alternate neighbors. */
export function circuit(n: number, seed: number): Gate[] {
  const next = rng(seed), gates: Gate[] = [];
  for (let layer = 0; layer < 4 * n; layer++) {
    for (let wire = 0; wire < n; wire++)
      gates.push({ kind: 'turn', wire, a: 2 * Math.PI * next(), b: Math.acos(1 - 2 * next()), c: 2 * Math.PI * next() });
    for (let wire = layer % 2; wire < n - 1; wire += 2) gates.push({ kind: 'cz', wire });
  }
  return gates;
}

/** The ideal odds of every output string. */
export function outputOdds(n: number, seed: number): number[] {
  let state: State = basis(n, 0);
  for (const g of circuit(n, seed))
    state = g.kind === 'cz' ? controlled(state, Z, [g.wire], g.wire + 1, n)
      : apply1(apply1(apply1(state, RZ(g.a), g.wire, n), RY(g.b), g.wire, n), RZ(g.c), g.wire, n);
  return probs(state);
}

export type Habit = 'honest' | 'likeliest' | 'uniform';

/** Expected linear cross-entropy score, and the min-entropy of one answer for someone who knows the circuit. */
export function habit(p: number[], server: Habit): { score: number; entropy: number } {
  const size = p.length, top = Math.max(...p);
  if (server === 'likeliest') return { score: size * top - 1, entropy: 0 };
  if (server === 'uniform') return { score: p.reduce((s, x) => s + x, 0) - 1, entropy: Math.log2(size) };
  return { score: size * p.reduce((s, x) => s + x * x, 0) - 1, entropy: -Math.log2(top) };
}

const show = (x: number): string => (Math.abs(x) < 0.005 ? '0.00' : x.toFixed(2));
const SERVERS = [
  { value: 'honest', label: 'Honest: runs the circuit once' },
  { value: 'likeliest', label: 'Cheat: sends the likeliest string' },
  { value: 'uniform', label: 'Lazy: sends uniform random bits' },
];

export const mathLab: MathLab = {
  controls: [
    { key: 'qubits', label: 'Qubits in the circuit', initial: '8', options: ['4', '5', '6', '7', '8', '9', '10'].map((value) => ({ value, label: value })) },
    { key: 'seed', label: 'Circuit seed', initial: '1', hint: 'A whole number from 1 to 999. Each gives another circuit.' },
    { key: 'server', label: 'How the server answers', initial: 'honest', options: SERVERS },
  ],
  run: ({ qubits, seed, server }) => {
    if (!/^[1-9]\d{0,2}$/.test(seed.trim())) throw new InputError('The circuit seed must be a whole number from 1 to 999.');
    const n = Number(qubits);
    if (!Number.isInteger(n) || n < 4 || n > 10 || !SERVERS.some((s) => s.value === server)) throw new InputError('Choose from the menus.');
    const p = outputOdds(n, Number(seed)), chosen = habit(p, server as Habit);
    return [
      { label: 'Expected score of this server, ideal', value: show(chosen.score) },
      { label: 'Expected score of an honest server on the same circuit', value: show(habit(p, 'honest').score) },
      { label: 'Min-entropy of one answer, knowing the circuit', value: `${show(chosen.entropy)} bits` },
      { label: 'Output odds the server had to compute', value: server === 'likeliest' ? `all ${2 ** n}` : 'none' },
    ];
  },
};

const start = outputOdds(8, 1);
const gain = habit(start, 'likeliest').score - habit(start, 'honest').score;

export const guess = makeGuess({
  question: 'A server with plenty of time answers every time with the likeliest string of the circuit. Compared with an honest server, its expected score is what?',
  choices: ['Lower', 'About the same', 'Higher'],
  answer: gain > 0.5 ? 2 : gain < -0.5 ? 0 : 1,
  why: 'Choose the cheating server: the score goes up while the entropy falls to 0 bits. Nothing in this lab limits the time it takes.',
});
