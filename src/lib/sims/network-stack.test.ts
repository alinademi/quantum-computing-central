import test from 'node:test';
import assert from 'node:assert/strict';
import { endFidelity, mostLinks, mathLab, guess } from './network-stack.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { basis, cnot, apply1, H, X, Z, abs2, type State } from '../quantum.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) <= within, got + ' against ' + want);

// Bell states by their two basis terms and sign; the first is (|00> + |11>)/sqrt2.
const bells: [number, number, number][] = [[0, 3, 1], [0, 3, -1], [1, 2, 1], [1, 2, -1]];

/** Join two noisy pairs, given as weights over the four Bell states, by a Bell measurement in the middle. */
function swap(first: number[], second: number[]): number[] {
  const out = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    // Wires: A, B1 (first pair), B2, C (second pair).
    let v: State = basis(4, 0).map(() => ({ re: 0, im: 0 }));
    const [a0, a1, as] = bells[i], [b0, b1, bs] = bells[j];
    for (const [s, ss] of [[a0, 1], [a1, as]]) for (const [t, ts] of [[b0, 1], [b1, bs]]) v[s * 4 + t] = { re: (ss * ts) / 2, im: 0 };
    v = apply1(cnot(v, 1, 2), H, 1);
    for (let m1 = 0; m1 < 2; m1++) for (let m2 = 0; m2 < 2; m2++) {
      let ac: State = [0, 1, 2, 3].map((k) => v[(k >> 1) * 8 + m1 * 4 + m2 * 2 + (k & 1)]);
      if (m2) ac = apply1(ac, X, 1);
      if (m1) ac = apply1(ac, Z, 1);
      bells.forEach(([p, q, sign], k) => {
        const amp = { re: (ac[p].re + sign * ac[q].re) / Math.SQRT2, im: (ac[p].im + sign * ac[q].im) / Math.SQRT2 };
        out[k] += first[i] * second[j] * abs2(amp);
      });
    }
  }
  return out;
}

test('Given noisy link pairs swapped on state vectors, then the end fidelity follows the formula', () => {
  for (const F of [0.5, 0.8, 0.95, 1]) {
    const link = [F, (1 - F) / 3, (1 - F) / 3, (1 - F) / 3];
    let chain = link;
    for (let n = 1; n <= 6; n++) {
      close(chain[0], endFidelity(F, n), 1e-12);
      for (let k = 2; k < 4; k++) close(chain[k], chain[1], 1e-12);
      chain = swap(chain, link);
    }
  }
  close(endFidelity(0.95, 4), 0.819, 5e-4);
  close(endFidelity(0.95, 5), 0.781, 5e-4);
});

test('Given an asked fidelity, then the longest chain is the last one that reaches it', () => {
  for (const F of [0.55, 0.8, 0.95, 0.999]) for (const T of [0.5, 0.6, 0.8, 0.95]) {
    let n = 0;
    while (endFidelity(F, n + 1) >= T - 1e-12) n++;
    assert.equal(mostLinks(F, T), n);
  }
  assert.equal(mostLinks(1, 1), Infinity);
  assert.equal(mostLinks(0.8, 0.8), 1);
  assert.equal(mostLinks(0.7, 0.8), 0);
});

test('Given the lab, then rows follow the settings and bad input is refused', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['4', '3', '81.91%', 'Yes', '4']);
  assert.equal(rows({ links: '5' })[3], 'No');
  assert.deepEqual(rows({ links: '1', link: '80', asked: '80' }).slice(3), ['Yes', '1']);
  assert.equal(rows({ link: '100', asked: '100' })[4], 'any number');
  assert.equal(rows({ link: '50', asked: '100' })[4], 'none');
  const bad: [string, string][] = [['links', '0'], ['links', '101'], ['links', '1.5'], ['link', '49'], ['asked', '101'], ['asked', 'x']];
  for (const [key, value] of bad) assert.throws(() => rows({ [key]: value }), InputError);
});

test('Given the guess, then four links is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], '4 links');
});
