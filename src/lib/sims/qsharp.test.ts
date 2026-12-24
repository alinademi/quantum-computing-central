import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/qsharp.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { backToZero, GATES, mathLab, guess } from './qsharp.ts';

test('Given the listings on the page, then they are byte for byte the files that were run', () => {
  assert.deepEqual(blocks('python').map(hash), ['decc55d002549a9d5563e89d14b8602be2582484ec28b28b5f787be11d846bf7', '419324099da84f0c5fe855251f918a454e571052ef01c67e6e11793b4b91c9eb']);
});

test('Given the adjoint listing, then our model finds 0 always in reverse order and half the time otherwise', () => {
  assert.ok(Math.abs(backToZero('H', 'S', true) - 1) < 1e-12);
  assert.ok(Math.abs(backToZero('H', 'S', false) - 0.5) < 1e-12);
  const [reverse, same] = blocks('text')[0].trim().split('\n');
  assert.equal(reverse, "ReverseOrder() [('Zero', 1000)]");
  const found = [...same.matchAll(/\('(One|Zero)', (\d+)\)/g)].map((m) => Number(m[2]));
  assert.equal(found[0] + found[1], 1000);
  assert.ok(Math.abs(found[1] - 500) < 4 * Math.sqrt(250));
});

test('Given the counting listing, then the printed counts are those of its gates', () => {
  const code = blocks('python')[1];
  const counts = Object.fromEntries(blocks('text')[1].trim().split('\n').map((l) => l.split(' ')));
  assert.equal(Number(counts.numQubits), Number(/Qubit\[(\d+)\]/.exec(code)![1]));
  assert.equal(Number(counts.tCount), code.match(/ T\(/g)!.length);
  assert.equal(Number(counts.cczCount), code.match(/CCNOT\(/g)!.length);
  assert.equal(Number(counts.measurementCount), 3);
});

test('Given any two gates, then reverse order always returns to 0, and the lab rejects other names', () => {
  for (const a of Object.keys(GATES)) for (const b of Object.keys(GATES)) assert.ok(Math.abs(backToZero(a, b, true) - 1) < 1e-12);
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['100%', '50%']);
  assert.throws(() => mathLab.run({ first: 'Y', second: 'H' }), InputError);
  assert.equal(guess.choices[guess.answer], '50%');
});
