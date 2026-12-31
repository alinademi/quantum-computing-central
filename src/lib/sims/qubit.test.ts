import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as s from './qubit.ts';

const close = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const closeC = (a: q.C, b: q.C) => { close(a.re, b.re); close(a.im, b.im); };
const closeM = (a: q.Matrix, b: q.Matrix) => a.forEach((row, i) => row.forEach((x, j) => closeC(x, b[i][j])));

/** Every list of steps up to a length, so claims are checked on all sequences the tool allows (8 steps max). */
function allSeqs(max: number): s.Step[][] {
  const out: s.Step[][] = [[]];
  for (let n = 1; n <= max; n++) {
    for (let m = 0; m < 2 ** n; m++) out.push(Array.from({ length: n }, (_, i) => ((m >> i) & 1 ? 'half' : 'flip')));
  }
  return out;
}
const SEQS = allSeqs(8);
const halves = (k: s.Step[]) => k.filter((x) => x === 'half').length;
const flips = (k: s.Step[]) => k.length - halves(k);

test('half flip is R = HSH = 1/2 [[1+i, 1-i], [1-i, 1+i]], as in Watrous', () => {
  closeM(s.HALF, [[q.c(0.5, 0.5), q.c(0.5, -0.5)], [q.c(0.5, -0.5), q.c(0.5, 0.5)]]);
});

test('half flip is unitary', () => {
  closeM(q.matMul(q.dagger(s.HALF), s.HALF), q.I);
  closeM(q.matMul(s.HALF, q.dagger(s.HALF)), q.I);
});

test('two half flips make exactly one flip: R^2 = X, and R^4 = I', () => {
  const r2 = q.matMul(s.HALF, s.HALF);
  closeM(r2, q.X);
  closeM(q.matMul(r2, r2), q.I);
});

test('half flip commutes with flip, so only the total count of half flips matters', () => {
  closeM(q.matMul(s.HALF, q.X), q.matMul(q.X, s.HALF));
});

test('known states: R|0> = ((1+i)/2, (1-i)/2), RR|0> = |1>, and from 1 two half flips give |0>', () => {
  const a = s.qubitState(['half']);
  closeC(a[0], q.c(0.5, 0.5)); closeC(a[1], q.c(0.5, -0.5));
  const b = s.qubitState(['half', 'half']);
  closeC(b[0], q.c(0)); closeC(b[1], q.c(1));
  const d = s.qubitState(['flip', 'half', 'half']);
  closeC(d[0], q.c(1)); closeC(d[1], q.c(0));
});

test('student level: the two parts of the amplitude for 0 after two half flips are i/2 and -i/2, and they cancel', () => {
  // By hand: (1/2 + i/2)^2 = i/2 and (1/2 - i/2)^2 = -i/2.
  const a = s.qubitState(['half']), viaZero = q.mul(s.HALF[0][0], a[0]), viaOne = q.mul(s.HALF[0][1], a[1]);
  closeC(viaZero, q.c(0, 0.5)); closeC(viaOne, q.c(0, -0.5));
  closeC(q.add(viaZero, viaOne), q.c(0));
  closeC(s.HALF[0][1], q.c(0.5, -0.5)); closeC(s.HALF[1][1], q.c(0.5, 0.5)); // 1 gives the same two amplitudes, swapped
  close(q.abs2(q.c(0.5, 0.5)), 0.25 + 0.25);
});

test('Born rule: qubit odds are |amplitude|^2 and sum to 1 on every sequence', () => {
  for (const k of SEQS) {
    const st = s.qubitState(k), [p0, p1] = s.qubitOdds(k);
    close(p0, q.abs2(st[0])); close(p1, q.abs2(st[1]));
    close(p0 + p1, 1);
    close(q.norm2(st), 1);
  }
});

test('qubit odds of 1 follow (half flips + 2 x flips) mod 4: 0, 1/2, 1, 1/2', () => {
  const want = [0, 0.5, 1, 0.5];
  for (const k of SEQS) close(s.qubitOdds(k)[1], want[(halves(k) + 2 * flips(k)) % 4]);
});

test('on 0 and 1 with flips only, the qubit acts like the bit', () => {
  for (const k of SEQS.filter((x) => halves(x) === 0)) {
    const p = flips(k) % 2;
    assert.deepEqual(s.bitOdds(k), [1 - p, p]);
    close(s.qubitOdds(k)[1], p);
  }
});

test('bit odds: a coin toss makes 50/50, and it stays 50/50 after any later step', () => {
  for (const k of SEQS) {
    const [p0, p1] = s.bitOdds(k);
    close(p0 + p1, 1);
    if (halves(k) > 0) { close(p0, 0.5); close(p1, 0.5); }
  }
});

test('one half flip from 0: bit and qubit have the same odds; two: they differ', () => {
  close(s.bitOdds(['half'])[1], s.qubitOdds(['half'])[1]);
  close(s.bitOdds(['half', 'half'])[1], 0.5);
  close(s.qubitOdds(['half', 'half'])[1], 1);
});

test('the coin toss is the only bit step with 50/50 odds from both 0 and 1, and it squares to itself', () => {
  // A stochastic matrix is fixed by its columns, which are its outputs for 0 and for 1.
  assert.deepEqual(s.stochApply(s.COIN_BIT, [1, 0]), [0.5, 0.5]);
  assert.deepEqual(s.stochApply(s.COIN_BIT, [0, 1]), [0.5, 0.5]);
  assert.deepEqual(s.stochMul(s.COIN_BIT, s.COIN_BIT), s.COIN_BIT);
  assert.deepEqual(s.stochMul(s.FLIP_BIT, s.FLIP_BIT), [[1, 0], [0, 1]]);
});

test('stochastic square formula and grid regression against exact 1/2 lower bound', () => {
  const M = (a: number, b: number): s.Stochastic => [[a, b], [1 - a, 1 - b]];
  // Formula used on the page: (M^2)_00 = a^2 + b(1 - a), which is 0 only at a = b = 0.
  const r = q.rng(7);
  for (let i = 0; i < 1000; i++) { const a = r(), b = r(); close(s.stochMul(M(a, b), M(a, b))[0][0], a * a + b * (1 - a)); }
  assert.deepEqual(s.stochMul(M(0, 0), M(0, 0)), [[0, 0], [1, 1]]);
  // Sample a finite grid, not a proof. For c=1-b and u=max(a,c), max entry error
  // equals u^2+(1-a)(1-c) >= u^2+(1-u)^2 >= 1/2, attained at a=c=1/2.
  let best = Infinity;
  for (let i = 0; i <= 200; i++) for (let j = 0; j <= 200; j++) {
    const m2 = s.stochMul(M(i / 200, j / 200), M(i / 200, j / 200));
    const d = Math.max(...m2.flat().map((x, k) => Math.abs(x - [0, 1, 1, 0][k])));
    best = Math.min(best, d);
  }
  close(best, 0.5);
});

test('any bit step with 50/50 from 0, done twice from 0, gives 1 at most 75% of the time', () => {
  // Column 0 is fixed at (1/2, 1/2); b is the chance a 1 becomes 0. Then P(1) = 3/4 - b/2.
  let most = 0;
  for (let i = 0; i <= 1000; i++) {
    const b = i / 1000, m: s.Stochastic = [[0.5, b], [0.5, 1 - b]];
    const p1 = s.stochApply(m, s.stochApply(m, [1, 0]))[1];
    close(p1, 0.75 - b / 2);
    assert.ok(p1 <= 0.75 + 1e-12);
    most = Math.max(most, p1);
  }
  close(most, 0.75);
  close(s.qubitOdds(['half', 'half'])[1], 1);
});

test('qubit shots: sure states never miss, 50/50 states land near half', () => {
  const r = q.rng(42), N = 20000;
  assert.equal(s.ones(s.readQubits([], 500, r)), 0);
  assert.equal(s.ones(s.readQubits(['half', 'half'], 500, r)), 500);
  assert.equal(s.ones(s.readQubits(['flip', 'half', 'half'], 500, r)), 0);
  const f = s.ones(s.readQubits(['half'], N, r)) / N;
  assert.ok(Math.abs(f - 0.5) < 4 * Math.sqrt(0.25 / N), `qubit frequency ${f}`);
});

test('bit shots: each copy really runs its coin tosses; frequencies match the exact odds', () => {
  const r = q.rng(9), N = 20000;
  assert.equal(s.ones(s.readBits(['flip'], 500, r)), 500);
  assert.equal(s.ones(s.readBits(['flip', 'flip'], 500, r)), 0);
  for (const k of [['half'], ['half', 'half'], ['flip', 'half', 'half'], ['half', 'flip']] as s.Step[][]) {
    const f = s.ones(s.readBits(k, N, r)) / N;
    assert.ok(Math.abs(f - s.bitOdds(k)[1]) < 4 * Math.sqrt(0.25 / N), `bit frequency ${f} for ${k}`);
  }
});

test('amplitudes print to 2 decimals with a true minus sign', () => {
  assert.equal(s.fmtC(q.c(1)), '1');
  assert.equal(s.fmtC(q.c(0)), '0');
  assert.equal(s.fmtC(q.c(1e-17, -1e-17)), '0');
  assert.equal(s.fmtC(q.c(-1)), '−1');
  assert.equal(s.fmtC(q.c(0.5, 0.5)), '0.5+0.5i');
  assert.equal(s.fmtC(q.c(0.5, -0.5)), '0.5−0.5i');
  assert.equal(s.fmtC(q.c(0, 1)), 'i');
  assert.equal(s.fmtC(q.c(0, -1)), '−i');
  assert.equal(s.fmtC(q.c(Math.SQRT1_2)), '0.71');
  const st = s.qubitState(['half', 'half', 'half']);
  assert.deepEqual(st.map(s.fmtC), ['0.5−0.5i', '0.5+0.5i']);
});

test('readout: a sure bit always means a sure qubit, so the words never contradict the math', () => {
  for (const k of SEQS) if (s.sure(s.bitOdds(k)[1])) assert.ok(s.sure(s.qubitOdds(k)[1]));
});

test('readout words match the odds', () => {
  assert.equal(s.describe([], 0, 0, 100), 'Both start at 0. Bit: all 100 read 0, odds of 1 are 0%. Qubit: all 100 read 0, odds of 1 are 0%. Nothing has happened yet, so every copy reads 0. Try a half flip.');
  assert.equal(s.describe(['half', 'half'], 47, 100, 100), 'Steps: half flip, half flip. Bit: 47 of 100 read 1, odds of 1 are 50%. Qubit: all 100 read 1, odds of 1 are 100%. Every two half flips make a full flip, so the qubit reads 1 every time. The bit\'s coin tosses stay random.');
  assert.equal(s.describe(['half', 'half', 'half', 'half'], 52, 0, 100), 'Steps: half flip, half flip, half flip, half flip. Bit: 52 of 100 read 1, odds of 1 are 50%. Qubit: all 100 read 0, odds of 1 are 0%. Every two half flips make a full flip, so the qubit reads 0 every time. The bit\'s coin tosses stay random.');
  assert.equal(s.describe(['flip'], 100, 100, 100), 'Steps: flip. Bit: all 100 read 1, odds of 1 are 100%. Qubit: all 100 read 1, odds of 1 are 100%. With full flips only, the qubit acts just like the bit.');
  assert.equal(s.describe(['half'], 51, 49, 100), 'Steps: half flip. Bit: 51 of 100 read 1, odds of 1 are 50%. Qubit: 49 of 100 read 1, odds of 1 are 50%. Same odds, so they look the same. Try one more half flip.');
  assert.equal(s.describe(['half', 'flip'], 51, 49, 100), 'Steps: half flip, flip. Bit: 51 of 100 read 1, odds of 1 are 50%. Qubit: 49 of 100 read 1, odds of 1 are 50%. Same odds, so they look the same. Try one more half flip.');
});

import { guess as auditGuess } from "./qubit.ts";
test("audit: prediction has an independent expected answer", () => {
  assert.equal(auditGuess.question, "On the ideal qubit, what do two half flips from 0 give, with no measurement between?");
  assert.deepEqual(auditGuess.choices, ["Always 0", "Always 1", "50/50"]);
  assert.equal(auditGuess.choices[auditGuess.answer], "Always 1");
  assert.equal(auditGuess.why, 'Press "Half flip" twice. The Qubit "Odds" read 0% for 0 and 100% for 1, because two half flips make one full flip, while the Bit "Odds" stay 50% for 0 and 50% for 1.');
});

test('readout, word for word', () => {
  assert.equal(s.describe([], 0, 0, 100), 'Both start at 0. Bit: all 100 read 0, odds of 1 are 0%. Qubit: all 100 read 0, odds of 1 are 0%. Nothing has happened yet, so every copy reads 0. Try a half flip.');
  assert.equal(s.describe(['half', 'half'], 47, 100, 100), "Steps: half flip, half flip. Bit: 47 of 100 read 1, odds of 1 are 50%. Qubit: all 100 read 1, odds of 1 are 100%. Every two half flips make a full flip, so the qubit reads 1 every time. The bit's coin tosses stay random.");
  assert.equal(s.describe(['flip'], 100, 100, 100), 'Steps: flip. Bit: all 100 read 1, odds of 1 are 100%. Qubit: all 100 read 1, odds of 1 are 100%. With full flips only, the qubit acts just like the bit.');
  assert.equal(s.describe(['flip', 'half'], 51, 49, 100), 'Steps: flip, half flip. Bit: 51 of 100 read 1, odds of 1 are 50%. Qubit: 49 of 100 read 1, odds of 1 are 50%. Same odds, so they look the same. Try one more half flip.');
  assert.equal(s.stepsText([]), 'none yet');
});

test('a coin toss flips for exactly half of the draws: below 1/2 yes, at 1/2 no', () => {
  assert.deepEqual(s.readBits(['half'], 1, () => 0.5 - 2 ** -32), [1]);
  assert.deepEqual(s.readBits(['half'], 1, () => 0.5), [0]);
});

// Given steps being read, then the line gives the exact odds and no old count; at the most steps the report says so.
test('the lines while reading and at the most steps', () => {
  assert.equal(s.reading(['half', 'half'], 100), 'Steps: half flip, half flip. Reading 100 new copies… Bit: odds of 1 are 50%. Qubit: odds of 1 are 100%.');
  const full = s.report(['half', 'half', 'half'], 50, 50, 100, 3);
  assert(full.endsWith(s.limit(3)) && !full.includes('Try one more half flip.'));
});

test('Given any run of steps, then no line on the way is longer than the report its room is made from', () => {
  const runs = (left: number, so: s.Step[] = []): s.Step[][] => [so, ...(left ? (['flip', 'half'] as const).flatMap((k) => runs(left - 1, [...so, k])) : [])];
  for (const steps of runs(8)) for (const ones of [0, 1, 50, 99, 100]) {
    const room = s.report(steps, ones, ones, 100, 8).length;
    assert(s.reading(steps, 100).length <= room, steps.join());
  }
});
