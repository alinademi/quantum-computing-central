import test from 'node:test';
import assert from 'node:assert/strict';
import { ESTIMATES, RATES, seconds, duration, mathLab, guess } from './finance.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given each published T-depth and each rate, then the time is layers divided by rate', () => {
  // Worked by hand: 54, 82 and 45 million layers at 10 thousand, 1, 10 and 100 million layers a second.
  const table: Record<string, number[]> = {
    auto2021: [5400, 54, 5.4, 0.54],
    tarf2021: [8200, 82, 8.2, 0.82],
    auto2024: [4500, 45, 4.5, 0.45],
  };
  assert.deepEqual(Object.keys(ESTIMATES), Object.keys(table));
  assert.deepEqual(RATES, [1e4, 1e6, 1e7, 1e8]);
  for (const [key, times] of Object.entries(table))
    RATES.forEach((rate, i) => assert.ok(Math.abs(seconds(ESTIMATES[key].layers, rate) - times[i]) < 1e-9, key + ' ' + rate));
});

test("Given the 2024 paper's own 45 MHz, then its 45 million layers take 1 second", () => {
  assert.equal(seconds(ESTIMATES.auto2024.layers, 45e6), 1);
});

test('Given a rate that is not a positive number, then there is no time', () => {
  for (const rate of [0, -1, NaN, Infinity]) assert.throws(() => seconds(54e6, rate), InputError);
});

test('Given a time in seconds, then it reads in the nearest plain unit', () => {
  assert.equal(duration(0.54), '0.54 seconds');
  assert.equal(duration(5.4), '5.4 seconds');
  assert.equal(duration(82), '82 seconds');
  assert.equal(duration(4500), '1.3 hours');
  assert.equal(duration(5400), '1.5 hours');
  assert.equal(duration(600), '10 minutes');
});

const text = (estimate: string, rate: string) => runMathLab(mathLab, { estimate, rate }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given lab settings, then it shows the time, the rate that meets 1 second, and the qubits', () => {
  assert.deepEqual(defaults(mathLab), { estimate: 'auto2021', rate: '10000' });
  const slow = text('auto2021', '10000');
  assert.ok(slow.includes('1.5 hours') && slow.includes('5,400 times too slow'), slow);
  assert.ok(slow.includes('54 million layers a second') && slow.includes('8,000'), slow);
  const ten = text('auto2021', '10000000');
  assert.ok(ten.includes('5.4 seconds') && ten.includes('5.4 times too slow'), ten);
  const fast = text('auto2024', '100000000');
  assert.ok(fast.includes('0.45 seconds') && fast.includes('within 1 second') && fast.includes('4,700'), fast);
  assert.throws(() => runMathLab(mathLab, { estimate: 'auto2021', rate: '5' }), InputError);
  assert.throws(() => runMathLab(mathLab, { estimate: 'other', rate: '10000' }), InputError);
});

test('Given the guess, then the answer follows from the 2021 count', () => {
  assert.equal(guess.choices[guess.answer], 'About 1.5 hours');
});
