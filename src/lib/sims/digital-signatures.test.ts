import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, add, apply1, H, type State } from '../quantum.ts';
import { MISMATCH, lines, tail, repudiate, best, splitChance, mathLab, guess, KEY_LENGTHS } from './digital-signatures.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, { ...defaults(mathLab), ...values }).find((x) => x.label.startsWith(start))!.value;

// Exact binomial tail with whole numbers: the chance of at most `a` hits in n tries of chance 1/den.
function exact(n: number, den: number, a: number): number {
  let sum = 0n, ways = 1n;
  for (let k = 0; k <= Math.min(a, n); k++) {
    sum += ways * BigInt(den - 1) ** BigInt(n - k);
    ways = ways * BigInt(n - k) / BigInt(k + 1);
  }
  return Number(sum * 10n ** 100n / BigInt(den) ** BigInt(n)) / 1e100;
}

// The four key states, written by hand as Bloch angles in one plane: 0, 180, 90 and 270 degrees.
const KEYS: State[] = [0, 180, 90, 270].map((d) => [c(Math.cos(d * Math.PI / 360)), c(Math.sin(d * Math.PI / 360))]);
const overlap = (a: State, b: State) => abs2(add(
  c(a[0].re * b[0].re + a[0].im * b[0].im + a[1].re * b[1].re + a[1].im * b[1].im),
  c(0, a[0].re * b[0].im - a[0].im * b[0].re + a[1].re * b[1].im - a[1].im * b[1].re)));

test('Given a forger with no copy, one copy or the key itself, then one declared key misses with chance 1/2, 1/4 or 0', () => {
  assert.deepEqual(MISMATCH, { 0: 0.5, 1: 0.25, many: 0 });
});

test('Given one copy, then no measure-and-declare plan on a fine grid passes a key more often than 3/4', () => {
  let most = 0;
  for (let turn = 0; turn <= 180; turn += 3) for (let lift = 0; lift < 360; lift += 15) {
    // A measurement along any Bloch axis, then the best key to declare for each of its two outcomes.
    const t = turn * Math.PI / 360, p = lift * Math.PI / 180;
    const up: State = [c(Math.cos(t)), c(Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p))];
    const down: State = [c(Math.sin(t)), c(-Math.cos(t) * Math.cos(p), -Math.cos(t) * Math.sin(p))];
    let pass = 0;
    for (const outcome of [up, down]) pass += Math.max(...KEYS.map((g) => KEYS.reduce((s, key) => s + overlap(outcome, key) * overlap(g, key), 0) / 4));
    most = Math.max(most, pass);
  }
  near(most, 0.75, 1e-9);
});

test('Given each key length, then the accept and reject lines are whole counts', () => {
  assert.deepEqual(KEY_LENGTHS, [20, 100, 400]);
  assert.deepEqual(KEY_LENGTHS.map((m) => lines(m, 'gap')), [{ accept: 1, reject: 3 }, { accept: 5, reject: 15 }, { accept: 20, reject: 60 }]);
  assert.deepEqual(KEY_LENGTHS.map((m) => lines(m, 'none')), [{ accept: 2, reject: 3 }, { accept: 10, reject: 11 }, { accept: 40, reject: 41 }]);
});

test('Given a binomial count, then the tail matches the sum in whole numbers', () => {
  for (const n of [1, 20, 100, 400]) for (const a of [0, 1, Math.floor(n / 20), Math.floor(n / 4), n]) for (const den of [2, 4]) {
    const want = exact(n, den, a), got = tail(n, 1 / den, a);
    assert.ok(Math.abs(got - want) <= 1e-9 * want + 1e-99, `n ${n} a ${a}: ${got} != ${want}`);
  }
  assert.equal(tail(20, 0, 0), 1);
  assert.equal(tail(20, 0.25, -1), 0);
});

// Circuit on (helper, Bob, Charlie): H, swap Bob and Charlie if the helper is 1, H. Helper 0 means the swap test passed.
function swapTestPass(pair: State): number {
  const s = apply1([...pair, ...pair.map(() => c(0))], H, 0);
  const out = [...s];
  for (let i = 0; i < 4; i++) out[4 + i] = s[4 + (((i & 1) << 1) | ((i & 2) >> 1))];
  return apply1(out, H, 0).slice(0, 4).reduce((t, z) => t + abs2(z), 0);
}

test('Given Alice’s split key (01 + 10), then it passes the swap test for sure and exactly one recipient sees the miss', () => {
  const r = Math.SQRT1_2, pair: State = [c(0), c(r), c(r), c(0)]; // 0 is the key she will declare, Bob is the first qubit
  near(swapTestPass(pair), 1);
  near(abs2(pair[0]) + abs2(pair[3]), 0); // never both or neither
  near(splitChance(), abs2(pair[2])); // Bob holds the wrong one
  near(splitChance(), 0.5);
  // A plain unequal pair does not always pass, which is what the swap test is for.
  near(swapTestPass([c(0), c(1), c(0), c(0)]), 0.5);
});

test('Given r split keys, then her chance is that Bob draws few misses and Charlie many', () => {
  for (const [r, a, b] of [[4, 1, 3], [20, 5, 15], [21, 10, 11], [80, 20, 60], [0, 5, 15], [3, 2, 3]]) {
    let want = 0, ways = 1n;
    for (let bob = 0; bob <= r; bob++) {
      if (bob <= a && r - bob >= b) want += Number(ways) / 2 ** r;
      ways = ways * BigInt(r - bob) / BigInt(bob + 1);
    }
    near(repudiate(r, { accept: a, reject: b }), want, 1e-9);
  }
});

test('Given no gap between the lines, then her best split chance is exactly one half at every key length', () => {
  for (const m of KEY_LENGTHS) near(best(m, lines(m, 'none')).chance, 0.5);
});

test('Given a gap, then her best split chance falls with the key length', () => {
  assert.deepEqual(best(20, lines(20, 'gap')), { split: 4, chance: 0.3125 });
  assert.equal(best(100, lines(100, 'gap')).split, 20);
  near(best(100, lines(100, 'gap')).chance, 0.020694732666015625);
  assert.equal(best(400, lines(400, 'gap')).split, 80);
  near(best(400, lines(400, 'gap')).chance, 4.29e-6, 1e-8);
});

test('the lab: every setting runs, with the numbers of the page', () => {
  let count = 0;
  const [cheat, length, rule, copies, split] = mathLab.controls;
  for (const a of cheat.options!) for (const b of length.options!) for (const d of rule.options!) for (const e of copies.options!) for (const f of split.options!) {
    runMathLab(mathLab, { cheat: a.value, length: b.value, rule: d.value, copies: e.value, split: f.value });
    count++;
  }
  assert.equal(count, 108);
  assert.equal(row({}, 'Chance that one declared key'), '25%');
  assert.equal(row({ length: '20' }, 'The lines'), 'accept with 1 miss or fewer; reject with 3 or more');
  assert.equal(row({}, 'The lines'), 'accept with 5 misses or fewer; reject with 15 or more');
  assert.equal(row({}, 'Chance that the recipient does not reject'), '0.542%');
  assert.equal(row({ length: '400' }, 'Chance that the recipient does not reject'), '4.0 × 10⁻⁵%');
  assert.equal(row({ copies: 'many' }, 'Chance that the recipient accepts'), '100%');
  assert.equal(row({ rule: 'none' }, 'The lines'), 'accept with 10 misses or fewer; reject with 11 or more');
  assert.equal(row({ cheat: 'alice' }, 'Alice’s best'), '20 split keys, chance 2.07%');
  assert.equal(row({ cheat: 'alice', rule: 'none' }, 'Alice’s best'), '21 split keys, chance 50%');
});

test('Guess and input errors', () => {
  assert.equal(guess.answer, 1);
  assert.equal(guess.choices[guess.answer], 'Stays at one half');
  const wrong: Record<string, string>[] = [{ cheat: 'eve' }, { length: '50' }, { rule: 'x' }, { copies: '2' }, { split: '30' }];
  for (const bad of wrong) {
    assert.throws(() => row(bad, 'The lines'), InputError);
  }
});
