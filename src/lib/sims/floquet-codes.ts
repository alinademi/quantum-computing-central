// The honeycomb code on a torus of 9 hexagons and 18 qubits. Each side of a hexagon is a check: XX, YY
// or ZZ, by its colour. The sides are measured colour by colour. Perfect measurements, at most one
// Pauli error, signs ignored when counting. Decoding, boundaries and noise rates are not modelled.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

const LETTERS = ['X', 'Y', 'Z'];
const wrap = (n: number) => ((n % 3) + 3) % 3;
// Hexagons are the points of a 3×3 triangular grid on a torus; qubits are its 18 triangles.
const points = [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => [i, j]));
const corner = (i: number, j: number) => 3 * wrap(i) + wrap(j);
const triangles = points.flatMap(([i, j]) => [
  [corner(i, j), corner(i + 1, j), corner(i, j + 1)],
  [corner(i + 1, j), corner(i, j + 1), corner(i + 1, j + 1)],
]);

/** Colour 0, 1, 2 is also the letter X, Y, Z of the hexagon's value. */
export const hexagons = points.map(([i, j], h) => ({
  color: wrap(i - j),
  qubits: triangles.flatMap((t, q) => (t.includes(h) ? [q] : [])),
}));

/** Two qubits share a side when their triangles share two points; the side takes the third colour. */
export const checks = triangles.flatMap((a, p) => triangles.slice(p + 1).flatMap((b, k) => {
  const shared = a.filter((h) => b.includes(h));
  return shared.length === 2 ? [{ qubits: [p, p + 1 + k], color: 3 - hexagons[shared[0]].color - hexagons[shared[1]].color }] : [];
}));

// A Pauli on 18 qubits as one bit row: X parts low, Z parts high. Y has both.
const row = (letter: number, qubits: number[]) =>
  qubits.reduce((sum, q) => sum | (letter === 2 ? 0n : 1n << BigInt(q)) | (letter === 0 ? 0n : 1n << BigInt(q + 18)), 0n);
const anticommute = (a: bigint, b: bigint) => [...((a & (b >> 18n)) ^ ((a >> 18n) & b) & 0x3ffffn).toString(2)].filter((c) => c === '1').length % 2 === 1;
function rank(rows: bigint[]): number {
  const basis: bigint[] = [];
  for (let r of rows) {
    for (const b of basis) if ((r ^ b) < r) r ^= b;
    if (r) { basis.push(r); basis.sort((x, y) => (x > y ? -1 : 1)); }
  }
  return basis.length;
}
const checkRow = (c: (typeof checks)[number]) => row(c.color, c.qubits);

/** Logical qubits of the subsystem code made of all 27 checks: n - stabilizers - gauge qubits. */
export function fixedSetLogicals(): number {
  const all = checks.map(checkRow);
  // The rank of the table "which checks anticommute" is twice the number of gauge qubits.
  const gaugeQubits = rank(all.map((a) => all.reduce((bits, b, i) => (anticommute(a, b) ? bits | (1n << BigInt(i)) : bits), 0n))) / 2;
  const stabilizers = rank(all) - 2 * gaugeQubits;
  return 18 - stabilizers - gaugeQubits;
}

/** Logical qubits left after this many sub-rounds (XX, then YY, then ZZ, …), starting from nothing known. */
export function runningLogicals(subrounds: number): number {
  if (!(Number.isInteger(subrounds) && subrounds >= 0)) throw new InputError('Choose a whole number of sub-rounds.');
  let group: bigint[] = [];
  for (let t = 0; t < subrounds; t++)
    for (const check of checks.filter((c) => c.color === t % 3).map(checkRow)) {
      const bad = group.filter((g) => anticommute(g, check));
      if (bad.length) group = [...group.filter((g) => !anticommute(g, check)), ...bad.slice(1).map((g) => g ^ bad[0]), check];
      else if (rank([...group, check]) > group.length) group.push(check);
    }
  return 18 - group.length;
}

/**
 * For each hexagon, its readings one after another, 1 where a reading differs from the value before the
 * error. The error strikes just before sub-round 6 + when. A hexagon of colour c is read from the sides
 * of colour c+1 and then, one sub-round later, colour c+2.
 */
export function hexagonReadings(qubit: number, error: number, when: number): number[][] {
  if (![qubit, error, when].every(Number.isInteger) || qubit < 0 || qubit > 17 || error < 0 || error > 2 || when < 0 || when > 2)
    throw new InputError('Choose from the menus.');
  const flipped = (t: number, check: (typeof checks)[number]) =>
    t >= 6 + when && check.qubits.includes(qubit) && check.color !== error ? 1 : 0;
  return hexagons.map((hexagon) => {
    const values: number[] = [];
    for (let first = (hexagon.color + 1) % 3; first + 1 < 12; first += 3)
      values.push(checks.filter((c) => c.qubits.every((q) => hexagon.qubits.includes(q)))
        .reduce((v, c) => v ^ (c.color === first % 3 ? flipped(first, c) : flipped(first + 1, c)), 0));
    return values;
  });
}

const names = (list: number[]) => list.map((h) => `${h + 1} (${LETTERS[hexagons[h].color]})`).join(', ') || 'none';
const options = (labels: string[], first = 0) => labels.map((label, i) => ({ value: String(i + first), label }));
const fixed = fixedSetLogicals(), running = runningLogicals(4);

export const mathLab: MathLab = {
  controls: [
    { key: 'qubit', label: 'Qubit that is hit', initial: '1', options: options(triangles.map((_, i) => String(i + 1)), 1) },
    { key: 'error', label: 'Error', initial: '0', options: options(LETTERS) },
    { key: 'when', label: 'When it strikes', initial: '0', options: options(LETTERS.map((l) => `Just before the ${l}${l} sides are measured`)) },
  ],
  run: ({ qubit, error, when }) => {
    const readings = hexagonReadings(Number(qubit) - 1, Number(error), Number(when));
    const all = hexagons.map((_, h) => h);
    return [
      { label: 'This qubit is a corner of', value: names(all.filter((h) => hexagons[h].qubits.includes(Number(qubit) - 1))) },
      { label: 'Hexagon values that flip and stay flipped', value: names(all.filter((h) => readings[h].at(-1) === 1)) },
      { label: 'Hexagon values that flip for one reading only', value: names(all.filter((h) => readings[h].at(-1) === 0 && readings[h].includes(1))) },
      { label: 'Logical qubits if all 27 checks are one fixed set', value: String(fixed) },
      { label: 'Logical qubits when the checks take turns', value: String(running) },
    ];
  },
};

export const guess = makeGuess({
  question: 'The honeycomb code here has 18 qubits and 27 two-qubit checks. Read all the checks as one fixed set. How many logical qubits does that code store?',
  choices: ['None', 'Two', 'Sixteen'],
  answer: fixed === 0 ? 0 : fixed === 2 ? 1 : 2,
  why: 'The checks disagree with each other so much that no room is left. Run any lab setting and compare the last two rows: taking turns gives two.',
});
