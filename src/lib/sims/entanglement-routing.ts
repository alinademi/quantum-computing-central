// Two small routing questions, in rounds: each link gets one try per round and succeeds with a fixed chance,
// each swap succeeds with a fixed chance, stored pairs never fade and news arrives at once.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

// A 2 by 3 grid: stations A B C on top, D E F below. Route from A to F.
const LINKS = ['AB', 'BC', 'DE', 'EF', 'AD', 'BE', 'CF'];
const walk = (at: string, seen: string, used: number[]): number[][] => at === 'F' ? [used] : LINKS.flatMap((link, i) => {
  const next = link[0] === at ? link[1] : link[1] === at ? link[0] : '';
  return next && !seen.includes(next) ? walk(next, seen + next, [...used, i]) : [];
});
export const PATHS = walk('A', 'A', []);

/** Chance per round on the fixed path A, B, C, F: all three links and both swaps. */
export const fixedPath = (p: number, q: number): number => p ** 3 * q ** 2;

/** Chance per round when everyone hears which links worked and then takes a shortest working path. */
export function chooseAfter(p: number, q: number): number {
  let total = 0;
  for (let up = 0; up < 2 ** LINKS.length; up++) {
    const count = LINKS.reduce((n, _, i) => n + ((up >> i) & 1), 0);
    const open = PATHS.filter((path) => path.every((i) => (up >> i) & 1));
    if (open.length) total += p ** count * (1 - p) ** (LINKS.length - count) * q ** (Math.min(...open.map((path) => path.length)) - 1);
  }
  return total;
}

export type Order = 'left' | 'right' | 'soon';

/** Mean number of rounds for a chain of three links, solved exactly as a Markov chain.
 *  `soon` swaps as soon as two neighbors are ready; if both swaps are possible at once, the left one goes first.
 *  A failed swap loses both pairs it used. */
export function meanRounds(p: number[], s: number, order: Order): number {
  // A state is the three links as a bit mask of what is held, plus which neighbors are already joined (0 none, 1 left, 2 right).
  const id = (ready: number, joined: number) => joined * 8 + ready;
  type Next = [chance: number, state: number | null];
  const swap = (ready: number, joined: number): Next[] => {
    if (joined === 0) {
      const left = order !== 'right' && (ready & 3) === 3;
      const right = !left && order !== 'left' && (ready & 6) === 6;
      if (!left && !right) return [[1, id(ready, 0)]];
      const rest = ready & (left ? ~3 : ~6);
      return [...swap(rest, left ? 1 : 2).map(([c, n]): Next => [s * c, n]), [1 - s, id(rest, 0)]];
    }
    const other = joined === 1 ? 4 : 1;
    return ready & other ? [[s, null], [1 - s, id(0, 0)]] : [[1, id(ready, joined)]];
  };
  const step = (state: number): Next[] => {
    const ready = state % 8, joined = Math.floor(state / 8);
    const used = joined === 1 ? 3 : joined === 2 ? 6 : 0;
    const need = [0, 1, 2].filter((i) => !((ready | used) & (1 << i)));
    return Array.from({ length: 2 ** need.length }, (_, hit) => {
      let chance = 1, next = ready;
      need.forEach((i, k) => {
        if ((hit >> k) & 1) { chance *= p[i]; next |= 1 << i; } else chance *= 1 - p[i];
      });
      return swap(next, joined).map(([c, n]): Next => [chance * c, n]);
    }).flat();
  };
  // Mean rounds from state x: E(x) = 1 + sum of chance × E(next). Solve the linear system by elimination.
  const states = [id(0, 0)];
  const rows: Next[][] = [];
  for (let k = 0; k < states.length; k++) {
    rows.push(step(states[k]));
    for (const [chance, next] of rows[k]) if (next !== null && chance > 0 && !states.includes(next)) states.push(next);
  }
  const n = states.length;
  const m = rows.map((row, i) => {
    const line = Array<number>(n + 1).fill(0);
    line[i] = 1;
    line[n] = 1;
    for (const [chance, next] of row) if (next !== null && chance > 0) line[states.indexOf(next)] -= chance;
    return line;
  });
  for (let col = n - 1; col > 0; col--)
    for (let row = 0; row < col; row++) {
      const f = m[row][col] / m[col][col];
      if (f) for (let k = 0; k <= n; k++) m[row][k] -= f * m[col][k];
    }
  return m[0][n] / m[0][0];
}

const CHAINS: Record<string, number[]> = { 'weak-right': [0.9, 0.9, 0.1], even: [0.5, 0.5, 0.5], 'weak-left': [0.1, 0.9, 0.9] };
const GRID_P = ['0.3', '0.6', '0.9'], GRID_Q = ['0.5', '0.9', '1'];

function parse({ p, q, chain }: MathValues) {
  if (!(GRID_P.includes(p) && GRID_Q.includes(q) && Object.hasOwn(CHAINS, chain))) throw new InputError('Choose one of the listed settings.');
  return { p: Number(p), q: Number(q), links: CHAINS[chain] };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'p', label: 'Grid: chance that a link works in a round', initial: '0.9', options: GRID_P.map((v) => ({ value: v, label: v })) },
    { key: 'q', label: 'Grid: chance that a swap works', initial: '0.9', options: GRID_Q.map((v) => ({ value: v, label: v })) },
    { key: 'chain', label: 'Chain: link chances from left to right (each swap works half the time)', initial: 'even', options: Object.entries(CHAINS).map(([value, c]) => ({ value, label: c.join(', ') })) },
  ],
  run: (values) => {
    const { p, q, links } = parse(values);
    return [
      { label: 'Grid: chance per round, one path fixed in advance', value: fixedPath(p, q).toFixed(3) },
      { label: 'Grid: chance per round, path chosen after hearing', value: chooseAfter(p, q).toFixed(3) },
      { label: 'Chain: mean rounds, left swap first', value: meanRounds(links, 0.5, 'left').toFixed(1) },
      { label: 'Chain: mean rounds, right swap first', value: meanRounds(links, 0.5, 'right').toFixed(1) },
      { label: 'Chain: mean rounds, swap as soon as possible', value: meanRounds(links, 0.5, 'soon').toFixed(1) },
    ];
  },
};

const CHOICES = [0.2, 0.4, 0.8];
const after = chooseAfter(0.6, 0.9);
export const guess = makeGuess({
  question: 'A grid of 2 by 3 stations. Each link works in 60% of rounds and each swap works 90% of the time. One 3-link path, fixed in advance, delivers a pair in about 0.175 of rounds. About what, if the path is chosen after hearing which links worked?',
  choices: CHOICES.map((c) => 'About ' + c),
  answer: CHOICES.reduce((best, c, i) => Math.abs(c - after) < Math.abs(CHOICES[best] - after) ? i : best, 0),
  why: 'There are four paths from corner to corner, and any one of them will do. The chance is ' + after.toFixed(3) + '.',
});
