import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { choices, mathLab, guess } from './optimization-logistics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// The same cost written out by hand, term by term.
const cost = (a: number, b: number, c: number, d: number, p: number) => -5 * a - 4 * b - 3 * c - 2 * d + 3 * a * b + p * (a + b + c + d - 2) ** 2;
const all = [0, 1].flatMap((a) => [0, 1].flatMap((b) => [0, 1].flatMap((c) => [0, 1].map((d) => [a, b, c, d]))));
const name = (x: number[]) => ['A', 'B', 'C', 'D'].filter((_, i) => x[i]).join(' ') || 'nothing';

test('Given each penalty, then every choice has the cost worked out by hand', () => {
  for (const p of [0, 1, 3, 12]) {
    const got = new Map(choices(p).map((c) => [c.name, c.cost]));
    assert.equal(got.size, 16);
    for (const [a, b, c, d] of all) assert.equal(got.get(name([a, b, c, d])), cost(a, b, c, d, p), `${p} ${name([a, b, c, d])}`);
  }
});

test('Given the worked example, then all four, then three, then A with C wins', () => {
  assert.deepEqual([choices(0)[0].name, choices(0)[0].cost], ['A B C D', -11]);
  assert.equal(choices(1)[0].count, 3);
  assert.deepEqual([choices(3)[0].name, choices(3)[0].cost], ['A C', -8]);
  assert.ok(choices(3)[1].cost > -8, 'only one winner');
  assert.equal(guess.choices[guess.answer], 'holds all four');
});

test('the penalty rule: above max f minus min f, every winner keeps the rule', () => {
  const f = all.map(([a, b, c, d]) => cost(a, b, c, d, 0));
  const bound = Math.max(...f) - Math.min(...f);
  assert.equal(bound, 11);
  for (const p of [bound + 0.001, 20, 1000]) assert.ok(choices(p).filter((c) => c.cost === choices(p)[0].cost).every((c) => c.count === 2));
});

test('the route count on the page', () => {
  // Count round trips by listing orders and merging each with its reverse.
  const tours = (n: number) => {
    const seen = new Set<string>();
    const walk = (path: number[]) => {
      if (path.length === n) { const rest = path.slice(1); const a = rest.join(), b = [...rest].reverse().join(); seen.add(a < b ? a : b); return; }
      for (let i = 1; i < n; i++) if (!path.includes(i)) walk([...path, i]);
    };
    walk([0]);
    return seen.size;
  };
  const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));
  for (let n = 3; n <= 8; n++) assert.equal(tours(n), factorial(n - 1) / 2);
  assert.equal(factorial(9) / 2, 181440);
  assert.equal((factorial(14) / 2 / 1e9).toFixed(0), '44');
});

test('the lab: every setting, and bad input', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, 'A B C D');
  for (const o of mathLab.controls[0].options!) assert.equal(runMathLab(mathLab, { p: o.value }).length, 18);
  assert.equal(runMathLab(mathLab, { p: '3' })[1].value, 'yes');
  assert.throws(() => choices(-1), InputError);
});

test('Given the page, then three headings, the assumption and the error rate stand in it', () => {
  const page = readFileSync(new URL('../../content/stops/optimization-logistics.mdx', import.meta.url), 'utf8');
  for (const text of ['**Proven.**', '**Heuristic.**', '**Estimated.**', 'specially built instances', 'inverting RSA', 'up to 40 qubits', 'physical error rate is 0.1%', 'favor the quantum side', 'exactly quadratically fewer steps', 'not the final word', 'A portfolio study (2023)', 'not a logistics problem']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /revolution|1\.24|optimis|favour/i);
});
