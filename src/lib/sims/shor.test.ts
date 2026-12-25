import test from 'node:test';
import assert from 'node:assert/strict';
import { lab, guess } from './shor.ts';

const moduli = [15, 21, 35, 33], bases = [2, 3, 4, 5, 7, 8, 11, 13];
const divisor = (a: number, b: number) => { for (let d = b; ; d--) if (a % d === 0 && b % d === 0) return d; };
const power = (a: number, k: number, N: number) => Number(BigInt(a) ** BigInt(k) % BigInt(N));
const order = (a: number, N: number) => { for (let r = 1; ; r++) if (power(a, r, N) === 1) return r; };
const text = (rows: { label: string; value: string }[] | undefined) => rows!.map(r => [r.label, r.value]);
const say = {
  shared: ['Classical shortcut', 'The selected base shares a factor with N.'],
  order: ['Order-finding benchmark', 'The tiny order is enumerated classically, as a stand-in for order finding.'],
  odd: ['Retry', 'The order is odd, so there is no halfway power. Try another base.'],
  minus: ['Retry', 'Halfway the residue is N − 1, which is −1 mod N, so the gcds are 1 and N. Try another base.'],
  split: ['Factors', 'Halfway the residue is not 1 and not −1 mod N, so both gcds are factors of N.'],
};

test('Given every N and base, then each title, reason and number agrees with integer arithmetic', () => {
  assert.deepEqual(lab.controls.map(c => [c.key, c.label, c.options.map(o => o.value)]), [['N', 'Odd composite', moduli.map(String)], ['a', 'Base', bases.map(String)]]);
  const seen: Record<string, string[]> = { shared: [], odd: [], minus: [], split: [] };
  for (const N of moduli) for (const a of bases) {
    const steps = lab.run({ N: String(N), a: String(a) }), g = divisor(a, N);
    const start = [['N', String(N)], ['Base a', String(a)], ['gcd(a,N)', String(g)]], words = steps.map(s => [s.title, s.note]);
    if (g > 1) {
      seen.shared.push(`${N},${a}`);
      assert.deepEqual([words, steps.map(s => text(s.rows))], [[say.shared], [[...start, ['Factor', String(g)], ['Other factor', String(N / g)]]]]);
      continue;
    }
    const r = order(a, N), first = [...start, ['Order r', String(r)]];
    const x = r % 2 ? 0 : power(a, r / 2, N), kind = r % 2 ? 'odd' : x === N - 1 ? 'minus' : 'split';
    seen[kind].push(`${N},${a}`);
    assert.deepEqual(words, [say.order, say[kind]]);
    assert.deepEqual(steps.map(s => text(s.rows)), [first, r % 2 ? [['Order', String(r)]]
      : [['Half-order residue', String(x)], ['gcd(x−1,N)', String(divisor(x - 1, N))], ['gcd(x+1,N)', String(divisor(x + 1, N))]]]);
    if (kind === 'split') assert.equal(divisor(x - 1, N) * divisor(x + 1, N), N);
  }
  // Worked out by hand: both kinds of failure are in the menu.
  assert.deepEqual([seen.odd, seen.minus], [['21,4', '35,11', '33,4'], ['21,5', '33,2', '33,8']]);
  assert.equal(seen.shared.length, 8);
});

test('Given every odd N below 400 that is not a prime power, then at least 1 − 1/2^(k−1) of the bases split it, and 21 has exactly 1/2', () => {
  for (let N = 15; N < 400; N += 2) {
    let k = 0, rest = N;
    for (let p = 3; rest > 1; p += 2) if (rest % p === 0) { k++; while (rest % p === 0) rest /= p; }
    if (k < 2) continue;
    const units = Array.from({ length: N - 1 }, (_, i) => i + 1).filter(a => divisor(a, N) === 1);
    const good = units.filter(a => { let r = 1, x = a; const list = [1]; while (x !== 1) { list.push(x); x = x * a % N; r++; } return r % 2 === 0 && list[r / 2] !== N - 1; }).length;
    assert.ok(good * 2 ** (k - 1) >= units.length * (2 ** (k - 1) - 1), String(N));
    if (N === 21) assert.deepEqual([good, units.length], [6, 12]);
  }
});

test('Given a value that is not in the menu, then the lab refuses it', () => {
  for (const [N, a] of [['15', '6'], ['9', '2'], ['', '2'], ['15', ''], ['1e9', '2']]) assert.throws(() => lab.run({ N, a }), { message: 'Unsupported factoring lab input.' });
});

test('Guess: 2 has order 10 mod 33 and 2⁵ is 32, so nothing splits', () => {
  assert.deepEqual([order(2, 33), 2 ** 5, divisor(31, 33), divisor(33, 33)], [10, 32, 1, 33]);
  assert.deepEqual([guess.question, guess.choices, guess.answer, guess.why], [
    'For N = 33 and base 2 the order is 10, and 2⁵ = 32. What does this base give?', ['The factors 3 and 11', 'Only the factor 11', 'No factor, try another base'], 2,
    '32 is −1 mod 33. Then gcd(31, 33) = 1 and gcd(33, 33) = 33, so nothing splits. Set Odd composite to 33 and Base to 2, and read the two gcd rows.']);
});
