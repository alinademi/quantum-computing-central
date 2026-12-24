import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sure, syndrome, on, guessUnknown, fitFlagged, repairs, spell, mathLab, guess } from './erasure.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const pairs = [0, 1, 2, 3, 4].flatMap((a) => [0, 1, 2, 3, 4].filter((b) => b > a).map((b) => [a, b]));
const triples = pairs.flatMap(([a, b]) => [0, 1, 2, 3, 4].filter((c) => c > b).map((c) => [a, b, c]));

test('Given distance 3 or more, then the flagged count is at least twice the unknown count', () => {
  for (let d = 3; d <= 40; d++) {
    const { unknown, flagged } = sure(d);
    assert.ok(flagged >= 2 * unknown);
    assert.equal(flagged > 2 * unknown, d % 2 === 0);
  }
  assert.deepEqual([3, 4, 5].map((d) => Object.values(sure(d))), [[1, 2], [1, 3], [2, 4]]);
});

test('Given any two flagged qubits, then all 16 errors on them give different checks and are repaired', () => {
  for (const pair of pairs) {
    const errors = on(pair, 5);
    assert.equal(new Set(errors.map((e) => syndrome(e))).size, 16);
    for (const e of errors) assert.deepEqual(fitFlagged(syndrome(e), pair), [e]);
  }
});

test('Given any single error at an unknown place, then it is repaired', () => {
  for (let q = 0; q < 5; q++) for (const e of on([q], 5)) assert.ok(repairs(guessUnknown(syndrome(e)), e));
});

test('Given any three flagged qubits of the five qubit code, then four errors fit and they differ', () => {
  for (const triple of triples) {
    for (const e of on(triple, 5)) {
      const fits = fitFlagged(syndrome(e), triple);
      assert.equal(fits.length, 4);
      assert.ok(fits.some((f) => !repairs(f, e)));
    }
  }
});

test('Given X on qubit 2 and Z on qubit 4 without flags, then it looks like X on qubit 1', () => {
  assert.equal(syndrome('IXIZI'), syndrome('XIIII'));
  assert.equal(guessUnknown(syndrome('IXIZI')), 'XIIII');
  assert.equal(repairs('XIIII', 'IXIZI'), false);
});

test('Given the Shor code, then qubits 1, 2 and 4 can be repaired but 1, 4 and 7 cannot', () => {
  const shor = ['ZZIIIIIII', 'IZZIIIIII', 'IIIZZIIII', 'IIIIZZIII', 'IIIIIIZZI', 'IIIIIIIZZ', 'XXXXXXIII', 'IIIXXXXXX'];
  // Every product of the checks, built here letter by letter.
  const times = (a: string, b: string) => [...a].map((x, i) => (x === 'I' ? b[i] : b[i] === 'I' ? x : x === b[i] ? 'I' : 'XYZ'.replace(x, '').replace(b[i], ''))).join('');
  const harmless = shor.reduce((group, g) => [...group, ...group.map((h) => times(h, g))], ['IIIIIIIII']);
  const hidden = (qubits: number[]) => on(qubits, 9).filter((e) => !syndrome(e, shor).includes('1') && !harmless.includes(e));
  assert.equal(hidden([0, 1, 3]).length, 0);
  assert.ok(hidden([0, 3, 6]).length > 0);
  assert.equal(new Set(harmless).size, 256);
});

test('Given one qubit, then the four Paulis average any state to one half of the identity', () => {
  // Bloch form: conjugating by X, Y, Z keeps one component and flips the other two.
  const signs = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
  for (let axis = 0; axis < 3; axis++) assert.equal(signs.reduce((sum, s) => sum + s[axis], 0), 0);
});

test('the lab: it compares both repairs and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['0001', 'X on qubit 1', 'no', '1', 'X on qubit 2, Z on qubit 4']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), q5: 'Y' }).slice(3).map((r) => r.value), ['4', 'cannot tell which']);
  assert.equal(spell('IIIII'), 'no error');
  for (const bad of [{ q1: 'W' }, { q2: '' }, { q3: 'XX' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], '4');
});

test('Given the page, then every report is dated and says what kind it is', () => {
  const page = readFileSync(new URL('../../content/stops/erasure.mdx', import.meta.url), 'utf8');
  for (const text of ['10 January 2022', '1 November 2023', '9 May 2023', '17 July 2023', '12 October 2023', 'simulations of proposals', 'thrown away', 'at least twice as many', 'should not be ranked']) assert.ok(page.includes(text) || page.includes(text.replace(/^s/, 'S')), text);
});
