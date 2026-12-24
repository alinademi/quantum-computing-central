import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

// CalcLab loads a lesson's calculator from src/lib/labs/<id>.ts, so a new lesson edits no shared file.
// No static imports of site code here: that would tie this test to lessons in the audit evidence checker.
const labs = new URL('./labs/', import.meta.url);
const stops = new URL('../content/stops/', import.meta.url);

test('every lesson that uses CalcLab has its entry file and its own id', () => {
  let used = 0;
  for (const f of readdirSync(stops).filter((f) => f.endsWith('.mdx'))) {
    for (const [, id] of readFileSync(new URL(f, stops), 'utf8').matchAll(/<CalcLab id="([^"]+)"/g)) {
      assert.equal(id + '.mdx', f);
      assert.ok(existsSync(new URL(id + '.ts', labs)), 'missing src/lib/labs/' + id + '.ts');
      used++;
    }
  }
  assert.ok(used > 0);
  const component = readFileSync(new URL('../components/tools/CalcLab.astro', import.meta.url), 'utf8');
  assert.ok(component.includes("import.meta.glob<{ mathLab: MathLab }>('../../lib/labs/*.ts')"));
});

test('each entry re-exports its own lesson’s calculator, and it loads', async () => {
  for (const f of readdirSync(labs)) {
    assert.equal(readFileSync(new URL(f, labs), 'utf8'), "export { mathLab } from '../sims/" + f + "';\n");
    const { mathLab } = await import(new URL(f, labs).href);
    const rows = mathLab.run(Object.fromEntries(mathLab.controls.map((c: { key: string; initial: string }) => [c.key, c.initial])));
    assert.ok(rows.length > 0, f);
  }
});
