import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/cuda-q.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { kernel, chances, mathLab, guess } from './cuda-q.ts';

test('Given the page, then it has no listing and says CUDA-Q was not run', () => {
  assert.equal(blocks('python').length, 0);
  assert.ok(page.includes('We did not run CUDA-Q for this page.'));
});

test('Given any size, then the loop writes n gates and gives all zeros or all ones, half each', () => {
  for (const n of [2, 3, 4, 5, 6]) {
    assert.equal(kernel(n).length, n);
    const found = chances(n);
    assert.deepEqual(found.map(([bits]) => bits), ['0'.repeat(n), '1'.repeat(n)]);
    for (const [, p] of found) assert.ok(Math.abs(p - 0.5) < 1e-12);
  }
});

test('Given the lab, then other sizes are rejected and the guess matches the model', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[1].value, '3');
  assert.throws(() => mathLab.run({ n: '7' }), InputError);
  assert.equal(guess.choices[guess.answer], 'The number of gates it writes');
});
