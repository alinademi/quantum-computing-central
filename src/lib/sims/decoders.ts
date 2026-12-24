// Four decoders on one small patch: the distance-3 surface code, bit flips only, perfect checks.
// Belief passing here updates every message at once and stops after 30 rounds; union-find grows all
// odd clusters together. Other versions can do better or worse. Neural decoders are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

// Qubits 0 to 8 in a 3×3 square, row by row. Checks A, B, C, D.
const CHECKS = [[0, 1, 3, 4], [4, 5, 7, 8], [2, 5], [3, 6]];
const TOP_ROW = [0, 1, 2];
const QUBITS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const AT = QUBITS.map((q) => CHECKS.flatMap((c, i) => (c.includes(q) ? [i] : [])));
const ERRORS = Array.from({ length: 512 }, (_, m) => QUBITS.filter((q) => m & (1 << q)));
/** A check pattern as four characters, A to D: '1' for a lit check. */
const pattern = (flips: number[]) => CHECKS.map((c) => c.filter((q) => flips.includes(q)).length % 2).join('');
const side = (flips: number[]) => flips.filter((q) => TOP_ROW.includes(q)).length % 2;
const PATTERNS = [...new Set(ERRORS.map(pattern))];

export const DECODERS = [
  ['matching', 'Matching'],
  ['unionfind', 'Union-find'],
  ['bp', 'Belief passing alone'],
  ['bposd', 'Belief passing, then ordered statistics'],
] as const;
export type Decoder = (typeof DECODERS)[number][0];

/** Fewest flips that light exactly this pattern, which is what matching finds when all flips are equally likely. */
function matching(s: string): number[] {
  return ERRORS.filter((e) => pattern(e) === s).sort((a, b) => a.length - b.length)[0];
}

function unionFind(s: string): number[] {
  // Each qubit is a link between its two checks, or between its one check and its own point on the edge.
  const ends = AT.map((c, q) => [c[0], c.length === 2 ? c[1] : 4 + q]);
  const points = [...new Set(ends.flat())];
  const grown = QUBITS.map(() => 0); // 0, half, whole
  for (;;) {
    const root = new Map(points.map((v) => [v, v]));
    const find = (v: number): number => (root.get(v) === v ? v : find(root.get(v)!));
    ends.forEach(([a, b], q) => grown[q] === 2 && root.set(find(a), find(b)));
    const clusters = [...new Set(points.map(find))].map((r) => points.filter((v) => find(v) === r));
    const odd = clusters.filter((c) => c.every((v) => v < 4) && c.filter((v) => s[v] === '1').length % 2 === 1);
    if (!odd.length) break;
    const add = QUBITS.map((q) => odd.reduce((n, c) => n + ends[q].filter((v) => c.includes(v)).length, 0));
    QUBITS.forEach((q) => (grown[q] = Math.min(2, grown[q] + add[q])));
  }
  // Peel: build a forest in the grown links, rooted at edge points first, and settle it from the leaves in.
  const whole = QUBITS.filter((q) => grown[q] === 2);
  const roots = [...points].sort((a, b) => (b >= 4 ? 1 : 0) - (a >= 4 ? 1 : 0) || a - b);
  const seen = new Set<number>(), tree: [number, number, number][] = [];
  for (const r of roots) {
    if (seen.has(r)) continue;
    seen.add(r);
    const queue = [r];
    while (queue.length) {
      const v = queue.shift()!;
      for (const q of whole) {
        const i = ends[q].indexOf(v);
        if (i < 0 || seen.has(ends[q][1 - i])) continue;
        seen.add(ends[q][1 - i]);
        tree.push([v, ends[q][1 - i], q]);
        queue.push(ends[q][1 - i]);
      }
    }
  }
  const left = points.map(() => 0), marks = new Map(points.map((v) => [v, v < 4 ? Number(s[v]) : 0]));
  const fix: number[] = [];
  for (const [v, w, q] of tree.reverse()) {
    if (!marks.get(w)) continue;
    fix.push(q);
    marks.set(w, 0);
    marks.set(v, marks.get(v)! ^ 1);
  }
  return fix.sort((a, b) => a - b);
}

/**
 * Sum-product belief passing. belief[q] is the log-odds that qubit q is not flipped; negative means
 * "flipped". Stops as soon as the flips it believes in light exactly the pattern.
 */
export function beliefPropagation(s: string, p: number): { flips: number[]; fits: boolean; belief: number[] } {
  const prior = Math.log((1 - p) / p);
  const toCheck = CHECKS.map((c) => QUBITS.map((q) => (c.includes(q) ? prior : 0)));
  let flips: number[] = [], belief: number[] = [];
  for (let round = 0; round < 30; round++) {
    const toQubit = CHECKS.map((c, i) => QUBITS.map((q) => {
      if (!c.includes(q)) return 0;
      const product = c.filter((o) => o !== q).reduce((x, o) => x * Math.tanh(toCheck[i][o] / 2), s[i] === '1' ? -1 : 1);
      return 2 * Math.atanh(Math.max(-1 + 1e-15, Math.min(1 - 1e-15, product)));
    }));
    belief = QUBITS.map((q) => prior + AT[q].reduce((sum, i) => sum + toQubit[i][q], 0));
    flips = QUBITS.filter((q) => belief[q] < 0);
    if (pattern(flips) === s) return { flips: flips.map((q) => q + 1), fits: true, belief };
    CHECKS.forEach((c, i) => c.forEach((q) => (toCheck[i][q] = belief[q] - toQubit[i][q])));
  }
  return { flips: flips.map((q) => q + 1), fits: false, belief };
}

/** Ordered statistics, order 0: flip only qubits from the most suspect set whose check patterns are independent. */
function ordered(s: string, belief: number[]): number[] {
  const order = [...QUBITS].sort((a, b) => Math.round((belief[a] - belief[b]) * 1e9) || a - b);
  const bits = (checks: number[]) => checks.reduce((m, i) => m | (1 << i), 0);
  const basis: { column: number; used: number }[] = [];
  const reduce = (column: number, used: number) => {
    for (const b of basis) if (column & (b.column & -b.column)) { column ^= b.column; used ^= b.used; }
    return { column, used };
  };
  for (const q of order) {
    const next = reduce(bits(AT[q]), 1 << q);
    if (next.column) basis.push(next);
  }
  const { used } = reduce(bits([0, 1, 2, 3].filter((i) => s[i] === '1')), 0);
  return QUBITS.filter((q) => used & (1 << q));
}

/** The qubits (1 to 9) a decoder proposes to flip. Plain belief passing may propose a set that does not fit. */
export function decode(decoder: Decoder, s: string, p: number): number[] {
  if (!DECODERS.some(([id]) => id === decoder) || !/^[01]{4}$/.test(s) || !(p > 0 && p < 0.5)) throw new InputError('Choose from the menus.');
  if (decoder === 'matching') return matching(s).map((q) => q + 1);
  if (decoder === 'unionfind') return unionFind(s).map((q) => q + 1);
  const passed = beliefPropagation(s, p);
  if (decoder === 'bp' || passed.fits) return passed.flips;
  return ordered(s, passed.belief).map((q) => q + 1);
}

const weight = (flips: number, p: number) => p ** flips * (1 - p) ** (9 - flips);
const fixes = (fix: number[], error: number[]) => pattern(fix) === pattern(error) && side(fix) === side(error);

/** Chance that the fix does not undo the error: it leaves checks lit, or changes the stored qubit. */
export function failureChance(decoder: Decoder, p: number): number {
  const answers = new Map(PATTERNS.map((s) => [s, decode(decoder, s, p).map((q) => q - 1)]));
  return ERRORS.reduce((sum, e) => sum + (fixes(answers.get(pattern(e))!, e) ? 0 : weight(e.length, p)), 0);
}

/** The best possible: for each pattern, keep the likelier of its two classes. */
export function bestPossible(p: number): number {
  return PATTERNS.reduce((sum, s) => sum + Math.min(...[0, 1].map((k) =>
    ERRORS.filter((e) => pattern(e) === s && side(e) === k).reduce((t, e) => t + weight(e.length, p), 0))), 0);
}

const percent = (x: number) => `${Number((100 * x).toPrecision(3))}%`;
const RATES = ['0.01', '0.05', '0.1'];
const singlesFixed = (decoder: Decoder, p: number) =>
  QUBITS.filter((q) => fixes(decode(decoder, pattern([q]), p).map((o) => o - 1), [q])).length;

export const mathLab: MathLab = {
  controls: [
    { key: 'decoder', label: 'Decoder', initial: 'matching', options: DECODERS.map(([value, label]) => ({ value, label })) },
    { key: 'p', label: 'Chance that each qubit flips', initial: '0.01', options: RATES.map((value) => ({ value, label: percent(Number(value)) })) },
  ],
  run: ({ decoder, p }) => {
    if (!RATES.includes(p) || !DECODERS.some(([id]) => id === decoder)) throw new InputError('Choose from the menus.');
    const id = decoder as Decoder, rate = Number(p);
    return [
      { label: 'Chance this decoder fails', value: percent(failureChance(id, rate)) },
      { label: 'Best any decoder can do on this patch', value: percent(bestPossible(rate)) },
      { label: 'One qubit with no code, for comparison', value: percent(rate) },
      { label: 'Single flips it fixes (of 9)', value: String(singlesFixed(id, rate)) },
      { label: 'Check patterns it cannot explain (of 16)', value: String(PATTERNS.filter((s) => pattern(decode(id, s, rate).map((q) => q - 1)) !== s).length) },
    ];
  },
};

const unexplained = QUBITS.filter((q) => pattern(decode('bp', pattern([q]), 0.01).map((o) => o - 1)) !== pattern([q])).length;
const CHOICES = [0, 4, 9];

export const guess = makeGuess({
  question: 'This patch has 9 qubits, so 9 possible single flips. This simple version of belief passing updates all its messages together for 30 rounds. For how many of the 9 single flips does it end without an explanation that fits the checks?',
  choices: ['None', '4', 'All 9'],
  answer: CHOICES.indexOf(unexplained),
  why: 'Qubits that sit in the same single check look identical to it, so it flips both or neither. Choose "Belief passing alone" in the lab and read the last two rows.',
});
