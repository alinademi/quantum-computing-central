import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/cirq.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { differ, differWith, mathLab, guess } from './cirq.ts';

test('Given the listings on the page, then they are byte for byte the files that were run', () => {
  assert.deepEqual(blocks('python').map(hash), ['bc3ceb60e52892cd6ef73b3d765d52b69d103137958b490e1486bb7a1b3cfd87', '1660f6096ceec83e3bb700d8bd5fba560a0cc4e250c10af91808d38747f2747a']);
  assert.ok(blocks('text')[0].startsWith('2 4\n'));
  assert.equal(blocks('text')[0].match(/D\(0\.01\)/g)!.length, 4);
});

test('Given the noise listing, then our exact sum over errors gives the same four chances', () => {
  const d = differ(0.01, true), printed = JSON.parse(blocks('text')[1]) as number[];
  [(1 - d) / 2, d / 2, d / 2, (1 - d) / 2].forEach((x, i) => assert.ok(Math.abs(x - printed[i]) < 2e-6, `${x} ${printed[i]}`));
});

test('Given any strength, then the sum equals the formulas with and without noise on the waiting qubit', () => {
  for (const p of [0, 0.01, 0.1, 0.3, 0.75]) {
    assert.ok(Math.abs(differ(p, true) - (1 - (1 - (4 * p) / 3) ** 3) / 2) < 1e-12);
    assert.ok(Math.abs(differ(p, false) - (1 - (1 - (4 * p) / 3) ** 2) / 2) < 1e-12);
  }
});

test('Given one error after the first slice, then only a flip on the waiting qubit breaks agreement', () => {
  for (const pauli of [1, 2, 3]) {
    assert.ok(differWith([{ slice: 1, qubit: 0, pauli }]) < 1e-12);
    assert.ok(Math.abs(differWith([{ slice: 1, qubit: 1, pauli }]) - (pauli === 3 ? 0 : 1)) < 1e-12);
  }
  assert.equal(guess.choices[guess.answer], 'Only b, the waiting one');
});

test('Given the lab, then it shows the listing value and rejects other values', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[0].value, '1.97%');
  for (const bad of [{ p: '0.5' }, { where: 'x' }] as Record<string, string>[]) assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
});
