// Three items with costs 1, 2 and 3, pick exactly k: the rule is a squared penalty. A toy chip of four qubits in a
// square holds it, with item 1 on two qubits (a chain). "Lowest" means found by trying every state: nothing anneals.
// Embedding as D-Wave's embed_bqm does it: the field is split over the chain, and a whole chain adds 0.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

/** Upper triangular: Q[i][i] is the number for item i, Q[i][j] (j > i) for the pair. */
export type Qubo = { Q: number[][]; constant: number };
export type Ising = { h: number[]; J: number[][]; constant: number };

/** cost · x + P (number picked − k)². */
export const pick = (costs: number[], k: number, P: number): Qubo => ({
  Q: costs.map((cost, i) => costs.map((_, j) => (j === i ? cost + P * (1 - 2 * k) : j > i ? 2 * P : 0))),
  constant: P * k * k,
});

/** x = (1 + s) / 2, so spin +1 means 1. The same map as dimod's qubo_to_ising. */
export function toIsing({ Q, constant }: Qubo): Ising {
  const h = Q.map((row, i) => row[i] / 2), J = Q.map((row) => row.map(() => 0));
  Q.forEach((row, i) => row.forEach((value, j) => {
    if (j === i) constant += value / 2;
    if (j <= i) return;
    J[i][j] = value / 4;
    h[i] += value / 4;
    h[j] += value / 4;
    constant += value / 4;
  }));
  return { h, J, constant };
}

export const quboEnergy = ({ Q, constant }: Qubo, x: number[]) =>
  Q.reduce((sum, row, i) => sum + row.reduce((s, value, j) => s + (j >= i ? value * x[i] * x[j] : 0), 0), constant);

export const isingEnergy = ({ h, J, constant }: Ising, s: number[]) =>
  h.reduce((sum, field, i) => sum + field * s[i] + J[i].reduce((t, value, j) => t + (j > i ? value * s[i] * s[j] : 0), 0), constant);

/** Spins of qubits [item 1, item 1 again, item 2, item 3]; the square's edges are 1-1, 1-2, 2-3, 3-1. */
export const chip = ({ h, J, constant }: Ising, strength: number) => ([a1, a2, b, c]: number[]) =>
  (h[0] / 2) * (a1 + a2) + h[1] * b + h[2] * c + J[0][1] * a2 * b + J[1][2] * b * c + J[0][2] * c * a1 +
  strength * (1 - a1 * a2) + constant;

export const states = (n: number) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, bit) => (i >> bit) & 1));

export function lowest(all: number[][], energy: (state: number[]) => number) {
  const values = all.map(energy), best = Math.min(...values);
  return { best, states: all.filter((_, i) => values[i] - best < 1e-9) };
}

const spins = (n: number) => states(n).map((x) => x.map((v) => 2 * v - 1));

/** Every lowest chip state has a whole chain exactly when the chain strength is above this. */
export function threshold(ising: Ising) {
  const whole = lowest(spins(4).filter((s) => s[0] === s[1]), chip(ising, 0)).best;
  const broken = lowest(spins(4).filter((s) => s[0] !== s[1]), chip(ising, 0)).best;
  return (whole - broken) / 2;
}

/** D-Wave's uniform_torque_compensation: 1.414 × RMS coupling × √(average number of couplings per variable). */
export function defaultStrength(J: number[][]) {
  const couplings = J.flatMap((row) => row.filter((value) => value !== 0));
  return 1.414 * Math.sqrt(couplings.reduce((s, v) => s + v * v, 0) / couplings.length) * Math.sqrt((2 * couplings.length) / J.length);
}

const costs = [1, 2, 3];
const ks = ['1', '2'], penalties = ['0.5', '1.5', '2', '4', '8'], strengths = ['0', '0.5', '1', '1.5', '2', '4'];
const options = (values: string[]) => values.map((value) => ({ value, label: value }));

const items = (x: number[]) => {
  const on = x.flatMap((v, i) => (v ? [i + 1] : []));
  if (!on.length) return 'no item';
  return on.length === 1 ? `item ${on[0]}` : `items ${on.slice(0, -1).join(', ')} and ${on.at(-1)}`;
};
const share = (good: number, all: number, yes: string, no: string) => (good === all ? yes : good ? `${no} in some of them (a tie)` : no);
const solve = (k: number, P: number) => lowest(states(3), (x) => quboEnergy(pick(costs, k, P), x));

export const mathLab: MathLab = {
  controls: [
    { key: 'k', label: 'Pick exactly this many items (costs 1, 2 and 3)', initial: '2', options: options(ks) },
    { key: 'penalty', label: 'Penalty weight P', initial: '4', options: options(penalties) },
    { key: 'strength', label: 'Chain strength (item 1 sits on two qubits)', initial: '2', options: options(strengths) },
  ],
  run: (values) => {
    if (!ks.includes(values.k) || !penalties.includes(values.penalty) || !strengths.includes(values.strength)) throw new InputError('Choose from the menus.');
    const k = Number(values.k), P = Number(values.penalty), ising = toIsing(pick(costs, k, P)), edge = threshold(ising);
    const logical = solve(k, P), physical = lowest(spins(4), chip(ising, Number(values.strength)));
    const describe = ([a1, a2, b, c]: number[]) => {
      const bit = (s: number) => (s + 1) / 2;
      return a1 === a2 ? `${items([bit(a1), bit(b), bit(c)])}, chain whole` : `qubits of item 1 say ${bit(a1)} and ${bit(a2)}, items 2 and 3 say ${bit(b)} and ${bit(c)}`;
    };
    return [
      { label: 'The penalty weight that keeps the rule must be above', value: String(costs[k - 1]) },
      { label: 'Lowest answers, found by trying all 8', value: logical.states.map((x) => `${items(x)} (total ${logical.best})`).join('\n') },
      { label: `The rule “exactly ${k}” in those answers`, value: share(logical.states.filter((x) => x.reduce((a, b) => a + b) === k).length, logical.states.length, 'kept', 'broken') },
      { label: 'The chain strength that keeps the chain whole must be above', value: edge < 0 ? 'any value, 0 too' : String(edge) },
      { label: 'Lowest chip states, found by trying all 16', value: physical.states.map((s) => `${describe(s)} (total ${physical.best})`).join('\n') },
      { label: 'Item 1’s chain in those states', value: share(physical.states.filter((s) => s[0] === s[1]).length, physical.states.length, 'whole', 'broken') },
      { label: 'D-Wave’s default chain strength, from the Ising couplings', value: defaultStrength(ising.J).toFixed(2) },
    ];
  },
};

const picked = items(solve(2, 1.5).states[0]);
const choices = ['Item 1 only', 'Items 1 and 2', 'All three items'];

export const guess = makeGuess({
  question: 'Items cost 1, 2 and 3. You must pick exactly two, and the penalty weight is 1.5. What does the lowest answer pick?',
  choices,
  answer: ['item 1', 'items 1 and 2', 'items 1, 2 and 3'].indexOf(picked),
  why: 'Item 1 alone costs 1 and pays a penalty of 1.5, a total of 2.5. Items 1 and 2 cost 3. So breaking the rule is cheaper.',
});
