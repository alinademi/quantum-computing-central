import test from 'node:test';
import assert from 'node:assert/strict';
import { resend, keyRate, limit, basesOf, mathLab, guess, SHARES, type Protocol } from './six-state.ts';
import { abs2, inner } from '../quantum.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (got: number, want: number, within = 1e-9) => assert.ok(Math.abs(got - want) < within, got + ' against ' + want);
const h = (p: number) => (p > 0 && p < 1 ? -p * Math.log2(p) - (1 - p) * Math.log2(1 - p) : 0);

test('Given the three bases, then each is orthonormal and any two are unbiased', () => {
  const bases = basesOf('three');
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (const x of [0, 1]) for (const y of [0, 1]) {
    near(abs2(inner(bases[a][x], bases[b][y])), a === b ? (x === y ? 1 : 0) : 0.5);
  }
});

// Hand counts: the spy picks the right basis 1 time in n. Wrong basis: Bob is wrong half the time.
test('Given each share, then kept, error and guess match the hand counts', () => {
  for (const share of [0, 0.25, 0.4, 1]) {
    const two = resend('two', share), three = resend('three', share);
    near(two.kept, 1 / 2);
    near(three.kept, 1 / 3);
    near(two.error, share / 4);
    near(three.error, share / 3);
    near(two.guess, 1 / 2 + share / 4);
    near(three.guess, 1 / 2 + share / 6);
  }
});

// Scarani and others, eq. (A6): Eve's information is Q + (1 - Q) h((1 - 3Q/2) / (1 - Q)).
test('Given the six-state rate, then it matches the published form for equal error rates', () => {
  for (const q of [0, 0.01, 0.05, 0.1, 0.126, 0.2, 0.3]) {
    near(keyRate('three', q), 1 - h(q) - (q + (1 - q) * h((1 - 1.5 * q) / (1 - q))));
    near(keyRate('two', q), 1 - 2 * h(q));
  }
});

test('Given the plain method, then the limits are 11.00% and 12.62%, and the rates at 10% match', () => {
  near(limit('two'), 0.110028, 1e-6);
  near(limit('three'), 0.126193, 1e-6);
  near(keyRate('two', 0.1) / 2, 0.031004, 1e-6);
  near(keyRate('three', 0.1) / 3, 0.050805, 1e-6);
  assert.ok(keyRate('two', limit('two') + 1e-6) < 0 && keyRate('three', limit('three') + 1e-6) < 0);
});

test('Given the shares of the spy at which the plain method stops, then they are about 44% and 38%', () => {
  near(limit('two') * 4, 0.4401, 1e-4);
  near(limit('three') * 3, 0.3786, 1e-4);
});

test('Given every lab setting, then both protocols show finite values and say whether a key is possible', () => {
  const want: Record<Protocol, string[]> = { two: ['Yes', 'Yes', 'Yes', 'No'], three: ['Yes', 'Yes', 'No', 'No'] };
  for (const protocol of ['two', 'three'] as Protocol[]) {
    const got = SHARES.map((share) => {
      const rows = runMathLab(mathLab, { protocol, share });
      assert.ok(rows.every((row) => row.value && !/NaN|undefined|Infinity/.test(row.value)));
      return rows.find((r) => r.label.startsWith('Can'))!.value;
    });
    assert.deepEqual(got, want[protocol]);
  }
});

test('Given the lab and the guess, then only BB84 survives a 40% spy', () => {
  assert.deepEqual(defaults(mathLab), { protocol: 'two', share: '0' });
  const value = (protocol: string, share: string, label: string) => runMathLab(mathLab, { protocol, share }).find((r) => r.label.startsWith(label))!.value;
  assert.equal(value('two', '0.4', 'Error rate'), '10%');
  assert.equal(value('three', '0.4', 'Error rate'), '13.3%');
  assert.equal(value('two', '0.4', 'Secret key per qubit'), '0.0310 bits');
  assert.equal(value('three', '0.4', 'Secret key per qubit'), '0 bits');
  assert.equal(value('three', '1', 'Error rate'), '33.3%');
  assert.equal(value('two', '0', 'Secret key per qubit'), '0.500 bits');
  assert.equal(value('three', '0', 'Secret key per qubit'), '0.333 bits');
  assert.equal(value('two', '0', 'The plain'), '11.00%');
  assert.equal(value('three', '0', 'The plain'), '12.62%');
  assert.equal(guess.choices[guess.answer], 'Only BB84');
  assert.throws(() => runMathLab(mathLab, { protocol: 'b92', share: '0' }), InputError);
});
