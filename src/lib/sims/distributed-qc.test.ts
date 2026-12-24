import test from 'node:test';
import assert from 'node:assert/strict';
import { purify, oneWait, purifiedWait, cost, mathLab, guess } from './distributed-qc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';
import { basis, cnot, rng, abs2, type State } from '../quantum.ts';

const close = (got: number, want: number, within: number) => assert.ok(Math.abs(got - want) <= within, got + ' against ' + want);

test('Given two noisy pairs as state vectors, then keeping equal target readouts gives the stated chance and fidelity', () => {
  // Wires: a1 b1 (source pair), a2 b2 (target pair). Bell states by their two basis terms and sign.
  const bells: [number, number, number][] = [[0, 3, 1], [0, 3, -1], [1, 2, 1], [1, 2, -1]];
  for (const F of [0.5, 0.75, 0.9, 1]) {
    const weight = [F, (1 - F) / 3, (1 - F) / 3, (1 - F) / 3];
    let pass = 0, good = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      let v: State = basis(4, 0).map(() => ({ re: 0, im: 0 }));
      const [p0, p1, ps] = bells[i], [t0, t1, ts] = bells[j];
      for (const [s, ss] of [[p0, 1], [p1, ps]]) for (const [t, st] of [[t0, 1], [t1, ts]]) v[s * 4 + t] = { re: (ss * st) / 2, im: 0 };
      v = cnot(cnot(v, 0, 2), 1, 3);
      // Read a2 and b2; keep when they agree, and take the overlap of a1 b1 with the first Bell state.
      for (const bit of [0, 3]) {
        const kept = [0, 1, 2, 3].map((s) => v[s * 4 + bit]);
        const chance = kept.reduce((sum, a) => sum + abs2(a), 0);
        const overlap = ((kept[0].re + kept[3].re) ** 2 + (kept[0].im + kept[3].im) ** 2) / 2;
        pass += weight[i] * weight[j] * chance;
        good += weight[i] * weight[j] * overlap;
      }
    }
    close(purify(F).pass, pass, 1e-12);
    close(purify(F).fidelity, good / pass, 1e-12);
  }
  close(purify(0.9).fidelity, 0.9264, 5e-5);
  close(purify(0.9).pass, 0.8756, 5e-5);
});

test('Given sampled random waits, then the average coherence is as the two formulas say', () => {
  const random = rng(3), N = 200000, wait = (rate: number) => -Math.log(1 - random()) / rate;
  for (const eta of [0.2, 1, 8]) {
    let one = 0, pure = 0;
    const { pass } = purify(0.9);
    for (let i = 0; i < N; i++) {
      one += Math.exp(-wait(eta));
      let t = 0;
      do t += wait(eta) + wait(eta); while (random() >= pass);
      pure += Math.exp(-t);
    }
    close(one / N, oneWait(eta), 0.005);
    close(pure / N, purifiedWait(eta, pass), 0.005);
  }
});

test('Given the edges, then a sure pass is two waits and more pairs per memory time never hurt', () => {
  assert.equal(oneWait(1), 0.5);
  close(purifiedWait(3, 1), oneWait(3) ** 2, 1e-15);
  assert.equal(purify(1).pass, 1);
  assert.equal(purify(1).fidelity, 1);
  close(purify(0.5).fidelity, 0.5, 1e-12);
  for (let eta = 0.01; eta < 100; eta *= 3) assert.ok(oneWait(3 * eta) > oneWait(eta) && purifiedWait(eta, 0.8) < oneWait(eta));
  assert.equal(cost(2, 1, 0.9, true).wait, 2 / purify(0.9).pass / 2);
});

test('Given the lab, then rows follow the settings and bad input is refused', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['1', '90%', 'no round', '1', '100 ms', '50%']);
  assert.equal(rows({ purify: 'yes' })[1], '92.6%');
  for (const rate of ['0.1', '9999']) for (const memory of ['0.1', '9999']) for (const fidelity of ['50', '100']) for (const p of ['no', 'yes'])
    assert.ok(rows({ rate, memory, fidelity, purify: p }).every((x) => !/NaN|Infinity|undefined/.test(x)));
  const bad: [string, string][] = [['rate', '0'], ['memory', '-1'], ['fidelity', '49'], ['fidelity', '101'], ['rate', 'x']];
  for (const [key, value] of bad) assert.throws(() => rows({ [key]: value }), InputError);
});

test('Given the guess, then half is the computed answer', () => {
  assert.equal(guess.choices[guess.answer], 'Half');
});
