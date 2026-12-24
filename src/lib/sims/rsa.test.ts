import test from 'node:test';
import assert from 'node:assert/strict';
import { RSA, DH, CURVE, RANGES, inverse, factor, add, times, mathLab, guess, type Point } from './rsa.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent arithmetic: whole powers in BigInt, then one remainder.
const pow = (base: number, exponent: number, n: number) => Number(BigInt(base) ** BigInt(exponent) % BigInt(n));
const upTo = ([low, high]: readonly [number, number]) => Array.from({ length: high - low + 1 }, (_, i) => low + i);
const rows = (system: string, hidden: number) => runMathLab(mathLab, { system, hidden: String(hidden) });
const value = (system: string, hidden: number, start: string) => rows(system, hidden).find((r) => r.label.startsWith(start))!.value;
// Every solution of the toy curve, found by trying all 17 × 17 pairs, plus the point at infinity.
const points: Point[] = [null];
for (let x = 0; x < 17; x++) for (let y = 0; y < 17; y++) if ((y * y) % 17 === (x * x * x + 2 * x + 2) % 17) points.push([x, y]);

test('Given the toy RSA key, then every message 0 to 54 locks and opens again, multiples of 5 and 11 included', () => {
  assert.equal(RSA.p * RSA.q, 55);
  assert.deepEqual([...Array(39).keys()].map((i) => i + 1).filter((d) => (3 * d) % 40 === 1), [27]);
  assert.equal(inverse(3, 40), 27);
  for (const m of upTo(RANGES.rsa)) assert.equal(pow(pow(m, 3, 55), 27, 55), m);
  assert.deepEqual(upTo(RANGES.rsa), [...Array(55).keys()]);
});

test('Given only the public N, then trying divisors finds 5 and 11', () => {
  assert.deepEqual(factor(55), { p: 5, q: 11, tries: 4 });
  assert.throws(() => factor(13), /no divisor/);
});

test('Given any Diffie-Hellman secrets, then any x with g^x = A gives Eve the key', () => {
  for (const a of upTo(RANGES.dh)) for (const b of upTo(RANGES.dh)) {
    const A = pow(DH.g, a, DH.p), B = pow(DH.g, b, DH.p), key = pow(DH.g, a * b, DH.p);
    assert.equal(pow(B, a, DH.p), key);
    assert.equal(pow(A, b, DH.p), key);
    assert.equal(pow(B, a + 22, DH.p), key); // 5 has order 22: another x that fits A
    assert.equal(pow(DH.g, a + 22, DH.p), A);
  }
});

test('Given the toy curve, then its 19 points form a group and P = (5, 1) has order 19', () => {
  assert.equal(points.length, 19);
  const key = (P: Point) => JSON.stringify(P);
  const known = new Set(points.map(key));
  for (const P of points) {
    assert.deepEqual(add(P, null), P);
    assert.equal(points.filter((Q) => add(P, Q) === null).length, 1);
    for (const Q of points) {
      const sum = add(P, Q);
      assert.ok(known.has(key(sum)));
      assert.deepEqual(sum, add(Q, P));
      for (const R of points) assert.deepEqual(add(sum, R), add(P, add(Q, R)));
    }
  }
  assert.deepEqual(CURVE.G, [5, 1]);
  const orbit = [...Array(19).keys()].map((i) => key(times(i + 1, CURVE.G)));
  assert.equal(new Set(orbit).size, 19);
  assert.equal(times(19, CURVE.G), null);
});

test('Given any curve secrets, then any x with xP = kP gives Eve the shared point', () => {
  for (const k of upTo(RANGES.curve)) for (const l of upTo(RANGES.curve)) {
    const A = times(k, CURVE.G), B = times(l, CURVE.G), shared = times((k * l) % 19, CURVE.G);
    assert.deepEqual(times(k, B), shared);
    assert.deepEqual(times(l, A), shared);
    assert.deepEqual(times(k + 19, B), shared);
  }
});

test('Given the worked examples in the lesson, then the lab shows those numbers', () => {
  assert.match(value('rsa', 9, 'What Eve sees'), /N = 55, e = 3, locked message c = 14/);
  assert.match(value('rsa', 9, 'Eve’s ordinary'), /d = 27/);
  assert.match(value('rsa', 9, 'What Eve gets'), /14\^27 mod 55 = 9/);
  assert.match(value('dh', 6, 'What Eve sees'), /A = 8.*B = 19/);
  assert.match(value('dh', 6, 'What Eve gets'), /19\^6 mod 23 = 2/);
  assert.match(value('curve', 7, 'What Eve sees'), /A = \(0, 6\).*B = \(10, 6\)/);
  assert.match(value('curve', 7, 'What Eve gets'), /7 × \(10, 6\) = \(6, 3\)/);
});

test('Given every setting, then Eve gets the secret and each result says trying every value is only the toy method', () => {
  for (const system of ['rsa', 'dh', 'curve'] as const) for (const hidden of upTo(RANGES[system])) {
    const step = value(system, hidden, 'Toy step');
    assert.match(step, /toy’s method/);
    assert.match(step, /Shor’s algorithm works another way/);
    assert.match(value(system, hidden, 'Check'), /Eve has it/);
  }
  assert.match(value('rsa', 0, 'What Eve gets'), /= 0$/);
  assert.match(value('rsa', 54, 'What Eve gets'), /= 54$/);
});

test('Given a number outside the range or not a whole number, then the lab says what to enter', () => {
  const bad = { rsa: ['', '-1', '55', '1.5', 'nine'], dh: ['0', '22', '2e1'], curve: ['0', '19', ' '] };
  for (const [system, inputs] of Object.entries(bad)) for (const hidden of inputs)
    assert.throws(() => runMathLab(mathLab, { system, hidden }), InputError, system + ' ' + JSON.stringify(hidden));
  assert.ok(runMathLab(mathLab, defaults(mathLab)).length > 0);
});

test('Given the Guess, then the right answer is that Eve needs nothing more', () => {
  assert.equal(guess.choices[guess.answer], 'Nothing more: she computes B^x (mod p)');
  assert.equal(guess.choices.length, 3);
});
