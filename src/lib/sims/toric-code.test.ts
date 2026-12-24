import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SIZES, acts, counts, edgeName, faces, guess, h, lit, logicals, v, verdict, vertices } from './toric-code.ts';

const set = (edges: number[]) => new Set(edges);
const bits = (edges: number[]) => edges.reduce((m, e) => m ^ (1 << e), 0);
const edgesOf = (mask: number, n: number) => Array.from({ length: n }, (_, e) => e).filter((e) => mask & (1 << e));
const parity = (m: number) => { let p = 0; for (; m; m &= m - 1) p ^= 1; return p; };

test('the stored space has dimension four, counted on bit strings without using the rank', () => {
  // Given every bit string on the edges, keep those every face check accepts, then merge the ones a vertex check maps
  // into each other. What is left is a basis of the space all checks fix.
  for (const L of [2, 3]) {
    const n = 2 * L * L, faceMasks = faces(L).map(bits), starMasks = vertices(L).map(bits);
    const seen = new Set<number>();
    let classes = 0;
    for (let s = 0; s < 1 << n; s++) {
      if (seen.has(s) || faceMasks.some((f) => parity(s & f))) continue;
      classes++;
      const queue = [s];
      seen.add(s);
      while (queue.length) {
        const x = queue.pop()!;
        for (const a of starMasks) if (!seen.has(x ^ a)) { seen.add(x ^ a); queue.push(x ^ a); }
      }
    }
    assert.equal(classes, 4);
    assert.equal(counts(L).stored, 2);
  }
});

test('counts for every lab size', () => {
  for (const L of SIZES) assert.deepEqual(counts(L), { qubits: 2 * L * L, checks: 2 * L * L, independent: 2 * L * L - 2, stored: 2 });
});

test('every vertex check commutes with every face check, and each edge is in two of each', () => {
  for (const L of [2, ...SIZES]) {
    for (const a of vertices(L)) for (const b of faces(L)) assert.equal(a.filter((e) => b.includes(e)).length % 2, 0);
    for (let e = 0; e < 2 * L * L; e++) {
      assert.equal(lit(vertices(L), set([e])).length, 2);
      assert.equal(lit(faces(L), set([e])).length, 2);
    }
  }
});

test('errors never light an odd number of checks of one type', () => {
  for (let mask = 0; mask < 1 << 18; mask += 7) {
    const errors = set(edgesOf(mask, 18));
    assert.equal(lit(vertices(3), errors).length % 2, 0);
    assert.equal(lit(faces(3), errors).length % 2, 0);
  }
});

test('the logical loops light nothing and pair up: each Z loop anticommutes only with its own X loop', () => {
  for (const L of SIZES) {
    const q = logicals(L);
    q.forEach((a, i) => {
      assert.equal(lit(vertices(L), set(a.z)).length, 0);
      assert.equal(lit(faces(L), set(a.x)).length, 0);
      q.forEach((b, j) => assert.equal(a.z.filter((e) => b.x.includes(e)).length % 2, i === j ? 1 : 0));
      assert.deepEqual(acts(L, 'z', set(a.z)), [i + 1]);
      assert.deepEqual(acts(L, 'x', set(a.x)), [i + 1]);
    });
  }
});

test('a closed pattern does nothing exactly when it is a product of checks, checked against every such product', () => {
  const L = 3, n = 18;
  for (const [type, closed, checks] of [['z', vertices(L), faces(L)], ['x', faces(L), vertices(L)]] as const) {
    const masks = checks.map(bits), products = new Set<number>();
    for (let s = 0; s < 1 << masks.length; s++) products.add(edgesOf(s, masks.length).reduce((m, i) => m ^ masks[i], 0));
    const tests = closed.map(bits), seen = new Set<string>();
    for (let mask = 0; mask < 1 << n; mask++) {
      if (tests.some((t) => parity(mask & t))) continue;
      const on = acts(L, type, set(edgesOf(mask, n)))!;
      assert.equal(on.length === 0, products.has(mask));
      seen.add(on.join());
    }
    assert.deepEqual([...seen].sort(), ['', '1', '1,2', '2']);
  }
});

test('no pattern shorter than L acts on a stored qubit, and one of length L does', () => {
  for (const L of [3, 4]) {
    const n = 2 * L * L;
    for (const type of ['x', 'z'] as const) {
      const walk = (from: number, chosen: number[]) => {
        const on = acts(L, type, set(chosen));
        assert.ok(!on || on.length === 0, chosen.join());
        if (chosen.length < L - 1) for (let e = from; e < n; e++) walk(e + 1, [...chosen, e]);
      };
      walk(0, []);
    }
    assert.deepEqual(acts(L, 'z', set(logicals(L)[0].z)), [1]);
  }
});

test('a Z loop round a region picks up minus one exactly when an odd number of face defects is inside', () => {
  // Given bit-flip errors on a basis state, the loop's value is the parity of the bits on the region's boundary.
  const L = 4;
  for (let seed = 1; seed < 400; seed++) {
    const errors = set(Array.from({ length: 2 * L * L }, (_, e) => e).filter((e) => (seed * (e + 3) * 2654435761) % 97 < 30));
    const inside = [0, 1, 4, 5];
    const boundary = new Map<number, number>();
    for (const f of inside) for (const e of faces(L)[f]) boundary.set(e, (boundary.get(e) ?? 0) + 1);
    const loop = [...boundary].filter(([, times]) => times === 1).map(([e]) => e);
    assert.equal(loop.length, 8);
    const defects = new Set(lit(faces(L), errors));
    assert.equal(loop.filter((e) => errors.has(e)).length % 2, inside.filter((f) => defects.has(f)).length % 2);
  }
});

test('the readout names the failure cases', () => {
  const L = 3;
  assert.equal(verdict(L, 'z', set([])), 'No Z errors.');
  assert.equal(verdict(L, 'z', set([h(L, 0, 0)])), '2 vertex checks lit: the Z errors do not close into loops, so there is no verdict yet.');
  assert.equal(verdict(L, 'x', set(faces(L)[0])), '4 face checks lit: the X errors do not close into loops, so there is no verdict yet.');
  assert.equal(verdict(L, 'x', set(vertices(L)[0])), 'No face check lit, and nothing stored changes: the X errors are a product of checks.');
  assert.equal(verdict(L, 'z', set(logicals(L)[0].z)), 'No vertex check lit, yet the Z errors apply a phase flip (Z) to stored qubit 1.');
  assert.equal(verdict(L, 'x', set([...logicals(L)[0].x, ...logicals(L)[1].x])),
    'No face check lit, yet the X errors apply a bit flip (X) to stored qubit 1 and to stored qubit 2.');
});

test('edge names are distinct and wrap back to 1', () => {
  for (const L of SIZES) assert.equal(new Set(Array.from({ length: 2 * L * L }, (_, e) => edgeName(L, e))).size, 2 * L * L);
  assert.equal(edgeName(3, h(3, 0, 2)), 'Edge across, row 1, from column 3 to 1');
  assert.equal(edgeName(3, v(3, 2, 1)), 'Edge down, column 2, from row 3 to 1');
});

test('the guess answer is the even count', () => {
  assert.match(guess.choices[guess.answer], /always even/);
});
