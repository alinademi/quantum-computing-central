import test from 'node:test';
import assert from 'node:assert/strict';
import { run, mathLab, guess } from './readout-mitigation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) < tolerance, `${a} is not ${b}`);
const PAIRS = [[2, 5], [10, 20]];
const TRUTHS = [0, 0.1, 0.5, 1];

/** Every pattern of N shots, one by one: its chance and its shots as read (0 or 1). */
function patterns(p: number, e: number, h: number, N: number) {
  // Total chance of reading 1: the shot was truly 1 and read right, or truly 0 and read wrong.
  const one = p * (1 - h / 100) + (1 - p) * (e / 100);
  return Array.from({ length: 2 ** N }, (_, word) => {
    const shots = Array.from({ length: N }, (_, i) => (word >> i) & 1);
    const chance = shots.reduce((c, bit) => c * (bit ? one : 1 - one), 1);
    return { chance, shots };
  });
}
const mean = (list: { chance: number; shots: number[] }[], f: (shots: number[]) => number) => list.reduce((s, x) => s + x.chance * f(x.shots), 0);
const spread = (list: { chance: number; shots: number[] }[], f: (shots: number[]) => number) => {
  const m = mean(list, f);
  return Math.sqrt(mean(list, (s) => (f(s) - m) ** 2));
};
/** The weight each shot gets on its own. Their average is the corrected value. */
const weight = (bit: number, e: number, h: number) => (bit - e / 100) / (1 - (e + h) / 100);
const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / list.length;

test('Given every pattern of shots listed, then the corrected value is right on average and its spread is 1/(1 - e - h) times the raw spread', () => {
  for (const [e, h] of PAIRS) for (const p of TRUTHS) for (const N of [1, 4, 10]) {
    const list = patterns(p, e, h, N);
    const corrected = (s: number[]) => average(s.map((bit) => weight(bit, e, h)));
    near(mean(list, corrected), p);
    near(spread(list, corrected) / spread(list, average), 100 / (100 - e - h));
    const got = run(p, e, h, N);
    near(got.raw, mean(list, average));
    near(got.corrected, p);
    near(got.rawSpread, spread(list, average));
    near(got.correctedSpread, spread(list, corrected));
  }
});

test('Given every pattern of shots listed, then the chance of a value outside 0 to 1 and the clipped average match the lab', () => {
  for (const [e, h] of PAIRS) for (const p of TRUTHS) for (const N of [4, 10]) {
    const list = patterns(p, e, h, N);
    // Count the 1s in whole numbers: below 0 when fewer than e%, above 1 when more than (100 - h)%.
    const outside = (s: number[]) => { const k = s.filter(Boolean).length; return +(100 * k < e * N || 100 * k > (100 - h) * N); };
    const clipped = (s: number[]) => Math.min(1, Math.max(0, average(s.map((bit) => weight(bit, e, h)))));
    const got = run(p, e, h, N);
    near(got.outside, mean(list, outside));
    near(got.clipped, mean(list, clipped));
  }
});

test('Given a true chance of 0 with rates 2% and 5% and 100 shots, then about 40% of runs are negative', () => {
  // Below 2 ones in 100: none, or exactly one.
  near(run(0, 2, 5, 100).outside, 0.98 ** 100 + 100 * 0.02 * 0.98 ** 99);
  assert.equal(run(0, 2, 5, 100).outside.toFixed(3), '0.403');
});

test('Given a true chance of one half, rates of 2% and 5% and 100 shots, then the corrected value is typically a little farther off than the raw one', () => {
  const r = run(0.5, 2, 5, 100);
  const off = (mean: number, spread: number) => Math.hypot(mean - 0.5, spread);
  assert.ok(off(r.corrected, r.correctedSpread) > off(r.raw, r.rawSpread));
  // By hand: the raw value leans by 0.015 with spread 0.0500, the corrected one has no lean and spread 0.0537.
  near(off(r.raw, r.rawSpread), Math.hypot(0.015, Math.sqrt((0.485 * 0.515) / 100)));
  near(off(r.corrected, r.correctedSpread), Math.sqrt((0.485 * 0.515) / 100) / 0.93);
});

test('Given values are clipped into 0 to 1, then the average is off at the ends', () => {
  for (const [e, h] of PAIRS) for (const N of [100, 1000]) {
    assert.ok(run(0, e, h, N).clipped > 0.001);
    assert.ok(run(1, e, h, N).clipped < 0.999);
  }
});

test('Given 31 of 100 shots read 1 with rates 10% and 20%, then the corrected count is 30, and 8 of 100 gives a negative count', () => {
  const counts = (ones: number) => 100 * ((ones / 100 - 0.1) / 0.7);
  near(counts(31), 30);
  near(counts(8), -20 / 7);
  // The other direction: 30 true ones are read as 24 kept plus 7 misread zeros.
  near(30 * 0.8 + 70 * 0.1, 31);
});

test('Given wrong calibrated rates, then more shots do not remove the error', () => {
  const q = 0.02 + 0.93 * 0.5;
  for (const [e, h] of [[0.03, 0.05], [0.02, 0.04]]) assert.ok(Math.abs((q - e) / (1 - e - h) - 0.5) > 0.004);
});

test('Given the calibration state 0 is sometimes prepared as 1, then the measured rate of 0 read as 1 is too high', () => {
  const [e, h, slip] = [0.02, 0.05, 0.01];
  near((1 - slip) * e + slip * (1 - h), e + slip * (1 - e - h));
  assert.ok((1 - slip) * e + slip * (1 - h) > e);
});

test('Given two independent qubits, then the 4 by 4 table is undone by the two 2 by 2 tables and its bound is their product', () => {
  const rates = [[0.02, 0.05], [0.1, 0.2]];
  const one = rates.map(([e, h]) => [[1 - e, h], [e, 1 - h]]);
  const back = rates.map(([e, h]) => [[1 - h, -h], [-e, 1 - e]].map((row) => row.map((x) => x / (1 - e - h))));
  const pair = (m: number[][][]) => Array.from({ length: 4 }, (_, y) => Array.from({ length: 4 }, (_, x) => m[0][y >> 1][x >> 1] * m[1][y & 1][x & 1]));
  const A = pair(one), B = pair(back);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) near([0, 1, 2, 3].reduce((s, k) => s + B[i][k] * A[k][j], 0), +(i === j));
  // Corrected entries still add to 1, and one can be negative.
  const fixed = B.map((row) => row.reduce((s, x, y) => s + x * [0.9, 0.08, 0.02, 0][y], 0));
  near(fixed.reduce((a, b) => a + b), 1);
  assert.ok(fixed.some((x) => x < 0));
  const gamma = Math.max(...[0, 1, 2, 3].map((y) => [0, 1, 2, 3].reduce((s, x) => s + Math.abs(B[x][y]), 0)));
  near(gamma, rates.reduce((g, [e, h]) => g * (1 + Math.abs(e - h)) / (1 - e - h), 1));
});

test('Given 4 Γ²/δ² shots, then a Z average misses by more than δ in at most a third of runs', () => {
  for (const [e, h] of PAIRS) {
    const gamma = (1 + Math.abs(e - h) / 100) / (1 - (e + h) / 100);
    const delta = 0.2, shots = Math.ceil((4 * gamma ** 2) / delta ** 2);
    for (const p of [0, 0.1, 0.3, 0.5, 0.9, 1]) {
      const q = p * (1 - h / 100) + (1 - p) * (e / 100);
      // Corrected Z is 1 - 2 × corrected chance of 1.
      let chance = (1 - q) ** shots, miss = 0;
      for (let k = 0; k <= shots; k++) {
        const z = 1 - 2 * ((k / shots - e / 100) / (1 - (e + h) / 100));
        if (Math.abs(z - (1 - 2 * p)) > delta) miss += chance;
        chance *= ((shots - k) / (k + 1)) * (q / (1 - q));
      }
      assert.ok(miss <= 1 / 3, `${e},${h} p=${p}: ${miss}`);
    }
  }
});

const row = (truth: string, rates: string, shots: string, start: string) =>
  runMathLab(mathLab, { ...defaults(mathLab), truth, rates, shots }).find((x) => x.label.startsWith(start))!.value;

test('the lab: every setting runs and shows finite values', () => {
  assert.deepEqual(mathLab.controls.map((c) => c.options!.map((o) => o.value)), [['0', '0.1', '0.5', '1'], ['2,5', '10,20'], ['100', '1000']]);
  for (const truth of ['0', '0.1', '0.5', '1']) for (const rates of ['2,5', '10,20']) for (const shots of ['100', '1000'])
    for (const { value } of runMathLab(mathLab, { truth, rates, shots })) assert.doesNotMatch(value, /NaN|undefined|Infinity|-0\.0000/);
  assert.equal(row('0', '2,5', '100', 'Raw'), '0.0200');
  assert.equal(row('0', '2,5', '100', 'Corrected value, average'), '0.0000');
  assert.equal(row('0', '2,5', '100', 'Chance'), '40.327%');
  assert.equal(row('0', '2,5', '100', 'A run with no 1'), '−0.0215');
  assert.equal(row('0', '10,20', '100', 'Spread'), '0.0300 raw, 0.0429 corrected (1.43 times wider)');
  assert.equal(row('0.5', '2,5', '1000', 'Chance'), 'Less than 0.001%, but not zero');
  assert.throws(() => row('2', '2,5', '100', 'Raw'), InputError);
  assert.throws(() => row('0', '1,1', '100', 'Raw'), InputError);
  assert.throws(() => row('0', '2,5', '7', 'Raw'), InputError);
});

test('Guess: rates of 10% and 20% make the corrected spread about 1.4 times the raw spread', () => {
  assert.equal(guess.choices[guess.answer], 'About 1.4 times wider');
});
