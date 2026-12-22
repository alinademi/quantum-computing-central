// Next step on each line (#578). Expected values were counted by hand from the Lines table in docs/curriculum.md
// (line index = row order, step = place in the row, 1-based), then the whole table is swept again from the raw file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lineSteps, nextBlock, beginnerStep } from './line-steps.ts';

test('Given Bits and coins, when I ask for its steps, then it is step 1 of 11 on First steps and Qubit is next', () => {
  assert.deepEqual(lineSteps('probabilistic-bits'), [{ lineIndex: 3, name: 'First steps', step: 1, total: 11, next: 'qubit' }]);
});

test('Given Qubit, when I ask for its steps, then it is step 2 of 11 on First steps and Superposition is next', () => {
  assert.deepEqual(lineSteps('qubit'), [{ lineIndex: 3, name: 'First steps', step: 2, total: 11, next: 'superposition' }]);
});

test('Given the last stop of its only line, when I ask for its steps, then next is null', () => {
  assert.deepEqual(lineSteps('universal'), [{ lineIndex: 9, name: 'Circuit builder', step: 13, total: 13, next: null }]);
  assert.deepEqual(lineSteps('hidden-shift'), [{ lineIndex: 16, name: 'Oracle problems', step: 7, total: 7, next: null }]);
});

test('Given a stop on two lines, when I ask for its steps, then both come in curriculum order', () => {
  assert.deepEqual(lineSteps('toffoli'), [
    { lineIndex: 9, name: 'Circuit builder', step: 11, total: 13, next: 'circuit-identities' },
    { lineIndex: 11, name: 'Classical inside quantum', step: 2, total: 8, next: 'reversible' },
  ]);
  // Last on Road to Shor and on Codebreaking, in the middle of Quantum-safe migration.
  assert.deepEqual(lineSteps('post-quantum'), [
    { lineIndex: 17, name: 'Road to Shor', step: 13, total: 13, next: null },
    { lineIndex: 28, name: 'Codebreaking', step: 9, total: 9, next: null },
    { lineIndex: 36, name: 'Quantum-safe migration', step: 5, total: 14, next: 'lattice-crypto' },
  ]);
});

test('Given a stop on three lines, when I ask for its steps, then there is one entry per line', () => {
  // Last on First steps, first on the other two.
  assert.deepEqual(lineSteps('entanglement'), [
    { lineIndex: 3, name: 'First steps', step: 11, total: 11, next: null },
    { lineIndex: 6, name: 'Spooky action', step: 1, total: 8, next: 'epr' },
    { lineIndex: 33, name: 'Quantum communication', step: 1, total: 6, next: 'bell-states' },
  ]);
  assert.deepEqual(lineSteps('oracles'), [
    { lineIndex: 11, name: 'Classical inside quantum', step: 7, total: 8, next: 'quantum-arithmetic' },
    { lineIndex: 16, name: 'Oracle problems', step: 1, total: 7, next: 'phase-kickback' },
    { lineIndex: 19, name: 'Search', step: 1, total: 10, next: 'phase-kickback' },
  ]);
});

test('Given a stop on no line, or an unknown id, when I ask for its steps, then I get an empty list and no error', () => {
  assert.deepEqual(lineSteps('stochastic-matrices'), []); // listed under "Off-line stops"
  assert.deepEqual(lineSteps('no-such-stop'), []);
  assert.deepEqual(nextBlock('stochastic-matrices'), { main: null, also: [], done: [] });
});

test('Given Qubit, when I build the block, then one main button to Superposition and nothing else', () => {
  const b = nextBlock('qubit');
  assert.equal(b.main?.next, 'superposition');
  assert.deepEqual(b.also, []);
  assert.deepEqual(b.done, []);
});

test('Given a stop on two lines that both go on, when I build the block, then exactly one main button, on the first line', () => {
  const b = nextBlock('toffoli');
  assert.equal(b.main?.name, 'Circuit builder');
  assert.deepEqual(b.also.map((s) => s.name), ['Classical inside quantum']);
  assert.deepEqual(b.done, []);
});

test('Given a stop on three lines, when I build the block, then one main button and two smaller links', () => {
  const b = nextBlock('oracles');
  assert.equal(b.main?.name, 'Classical inside quantum');
  assert.deepEqual(b.also.map((s) => s.name), ['Oracle problems', 'Search']);
  assert.deepEqual(b.done, []);
});

test('Given the last stop of its only line, when I build the block, then no button, and the line is finished', () => {
  const b = nextBlock('universal');
  assert.equal(b.main, null);
  assert.deepEqual(b.also, []);
  assert.deepEqual(b.done.map((s) => s.name), ['Circuit builder']);
});

test('Given a stop that ends every line it is on, when I build the block, then no button, and every line is finished', () => {
  const b = nextBlock('hidden-shift');
  assert.equal(b.main, null);
  assert.deepEqual(b.done.map((s) => s.name), ['Oracle problems']);
});

test('Given a stop last on its first line but going on elsewhere, when I build the block, then the main button is on the line that goes on', () => {
  // Entanglement ends First steps, then Spooky action and Quantum communication start with it.
  // Quantum arithmetic ends Classical inside quantum, Road to Shor goes on. Post-quantum ends two lines, Quantum-safe migration goes on.
  const e = nextBlock('entanglement');
  assert.equal(e.main?.name, 'Spooky action');
  assert.equal(e.main?.next, 'epr');
  assert.deepEqual(e.also.map((s) => s.name), ['Quantum communication']);
  assert.deepEqual(e.done.map((s) => s.name), ['First steps']);
  const p = nextBlock('post-quantum');
  assert.equal(p.main?.name, 'Quantum-safe migration');
  assert.deepEqual(p.done.map((s) => s.name), ['Road to Shor', 'Codebreaking']);
  const q = nextBlock('quantum-arithmetic');
  assert.equal(q.main?.name, 'Road to Shor');
  assert.equal(q.main?.next, 'modular-arithmetic');
  assert.deepEqual(q.done.map((s) => s.name), ['Classical inside quantum']);
});

// Same sweep from the raw file, so a parser slip in curriculum.ts cannot hide here.
const md = readFileSync('docs/curriculum.md', 'utf8');
const rows = md.split('\n## Lines\n')[1].split('\n## ')[0].split('\n').filter((r) => r.startsWith('|') && !r.startsWith('|---')).slice(1)
  .map((r) => r.split('|').map((c) => c.trim()).filter(Boolean))
  .map(([name, seq]) => ({ name, ids: seq.split(',').map((x) => x.trim()) }));

test('Given every row of the Lines table, when I ask each stop for its steps, then the row, place, length and next stop all match', () => {
  assert(rows.length > 50, 'the Lines table was read');
  for (const [lineIndex, { name, ids }] of rows.entries()) {
    ids.forEach((id, k) => {
      const hit = lineSteps(id).filter((s) => s.lineIndex === lineIndex);
      assert.deepEqual(hit, [{ lineIndex, name, step: k + 1, total: ids.length, next: ids[k + 1] ?? null }], `${name}: ${id}`);
    });
  }
});

test('Given every stop on a line, when I build its block, then there is exactly one main button unless every line has ended', () => {
  const onLine = new Set(rows.flatMap((r) => r.ids));
  for (const id of onLine) {
    const entries = rows.filter((r) => r.ids.includes(id));
    const goesOn = entries.filter((r) => r.ids.at(-1) !== id);
    const b = nextBlock(id);
    assert.equal(b.main !== null, goesOn.length > 0, id);
    assert.equal(b.also.length, Math.max(goesOn.length - 1, 0), id);
    assert.equal(b.done.length, entries.length - goesOn.length, id);
    if (b.main) assert.equal(b.main.name, goesOn[0].name, `${id}: the main button is on the first line that goes on`);
  }
});

// The beginner path (#590) is the First steps row of the Lines table, read again here from the raw file.
const first = rows.find((r) => r.name === 'First steps')!;

test('Given each stop on the First steps row, when I ask for its beginner step, then I get its place, the length and the first stop', () => {
  assert.equal(first.ids.length, 11);
  first.ids.forEach((id, k) => {
    assert.deepEqual(beginnerStep(id), { step: k + 1, total: 11, start: first.ids[0], next: first.ids[k + 1] ?? null }, id);
  });
});

test('Given a stop that is not on First steps, when I ask for its beginner step, then I get null', () => {
  assert.equal(beginnerStep('grover'), null);
  assert.equal(beginnerStep('universal'), null);
  assert.equal(beginnerStep('not-a-stop'), null);
});
