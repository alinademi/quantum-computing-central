import test from 'node:test';
import assert from 'node:assert/strict';
import { chargingGHz, levels, spread, leadingSpread, mathLab, guess } from './transmon.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// An independent solver: Jacobi rotations on the full charge-basis matrix, not the Sturm count the lab uses.
function dense(ratio: number, ng: number, cut = 18): number[] {
  const size = 2 * cut + 1;
  const a = Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) =>
    i === j ? 4 * (i - cut - ng) ** 2 : Math.abs(i - j) === 1 ? -ratio / 2 : 0));
  for (let sweep = 0; sweep < 60; sweep++)
    for (let p = 0; p < size; p++)
      for (let q = p + 1; q < size; q++) {
        if (Math.abs(a[p][q]) < 1e-14) continue;
        const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.hypot(theta, 1));
        const c = 1 / Math.hypot(t, 1), s = t * c;
        for (let k = 0; k < size; k++) {
          const x = a[k][p], y = a[k][q];
          a[k][p] = c * x - s * y; a[k][q] = s * x + c * y;
        }
        for (let k = 0; k < size; k++) {
          const x = a[p][k], y = a[q][k];
          a[p][k] = c * x - s * y; a[q][k] = s * x + c * y;
        }
      }
  return a.map((row, i) => row[i]).sort((x, y) => x - y).slice(0, 5);
}
const close = (a: number, b: number, relative: number) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${a} is not ${b}`);

test('Given any ratio and offset charge, then the levels match a separate full diagonalisation', () => {
  for (const ratio of [1, 8.5, 20, 50, 100])
    for (const ng of [0, 0.25, 0.5])
      levels(ratio, ng).forEach((e, m) => assert.ok(Math.abs(e - dense(ratio, ng)[m]) < 1e-9, `${ratio} ${ng} ${m}`));
});

test('Given charges from -30 to 30, then a cut twice as large changes nothing', () => {
  for (const ratio of [1, 50, 100])
    for (const ng of [0, 0.5])
      levels(ratio, ng).forEach((e, m) => assert.ok(Math.abs(e - levels(ratio, ng, 60)[m]) < 1e-10));
  for (let m = 0; m < 4; m++) close(spread(100, m), spread(100, m, 60), 1e-3);
});

test('Given the charging energy of 332 MHz, then the qubit step spreads as Schreier and others report', () => {
  // arXiv 0712.3581v1, page 3: 74 MHz and 0.8 MHz measured, 13 kHz and 8 Hz expected.
  const step = (ratio: number) => Math.abs((levels(ratio, 0)[1] - levels(ratio, 0)[0]) - (levels(ratio, 0.5)[1] - levels(ratio, 0.5)[0])) * 332e6;
  close(step(10.4), 74e6, 0.02);
  close(step(28.6), 0.8e6, 0.02);
  close(step(50), 13e3, 0.03);
  close(step(100), 8, 0.05);
});

test('Given a larger ratio, then the leading-order formula gets closer and its next term explains the gap', () => {
  for (let m = 0; m < 4; m++) {
    const quotient = [10, 20, 50, 100].map((r) => leadingSpread(r, m) / spread(r, m));
    quotient.forEach((q, i) => assert.ok(q > 1 && (i === 0 || q < quotient[i - 1])));
  }
  // DLMF 28.8.2: the next factor is 1 - (6m^2 + 14m + 7) / (32 h), with h^2 = E_J / (2 E_C).
  for (const [m, tolerance] of [[0, 0.002], [1, 0.006]]) {
    const next = 1 - (6 * m * m + 14 * m + 7) / (32 * Math.sqrt(50));
    close(spread(100, m), leadingSpread(100, m) * next, tolerance);
  }
  close(leadingSpread(10, 3) / spread(10, 3), 16.67, 0.01);
  close(leadingSpread(100, 0) / spread(100, 0), 1.03, 0.01);
});

test('Given ratio 50, then level 3 moves 0.022 E_C and about 40,000 times more than level 0', () => {
  const move = (m: number) => Math.abs(dense(50, 0.5)[m] - dense(50, 0)[m]);
  close(spread(50, 3), move(3), 1e-6);
  close(spread(50, 3), 0.0224, 0.01);
  close(spread(50, 3) / spread(50, 0), 39885, 0.002);
});

const text = (capacitance: string, level: string) => runMathLab(mathLab, { capacitance, level }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows the circuit, both steps and the two spreads', () => {
  assert.deepEqual(defaults(mathLab), { capacitance: '65', level: '1' });
  close(chargingGHz(65) * 65, 19.37023, 1e-6);
  const out = text('65', '1');
  for (const part of ['298 MHz', '50.3', 'offset charge 0 and 1/2', 'Leading-order formula', 'divided by the exact']) assert.ok(out.includes(part), part + ' in ' + out);
  const e = dense(15 / chargingGHz(65), 0.5);
  assert.ok(out.includes(((e[1] - e[0]) * chargingGHz(65)).toFixed(3) + ' GHz'), out);
  assert.ok(out.includes('−' + Math.abs((e[2] - 2 * e[1] + e[0]) * chargingGHz(65) * 1000).toFixed(0) + ' MHz'), out);
});

test('Given each level and both ends of the capacitance, then every row is a finite number', () => {
  for (const capacitance of ['11', '65', '129'])
    for (const level of ['0', '1', '2', '3']) assert.ok(!/NaN|Infinity|undefined/.test(text(capacitance, level)));
});

test('Given a bad capacitance or level, then the lab refuses it', () => {
  for (const c of ['', '10', '130', 'x']) assert.throws(() => text(c, '1'), InputError, c);
  assert.throws(() => text('65', '4'), InputError);
});

test('Given the Guess, then the answer is the large factor', () => {
  assert.equal(guess.choices[guess.answer], 'More than 10,000 times as far');
  assert.equal(guess.choices.length, 3);
});
