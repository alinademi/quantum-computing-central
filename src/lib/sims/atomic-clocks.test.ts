import test from 'node:test';
import assert from 'node:assert/strict';
import { C, G, shift, smallestHeight, mathLab, guess } from './atomic-clocks.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (got: number, want: number, relative: number) =>
  assert.ok(Math.abs(got - want) <= relative * Math.abs(want), `${got} is not within ${relative} of ${want}`);
const value = (cm: string, u: '16' | '18' | '19', start: string) =>
  runMathLab(mathLab, { height: cm, uncertainty: u }).find((r) => r.label.startsWith(start))!.value;

// Independent construction: two clocks at rest outside a round, non-spinning Earth (Schwarzschild).
// rate(r) = sqrt(1 − 2m/r). sqrt(b/a) − 1 is rewritten so that no two nearly equal numbers are subtracted:
// b − a = 2m·h/(r1·r2), with the height h given directly.
function schwarzschild(h: number) {
  const GM = 3.986004418e14, R = 6.371e6, m = GM / C ** 2, r1 = R, r2 = R + h;
  const a = 1 - (2 * m) / r1, difference = (2 * m * h) / (r1 * r2);
  return { shift: difference / a / (Math.sqrt(1 + difference / a) + 1), g: GM / R ** 2 };
}

test('Given a height small next to Earth’s radius, then g·h/c² agrees with the Schwarzschild rates within 0.1%', () => {
  for (const h of [0.001, 0.01, 1, 33e-2, 450, 1000]) {
    const exact = schwarzschild(h);
    assert.ok(exact.shift > 0, 'the higher clock is faster');
    close(shift(h, exact.g), exact.shift, 1e-3);
  }
});

test('Given standard gravity, then one centimetre is 1.09 parts in 10¹⁸ and a metre matches the 2010 measurement’s 1.1e-16', () => {
  assert.equal(G, 9.80665);
  close(shift(0.01), 1.0911369672e-18, 1e-9);
  close(shift(1), 1.1e-16, 0.01);
});

test('Given 1 km, then the higher clock gains about three seconds in a million years', () => {
  close(shift(1000) * 1e6 * 365.25 * 86400, 3.4, 0.02);
});

test('Given each comparison, then the smallest height is where the shift equals the uncertainty', () => {
  for (const u of [1e-16, 1e-18, 1e-19]) close(shift(smallestHeight(u)), u, 1e-12);
  assert.match(value('1', '16', 'Height where'), /^about 92 cm/);
  assert.match(value('1', '18', 'Height where'), /^about 9\.2 mm/);
  assert.match(value('1', '19', 'Height where'), /^about 0\.92 mm/);
  assert.match(value('1', '18', 'Height where'), /rule of thumb, not a detection limit/);
});

test('Given a height, then the lab words say who is faster and whether the shift reaches the uncertainty', () => {
  assert.equal(value('1', '18', 'Fractional'), 'g × h / c² = 1.09 × 10⁻¹⁸');
  assert.equal(value('1', '18', 'Which'), 'The higher one.');
  assert.match(value('1', '18', 'Is your'), /^Yes/);
  assert.match(value('1', '16', 'Is your'), /^No/);
  assert.match(value('100', '16', 'Is your'), /^Yes/);
  assert.equal(value('1', '18', 'Time the'), 'about 34 ps');
  assert.equal(value('100', '18', 'Time the'), 'about 3.4 ns');
  assert.equal(value('100000', '18', 'Time the'), 'about 3.4 µs');
});

test('Given no height difference, then neither clock is faster and nothing can be told apart', () => {
  assert.equal(value('0', '19', 'Which'), 'Neither: they are at the same height.');
  assert.match(value('0', '19', 'Is your'), /^No/);
  assert.equal(value('0', '19', 'Time the'), 'nothing');
});

test('Given bad input, then the lab says what to enter', () => {
  for (const height of ['', '-1', '100001', '1.25', 'high'])
    assert.throws(() => runMathLab(mathLab, { height, uncertainty: '18' }), InputError, height);
  assert.throws(() => runMathLab(mathLab, { height: '1', uncertainty: '20' }), InputError);
  assert.ok(runMathLab(mathLab, defaults(mathLab)).length > 0);
});

test('Given the Guess, then the answer follows the sign and size of the shift', () => {
  assert.equal(Math.round(Math.log10(shift(0.01))), -18);
  assert.equal(guess.choices[guess.answer], 'Faster, by about 1 part in 10¹⁸');
  assert.equal(guess.choices.length, 3);
});
