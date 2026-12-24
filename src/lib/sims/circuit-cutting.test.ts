import test from 'node:test';
import assert from 'node:assert/strict';
import { choices, kappa, signed, uncut, circuits, rebuilt, estimate, shotsNeeded, mathLab, guess, type Side } from './circuit-cutting.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) < within, got + ' against ' + want);
const ANGLES = [Math.PI / 16, Math.PI / 8, Math.PI / 4, 0.3, -1.1];

test('Given every pair of basis operators, then the six weighted local choices equal the gate', () => {
  // A basis of one qubit in (t, x, y, z) form. Pairs of them span all two-qubit operators.
  const basis: Side[] = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  // The gate on a Pauli pair P⊗Q: P⊗Q times exp(−2iθ Z⊗Z) if P⊗Q anticommutes with Z⊗Z, else unchanged.
  // Z X = i Y and Z Y = −i X give the pairs below as [other pair index, sign].
  const times: Record<string, [number, number]> = { '1': [2, 1], '2': [1, -1], '0': [3, 1], '3': [0, 1] };
  for (const angle of ANGLES) for (let p = 0; p < 4; p++) for (let q = 0; q < 4; q++) {
    const got = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    for (const o of choices(angle)) {
      const a = o.a(basis[p]), b = o.b(basis[q]);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) got[i][j] += o.weight * a[i] * b[j];
    }
    const want = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    const anti = (p === 1 || p === 2) !== (q === 1 || q === 2);
    if (!anti) want[p][q] = 1;
    else {
      // exp(iθZZ) P⊗Q exp(−iθZZ) = cos 2θ P⊗Q + sin 2θ (i Z Z)(P⊗Q).
      want[p][q] = Math.cos(2 * angle);
      const xy = p === 1 || p === 2 ? p : q, other = p === 1 || p === 2 ? q : p;
      // i Z⊗Z times (X or Y) on one side and (I or Z) on the other: i ZX = −Y, i ZY = X.
      const [turned, sign] = xy === 1 ? [2, -1] : [1, 1], [partner] = times[String(other)];
      const at = p === 1 || p === 2 ? [turned, partner] : [partner, turned];
      want[at[0]][at[1]] += sign * Math.sin(2 * angle);
    }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) close(got[i][j], want[i][j], 1e-12);
  }
});

test('Given a measurement in the middle, then the sign of the outcome is carried', () => {
  assert.deepEqual(signed([1, 0, 0, 1]), [1, 0, 0, 1]);      // |0>: outcome +1
  assert.deepEqual(signed([1, 0, 0, -1]), [-1, 0, 0, 1]);    // |1>: outcome −1 counts as minus
  assert.deepEqual(signed([1, 1, 0, 0]), [0, 0, 0, 1]);      // |+>: the two outcomes cancel in the trace
});

test('Given one to three cut gates, then the weighted sum is the uncut value', () => {
  for (const angle of ANGLES) for (const gates of [0, 1, 2, 3]) {
    const list = circuits(angle, gates);
    assert.equal(list.length, 6 ** gates);
    close(rebuilt(angle, gates), uncut(angle, gates), 1e-12);
    assert.ok(list.every((c) => Math.abs(c.value) <= 1 + 1e-12));
  }
});

test('Given an angle, then the weights add up to 1 + 2 |sin 2θ| in size, 3 for a controlled-Z', () => {
  for (const angle of ANGLES) close(kappa(angle), 1 + 2 * Math.abs(Math.sin(2 * angle)), 1e-12);
  close(kappa(Math.PI / 4), 3, 1e-12);
});

test('Given Pauli measurement and preparation, then the wire cut identity returns every state with weight 4', () => {
  // ρ = ½ Σ tr(Pρ) P over I, X, Y, Z, each P written as its two eigenstates: eight terms of size ½.
  // States are (t, x, y, z) as in the lesson; tr(Iρ) = 1 and tr(Xρ) = x, and so on.
  for (const r of [[0, 0, 1], [0.6, 0, -0.8], [0.3, 0.4, 0.5]]) {
    const out = [0, 0, 0, 0];
    let size = 0;
    for (let p = 0; p < 4; p++) for (const mu of [1, -1]) {
      const prepared = [1, 0, 0, 0];
      prepared[p || 3] = mu;                              // the eigenstate of P (of Z for the identity)
      const weight = 0.5 * (p ? mu : 1);                  // the eigenvalue of P on that state, halved
      const measured = p ? r[p - 1] : 1;
      for (let i = 0; i < 4; i++) out[i] += weight * measured * prepared[i];
      size += Math.abs(weight);
    }
    [1, ...r].forEach((v, i) => close(out[i], v, 1e-12));
    assert.equal(size, 4);
  }
});

test('Given seeded shots, then an estimate repeats and falls within five standard errors', () => {
  for (const gates of [1, 2, 3]) {
    const list = circuits(Math.PI / 4, gates), exact = uncut(Math.PI / 4, gates), shots = 20000;
    const error = Math.sqrt((9 ** gates - exact ** 2) / shots);
    for (const seed of [1, 2, 3]) {
      const got = estimate(list, shots, seed);
      assert.equal(got, estimate(list, shots, seed));
      close(got, exact, 5 * error);
    }
  }
});

test('Given an error bound, then the shot count grows with the square of the shot size', () => {
  assert.equal(shotsNeeded(1), Math.ceil(800 * Math.log(40)));
  assert.equal(shotsNeeded(1), 2952);
  assert.equal(shotsNeeded(3), 26560);
  assert.equal(Math.round(9 ** 10 / 1e8), 35); // ten controlled-Z gates cut one by one: about 3.5 billion times
  assert.equal(Math.round((2 ** 11 - 1) ** 2 / 1e5), 42); // together, with messages: about 4.2 million times
});

test('Given the lab, then the rebuilt value matches the uncut one and unlisted values are refused', () => {
  const start = defaults(mathLab);
  assert.deepEqual(start, { angle: '4', gates: '1', shots: '10000', sample: '1' });
  for (const angle of ['4', '8', '16']) for (const gates of ['1', '2', '3']) {
    const rows = runMathLab(mathLab, { ...start, angle, gates });
    assert.equal(rows[0].value, rows[1].value);
  }
  assert.throws(() => runMathLab(mathLab, { ...start, gates: '4' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...start, shots: '5' }), InputError);
});

test('Given the Guess, then the answer is about 9 times', () => {
  assert.equal(guess.choices[guess.answer], 'About 9 times');
});
