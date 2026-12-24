import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WINDOWS, search, mathLab, guess } from './new-physics-sensing.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent check: the papers also give the windows in GHz, and m c^2 = h f.
test('Given the scanned frequencies, then the window edges are the printed masses', () => {
  const h = 4.135667696e-15; // eV s
  for (const [ghz, mass] of [[4.1, 16.96], [4.14, 17.12], [4.145, 17.14], [4.178, 17.28], [4.459, 18.44], [4.523, 18.71], [4.707, 19.46]])
    assert.ok(Math.abs(h * ghz * 1e15 - mass) < 0.008, `${ghz} ${mass}`);
});

test('Given an edge, then it counts; given a gap or the outside, then nothing was tested', () => {
  assert.equal(search(16.96, 1.95).state, 'excluded');
  assert.equal(search(16.96, 1.94).state, 'allowed');
  assert.equal(search(18.6, 2.06).state, 'excluded');
  assert.equal(search(19.46, 2.96).state, 'excluded');
  for (const mass of [16.95, 17.13, 17.95, 18.15, 19.47, 50]) assert.equal(search(mass, 100).state, 'untested', `${mass}`);
  WINDOWS.forEach((w, i) => assert.ok(w.lo < w.hi && (i === 0 || w.lo >= WINDOWS[i - 1].hi)));
});

test('Given each window, then it carries a date', () => {
  for (const w of WINDOWS) assert.match(w.when, /20\d\d/);
});

// The 2023 paper says the 2020 noise was underestimated by 2, so the limit moves by the square root of 2.
test('Given the correction, then 1.95 is 1.38 times the square root of 2', () => {
  assert.ok(Math.abs(1.95 / 1.38 - Math.SQRT2) < 0.005);
});

test('the lesson has no discovery wording', () => {
  const page = readFileSync(new URL('../../content/stops/new-physics-sensing.mdx', import.meta.url), 'utf8');
  assert.doesNotMatch(page, /discover|detect/i);
});

test('the lab: says what was ruled out, never that anything was found, and refuses bad input', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.match(rows[0].value, /^Excluded at 90%/);
  assert.equal(rows[2].value, '2.75 times KSVZ and stronger');
  assert.equal(rows[3].value, '2025');
  assert.equal(runMathLab(mathLab, { mass: '17.13', coupling: '3' })[1].value, 'None');
  for (const bad of [{ mass: '0', coupling: '1' }, { mass: '101', coupling: '1' }, { mass: '17', coupling: '0' }, { mass: 'x', coupling: '1' }])
    assert.throws(() => runMathLab(mathLab, bad), InputError);
  assert.equal(guess.answer, 1);
});
