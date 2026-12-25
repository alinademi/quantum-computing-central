import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chance, decodedNote } from './chance-text.ts';
import { shown } from './gate-lab-text.ts';
import { probs } from '../quantum.ts';
import type { Lab } from './gate-lab.ts';
import { lab as phase } from './phase-estimation.ts';
import { lab as counting } from './quantum-counting.ts';
import { lab as estimate } from './amplitude-estimation.ts';
import { lab as pca } from './qpca.ts';
import { lab as mc } from './mc-speedup.ts';
import { lab as option } from './option-pricing.ts';
import { lab as order } from './order-finding.ts';

const labs: Record<string, Lab> = { 'phase-estimation': phase, 'quantum-counting': counting, 'amplitude-estimation': estimate, qpca: pca, 'mc-speedup': mc, 'option-pricing': option, 'order-finding': order };
const settings = (lab: Lab) => lab.controls.reduce<Record<string, string>[]>((all, c) => all.flatMap(v => c.options.map(o => ({ ...v, [c.key]: o.value }))), [{}]);

test('Given a chance, then its text says ≈ only when six digits are not enough', () => {
  assert.deepEqual([0, 1, .25, 11 / 64, 1 / 3, .8823735987, .000026110045962, 1 - 2 ** -53].map(chance),
    ['0', '1', '0.25', '0.171875', '≈ 0.333333', '≈ 0.882374', '≈ 0.00002611', '1']);
});

test('Given every setting of the labs with a phase grid, then no real chance reads as 0 or 1, and each rounded one is marked', () => {
  let marked = 0;
  for (const [name, lab] of Object.entries(labs)) for (const v of settings(lab)) {
    const end = lab.run(v).at(-1)!;
    for (const p of end.distribution?.p ?? probs(end.state!)) {
      const text = shown(chance(p)), value = +chance(p).replace('≈ ', ''), where = `${name} ${JSON.stringify(v)} ${p}`;
      assert.ok(Math.abs(value - p) <= 5.01e-6 * p || Math.abs(value - p) < 1e-14, where); // six digits
      assert.equal(text.startsWith('≈ '), Math.abs(value - p) >= 1e-14, where);
      assert.equal(value === 0, p < 1e-14, where);
      assert.doesNotMatch(text, /\de-/, where);
      marked += +text.startsWith('≈');
    }
  }
  assert.ok(marked > 1000);
});

test('Given a lab, then its note names the decimals that its labels have, and phase labs have no such note', () => {
  const words: Record<string, number> = { three: 3, four: 4 };
  for (const [name, lab] of Object.entries(labs)) {
    const note = decodedNote(name), digits = new Set(settings(lab).flatMap(v => (lab.run(v).at(-1)!.distribution?.labels ?? []).map(l => l.match(/(?:→|:) \d+\.(\d+)$/)?.[1].length)));
    if (['phase-estimation', 'qpca', 'order-finding'].includes(name)) { assert.equal(note, ''); assert.ok([...digits].every(d => d === undefined)); }
    else { assert.equal(note, ` Decoded values are rounded to ${Object.keys(words).find(w => digits.has(words[w]))} decimal places.`); assert.equal(digits.size, 1); }
  }
});

test('Given the tools, then they print chances and rows through these functions', () => {
  const tool = (name: string) => readFileSync(new URL(`../../components/tools/${name}.astro`, import.meta.url), 'utf8');
  assert.match(tool('PhaseGrid'), /row\('Bin '\+i\+' · '\+l,shown\(chance\(p\[i\]\)\)\)/);
  assert.match(tool('PhaseGrid'), /\{decodedNote\(mode\)\}/);
  assert.doesNotMatch(tool('PhaseGrid'), /Monte Carlo/);
  assert.match(tool('ModularOrbit'), /row\('Phase '\+l\+' probability',chance\(dist\.p\[i\]\)\)/);
});
