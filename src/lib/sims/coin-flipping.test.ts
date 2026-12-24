import test from 'node:test';
import assert from 'node:assert/strict';
import { state, bobBest, aliceBest, TILTS, mathLab, guess } from './coin-flipping.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { rng } from '../quantum.ts';

const near = (a: number, b: number, tolerance = 1e-12) => assert.ok(Math.abs(a - b) < tolerance, `${a} is not ${b}`);
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);
const BITS = [0, 1];
const GRID = [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1];

/** A random unit list, built without the sim. */
function unit(rand: () => number, n: number): number[] {
  for (;;) {
    const v = Array.from({ length: n }, () => 2 * rand() - 1), norm = Math.sqrt(dot(v, v));
    if (norm > 0.1) return v.map((x) => x / norm);
  }
}
/** A random orthonormal basis (one direction at a time, the earlier ones removed). */
function basis(rand: () => number, n: number): number[][] {
  const out: number[][] = [];
  while (out.length < n) {
    let v = unit(rand, n);
    for (const u of out) { const p = dot(u, v); v = v.map((x, i) => x - p * u[i]); }
    const norm = Math.sqrt(dot(v, v));
    if (norm > 0.1) out.push(v.map((x) => x / norm));
  }
  return out;
}

test('Given the protocol states, then they are of length 1 and an honest opening always passes', () => {
  for (const t of GRID) for (const a of BITS) for (const x of BITS) {
    const phi = state(a, x, t);
    assert.equal(phi.length, 3);
    near(dot(phi, phi), 1);
    assert.equal(phi[2 - a], 0); // the level of the other bit is empty
  }
});

test('Given a cheating Bob, then reading the three levels guesses a with chance 1 − t/2 and no random reading beats it', () => {
  const rand = rng(179);
  for (const t of GRID) {
    // Level 1 means a = 0, level 2 means a = 1, level 0 is a coin flip.
    let read = 0;
    for (const a of BITS) for (const x of BITS) {
      const phi = state(a, x, t);
      read += (phi[a + 1] ** 2 + phi[0] ** 2 / 2) / 4;
    }
    near(read, 1 - t / 2);
    near(bobBest(t), 1 - t / 2);
    for (let i = 0; i < 400; i++) {
      // An effect meaning "a = 0": random directions with random weights in [0, 1].
      const effect = basis(rand, 3).map((v) => ({ v, w: rand() < 0.5 ? Math.round(rand()) : rand() }));
      let right = 0;
      for (const a of BITS) for (const x of BITS) {
        const says0 = effect.reduce((s, { v, w }) => s + w * dot(v, state(a, x, t)) ** 2, 0);
        right += (a === 0 ? says0 : 1 - says0) / 4;
      }
      assert.ok(right <= bobBest(t) + 1e-12);
    }
  }
});

test('Given a cheating Alice, then the fixed state passes with chance (1 + t)/2 and no entangled strategy beats it', () => {
  const rand = rng(180);
  for (const t of GRID) {
    const p0 = (2 * t) / (1 + t);
    const fixed = [Math.sqrt(p0), Math.sqrt((1 - p0) / 2), Math.sqrt((1 - p0) / 2)];
    let chance = 0;
    for (const a of BITS) chance += dot(state(a, 0, t), fixed) ** 2 / 2;
    near(chance, (1 + t) / 2);
    near(aliceBest(t), (1 + t) / 2);
    for (let i = 0; i < 400; i++) {
      // She keeps three levels E, entangled with the qutrit M she sends. joint[m][e] is the amplitude.
      const flat = unit(rand, 9), joint = [0, 1, 2].map((m) => flat.slice(3 * m, 3 * m + 3));
      let win = 0;
      for (const b of BITS) {
        const a = b; // she wants coin 0, so she must name a = b
        // Her reading of E after hearing b: each result picks the x she names.
        for (const e of basis(rand, 3)) {
          const left = joint.map((row) => dot(row, e));
          win += Math.max(...BITS.map((x) => dot(state(a, x, t), left) ** 2)) / 2;
        }
      }
      assert.ok(win <= aliceBest(t) + 1e-12);
    }
  }
});

test('Given every tilt, then the two cheating chances multiply to at least one half, with 9/16 for the protocol', () => {
  for (const t of GRID) assert.ok(aliceBest(t) * bobBest(t) >= 0.5 - 1e-12);
  near(aliceBest(0) * bobBest(0), 0.5);
  near(aliceBest(1) * bobBest(1), 0.5);
  near(aliceBest(0.5), 0.75);
  near(bobBest(0.5), 0.75);
  near(aliceBest(0.5) * bobBest(0.5), 9 / 16);
});

const rows = (values: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...values });
const value = (values: Record<string, string>, label: string) => rows(values).find((row) => row.label.startsWith(label))!.value;

test('the lab: rows show both cheating chances, their product and the bias, and say what an abort is', () => {
  assert.equal(value({}, 'Bob’s cheating chance'), '75%');
  assert.equal(value({}, 'Alice’s cheating chance'), '75%');
  assert.equal(value({}, 'The two cheating chances multiplied'), '0.5625 (never under 0.5)');
  assert.equal(value({}, 'Bias of this setting'), '25%');
  assert.equal(value({ tilt: '0' }, 'Bob’s cheating chance'), '100%');
  assert.equal(value({ tilt: '0' }, 'Alice’s cheating chance'), '50%');
  assert.equal(value({ tilt: '0.25' }, 'Alice’s cheating chance'), '62.5%');
  assert.equal(value({ tilt: '0.75' }, 'Bob’s cheating chance'), '62.5%');
  assert.match(value({}, 'If Bob catches'), /abort.*not a win for her/);
  assert.throws(() => rows({ tilt: '0.3' }), InputError);
  for (const t of TILTS) for (const row of rows({ tilt: t })) assert.doesNotMatch(row.value, /NaN|undefined|Infinity/);
});

test('Guess: with the protocol’s own states a single cheater gets their way 75% of the time', () => {
  assert.equal(guess.choices[guess.answer], '75%');
});
