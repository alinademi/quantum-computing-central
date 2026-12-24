import test from 'node:test';
import assert from 'node:assert/strict';
import { basis, apply1, X, Y, Z, H, probs, type State } from '../quantum.ts';
import { xWrong, rate, limit, pairsRate, mathLab, guess } from './conference-key.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} != ${b}`);
const h = (p: number) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));
const ghz = (N: number): State => basis(N, 0).map((_, i) => ({ re: i === 0 || i === 2 ** N - 1 ? Math.SQRT1_2 : 0, im: 0 }));
const bit = (i: number, wire: number, N: number) => (i >> (N - 1 - wire)) & 1; // wire 0 is Alice
const allH = (s: State, N: number) => Array.from({ length: N }, (_, w) => w).reduce((v, w) => apply1(v, H, w, N), s);
const chance = (p: number[], hit: (i: number) => boolean) => p.reduce((sum, v, i) => (hit(i) ? sum + v : sum), 0);
const parity = (i: number) => i.toString(2).split('1').length % 2 === 0; // odd number of ones

/** Z chances and X chances of the N qubit state when each Bob qubit is depolarized with weight v (every Pauli history). */
function depolarized(N: number, v: number): { z: number[]; x: number[] } {
  const paulis = [null, X, Y, Z], weights = [1 - (3 * v) / 4, v / 4, v / 4, v / 4];
  const z = new Array(2 ** N).fill(0), x = new Array(2 ** N).fill(0);
  for (let history = 0; history < 4 ** (N - 1); history++) {
    let s = ghz(N), weight = 1;
    for (let bob = 1; bob < N; bob++) {
      const k = Math.floor(history / 4 ** (bob - 1)) % 4;
      weight *= weights[k];
      if (paulis[k]) s = apply1(s, paulis[k]!, bob, N);
    }
    probs(s).forEach((p, i) => (z[i] += weight * p));
    probs(allH(s, N)).forEach((p, i) => (x[i] += weight * p));
  }
  return { z, x };
}

test('Given noise on each sent qubit, then Q and Qx match every Pauli history of the GHZ state', () => {
  for (const N of [2, 3, 4, 5]) for (const q of [0, 0.01, 0.04, 0.1, 0.5]) {
    const { z, x } = depolarized(N, 2 * q);
    for (let bob = 1; bob < N; bob++) near(chance(z, (i) => bit(i, 0, N) !== bit(i, bob, N)), q);
    near(chance(x, parity), xWrong('each', N, q));
  }
});

test('Given white noise on the whole state, then Qx equals Q for every group size', () => {
  for (const N of [2, 3, 4, 5]) for (const q of [0, 0.02, 0.1]) {
    const v = 2 * q, mix = (p: number[]) => p.map((w) => (1 - v) * w + v / 2 ** N);
    near(chance(mix(probs(ghz(N))), (i) => bit(i, 0, N) !== bit(i, 1, N)), q);
    near(chance(mix(probs(allH(ghz(N), N))), parity), xWrong('whole', N, q));
  }
});

test('Given a clean GHZ state, then Z bits agree and X parity never fails; a Z reading by a spy makes it fail half the time', () => {
  for (const N of [3, 4]) {
    near(chance(probs(ghz(N)), (i) => i !== 0 && i !== 2 ** N - 1), 0);
    near(chance(probs(allH(ghz(N), N)), parity), 0);
    // After a Z reading of one qubit the state is |0…0> or |1…1>, each half the time.
    for (const s of [basis(N, 0), basis(N, 2 ** N - 1)]) near(chance(probs(allH(s, N)), parity), 0.5);
  }
});

test('Given two people, then the two noise models and pairwise BB84 agree: 1 - 2h(Q)', () => {
  for (const q of [0, 0.02, 0.06, 0.1]) {
    for (const noise of ['each', 'whole'] as const) near(rate(noise, 2, q), Math.max(0, 1 - 2 * h(q)));
    near(pairsRate(2, q), rate('whole', 2, q));
  }
});

test('Given the noise limits, then they are where 1 = h(Qx) + h(Q), checked by an independent solve', () => {
  const each: Record<number, number> = { 2: 11.0, 3: 7.9, 4: 6.4, 5: 5.5, 8: 4.0 };
  for (const [N, percent] of Object.entries(each)) {
    near(limit('each', Number(N)) * 100, percent, 0.05);
    near(h((1 - (1 - 2 * limit('each', Number(N))) ** (Number(N) - 1)) / 2) + h(limit('each', Number(N))), 1, 1e-9);
    near(limit('whole', Number(N)), limit('whole', 2));
  }
  near(h(limit('whole', 4)), 0.5, 1e-9);
});

test('Given any setting, then the rate is from 0 to 1 and 1 without noise', () => {
  for (const noise of ['each', 'whole'] as const) for (const N of [2, 3, 4, 5, 8]) {
    assert.equal(rate(noise, N, 0), 1);
    for (let q = 0; q <= 0.25; q += 0.005) assert.ok(rate(noise, N, q) >= 0 && rate(noise, N, q) <= 1);
  }
});

test('The GHZ state does not always win: 4 people, noise on each qubit', () => {
  assert.ok(rate('each', 4, 0.02) > 2 * pairsRate(4, 0.02) && rate('each', 4, 0.02) < 3 * pairsRate(4, 0.02));
  assert.ok(rate('each', 4, 0.06) < pairsRate(4, 0.06));
});

test('the lab: every setting runs and shows finite numbers', () => {
  const [parties, noise, error] = mathLab.controls;
  for (const a of parties.options!) for (const b of noise.options!) for (const c of error.options!) {
    const rows = runMathLab(mathLab, { parties: a.value, noise: b.value, error: c.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|undefined/.test(x.value)), JSON.stringify(rows));
  }
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((x) => x.value), ['5.8%', '0.541', '6.4%', '0.239']);
  assert.deepEqual(runMathLab(mathLab, { parties: '4', noise: 'each', error: '0.06' }).slice(1, 2).map((x) => x.value), ['0.04']);
  assert.equal(runMathLab(mathLab, { parties: '8', noise: 'each', error: '0.06' })[1].value, '0: no key this way');
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), parties: '1' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), noise: 'toString' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), error: '0.3' }), InputError);
});

test('Guess: with 3 Bobs at Q = 2% the parity fails 5.8% of the time', () => {
  near(xWrong('each', 4, 0.02), (1 - 0.96 ** 3) / 2);
  assert.equal(guess.choices[guess.answer], '5.8%');
});
