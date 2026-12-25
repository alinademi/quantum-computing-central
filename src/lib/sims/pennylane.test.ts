import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/pennylane.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { exactSlope, spread, estimate, mathLab, guess } from './pennylane.ts';

test('Given the listings on the page, then they are byte for byte the files that were run', () => {
  assert.deepEqual(blocks('python').map(hash), ['a6700903a20849e6b1c708051c0ffbe2c29da76c1bf98d4502658c93090ca73c', '43c9c2bb126e01bc00f351e594d24aea00020e33055af404f39ad13f534461ba']);
});

test('Given the step listing, then the printed numbers follow from cos, its slope and one step of 0.5', () => {
  const next = 1 - 0.5 * exactSlope(1);
  const line = `${Math.cos(1).toFixed(3)} ${exactSlope(1).toFixed(3)} ${next.toFixed(3)} ${Math.cos(next).toFixed(3)}`;
  assert.equal(blocks('text')[0], `default.qubit: ${line}\nlightning.qubit: ${line}\n`);
});

test('Given the printed estimates, then all are within 0.02 of the exact slope', () => {
  const found = JSON.parse(blocks('text')[1]) as number[];
  assert.equal(found.length, 5);
  for (const x of found) assert.ok(Math.abs(x - exactSlope(1)) < 0.02);
});

test('Given many runs, then the spread of the estimates matches the formula', () => {
  for (const [theta, shots] of [[1, 100], [0.5, 1000]]) {
    const errors = Array.from({ length: 400 }, (_, i) => estimate(theta, shots, i + 1) - exactSlope(theta));
    const rms = Math.sqrt(errors.reduce((t, e) => t + e * e, 0) / errors.length);
    assert.ok(Math.abs(rms / spread(theta, shots) - 1) < 0.15, `${rms} against ${spread(theta, shots)}`);
  }
});

test('Given the lab, then runs repeat, other values are rejected and the guess matches the formula', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)), runMathLab(mathLab, defaults(mathLab)));
  for (const bad of [{ angle: '2' }, { shots: '5' }, { run: '9' }] as Record<string, string>[]) assert.throws(() => mathLab.run({ ...defaults(mathLab), ...bad }), InputError);
  assert.equal(guess.choices[guess.answer], 'About 0.01');
});
