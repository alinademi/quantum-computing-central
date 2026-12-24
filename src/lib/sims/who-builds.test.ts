import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MAKERS, TYPES, mathLab, guess } from './who-builds.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Written by hand from the sources, not derived from the list under test.
const BY_TYPE: Record<string, string[]> = {
  superconducting: ['Alice & Bob', 'Amazon (AWS)', 'Google', 'IBM', 'IQM', 'Lawrence Berkeley National Laboratory', 'Origin Quantum', 'Rigetti', 'RIKEN'],
  ion: ['AQT', 'IonQ', 'NIST', 'Quantinuum'],
  atom: ['Atom Computing', 'Google', 'Infleqtion', 'Pasqal', 'QuEra'],
  light: ['ORCA Computing', 'PsiQuantum', 'Quandela', 'Xanadu'],
  spin: ['Diraq', 'Intel', 'Quantum Motion', 'Silicon Quantum Computing'],
  annealing: ['D-Wave'],
  topological: ['Microsoft'],
};
const names = (type: string) => runMathLab(mathLab, { type }).map((row) => row.label);
const az = (a: string, b: string) => a.localeCompare(b, 'en');

test('Given the list, then each entry has a type, an https source and a read date, and nothing to rank by', () => {
  for (const maker of MAKERS) {
    assert.deepEqual(Object.keys(maker).filter((key) => !['name', 'org', 'type', 'source', 'read', 'note'].includes(key)), []);
    assert.ok(TYPES.some((t) => t.value === maker.type), maker.name);
    assert.ok(maker.org === 'company' || maker.org === 'government lab', maker.name);
    assert.match(maker.source, /^https:\/\//);
    assert.match(maker.read, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.deepEqual(MAKERS.map((m) => m.name), MAKERS.map((m) => m.name).sort(az));
});

test('Given each qubit type, then the lab shows exactly its makers from A to Z', () => {
  assert.deepEqual(TYPES.map((t) => t.value), Object.keys(BY_TYPE));
  for (const [type, expected] of Object.entries(BY_TYPE))
    assert.deepEqual(names(type), [...expected].sort(az), type);
});

test('Given all types, then the lab shows every entry with its type, kind of group and read date', () => {
  assert.deepEqual(defaults(mathLab), { type: 'superconducting' }); // a short first view; the page lists all below
  const rows = runMathLab(mathLab, { type: 'all' });
  assert.equal(rows.length, Object.values(BY_TYPE).flat().length);
  assert.match(rows.find((r) => r.label === 'NIST')!.value, /^Trapped ions, government lab, read 24 December 2026$/);
  assert.match(rows.find((r) => r.label === 'Microsoft')!.value, /announced, disputed/);
});

test('Given an unknown type, then the lab refuses it', () => {
  for (const type of ['', 'trapped', 'toString'])
    assert.throws(() => runMathLab(mathLab, { type }), InputError);
});

test('Given the guess, then its answer says that a maker is under two types', () => {
  const all = Object.values(BY_TYPE).flat();
  assert.ok(new Set(all).size < all.length);
  assert.equal(guess.answer, 1);
  assert.equal(guess.choices.length, 2);
});

test('Given the lesson page, then it names and links every entry', () => {
  const page = readFileSync(new URL('../../content/stops/who-builds.mdx', import.meta.url), 'utf8');
  for (const maker of MAKERS) {
    const line = page.split('\n').find((l) => l.startsWith(`- **${maker.name}**`) && l.includes(`](${maker.source})`));
    assert.ok(line, `${maker.name}: ${maker.source}`);
  }
});
