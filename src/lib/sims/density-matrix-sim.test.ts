import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { exactZ, runsZ, standardError, bytes, size, mathLab, guess } from './density-matrix-sim.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('Given bit flips, then the density matrix gives the closed form (1-2p)^steps', () => {
  for (const p of [0, 0.1, 0.25, 0.5, 0.9, 1]) for (const steps of [1, 2, 3, 7, 20]) close(exactZ(p, steps), (1 - 2 * p) ** steps);
});

test('Given every flip pattern of three steps, then the weighted average of the runs is the exact value', () => {
  // All 8 paths with their chances: what the random runs average to in expectation.
  const p = 0.2;
  let mean = 0, weight = 0;
  for (let path = 0; path < 8; path++) {
    const flips = [0, 1, 2].filter((i) => path & (1 << i)).length;
    const chance = p ** flips * (1 - p) ** (3 - flips);
    mean += chance * (-1) ** flips;
    weight += chance;
  }
  close(weight, 1);
  close(mean, exactZ(p, 3));
});

test('Given random runs, then they repeat with the seed and land within five standard errors', () => {
  assert.equal(runsZ(0.1, 1, 1000, 7), runsZ(0.1, 1, 1000, 7));
  for (const seed of [1, 2, 3]) for (const runs of [100, 10_000]) {
    assert.ok(Math.abs(runsZ(0.1, 2, runs, seed) - exactZ(0.1, 2)) < 5 * standardError(0.1, 2, runs));
  }
  close(standardError(0.1, 1, 100), 0.06);
  close(standardError(0.1, 1, 10_000), 0.006);
  assert.equal(standardError(0, 5, 10), 0);
  assert.equal(runsZ(1, 3, 10, 1), -1);
});

test('Given n qubits, then a statevector holds 2^n numbers and a density matrix 4^n', () => {
  assert.equal(size(bytes(10).vector), '16 KiB');
  assert.equal(size(bytes(10).matrix), '16 MiB');
  assert.equal(size(bytes(30).vector), '16 GiB');
  assert.equal(size(bytes(30).matrix), '16 EiB');
  assert.equal(bytes(20).matrix, bytes(40).vector);
});

test('the lab: it shows both values side by side and refuses bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab)).map((r) => r.value);
  assert.equal(rows[0], '0.8000');
  assert.equal(rows[3], '0.0600');
  assert.deepEqual(rows.slice(4), ['16 GiB', '16 EiB']);
  for (const bad of [{ p: '1.1' }, { p: '-0.1' }, { steps: '0' }, { steps: '21' }, { runs: '0' }, { runs: '100001' }, { qubits: '41' }, { seed: 'x' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], '10,000');
});

test('Given the page, then it dates the simulator pages, says nothing was run and keeps its limits', () => {
  const page = readFileSync(new URL('../../content/stops/density-matrix-sim.mdx', import.meta.url), 'utf8');
  for (const text of ['0.18.4', '24 December 2026', 'No program was run', 'only an approximation', 'one chip family', 'preprint']) assert.ok(page.includes(text), text);
});
