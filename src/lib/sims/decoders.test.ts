import test from 'node:test';
import assert from 'node:assert/strict';
import { decode, beliefPropagation, failureChance, bestPossible, mathLab, guess, DECODERS } from './decoders.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// The patch, typed again here: 9 qubits numbered 1 to 9 row by row, four checks, and the top row
// as the set that tells the two values of the stored qubit apart.
const CHECKS = [[1, 2, 4, 5], [5, 6, 8, 9], [3, 6], [4, 7]];
const TOP = [1, 2, 3];
const ERRORS = Array.from({ length: 512 }, (_, m) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((q) => m & (1 << (q - 1))));
const lit = (flips: number[]) => CHECKS.map((c) => c.filter((q) => flips.includes(q)).length % 2).join('');
const side = (flips: number[]) => flips.filter((q) => TOP.includes(q)).length % 2;
const chance = (flips: number[], p: number[]) => p.reduce((r, pq, i) => r * (flips.includes(i + 1) ? pq : 1 - pq), 1);
const same = (p: number) => Array<number>(9).fill(p);
const near = (got: number, want: number) => assert.ok(Math.abs(got - want) < 1e-12, `${got} is not ${want}`);
const PATTERNS = [...new Set(ERRORS.map(lit))];
const ids = DECODERS.map(([id]) => id);

test('Given every check pattern, then each decoder but plain belief passing explains it', () => {
  assert.equal(PATTERNS.length, 16);
  assert.deepEqual(ids, ['matching', 'unionfind', 'bp', 'bposd']);
  for (const id of ids) for (const p of [0.01, 0.05, 0.1]) {
    const unexplained = PATTERNS.filter((s) => lit(decode(id, s, p)) !== s);
    assert.equal(unexplained.length, id === 'bp' ? 6 : 0, `${id} at ${p}`);
  }
});

// Worked out separately in another language before the model was written.
const EXPECTED = {
  matching: [0.001730989234385636, 0.03686443193750007, 0.119694592],
  unionfind: [0.002004074967519999, 0.04148633750000005, 0.13064319999999985],
  bp: [0.039765134111679964, 0.1911704750000006, 0.35400880000000007],
  bposd: [0.001730989234385636, 0.03686443193750007, 0.119694592],
};

test('Given all 512 errors, then each failure chance is the summed weight of the errors left uncorrected', () => {
  for (const id of ids) [0.01, 0.05, 0.1].forEach((p, i) => {
    let sum = 0;
    for (const error of ERRORS) {
      const fix = decode(id, lit(error), p);
      if (lit(fix) !== lit(error) || side(fix) !== side(error)) sum += chance(error, same(p));
    }
    near(sum, EXPECTED[id][i]);
    near(failureChance(id, p), EXPECTED[id][i]);
  });
});

const classes = (s: string, p: number[]) =>
  [0, 1].map((k) => ERRORS.filter((e) => lit(e) === s && side(e) === k).reduce((sum, e) => sum + chance(e, p), 0));

test('Given equal flip chances, then matching is as good as the best possible decoder', () => {
  for (const p of [0.01, 0.05, 0.1]) {
    const best = PATTERNS.reduce((sum, s) => sum + Math.min(...classes(s, same(p))), 0);
    near(best, failureChance('matching', p));
    near(best, bestPossible(p));
  }
});

test('Given one flip chance that is lower, then the likeliest error is not in the likeliest class', () => {
  const p = same(0.1);
  p[6] = 0.015;
  const fits = ERRORS.filter((e) => lit(e) === '0001').sort((a, b) => chance(b, p) - chance(a, p));
  assert.deepEqual(fits[0], [7]);
  assert.deepEqual(fits.slice(1, 3), [[1, 4], [2, 4]]);
  assert.equal(side([7]), 0);
  assert.equal(side([1, 4]), 1);
  const [keep, flip] = classes('0001', p);
  near(Math.round(chance([7], p) * 1e4) / 1e4, 0.0065);
  near(Math.round(chance([1, 4], p) * 1e4) / 1e4, 0.0052);
  near(Math.round(keep * 1e4) / 1e4, 0.0078);
  near(Math.round(flip * 1e4) / 1e4, 0.0107);
});

test('Given the examples on the page, then the decoders answer as described', () => {
  assert.deepEqual(decode('matching', '0010', 0.01), [3]);
  assert.deepEqual(decode('matching', '1101', 0.01), [5, 7]);
  assert.deepEqual(decode('unionfind', '1101', 0.01), [1, 4, 5]);
  assert.equal(lit([5, 7]), '1101');
  assert.notEqual(side([5, 7]), side([1, 4, 5]));
  for (let q = 1; q <= 9; q++) assert.deepEqual(decode('unionfind', lit([q]), 0.01).length, 1, `single flip ${q}`);
});

test('Given qubits that sit in the same single check, then belief passing cannot tell them apart', () => {
  for (const p of [0.01, 0.05, 0.1]) for (const s of PATTERNS) {
    const { belief } = beliefPropagation(s, p);
    near(belief[0], belief[1]);
    near(belief[7], belief[8]);
  }
  const lost = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((q) => lit(decode('bp', lit([q]), 0.01)) !== lit([q]));
  assert.deepEqual(lost, [1, 2, 8, 9]);
});

const rows = (settings: Record<string, string>) =>
  Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...settings }).map((r) => [r.label, r.value]));

test('Given lab settings, then the rows report them', () => {
  assert.deepEqual(defaults(mathLab), { decoder: 'matching', p: '0.01' });
  const a = rows({});
  assert.equal(a['Chance this decoder fails'], '0.173%');
  assert.equal(a['Best any decoder can do on this patch'], '0.173%');
  assert.equal(a['One qubit with no code, for comparison'], '1%');
  assert.equal(a['Single flips it fixes (of 9)'], '9');
  assert.equal(a['Check patterns it cannot explain (of 16)'], '0');
  const b = rows({ decoder: 'bp', p: '0.1' });
  assert.equal(b['Chance this decoder fails'], '35.4%');
  assert.equal(b['Single flips it fixes (of 9)'], '5');
  assert.equal(b['Check patterns it cannot explain (of 16)'], '6');
  assert.equal(rows({ decoder: 'unionfind', p: '0.05' })['Chance this decoder fails'], '4.15%');
  for (const bad of [{ decoder: 'neural' }, { p: '0.5' }] as Record<string, string>[]) assert.throws(() => rows(bad), InputError);
  for (const bad of ['', '2222', '000']) assert.throws(() => decode('matching', bad, 0.01), InputError);
  for (const bad of [0, 0.5, NaN]) assert.throws(() => decode('bp', '0000', bad), InputError);
});

test('Given plain belief passing on single flips, then the guess answer is four', () => {
  assert.equal(guess.choices[guess.answer], '4');
});
