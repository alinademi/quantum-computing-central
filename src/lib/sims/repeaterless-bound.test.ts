import test from 'node:test';
import assert from 'node:assert/strict';
import { direct, oneStation, share, mathLab, guess } from './repeaterless-bound.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, relative: number) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${a} is not ${b}`);
// -log2(1 - x) = (x + x^2/2 + x^3/3 + ...) / ln 2, summed term by term.
const series = (x: number) => { let sum = 0; for (let k = 1, power = x; k < 4000; k++, power *= x) sum += power / k; return sum / Math.LN2; };

test('Given any share of light, then the direct limit matches its series', () => {
  for (const x of [1e-16, 0.0001, 0.01, 0.1, 0.5, 0.9]) close(direct(x), series(x), 1e-12);
  close(direct(0.5), 1, 1e-12);
});

test('Given a high loss, then the limit is about 1.44 times the share', () => {
  close(direct(0.1) / (1.4427 * 0.1), 1.0536, 1e-3);
  close(direct(0.01) / (1.4427 * 0.01), 1.005, 1e-3);
});

test('Given one station in the middle, then the limit is that of the worse half link', () => {
  for (const [km, dB] of [[100, 0.2], [500, 0.16], [1002, 0.1562], [10, 0.35]]) {
    const half = 10 ** (-(km / 2) * dB / 10);
    close(oneStation(share(km, dB)), direct(half), 1e-9);
    assert.ok(oneStation(share(km, dB)) > direct(share(km, dB)));
  }
  close(oneStation(0.5), 1.7716, 1e-4);
});

test('Given the reported 1002 km run, then it beats the direct limit and stays under the station limit', () => {
  const x = 10 ** -15.65, rate = 9.53e-12;
  assert.ok(rate / direct(x) > 29000 && rate / direct(x) < 30000);
  assert.ok(oneStation(x) / rate > 2200 && oneStation(x) / rate < 2300);
});

const text = (km: string, loss: string) => runMathLab(mathLab, { km, loss }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows both limits and the labelled record', () => {
  assert.deepEqual(defaults(mathLab), { km: '100', loss: '0.2' });
  const out = text('100', '0.2');
  for (const part of ['Share of light that arrives: 0.01', 'most secret bits per use: 0.0145', 'per use: 0.152', 'asymptotic', '952 km', '9.53 × 10^-12']) assert.ok(out.includes(part), part + ' in ' + out);
});

test('Given no fiber, then the lab says there is no limit from loss', () => {
  assert.ok(text('0', '0.2').includes('no limit from loss'));
});

test('Given a very long link, then the small numbers are still written', () => {
  assert.ok(/× 10\^-\d+/.test(text('2000', '0.35')));
});

test('Given a bad length or choice, then the lab refuses it', () => {
  for (const km of ['', '-1', '2001', 'x']) assert.throws(() => text(km, '0.2'), InputError, km);
  assert.throws(() => text('100', '0.5'), InputError);
});

test('Given the Guess, then a share 100 times smaller lowers the station limit about 10 times', () => {
  assert.equal(guess.choices[guess.answer], 'About 10 times');
  assert.equal(guess.choices.length, 3);
});
