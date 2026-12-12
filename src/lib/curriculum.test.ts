// One clear start (#577). Reads docs/curriculum.md on its own, then compares with what src/lib/curriculum.ts parses.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lines, stop, stops } from './curriculum.ts';

const md = readFileSync('docs/curriculum.md', 'utf8');
const ids = (v: string) => v.split(',').map((x) => x.trim()).filter(Boolean);
const lineRows = md.split('\n## Lines\n')[1].split('\n## ')[0].split('\n').filter((r) => r.startsWith('|') && !r.startsWith('|---')).slice(1)
  .map((r) => r.split('|').map((c) => c.trim()).filter(Boolean));
const firstSteps = ids(lineRows.find(([name]) => name === 'First steps')![1]);

test('Given the Lines table, when I read First steps, then it starts with probabilistic-bits and then qubit', () => {
  assert.deepEqual(firstSteps.slice(0, 3), ['probabilistic-bits', 'qubit', 'superposition']);
});

test('Given the parsed curriculum, when I look at Bits and coins, then it sits on First steps and Qubit is next', () => {
  const i = lines.findIndex((l) => l.name === 'First steps');
  assert.ok(i >= 0);
  assert.deepEqual(lines[i].stops, firstSteps);
  assert.ok(stop('probabilistic-bits').lines.includes(i));
  assert.equal(lines[i].stops[lines[i].stops.indexOf('probabilistic-bits') + 1], 'qubit');
});

test('Given the Off-line list, when I compare it with the Lines table, then it names exactly the stops on no line', () => {
  const off = ids(md.match(/^Off-line stops: ([^\n]+)\.$/m)![1]);
  const onLine = new Set(lineRows.flatMap(([, seq]) => ids(seq)));
  assert.ok(!off.includes('probabilistic-bits'));
  assert.deepEqual(off.filter((id) => onLine.has(id)), [], 'listed as off-line but on a line');
  const regionIds = [...md.matchAll(/^\| ([a-z0-9-]+) \| [^|]+ \|/gm)].map((m) => m[1]).filter((id) => id !== 'id');
  assert.equal(new Set(regionIds).size, stops.size, 'every stop row was read');
  const notListed = [...new Set(regionIds)].filter((id) => !onLine.has(id) && !off.includes(id));
  assert.deepEqual(notListed, [], 'on no line but not listed');
});

// Map start block (#580). "First code" beside "First codes" read as one line twice, so the software line is "First program".
test('Given the Lines table, when I compare line names, then no two differ only by a trailing s', () => {
  const names = lineRows.map(([name]) => name.toLowerCase());
  assert.equal(new Set(names.map((n) => n.replace(/s$/, ''))).size, names.length);
  assert.ok(names.includes('first program') && !names.includes('first code'));
  assert.deepEqual(lines.find((l) => l.name === 'First program')?.stops.slice(0, 2), ['software-stack', 'hello-quantum']);
});
