import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/braket.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { twoAtoms, eigen, C6, OMEGA, mathLab, guess } from './braket.ts';

test('Given the listing on the page, then it is byte for byte the file that was run', () => {
  assert.deepEqual(blocks('python').map(hash), ['c6d4578682aa92207785dd99b0613ffbd62208e367e61355143b2ad4bb5364d3']);
  assert.ok(blocks('python')[0].includes(`OMEGA = ${OMEGA.toLocaleString('en-US').replaceAll(',', '_')} `));
  assert.equal(C6, 5.42e-24);
});

test('Given the printed counts, then each adds to 1000 and the atom counts fit the exact chances', () => {
  const lines = blocks('text')[0].trim().split('\n');
  const counts = lines.map((line) => Object.fromEntries([...line.matchAll(/'(\w\w)': (\d+)/g)].map((m) => [m[1], Number(m[2])])));
  for (const found of counts) assert.equal(Object.values(found).reduce((a, b) => a + b, 0), 1000);
  const near = twoAtoms(5), far = twoAtoms(50);
  const one = (counts[1].gr ?? 0) + (counts[1].rg ?? 0);
  assert.ok(Math.abs(one - 1000 * near.one) < 4 * Math.sqrt(1000 * near.one * (1 - near.one)), `${one} against ${near.one}`);
  assert.equal(counts[1].rr, undefined);
  assert.ok(1000 * near.both < 1);
  assert.equal(counts[2].rr, 1000);
  assert.ok(far.both > 0.999);
});

test('Given the two limits, then far atoms turn fully and near atoms give sin²(π/√2) for one excitation', () => {
  assert.ok(Math.abs(twoAtoms(1000).both - 1) < 1e-9);
  assert.ok(Math.abs(twoAtoms(2).one - Math.sin(Math.PI / Math.SQRT2) ** 2) < 1e-3);
  for (const gap of [5, 7, 8.4, 10, 15, 50]) {
    const r = twoAtoms(gap);
    assert.ok(Math.abs(r.none + r.one + r.both - 1) < 1e-9);
  }
  const { values, vectors } = eigen([[0, 1, 0], [1, 0, 1], [0, 1, 3]]);
  values.forEach((e, i) => [[0, 1, 0], [1, 0, 1], [0, 1, 3]].forEach((row, j) =>
    assert.ok(Math.abs(row.reduce((t, x, k) => t + x * vectors[k][i], 0) - e * vectors[j][i]) < 1e-9)));
});

test('Given the lab, then other distances are rejected and the guess matches the model', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[1].value, '0.1%');
  assert.throws(() => mathLab.run({ gap: '6' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Almost never');
});
