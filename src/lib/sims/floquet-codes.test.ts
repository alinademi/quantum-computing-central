import test from 'node:test';
import assert from 'node:assert/strict';
import { hexagons, checks, hexagonReadings, fixedSetLogicals, runningLogicals, mathLab, guess } from './floquet-codes.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Counting, on a second copy of the 18-qubit honeycomb torus built here with other coordinates:
// cell (i, j) holds sites A and B, and A(i, j) joins B(i, j), B(i-1, j) and B(i, j-1).
const wrap = (n: number) => ((n % 3) + 3) % 3;
const A = (i: number, j: number) => 2 * (3 * wrap(i) + wrap(j)), B = (i: number, j: number) => A(i, j) + 1;
const rings: { sites: number[]; color: number }[] = [];
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
  rings.push({ color: wrap(i - j), sites: [A(i, j), B(i, j), A(i + 1, j), B(i + 1, j - 1), A(i + 1, j - 1), B(i, j - 1)] });
const links: { a: number; b: number; color: number }[] = [];
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (const b of [B(i, j), B(i - 1, j), B(i, j - 1)]) {
  const a = A(i, j);
  const sides = rings.filter((r) => r.sites.some((s, k) => (s === a && (r.sites[(k + 1) % 6] === b || r.sites[(k + 5) % 6] === b))));
  assert.equal(sides.length, 2);
  links.push({ a, b, color: 3 - sides[0].color - sides[1].color });
}

// A Pauli on 18 qubits as [X bits, Z bits]; signs are not needed to count.
type P = [number, number];
const ones = (n: number) => { let c = 0; for (; n; n &= n - 1) c++; return c; };
const anti = (p: P, q: P) => (ones(p[0] & q[1]) + ones(p[1] & q[0])) % 2 === 1;
const times = (p: P, q: P): P => [p[0] ^ q[0], p[1] ^ q[1]];
const pauli = (letter: number, sites: number[]): P => {
  const mask = sites.reduce((m, s) => m | (1 << s), 0);
  return [letter === 2 ? 0 : mask, letter === 0 ? 0 : mask];
};
function independent(list: P[]): P[] {
  const basis: { row: bigint; p: P }[] = [], kept: P[] = [];
  for (const p of list) {
    let row = (BigInt(p[1]) << 18n) | BigInt(p[0]);
    for (const b of basis) if ((row ^ b.row) < row) row ^= b.row;
    if (row) { basis.push({ row, p }); basis.sort((x, y) => (x.row > y.row ? -1 : 1)); kept.push(p); }
  }
  return kept;
}
const ofColor = (c: number) => links.filter((l) => l.color === c).map((l) => pauli(c, [l.a, l.b]));

test('Given the second copy of the torus, then it is a 3-coloured honeycomb', () => {
  assert.equal(links.length, 27);
  for (let q = 0; q < 18; q++) {
    assert.deepEqual(links.filter((l) => l.a === q || l.b === q).map((l) => l.color).sort(), [0, 1, 2]);
    assert.deepEqual(rings.filter((r) => r.sites.includes(q)).map((r) => r.color).sort(), [0, 1, 2]);
  }
});

test('Given all 27 checks as one fixed set, then no logical qubit is left', () => {
  const gauge = independent([0, 1, 2].flatMap(ofColor));
  // Pair off anticommuting generators; what is left commutes with everything and is the stabilizer.
  let rest = gauge, pairs = 0;
  const stabilizers: P[] = [];
  while (rest.length) {
    const [p, ...others] = rest;
    const partner = others.find((q) => anti(p, q));
    if (!partner) { stabilizers.push(p); rest = others; continue; }
    pairs++;
    rest = others.filter((q) => q !== partner).map((q) => {
      let r = q;
      if (anti(r, partner)) r = times(r, p);
      if (anti(q, p)) r = times(r, partner);
      return r;
    });
  }
  assert.deepEqual([gauge.length, stabilizers.length, pairs], [26, 10, 8]);
  assert.equal(18 - stabilizers.length - pairs, 0);
  assert.equal(fixedSetLogicals(), 0);
});

test('Given the checks run in turn from a blank start, then two logical qubits remain', () => {
  let group: P[] = [];
  const left: number[] = [];
  for (let round = 0; round < 12; round++) {
    for (const check of ofColor(round % 3)) {
      const bad = group.filter((g) => anti(g, check));
      if (bad.length) group = [...group.filter((g) => !anti(g, check)), ...bad.slice(1).map((g) => times(g, bad[0])), check];
      else group = independent([...group, check]);
    }
    left.push(18 - independent(group).length);
  }
  assert.deepEqual(left, [9, 6, 4, 2, 2, 2, 2, 2, 2, 2, 2, 2]);
  assert.deepEqual(left.map((_, i) => runningLogicals(i + 1)), left);
  // The group after sub-round 12 (ZZ) is those 9 checks and the 9 hexagons, 16 of them independent.
  const hex = rings.map((r) => pauli(r.color, r.sites));
  assert.equal(independent([...ofColor(2), ...hex]).length, 16);
  assert.equal(independent([...group, ...hex]).length, 16);
});

// The lab's flips, against a state vector that really measures the checks. XX, YY, ZZ, X, Z and XZ are
// all real matrices, so real amplitudes are enough.
const SIZE = 1 << 18;
function apply(state: Float64Array, letter: number, sites: number[]): Float64Array {
  const [x, z] = pauli(letter, sites), out = new Float64Array(SIZE);
  const sign = letter === 1 && sites.length === 2 ? -1 : 1; // Y⊗Y = -(XZ)⊗(XZ)
  for (let i = 0; i < SIZE; i++) out[i ^ x] = (ones(i & z) % 2 ? -sign : sign) * state[i];
  return out;
}
function simulate(qubit: number, error: number, when: number): number[][] {
  let state: Float64Array = new Float64Array(SIZE);
  state[0] = 1;
  let seed = 7;
  const outcomes: number[][] = [];
  for (let round = 0; round < 12; round++) {
    if (round === 6 + when) state = apply(state, error, [qubit]);
    outcomes.push(checks.map((check) => {
      if (check.color !== round % 3) return 0;
      const flipped = apply(state, check.color, check.qubits);
      let mean = 0;
      for (let i = 0; i < SIZE; i++) mean += state[i] * flipped[i];
      seed = (seed * 48271) % 2147483647;
      const minus = seed / 2147483647 > (1 + mean) / 2 ? 1 : 0;
      const scale = Math.sqrt((1 + (minus ? -mean : mean)) / 2) * 2;
      for (let i = 0; i < SIZE; i++) state[i] = (state[i] + (minus ? -flipped[i] : flipped[i])) / scale;
      return minus;
    }));
  }
  return hexagons.map((hexagon) => {
    const values: number[] = [];
    for (let first = (hexagon.color + 1) % 3; first + 1 < 12; first += 3) {
      let value = 0;
      checks.forEach((check, i) => {
        if (!check.qubits.every((q) => hexagon.qubits.includes(q))) return;
        value ^= outcomes[first][i] ^ outcomes[first + 1][i];
      });
      values.push(value);
    }
    return values.map((v) => v ^ values[0]); // 1 = differs from the first reading
  });
}

test('Given the model torus, then each hexagon has six sides, three of each other colour', () => {
  assert.equal(checks.length, 27);
  for (const { color, qubits } of hexagons) {
    const sides = checks.filter((c) => c.qubits.every((q) => qubits.includes(q))).map((c) => c.color);
    assert.deepEqual(sides.sort(), [0, 1, 2].filter((c) => c !== color).flatMap((c) => [c, c, c]));
  }
});

test('Given one error, then the state vector shows the same hexagon flips as the model', () => {
  for (const [qubit, error, when] of [[0, 0, 0], [0, 0, 2], [0, 1, 0], [0, 2, 1], [7, 0, 1], [7, 1, 1], [13, 2, 2], [13, 2, 0]])
    assert.deepEqual(simulate(qubit, error, when), hexagonReadings(qubit, error, when), `qubit ${qubit} error ${error} when ${when}`);
});

test('Given any one error, then two hexagons flip for good and the third at most for one reading', () => {
  for (let qubit = 0; qubit < 18; qubit++) for (let error = 0; error < 3; error++) for (let when = 0; when < 3; when++) {
    hexagonReadings(qubit, error, when).forEach((values, i) => {
      const { color, qubits } = hexagons[i];
      const stays = values.at(-1) === 1, blinks = !stays && values.includes(1);
      assert.equal(stays, qubits.includes(qubit) && color !== error);
      assert.equal(blinks, qubits.includes(qubit) && color === error && when === (color + 2) % 3);
      if (blinks) assert.equal(values.filter(Boolean).length, 1);
    });
  }
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows name the hexagons that change', () => {
  assert.deepEqual(defaults(mathLab), { qubit: '1', error: '0', when: '0' });
  const x = rows({});
  assert.match(x['This qubit is a corner of'], /^\d \([XYZ]\), \d \([XYZ]\), \d \([XYZ]\)$/);
  assert.match(x['Hexagon values that flip and stay flipped'], /^\d \([YZ]\), \d \([YZ]\)$/);
  assert.equal(x['Hexagon values that flip for one reading only'], 'none');
  assert.match(rows({ when: '2' })['Hexagon values that flip for one reading only'], /^\d \(X\)$/);
  assert.equal(x['Logical qubits if all 27 checks are one fixed set'], '0');
  assert.equal(x['Logical qubits when the checks take turns'], '2');
  for (const bad of [{ qubit: '19' }, { error: '3' }, { when: 'x' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
  assert.throws(() => hexagonReadings(18, 0, 0), InputError);
  assert.throws(() => runningLogicals(-1), InputError);
});

test('Given the fixed reading of the checks, then the guess answer is none', () => {
  assert.equal(guess.choices[guess.answer], 'None');
});
