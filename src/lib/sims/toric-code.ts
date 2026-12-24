// Kitaev's toric code on an L by L torus: one data qubit on each edge, an X check at each vertex, a Z check on each face.
// Pauli bookkeeping only: which checks an error pattern flips, and which stored qubit a pattern with no lit check
// acts on. No state vector, no heat, no decoder.
import { makeGuess } from '../guess.ts';

export const SIZES = [3, 4, 5];

// Edge h(r, c) joins vertex (r, c) to (r, c + 1); edge v(r, c) joins (r, c) to (r + 1, c). All indices wrap.
export const h = (L: number, r: number, c: number) => ((r + L) % L) * L + ((c + L) % L);
export const v = (L: number, r: number, c: number) => L * L + h(L, r, c);

const each = <T>(n: number, f: (i: number) => T) => Array.from({ length: n }, (_, i) => f(i));
const grid = <T>(L: number, f: (r: number, c: number) => T) => each(L * L, (i) => f(Math.floor(i / L), i % L));

/** The four edges of each X check (vertex) and each Z check (face). */
export const vertices = (L: number) => grid(L, (r, c) => [h(L, r, c), h(L, r, c - 1), v(L, r, c), v(L, r - 1, c)]);
export const faces = (L: number) => grid(L, (r, c) => [h(L, r, c), h(L, r + 1, c), v(L, r, c), v(L, r, c + 1)]);

const odd = (support: number[], errors: ReadonlySet<number>) => support.filter((e) => errors.has(e)).length % 2 === 1;

/** Indices of the checks that an error pattern flips. */
export const lit = (checks: number[][], errors: ReadonlySet<number>) =>
  checks.flatMap((support, i) => (odd(support, errors) ? [i] : []));

/** The two stored qubits: a Z loop and an X loop for each, meeting on one edge. */
export const logicals = (L: number) => [
  { z: each(L, (c) => h(L, 0, c)), x: each(L, (r) => h(L, r, 0)) },
  { z: each(L, (r) => v(L, r, 0)), x: each(L, (c) => v(L, 0, c)) },
];

/** Rank over the two-element field, each row written as a set of bits. */
function rank(rows: number[][]) {
  const basis: bigint[] = [];
  for (const support of rows) {
    let row = support.reduce((bits, e) => bits ^ (1n << BigInt(e)), 0n);
    for (const b of basis) if ((row ^ b) < row) row ^= b;
    if (row) { basis.push(row); basis.sort((a, b) => (a < b ? 1 : -1)); }
  }
  return basis.length;
}

export function counts(L: number) {
  const qubits = 2 * L * L, independent = rank(vertices(L)) + rank(faces(L));
  return { qubits, checks: 2 * L * L, independent, stored: qubits - independent };
}

/**
 * Which stored qubits a pattern of one error type acts on, or null while any check of that type is lit.
 * A Z pattern is read against each X loop, an X pattern against each Z loop: odd overlap means it acts.
 */
export function acts(L: number, type: 'x' | 'z', errors: ReadonlySet<number>): number[] | null {
  if (lit(type === 'z' ? vertices(L) : faces(L), errors).length) return null;
  return logicals(L).flatMap((q, i) => (odd(type === 'z' ? q.x : q.z, errors) ? [i + 1] : []));
}

export function verdict(L: number, type: 'x' | 'z', errors: ReadonlySet<number>) {
  const name = type === 'z' ? 'Z' : 'X', checks = type === 'z' ? 'vertex' : 'face';
  if (!errors.size) return `No ${name} errors.`;
  const on = acts(L, type, errors);
  if (!on) {
    const n = lit(type === 'z' ? vertices(L) : faces(L), errors).length;
    return `${n} ${checks} checks lit: the ${name} errors do not close into loops, so there is no verdict yet.`;
  }
  if (!on.length) return `No ${checks} check lit, and nothing stored changes: the ${name} errors are a product of checks.`;
  const effect = type === 'z' ? 'a phase flip (Z)' : 'a bit flip (X)';
  return `No ${checks} check lit, yet the ${name} errors apply ${effect} to stored qubit ${on.join(' and to stored qubit ')}.`;
}

export const edgeName = (L: number, e: number) => {
  const across = e < L * L, i = e % (L * L), r = Math.floor(i / L), c = i % L;
  return across
    ? `Edge across, row ${r + 1}, from column ${c + 1} to ${((c + 1) % L) + 1}`
    : `Edge down, column ${c + 1}, from row ${r + 1} to ${((r + 1) % L) + 1}`;
};

// One error flips two checks of its type, and parity adds, so no pattern of any size lights an odd number.
const alwaysEven = vertices(3).flat().every((e) => lit(vertices(3), new Set([e])).length % 2 === 0);

export const guess = makeGuess({
  question: 'On this donut-shaped grid you may put Z errors on any edges you like. Can exactly one vertex check light up?',
  choices: ['No: the number lit is always even', 'Yes: put one error at the rim of the drawing', 'Yes: draw a long enough line of errors'],
  answer: alwaysEven ? 0 : 1,
  why: 'Tap any edges in the lab below: the lit count of each check type stays even. Every edge touches two vertex checks, and the drawing has no rim, because opposite sides are joined.',
});
