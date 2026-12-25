import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chances, wrong, ports, mathLab, guess } from './twin-field.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, what: string) => assert.ok(Math.abs(got - want) <= 1e-9 * Math.abs(want) + 1e-15, `${what}: ${got} against ${want}`);

test('Given the middle station, then the shared photon arrives with the square root of what a direct one does', () => {
  for (const km of [0, 100, 500, 1000]) {
    const r = chances(km);
    near(r.shared, Math.sqrt(r.direct), `${km} shared`); near(r.pair, r.direct, `${km} pair`);
  }
  near(chances(100).direct, 0.01, '100 km'); near(chances(500).shared, 1e-5, '500 km');
});

test('Given the two sides out of step, then the wrong detector gets the sine squared of half the offset', () => {
  for (const offset of [0, 0.2, 0.5, 1, Math.PI]) near(wrong(offset), Math.sin(offset / 2) ** 2, `${offset}`);
});

test('Given unequal halves, then even in step some clicks are wrong', () => {
  for (const [ta, tb] of [[1, 1], [0.5, 0.1], [0.9, 0.001]]) {
    near(wrong(0, ta, tb), (1 - (2 * Math.sqrt(ta * tb)) / (ta + tb)) / 2, `${ta} ${tb}`);
    const [same, other] = ports(ta, tb, 0.7);
    near(same + other, (ta + tb) / 2, 'no click is lost or made');
  }
});

test('Given two weak pulses, then their one photon part is the shared photon, with chance 2 mu e^(-2 mu)', () => {
  const mu = 0.3, offset = 0.5;
  // Amplitudes of |1,0> and |0,1> in the product of two coherent states of mean mu, one with phase `offset`.
  const amp = Math.sqrt(mu) * Math.exp(-mu), total = 2 * amp * amp;
  near(total, 2 * mu * Math.exp(-2 * mu), 'chance of one photon');
  near(((amp * Math.cos(offset) - amp) ** 2 + (amp * Math.sin(offset)) ** 2) / 2 / total, wrong(offset), 'same interference');
});

test('the lab, the guess and bad input', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({}), ['0.01', '0.01', '0.1', '1%']);
  assert.deepEqual(rows({ km: '500', offset: '0.5' }), ['1.00 × 10^−10', '1.00 × 10^−10', '1.00 × 10^−5', '6.1%']);
  assert.equal(rows({ km: '1000', offset: '1' })[3], '23%');
  for (const bad of [{ km: '-1' }, { km: '1001' }, { offset: '4' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
  assert.equal(guess.choices[guess.answer], 'The first two fall 100 times, the shared photon 10 times');
});

test('Given the page, then the toy is called a toy and the limits are said', () => {
  const page = readFileSync(new URL('../../content/stops/twin-field.mdx', import.meta.url), 'utf8');
  for (const text of ['not a protocol', 'explicit security assumption', 'related protocol', '1002 km', '952 km', '605 km', '555 km', 'stores nothing']) assert.ok(page.includes(text), text);
});
