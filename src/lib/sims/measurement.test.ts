import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import { guess, prepare, turn, born, run, matchChance, tally, binomial, expected, readout, amp, ket, percent, chance, about, type Bit, type Mode } from './measurement.ts';
import * as lab from './measurement.ts';

const close = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const B = [-1, -0.8, -Math.SQRT1_2, -0.5, -0.01, 0, 0.01, 0.3, 0.5, Math.SQRT1_2, 0.8, 0.99, 1];

test('prepare(b) is a unit vector with a >= 0 and amplitude b for 1', () => {
  for (const b of B) {
    const s = prepare(b);
    close(q.norm2(s), 1);
    assert.ok(s[0].re >= 0);
    close(s[1].re, b);
    close(s[0].im, 0); close(s[1].im, 0);
  }
  assert.deepEqual(prepare(2), prepare(1));
  assert.deepEqual(prepare(-3), prepare(-1));
});

test('prepare(b) is RY(turn(b)) applied to a qubit started as 0', () => {
  for (const b of B) {
    const r = q.matVec(q.RY(turn(b)), q.ket0()), s = prepare(b);
    close(r[0].re, s[0].re); close(r[1].re, s[1].re);
  }
  close(turn(1), Math.PI); close(turn(0), 0); close(turn(Math.SQRT1_2), Math.PI / 2);
});

test('presets: b = 0 is |0>, b = 1 is |1>, b = ±1/√2 are |+> and |->', () => {
  assert.deepEqual(prepare(0), q.ket0());
  assert.deepEqual(prepare(1), q.ket1());
  const p = prepare(Math.SQRT1_2), m = prepare(-Math.SQRT1_2);
  close(p[0].re, q.plus()[0].re); close(p[1].re, q.plus()[1].re);
  close(m[0].re, q.minus()[0].re); close(m[1].re, q.minus()[1].re);
});

test('Born rule: odds are |amplitude|^2 and sum to 1', () => {
  for (const b of B) {
    const [p0, p1] = born(prepare(b));
    close(p0 + p1, 1);
    close(p1, b * b);
    assert.ok(p0 >= 0 && p1 >= 0);
  }
});

test('Born rule known values: 0.6|0> + 0.8|1> gives 36% and 64%; amplitude 0.5 gives 25%, not 50%', () => {
  const [p0, p1] = born(prepare(0.8));
  close(p0, 0.36); close(p1, 0.64);
  close(born(prepare(0.5))[1], 0.25);
});

test('Born rule with complex amplitudes (Watrous): (1+2i)/3 |0> - 2/3 |1> gives 5/9 and 4/9', () => {
  const [p0, p1] = born([q.c(1 / 3, 2 / 3), q.c(-2 / 3)]);
  close(p0, 5 / 9); close(p1, 4 / 9);
});

test('|+> and |-> give the same 50/50 odds; a minus sign on b never changes them', () => {
  const [a0, a1] = born(q.plus()), [b0, b1] = born(q.minus());
  close(a0, 0.5); close(a1, 0.5); close(b0, 0.5); close(b1, 0.5);
  for (const b of B) { const x = born(prepare(b)), y = born(prepare(-b)); close(x[0], y[0]); close(x[1], y[1]); }
});

test('global phase e^{i theta} changes no odds', () => {
  for (const b of B) for (const t of [0.4, 1, Math.PI, -2.2]) {
    const s = prepare(b), g = s.map((x) => q.mul(q.expi(t), x));
    const x = born(s), y = born(g);
    close(x[0], y[0]); close(x[1], y[1]);
  }
});

test('certain states: |0> always gives 0 and |1> always gives 1, in both modes', () => {
  const rand = q.rng(5);
  for (const mode of ['same', 'fresh'] as Mode[]) for (let k = 0; k < 2000; k++) {
    assert.deepEqual(run(prepare(0), mode, rand), [0, 0, 0]);
    assert.deepEqual(run(prepare(1), mode, rand), [1, 1, 1]);
    assert.deepEqual(run(prepare(-1), mode, rand), [1, 1, 1]);
  }
});

test('chance: "≈" also when a shown number was rounded up (b = 0.1 and b = 0.76 on the slider)', () => {
  // sqrt(0.99) = 0.99498..., shown as 0.995. 0.76 squared = 0.5776, shown as 58%.
  assert.equal(chance(Math.sqrt(0.99), 0.99), '|0.995|² ≈ 99%');
  assert.equal(chance(0.76, 0.5776), '|0.760|² ≈ 58%');
});

test('born: amplitudes with total chance below 1 are refused too', () => {
  assert.throws(() => born([{ re: 0.6, im: 0 }, { re: 0.6, im: 0 }]), RangeError);
});

test('guess: measurement of independently prepared basis state |1> is certain even on fresh copies', () => {
  assert.deepEqual(born(q.ket1()), [0, 1]);
  assert.equal(guess.question, 'Pick the state |1⟩ and choose two fresh copies. What can the three measurements give?');
  assert.equal(guess.why, 'With |1⟩, the chance of 1 is 100%, even for a fresh copy. Pick |1⟩, select two fresh copies and run 10 times.');
  assert.deepEqual(guess.choices, ['All three give 1, every time', 'All three give 0, every time', 'Both 0 and 1 can appear']);
  assert.equal(guess.choices[guess.answer], 'All three give 1, every time');
});

test('the jump: after result r the state is |r> (up to a global phase), so its odds are certain', () => {
  const rand = q.rng(11);
  for (const b of [-0.9, -0.5, 0.3, Math.SQRT1_2, 0.8]) for (let k = 0; k < 200; k++) {
    const m = q.measureQubit(prepare(b), 0, rand, 1);
    close(q.abs2(m.state[m.result]), 1, 1e-15);
    close(q.abs2(m.state[1 - m.result]), 0);
  }
  // A complex state jumps to |0> times the phase a/|a|.
  const m = q.measureQubit([q.c(1 / 3, 2 / 3), q.c(-2 / 3)], 0, () => 0.99, 1);
  assert.equal(m.result, 0);
  close(m.state[0].re, 1 / Math.sqrt(5)); close(m.state[0].im, 2 / Math.sqrt(5));
});

test('the jump from a complex state: result 1 leaves |1> times the phase b/|b|', () => {
  const s = [q.c(1 / 3, 2 / 3), q.c(0, -2 / 3)];
  const m = q.measureQubit(s, 0, () => 0, 1);
  assert.equal(m.result, 1);
  close(q.abs2(m.state[0]), 0);
  close(m.state[1].re, 0); close(m.state[1].im, -1);
});

test('same mode with a complex start state: repeats match, first results follow |amplitude|^2', () => {
  const s = [q.c(1 / 3, 2 / 3), q.c(0, -2 / 3)], rand = q.rng(99), n = 40000;
  let ones = 0;
  for (let k = 0; k < n; k++) {
    const r = run(s, 'same', rand, 4);
    assert.ok(r.every((x) => x === r[0]));
    ones += r[0];
  }
  const { mean, sd } = binomial(n, 4 / 9);
  assert.ok(Math.abs(ones - mean) < 5 * sd, `${ones} ones, expected ${mean} ± ${sd}`);
});

test('same qubit: every repeat matches the first result', () => {
  const rand = q.rng(7);
  for (const b of B) for (let k = 0; k < 500; k++) {
    const r = run(prepare(b), 'same', rand, 5);
    assert.ok(r.every((x) => x === r[0]), `run ${r} for b=${b}`);
  }
});

// Statistical checks use a seeded generator, so they are repeatable. Five standard deviations is a tolerance, not an exact tail probability.
const N = 40000;
test('first results follow the Born rule over many runs, in both modes', () => {
  for (const mode of ['same', 'fresh'] as Mode[]) for (const b of [0.2, 0.5, -Math.SQRT1_2, 0.8, -0.95]) {
    const rand = q.rng(1000 + Math.round(b * 100)), p1 = born(prepare(b))[1];
    let ones = 0;
    for (let k = 0; k < N; k++) ones += run(prepare(b), mode, rand)[0];
    const { mean, sd } = binomial(N, p1);
    assert.ok(Math.abs(ones - mean) < 5 * sd, `${mode} b=${b}: ${ones} ones, expected ${mean} ± ${sd}`);
  }
});

test('fresh copies: repeats match the first with chance p0^2 + p1^2, and each repeat is its own Born draw', () => {
  for (const b of [0.3, 0.5, Math.SQRT1_2, -0.8]) {
    const s = prepare(b), rand = q.rng(77 + Math.round(b * 100)), p1 = b * b, p0 = 1 - p1;
    const runs: Bit[][] = [];
    for (let k = 0; k < N; k++) runs.push(run(s, 'fresh', rand));
    const t = tally(runs), m = p0 * p0 + p1 * p1, both = p0 ** 3 + p1 ** 3;
    // The two match indicators share the first draw: E[Y1 Y2] = P(all three equal) = both.
    // Thus Cov(Y1,Y2) = both - m² = p0 p1 (p0 - p1)²; different runs are independent.
    const mean = 2 * N * m, sd = Math.sqrt(N * (2 * m * (1 - m) + 2 * p0 * p1 * (p0 - p1) ** 2));
    assert.ok(Math.abs(t.matches - mean) < 5 * sd, `b=${b}: ${t.matches} matches, expected ${mean} ± ${sd}`);
    const e1 = binomial(N, p1);
    for (const j of [1, 2]) {
      const ones = runs.reduce((n, r) => n + r[j], 0);
      assert.ok(Math.abs(ones - e1.mean) < 5 * e1.sd, `b=${b}, repeat ${j}: ${ones} ones, expected ${e1.mean} ± ${e1.sd}`);
    }
    const allEqual = runs.filter((r) => r[1] === r[0] && r[2] === r[0]).length, e2 = binomial(N, both);
    assert.ok(Math.abs(allEqual - e2.mean) < 5 * e2.sd, `b=${b}: ${allEqual} all equal, expected ${e2.mean} ± ${e2.sd}`);
  }
});

test('matchChance: 1 on the same qubit; p0^2 + p1^2 on fresh copies, lowest (1/2) at an even split', () => {
  for (const b of B) close(matchChance(prepare(b), 'same'), 1);
  close(matchChance(q.plus(), 'fresh'), 0.5);
  close(matchChance(prepare(0.5), 'fresh'), 0.75 ** 2 + 0.25 ** 2);
  close(matchChance(prepare(0), 'fresh'), 1);
  close(matchChance(prepare(1), 'fresh'), 1);
  for (const b of B) assert.ok(matchChance(prepare(b), 'fresh') >= 0.5 - 1e-12);
});

test('the same seed gives the same results for b and -b: one basis measurement cannot see the sign', () => {
  for (const b of [0.3, Math.SQRT1_2, 0.9]) for (const mode of ['same', 'fresh'] as Mode[]) {
    const r1 = q.rng(3), r2 = q.rng(3);
    for (let k = 0; k < 300; k++) assert.deepEqual(run(prepare(b), mode, r1), run(prepare(-b), mode, r2));
  }
});

test('tally counts first results and matching repeats', () => {
  const t = tally([[0, 0, 0], [1, 1, 1], [0, 1, 0], [1, 0, 0]]);
  assert.deepEqual(t, { runs: 4, zeros: 2, ones: 2, repeats: 8, matches: 5 });
  assert.deepEqual(tally([]), { runs: 0, zeros: 0, ones: 0, repeats: 0, matches: 0 });
});

test('tally tells 0 from 1, and compares each repeat with the first result, not with the one before', () => {
  assert.deepEqual(tally([[0, 0, 0], [0, 1, 1], [1, 1, 0]]), { runs: 3, zeros: 2, ones: 1, repeats: 6, matches: 3 });
  assert.deepEqual(tally([[1, 0, 0]]), { runs: 1, zeros: 0, ones: 1, repeats: 2, matches: 0 });
});

// 0.8|0> + 0.6|1>: chances 0.64 and 0.36 by hand; a fresh copy agrees with chance 0.64^2 + 0.36^2 = 0.5392.
test('lab text: the notes under the tallies', () => {
  assert.deepEqual(expected(prepare(0.6), 'same', 25), { zeros: 'expected about 16', ones: 'expected about 9', matches: 'expected all' });
  assert.deepEqual(expected(prepare(0.6), 'fresh', 25), { zeros: 'expected about 16', ones: 'expected about 9', matches: 'expected about 54%' });
  assert.equal(expected(prepare(0.02), 'fresh', 10).matches, 'expected over 99%');
  assert.equal(expected(prepare(1), 'fresh', 10).matches, 'expected 100%');
});

test('lab text: the sentence for each mode and count', () => {
  const s = prepare(-0.6), t = (zeros: number, ones: number, matches: number) => ({ runs: zeros + ones, zeros, ones, repeats: 2 * (zeros + ones), matches });
  assert.equal(readout(s, 'same', t(0, 0, 0)), 'The qubit is 0.800|0⟩ − 0.600|1⟩. Born rule: 0 with chance 64%, 1 with chance 36%. Press Run to measure.');
  assert.equal(readout(s, 'same', t(0, 1, 2)), "1 run. First results: 0 gave 0 and 1 gave 1. The Born rule odds predict about 0.6 and 0.4. Both repeats matched their first result: once measured, the qubit's state is just that result.");
  assert.equal(readout(s, 'same', t(7, 3, 20)), "10 runs. First results: 7 gave 0 and 3 gave 1. The Born rule odds predict about 6.4 and 3.6. All 20 repeats matched their first result: once measured, the qubit's state is just that result.");
  assert.equal(readout(s, 'fresh', t(7, 3, 12)), '10 runs. First results: 7 gave 0 and 3 gave 1. The Born rule odds predict about 6.4 and 3.6. Fresh copies matched the first result 12 of 20 times (60%); expected about 54%. Each fresh copy is a new random draw.');
  assert.equal(readout(prepare(1), 'fresh', t(0, 10, 20)), '10 runs. First results: 0 gave 0 and 10 gave 1. The Born rule odds predict about 0 and 10. Fresh copies matched the first result 20 of 20 times (100%); expected 100%. This state always gives the same result, so even fresh copies agree.');
});

test('lab text: |0⟩ always repeats too, and a failed repeat would be shown', () => {
  assert.equal(readout(prepare(0), 'fresh', { runs: 1, zeros: 1, ones: 0, repeats: 2, matches: 2 }), '1 run. First results: 1 gave 0 and 0 gave 1. The Born rule odds predict about 1 and 0. Fresh copies matched the first result 2 of 2 times (100%); expected 100%. This state always gives the same result, so even fresh copies agree.');
  assert.equal(readout(prepare(0), 'same', { runs: 10, zeros: 10, ones: 0, repeats: 20, matches: 19 }), '10 runs. First results: 10 gave 0 and 0 gave 1. The Born rule odds predict about 10 and 0. 19 of 20 repeats matched their first result.');
});

test('text at the edges: 1% and 99% are plain, "≈" when only the amplitude is exact, no minus on 0.000', () => {
  assert.equal(percent(0.01), '1%');
  assert.equal(percent(0.99), '99%');
  assert.equal(chance(0.71, 0.5041), '|0.710|² ≈ 50%');
  assert.equal(chance(Math.sqrt(0.9975), 0.9975), '|0.999|² is over 99%');
  assert.equal(ket(prepare(-0.0001)), '1.000|0⟩ + 0.000|1⟩');
});

test('bad input is refused: states, modes, counts and results', () => {
  for (const s of [[q.c(1), q.c(1)], [q.c(0.6), q.c(0.8), q.c(0)], [q.c(NaN), q.c(0)]]) assert.throws(() => born(s), RangeError);
  for (const [mode, times] of [['other', 3], ['same', 0], ['fresh', 1.5]] as [Mode, number][]) assert.throws(() => run(prepare(0), mode, () => 0.5, times), RangeError);
  assert.deepEqual(run(prepare(0), 'same', () => 0.5, 1), [0]);
  assert.throws(() => tally([[]]), RangeError);
  assert.throws(() => tally([[0, 2 as Bit]]), RangeError);
});

test('binomial mean and spread', () => {
  const e = binomial(100, 0.25);
  close(e.mean, 25); close(e.sd, Math.sqrt(18.75));
  assert.equal(binomial(50, 0).sd, 0);
  assert.equal(binomial(50, 1).sd, 0);
});

test('text: amplitudes, kets and percents', () => {
  assert.equal(amp(0.5), '0.500');
  assert.equal(amp(-0.5), '−0.500');
  assert.equal(amp(-0.0001), '0.000');
  assert.equal(ket(prepare(0.5)), '0.866|0⟩ + 0.500|1⟩');
  assert.equal(ket(prepare(-Math.SQRT1_2)), '0.707|0⟩ − 0.707|1⟩');
  assert.equal(ket(prepare(-1)), '0.000|0⟩ − 1.000|1⟩');
  assert.equal(ket(prepare(0)), '1.000|0⟩ + 0.000|1⟩');
  assert.equal(percent(0), '0%');
  assert.equal(percent(1), '100%');
  assert.equal(percent(0.0025), 'under 1%');
  assert.equal(percent(0.996), 'over 99%');
  assert.equal(percent(0.25), '25%');
  assert.equal(percent(born(prepare(Math.SQRT1_2))[0]), '50%');
  assert.equal(percent(matchChance(prepare(0.5), 'fresh')), '63%');
  assert.equal(about(30), '30');
  assert.equal(about(10 * 0.75), '7.5');
  assert.equal(about(7 * born(prepare(Math.SQRT1_2))[0]), '3.5');
  assert.equal(about(3 * 0.36), '1.1');
});

test('text: the Born rule worked out, "=" only when exact', () => {
  const [p0, p1] = born(prepare(0.5));
  assert.equal(chance(prepare(0.5)[1].re, p1), '|0.500|² = 25%');
  assert.equal(chance(prepare(0.5)[0].re, p0), '|0.866|² ≈ 75%');
  assert.equal(chance(prepare(0.8)[0].re, born(prepare(0.8))[0]), '|0.600|² = 36%');
  assert.equal(chance(-0.5, 0.25), '|−0.500|² = 25%');
  assert.equal(chance(0.05, 0.0025), '|0.050|² is under 1%');
  assert.equal(chance(1, 1), '|1.000|² = 100%');
  assert.equal(chance(0, 0), '|0.000|² = 0%');
});

test('Given a run of any length, then no report on the way or at its end is longer than its kept room', () => {
  for (const mode of ['same', 'fresh'] as const) for (let b = -100; b <= 100; b += 5) for (const planned of [1, 10, 11, 99, 100]) {
    const s = lab.prepare(b / 100), room = lab.longest(s, mode, planned).length;
    for (let runs = 1; runs <= planned; runs++) for (let matches = 0; matches <= 2 * runs; matches++) {
      const zeros = (runs * 37 + matches) % (runs + 1);
      const words = lab.readout(s, mode, { runs, zeros, ones: runs - zeros, repeats: 2 * runs, matches });
      assert(words.length <= room, `${mode} b=${b / 100} ${runs}/${planned} runs, ${matches} matches: ${words.length} > ${room}`);
    }
  }
});
