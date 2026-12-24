import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { G, RHO, EARTH_E, tunnelE, mathLab, guess } from './gravimeters.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** The downward pull of the line of mass, added up from point masses with z = h·tan(t). Independent of the closed form. */
function summed(lambda: number, h: number, x: number): number {
  const s = Math.hypot(x, h), n = 2000, step = Math.PI / n;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const t = -Math.PI / 2 + (i + 0.5) * step;
    const z = s * Math.tan(t), dz = (s / Math.cos(t) ** 2) * step;
    total += (G * lambda * dz * h) / (s * s + z * z) ** 1.5;
  }
  return total;
}

test('Given a long tunnel, then the signal equals the difference of summed point masses', () => {
  for (const depth of [1.89, 2, 4.5, 8]) for (const side of [1, 2]) for (const x of [0, 2, 4]) {
    const expected = (summed(RHO * side * side, depth + 0.5, x) - summed(RHO * side * side, depth + 1.5, x)) / 1e-9;
    assert.ok(Math.abs(tunnelE(depth, side, x) - expected) < 1e-3, `${depth} ${side} ${x}`);
  }
});

test('Given the paper’s tunnel, then 119 E right above, and the Earth’s gradient is 3080 E', () => {
  assert.equal(tunnelE(1.89, 2, 0).toFixed(0), '119');
  assert.equal(EARTH_E.toFixed(0), '3080');
  assert.ok(tunnelE(1.89, 2, 4) < 0);
});

test('Given missing mass, then it takes away right above and adds beyond sqrt(h1 h2)', () => {
  for (const depth of [1.89, 2, 4.5, 8]) {
    const x0 = Math.sqrt((depth + 0.5) * (depth + 1.5));
    assert.ok(tunnelE(depth, 2, 0) > 0 && tunnelE(depth, 2, 0.99 * x0) > 0);
    assert.ok(tunnelE(depth, 2, 1.01 * x0) < 0);
  }
});

test('Given depth 2 m and 4.5 m, then the signal falls to 0.29 of its value', () => {
  assert.equal((tunnelE(4.5, 2, 0) / tunnelE(2, 2, 0)).toFixed(2), '0.29');
  assert.equal(guess.choices[guess.answer], 'Less than a third');
});

test('the lab: the start, every setting, and a tunnel that breaks the surface', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, '118.6 E');
  for (const depth of ['1.89', '2', '4.5', '8']) for (const side of ['1', '2', '4']) for (const noise of ['5', '20', '100']) {
    if (Number(depth) <= Number(side) / Math.sqrt(Math.PI)) {
      assert.throws(() => runMathLab(mathLab, { depth, side, noise }), InputError);
      continue;
    }
    const rows = runMathLab(mathLab, { depth, side, noise });
    assert.ok(rows.every((r) => r.value && !/NaN|Infinity|undefined/.test(r.value)), JSON.stringify(rows));
  }
  assert.throws(() => tunnelE(1, 4, 0), InputError);
  assert.throws(() => runMathLab(mathLab, { depth: '2', side: '2', noise: '0' }), InputError);
});

test('Given the page, then the three words are kept apart and the tunnel was already known', () => {
  const page = readFileSync(new URL('../../content/stops/gravimeters.mdx', import.meta.url), 'utf8');
  for (const text of ['found a tunnel known from building plans', 'Assuming a box-shaped hole', 'Sensitivity:', 'Stability:', 'Accuracy', 'This is not an accuracy',
    '\\frac{2G\\lambda\\,d}{h_1h_2}', 'about 119 E', 'about 150 E', 'not a ranking']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /replaces? GPS|Anthropic|unbreakable/i);
});
