import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRound } from './blanks.ts';
import { finishExample } from './shor.ts';

// Built here on its own: the order by repeated multiplying, and Euclid's gcd.
const order = (a: number, N: number) => { let p = a % N, r = 1; while (p !== 1) { p = (p * a) % N; r++; } return r; };
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;
const facts = ([N, a]: number[]) => {
  const r = order(a, N), x = Number(BigInt(a) ** BigInt(r / 2) % BigInt(N));
  return { N, a, r, x, factors: [gcd(x - 1, N), gcd(x + 1, N)] };
};
const numbers = [[15, 7], [35, 8], [39, 5], [55, 12], [65, 8]];
const rounds = finishExample.rounds;
const [, two, three, four, five] = rounds;

test('Given rounds 2 to 4, then x − 1 and x + 1 do not divide N, so neither is a factor by itself', () => {
  for (const pair of numbers.slice(1, 4)) {
    const { N, x, factors } = facts(pair);
    assert.notEqual(N % (x - 1), 0, `${N}: x − 1`);
    assert.notEqual(N % (x + 1), 0, `${N}: x + 1`);
    assert.equal(factors[0] * factors[1], N);
    assert.ok(factors.every(f => f > 1 && f < N));
  }
});

test('Given each round, then each answer matches the order, x and the gcds worked here', () => {
  assert.equal(rounds.length, 5);
  assert.equal(rounds[0].blanks.length, 0);
  assert.equal(two.blanks.length, 2);
  assert.equal(three.blanks.length, 3);
  assert.equal(four.blanks.length, 4);
  assert.match(checkRound(two, facts(numbers[1]).factors.map(String)), /^Right\./);
  const c = facts(numbers[2]);
  assert.match(checkRound(three, [c.x, ...c.factors].map(String)), /^Right\./);
  const d = facts(numbers[3]);
  assert.match(checkRound(four, [d.r, d.x, ...d.factors].map(String)), /^Right\./);
  assert.match(checkRound(four, [d.r, d.x, d.factors[1], d.factors[0]].map(String)), /^Right\./);
  assert.match(checkRound(four, [' 4 ', ' 34 ', '05', '11 ']), /^Right\./);
});

test('Given round 5, then x is −1 and only another a is right', () => {
  const e = facts(numbers[4]);
  assert.equal(e.x, e.N - 1);
  assert.deepEqual(e.factors.sort((a, b) => a - b), [1, 65]);
  assert.deepEqual(five.choices!.map((_, i) => checkRound(five, [String(i)]).startsWith('Right.')), [true, false, false]);
  assert.match(checkRound(five, [""]), /^Pick an answer/);
  // Another a does work for 65.
  assert.ok([2, 3, 4, 6, 7, 12].some(a => { const r = order(a, 65); if (r % 2) return false; const x = Number(BigInt(a) ** BigInt(r / 2) % 65n); return x !== 1 && x !== 64; }));
});

test('Given a wrong r, then the message says what is true about that number', () => {
  const rest = ['34', '11', '5'];
  assert.equal(checkRound(four, ['2', ...rest]), 'r: 12 to the power 2 is not 1 mod 55. Keep multiplying until the power is 1.');
  assert.equal(checkRound(four, ['8', ...rest]), 'r: The power is 1 there, but a smaller one works. r is the smallest.');
  assert.equal(checkRound(four, ['0', ...rest]), 'r: Every number to the power 0 is 1. r is the first power above 0 that gives 1.');
});

test('Given a wrong x, then the message says what is true about that number', () => {
  const x = (value: string) => checkRound(four, ['4', value, '11', '5']);
  assert.equal(x('144'), 'x: Reduce mod 55: x is the remainder, from 0 to 54.');
  assert.equal(x('12'), 'x: 12 is a itself. x is a to the power r/2, here 12².');
  assert.equal(x('2'), 'x: 2 is r/2. x is a power of a: 12² mod 55.');
  assert.equal(x('7'), 'x: 7 is not 12² mod 55. Square 12 and take the remainder after dividing by 55.');
});

test('Given a wrong factor, then the message says what is true about that number', () => {
  const factor = (value: string) => checkRound(four, ['4', '34', value, '5']);
  assert.equal(factor('34'), 'first factor: 34 is x itself. Take gcd(x − 1, 55) and gcd(x + 1, 55).');
  assert.equal(factor('33'), 'first factor: 33 is x − 1. It does not divide 55: take its gcd with 55.');
  assert.equal(factor('35'), 'first factor: 35 is x + 1. It does not divide 55: take its gcd with 55.');
  assert.equal(factor('1'), 'first factor: 1 divides every number, so it splits nothing.');
  assert.equal(factor('55'), 'first factor: 55 is N itself, not a smaller factor.');
  assert.equal(factor('7'), 'first factor: 7 does not divide 55.');
  assert.equal(factor('5'), 'You typed the same factor twice. The two gcds give two different factors.');
});

test('Given empty or malformed text, then each box says what to type', () => {
  assert.equal(checkRound(two, ['', '5']), 'first factor: type a number.');
  for (const bad of ['1.5', '-7', '7a', '1e1', '1234567'])
    assert.equal(checkRound(two, [bad, '5']), 'first factor: type a whole number of at most 6 digits, with no sign or dot.', bad);
  assert.equal(checkRound(two, ['', '']).split('\n').length, 2);
});

test('Given a value that is right and also matches a hint, then it counts as right', () => {
  const round = { title: '', given: [], solution: '', done: 'Right.', blanks: [{ label: 'x', answers: [2], rules: [{ is: 2, say: 'no' }], other: 'no' }] };
  assert.equal(checkRound(round, ['2']), 'Right.');
});
