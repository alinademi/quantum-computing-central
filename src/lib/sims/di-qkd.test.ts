import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { honest, skipping, chsh, keyError, rate, mathLab, guess } from './di-qkd.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, what: string) => assert.ok(Math.abs(got - want) < 1e-9, `${what}: ${got} against ${want}`);
const R = 2 * Math.SQRT2;

test('Given an honest pair with lost clicks reported as +1, then S and the error are the ones worked out by hand', () => {
  for (const v of [1, 0.95, 0.9, 0]) for (const eta of [1, 0.95, 0.9, 0.5, 0]) {
    const boxes = honest(v, eta, true);
    near(chsh(boxes), R * v * eta * eta + 2 * (1 - eta) ** 2, `S ${v} ${eta}`);
    near(keyError(boxes), (eta * eta * (1 - v)) / 2 + eta * (1 - eta), `Q ${v} ${eta}`);
  }
});

test('Given no lost rounds, then the key rate is the one printed for this error rate', () => {
  // Zero near 7.1% (Pironio and others, p. 10), against 11% for BB84 with trusted devices.
  const at = (Q: number) => rate(R * (1 - 2 * Q), Q);
  assert.ok(at(0.0714) > 0 && at(0.0716) === 0);
  near(rate(R, 0), 1, 'perfect');
  assert.equal(rate(2, 0), 0);
});

test('Given lost clicks, then this formula keeps a key only above 92.3%, though the test is passed above 82.8%', () => {
  const at = (eta: number) => ({ S: chsh(honest(1, eta, true)), r: rate(chsh(honest(1, eta, true)), keyError(honest(1, eta, true))) });
  assert.ok(at(0.8285).S > 2 && at(0.8283).S < 2);
  assert.ok(at(0.9232).r > 0 && at(0.923).r === 0);
});

test('Given fixed answers and thrown away rounds, then S reaches 4', () => {
  const boxes = skipping(1, 1, false);
  near(chsh(boxes), 4, 'S'); near(keyError(boxes), 0, 'Q');
  for (const x of [0, 1, 2]) for (const y of [0, 1]) near(boxes(x, y).kept, 1 / 3, 'clicks');
  assert.equal(rate(4, 0), 0, 'no quantum boxes give this, so no key is claimed');
});

test('Given those boxes with coin tosses mixed in, then every counted number is that of an honest pair', () => {
  for (const v of [1, 0.95, 0.9]) for (const x of [0, 1, 2]) for (const y of [0, 1]) {
    if (x === 0 && y === 1) continue; // Alice's key setting with Bob's second question is not used.
    const fake = skipping(v * Math.SQRT1_2, v, false)(x, y).joint.flat(), real = honest(v, 0.95, false)(x, y).joint.flat();
    fake.forEach((p, i) => near(p, real[i], `${v} ${x}${y}${i}`));
  }
});

test('Given those boxes with lost rounds reported, then they fail the test', () => {
  const boxes = skipping(1, 1, true);
  assert.ok(chsh(boxes) <= 2 + 1e-9);
  assert.equal(rate(chsh(boxes), keyError(boxes)), 0);
  // Every rule with fixed answers and no silent box stays at 2 or below.
  for (let bits = 0; bits < 16; bits++) {
    const [a1, a2, b1, b2] = [0, 1, 2, 3].map((k) => (bits & (1 << k) ? 1 : -1));
    assert.ok(a1 * (b1 + b2) + a2 * (b1 - b2) <= 2);
  }
});

test('the lab, the guess and bad input', () => {
  const rows = (v: Record<string, string>) => runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => r.value);
  assert.deepEqual(rows({ eta: '100' }), ['2.828', '0%', '1.000', '100%', 'none']);
  assert.deepEqual(rows({}), ['2.558', '4.75%', '0.251', '95%', 'none']);
  assert.deepEqual(rows({ eta: '90' }), ['2.311', '9%', 'none', '90%', 'none']);
  assert.deepEqual(rows({ eta: '100', v: '95' }).slice(0, 3), ['2.687', '2.5%', '0.539']);
  assert.deepEqual(rows({ boxes: 'skip', lost: 'drop' }), ['2.828', '0%', '1.000', '33.3%', 'all of them']);
  assert.deepEqual(rows({ boxes: 'skip' }).slice(2), ['none', '33.3%', 'all of them']);
  assert.deepEqual(rows({ lost: 'drop', eta: '0' }), ['none']);
  for (const bad of [{ v: '-1' }, { eta: '101' }, { v: 'x' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
  assert.equal(guess.choices[guess.answer], 'Yes, they can look just like a perfect quantum pair');
});

test('Given the page, then what is still assumed and what was not done are said', () => {
  const page = readFileSync(new URL('../../content/stops/di-qkd.mdx', import.meta.url), 'utf8');
  for (const text of ['still assumed', 'collective attacks', 'very long runs', 'this formula', 'not space-like separated', 'no finite key', 'not chosen at random', 'not key that was handed out', '2.578 ± 0.075', 'about 2 m', '400 m', '95,628']) assert.ok(page.includes(text), text);
});
