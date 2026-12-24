import test from 'node:test';
import assert from 'node:assert/strict';
import { link, mathLab, guess } from './entanglement-distribution.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
// Each arm passes 10^(-dB km / 10). The source makes 10 million pairs a second; the time window is 1 ns.
const share = (km: number, dB: number) => Math.pow(10, -(km * dB) / 10);

test('Given 50 km to each side at 0.2 dB per km, then 100,000 pairs a second arrive', () => {
  close(link(50, 50, 0.2, 100).pairs, 100000, 1e-6);
});

test('Given any arms and dark counts, then visibility is true pairs over true pairs plus chance pairs', () => {
  for (const [a, b, dB, dark] of [[50, 50, 0.2, 100], [100, 0, 0.2, 100], [250, 250, 0.2, 1000], [0, 0, 0.35, 0], [120, 30, 0.16, 10]]) {
    const pairs = 1e7 * share(a, dB) * share(b, dB), chance = (1e7 * share(a, dB) + dark) * (1e7 * share(b, dB) + dark) * 1e-9;
    const run = link(a, b, dB, dark);
    close(run.pairs / pairs, 1, 1e-12);
    close(run.chance / chance, 1, 1e-12);
    close(run.visibility, pairs / (pairs + chance), 1e-12);
  }
  close(link(250, 250, 0.2, 1000).visibility, 0.4525, 5e-5);
});

test('Given a pair mixed with white noise, then the Bell score is 2 root 2 times the visibility', () => {
  // Correlation of two spin measurements in the x-z plane on v |Phi+><Phi+| + (1 - v) I/4.
  const spin = (t: number) => [[Math.cos(t), Math.sin(t)], [Math.sin(t), -Math.cos(t)]], pair = [Math.SQRT1_2, 0, 0, Math.SQRT1_2];
  const mean = (v: number, a: number, b: number) => {
    let sum = 0;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) sum += spin(a)[i >> 1][j >> 1] * spin(b)[i & 1][j & 1] * (v * pair[j] * pair[i] + (i === j ? (1 - v) / 4 : 0));
    return sum;
  };
  for (const [a, b, dark] of [[50, 50, 100], [250, 250, 1000]]) {
    const run = link(a, b, 0.2, dark), v = run.visibility, q = Math.PI / 4;
    close(mean(v, 0, q) + mean(v, 0, -q) + mean(v, 2 * q, q) - mean(v, 2 * q, -q), run.score, 1e-12);
  }
});

const text = (a: string, b: string, loss: string, dark: string) => runMathLab(mathLab, { a, b, loss, dark }).map((r) => r.label + ': ' + r.value).join(' | ');

test('Given the start setting, then the lab shows 100,000 pairs and a score above 2', () => {
  assert.deepEqual(defaults(mathLab), { a: '50', b: '50', loss: '0.2', dark: '100' });
  const out = text('50', '50', '0.2', '100');
  for (const part of ['Loss on the two arms together: 20 dB', 'Pairs arriving at both ends, each second: 100,000', 'Visibility: 0.990', 'Largest Bell score S: 2.800', 'Yes']) assert.ok(out.includes(part), part + ' in ' + out);
});

test('Given 250 km to each side and many dark counts, then S cannot pass 2', () => {
  const out = text('250', '250', '0.2', '1000');
  for (const part of ['each second: 0.001 |', 'Can S pass 2?: No']) assert.ok((out + ' |').includes(part), part + ' in ' + out);
});

test('Given bad lengths or choices, then the lab refuses them', () => {
  for (const a of ['', '-1', '501', 'x', '1e2']) assert.throws(() => text(a, '50', '0.2', '100'), InputError, a);
  assert.throws(() => text('50', '50', '0.5', '100'), InputError);
  assert.throws(() => text('50', '50', '0.2', '5'), InputError);
});

test('Given the Guess, then moving the source keeps the pair rate', () => {
  close(link(100, 0, 0.2, 0).pairs, link(50, 50, 0.2, 0).pairs, 1e-6);
  assert.equal(guess.choices[guess.answer], 'It stays the same');
  assert.equal(guess.choices.length, 3);
});
