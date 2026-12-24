import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { LINES, match, parseError, parseQubits, mathLab, guess } from './geopolitics.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const line = (qubits: number, percent: string) => match(qubits, parseError(percent))?.id ?? 'none';

test('Given qubits and error at the edges, then the line is the one the text names', () => {
  assert.equal(line(33, '0'), 'none');
  assert.equal(line(34, '0.01'), 'a.1');
  assert.equal(line(34, '0.0101'), 'none');
  assert.equal(line(99, '0.1'), 'none');
  assert.equal(line(100, '0.1'), 'a.2');
  assert.equal(line(100, '0.2'), 'none');
  assert.equal(line(1999, '0.6'), 'a.7');
  assert.equal(line(2000, '100'), 'a.8');
});

test('Given the eight lines, then they follow each other with no gap and only the last has no error limit', () => {
  LINES.forEach((l, i) => {
    if (i) assert.equal(l.from, LINES[i - 1].below);
    assert.equal(l.max === null, i === LINES.length - 1);
  });
  // 10^-4 is 0.01%, 10^-3 is 0.1%, then steps of 0.1%.
  assert.deepEqual(LINES.slice(0, 7).map((l) => l.max! / 1e6), [1e-4, 1e-3, 2e-3, 3e-3, 4e-3, 5e-3, 6e-3]);
});

test('Given bad input, then it is refused', () => {
  for (const q of ['0', '1,000', '2.5', 'many', '10000001']) assert.throws(() => parseQubits(q), InputError, q);
  for (const e of ['-1', '100.1', '0.00001', 'low', '', '.']) assert.throws(() => parseError(e), InputError, e);
  assert.equal(parseError('.1'), parseError('0.1'));
});

test('the lab: it says which numbers match and never gives a legal answer', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.equal(rows[0].value, 'Matches the numbers of line a.2');
  assert.equal(rows[1].value, '100 or more, but fewer than 200 qubits; error at most 0.1%');
  for (const qubits of ['10', '150', '5000']) {
    const [result, says] = runMathLab(mathLab, { qubits, error: '0.1' });
    assert.doesNotMatch(result.value + says.value, /controlled|allowed|legal|license/i);
  }
  assert.equal(guess.choices[guess.answer], 'Yes, the top line has no error limit');
});

test('Given the page, then it gives no legal advice, names the texts read and leaves China out', () => {
  const page = readFileSync(new URL('../../content/stops/geopolitics.mdx', import.meta.url), 'utf8');
  for (const text of ['not legal advice', 'Only US, UK and EU texts were read', '24 December 2026', 'was not read', '6 September 2024', '15 December 2026', '1 April 2024', '8 September 2025', 'annealing machines']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /China|Chinese|adversar/i);
});
