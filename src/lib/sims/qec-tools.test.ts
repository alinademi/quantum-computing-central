import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sample, decode, failure, mathLab, guess, type Errors } from './qec-tools.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/qec-tools.mdx', import.meta.url), 'utf8');
const blocks = [...page.matchAll(/```text\n([\s\S]*?)```/g)].map((m) => m[1].trim().split('\n'));

const cases: Errors[] = Array.from({ length: 32 }, (_, i) => ({ d1: i & 1, d2: (i >> 1) & 1, d3: (i >> 2) & 1, ma: (i >> 3) & 1, mb: (i >> 4) & 1 }));

// Runs the circuit printed on the page as plain bits, with the chosen errors put in by hand.
function runListing({ d1, d2, d3, ma, mb }: Errors) {
  const bits = [0, 0, 0, 0, 0], record: number[] = [], detectors: number[] = [];
  let observable = 0;
  for (const line of blocks[0]) {
    const [, name, arg, rest] = /^([A-Z_]+)(?:\(([\d.]+)\))? (.*)$/.exec(line)!;
    const targets = rest.split(' ');
    const lookBack = () => targets.reduce((x, t) => x ^ record[record.length + Number(/^rec\[(-\d+)\]$/.exec(t)![1])], 0);
    const q = targets.map(Number);
    if (name === 'R') q.forEach((i) => (bits[i] = 0));
    else if (name === 'X_ERROR') q.forEach((i, k) => (bits[i] ^= [d1, d2, d3][k]));
    else if (name === 'CX') for (let k = 0; k < q.length; k += 2) bits[q[k + 1]] ^= bits[q[k]];
    else if (name === 'MR') q.forEach((i, k) => { record.push(bits[i] ^ (arg ? [ma, mb][k] : 0)); bits[i] = 0; });
    else if (name === 'M') q.forEach((i) => record.push(bits[i]));
    else if (name === 'DETECTOR') detectors.push(lookBack());
    else if (name === 'OBSERVABLE_INCLUDE') observable ^= lookBack();
    else assert.fail(`unknown line ${line}`);
  }
  return { detectors, observable };
}

test('Given the printed circuit, then it fires the same detectors as the model in all 32 cases', () => {
  for (const e of cases) assert.deepEqual(runListing(e), sample(e), JSON.stringify(e));
});

test('Given the hand written error model, then each line is what that single error does', () => {
  const none = { d1: 0, d2: 0, d3: 0, ma: 0, mb: 0 };
  const lines = (['d1', 'd2', 'd3', 'ma', 'mb'] as const).map((key) => {
    const s = runListing({ ...none, [key]: 1 });
    const targets = s.detectors.flatMap((d, i) => (d ? [`D${i}`] : [])).concat(s.observable ? ['L0'] : []);
    return `error(${key[0] === 'd' ? '0.05' : '0.02'}) ${targets.join(' ')}`;
  });
  assert.deepEqual(blocks[1], lines);
});

test('Given any detectors, then the rule picks the same logical result as trying every error set', () => {
  for (const [p, q] of [[0.05, 0.02], [0.3, 0.4], [0.49, 0.001], [0.001, 0.9]]) {
    const chance = (e: Errors) => [e.d1, e.d2, e.d3].reduce((w, x) => w * (x ? p : 1 - p), 1) * [e.ma, e.mb].reduce((w, x) => w * (x ? q : 1 - q), 1);
    for (const e of cases) {
      const seen = sample(e);
      const best = cases.filter((c) => sample(c).detectors.join() === seen.detectors.join()).sort((x, y) => chance(y) - chance(x))[0];
      assert.equal(decode(seen.detectors).observable, best.d1);
    }
  }
});

test('Given all 32 cases, then the guess is wrong exactly when 2 or 3 data bits flip', () => {
  for (const e of cases) assert.equal(decode(sample(e).detectors).observable !== e.d1, e.d1 + e.d2 + e.d3 >= 2, JSON.stringify(e));
  for (const p of [0.01, 0.05, 0.3]) {
    const total = cases.filter((e) => !e.ma && !e.mb).reduce((sum, e) => {
      const flips = e.d1 + e.d2 + e.d3;
      return sum + (flips >= 2 ? p ** flips * (1 - p) ** (3 - flips) : 0);
    }, 0);
    assert.ok(Math.abs(total - failure(p)) < 1e-12);
  }
  assert.ok(Math.abs(failure(0.05) - 0.00725) < 1e-12);
});

test('Given a check read wrong in both rounds, then it looks like a flipped bit 1', () => {
  // Outside the model: round 2 wrong too, so A1 stays on and A2 stays off.
  assert.deepEqual([1, 0, 0, 0], sample({ d1: 1, d2: 0, d3: 0, ma: 0, mb: 0 }).detectors);
});

test('the lab: it follows one shot and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['A1, B1', 'none', '2', 'right', '0.00725']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), d1: '1' }).slice(2, 4).map((r) => r.value), ['3', 'wrong']);
  for (const bad of [{ p: '0' }, { p: '0.5' }, { p: 'x' }, { d1: '2' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], 'Two');
});

test('Given the page, then links are pinned, code is marked as not run and versions are dated', () => {
  const links = [...page.matchAll(/\]\((https:\/\/github\.com\/[^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length >= 6);
  for (const link of links) assert.match(link, /\/blob\/v(1\.16\.0|2\.3\.1)\//);
  for (const text of ['No program was run or installed', 'Not run', '24 December 2026', '1.16.0', '2.3.1']) assert.ok(page.includes(text), text);
});
