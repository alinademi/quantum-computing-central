import test from 'node:test';
import assert from 'node:assert/strict';
import { TABLE, powers, rate, share, mathLab, guess } from './verifiable-advantage.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent of the table: the preprint's two bounds with its printed minimum of 1,297 honest quantum samples.
test('Given the preprint’s bounds, then its headline bit counts and the table cell come out', () => {
  const q = 1297, n = 56, error = 1e-6, raw = n * 30010;
  const entropy = Math.floor(q * (n - 1) - Math.log2(4 / error));
  assert.equal(entropy, 71313);
  assert.equal(Math.floor(q * (n - 1) - 3 * Math.log2(1 / error) - 2), 71273);
  assert.equal(raw, 1680560);
  assert.equal(Number((entropy / raw).toFixed(2)), rate(4, '1e-6'));
});

// Independent of the 100.3 s shortcut: the preprint's cost per circuit and Frontier's measured speed.
test('Given cost per circuit and Frontier speed, then the simple ratio matches', () => {
  for (const p of powers) assert.ok(Math.abs(share(p) - (p * 0.897e18 * 2.2) / 90e18) < 1e-4);
  assert.equal(share(4).toFixed(3), '0.088');
});

test('Given a stronger cheater or a smaller error allowance, then the table never certifies more', () => {
  const rows = Object.values(TABLE);
  assert.equal(rows.length, 5);
  for (const [i, row] of rows.entries()) {
    assert.equal(row.length, powers.length);
    for (let j = 0; j < row.length; j++) {
      assert.ok(row[j] >= 0 && row[j] < 1);
      if (j) assert.ok(row[j] <= row[j - 1]);
      if (i) assert.ok(row[j] <= rows[i - 1][j]);
    }
  }
});

test('Given the lab settings, then every one runs and only the headline setting shows a bit count', () => {
  assert.deepEqual(defaults(mathLab), { power: '4', error: '1e-6' });
  let counts = 0;
  for (const p of mathLab.controls[0].options!) for (const e of mathLab.controls[1].options!) {
    const rows = runMathLab(mathLab, { power: p.value, error: e.value });
    assert.equal(rows.length, 3);
    assert.ok(rows.every((x) => x.value && !/NaN|undefined|Infinity/.test(x.value)), JSON.stringify(rows));
    if (rows[1].value !== 'None printed') counts++;
  }
  assert.equal(counts, 1);
  assert.equal(runMathLab(mathLab, { power: '8', error: '1e-6' })[0].value, '0.00 (to two decimals)');
  assert.throws(() => runMathLab(mathLab, { power: '3', error: '1e-6' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Nothing, to two decimals');
});
