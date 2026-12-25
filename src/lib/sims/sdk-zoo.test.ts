import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const page = readFileSync(new URL('../../content/stops/sdk-zoo.mdx', import.meta.url), 'utf8');
const blocks = (language: string) => [...page.matchAll(new RegExp('```' + language + '\\n([\\s\\S]*?)```', 'g'))].map((m) => m[1]);
const hash = (text: string) => createHash('sha256').update(text).digest('hex');
import { KINDS, TOOLS, tools, mathLab, guess } from './sdk-zoo.ts';

test('Given the lab facts, then each kit, version and date is also in the page list', () => {
  for (const t of TOOLS) assert.ok(page.includes(`**${t.name}.**`) && page.includes(`${t.version}, ${t.released}`), t.name);
  assert.ok(page.includes('archived on 16 January 2026'));
});

test('Given every kind of problem, then it lists at least one kit and no row calls any kit best', () => {
  for (const kind of Object.keys(KINDS)) {
    const rows = runMathLab(mathLab, { kind });
    assert.equal(rows.length, tools(kind).length);
    for (const row of rows) assert.doesNotMatch(row.label + row.value, /best|fastest|leading/i);
  }
  assert.deepEqual(tools('circuit').map((t) => t.name), ['pyQuil (Rigetti)', 'Ocean (D-Wave)']);
  assert.equal(tools('optimize').length, 1);
  assert.throws(() => mathLab.run({ kind: 'x' }), InputError);
  assert.equal(guess.choices[guess.answer], 'Ocean');
});
