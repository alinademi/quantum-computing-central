// /evidence/ (#345, #344): the public list of proofs and experimental results, built from the claim records.
// Not in src/lib on purpose: check_audit_evidence.py counts a src/lib test that quotes a lesson id as that lesson's own
// science test. This one checks the catalogue, not a lesson.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import claims from '../../../docs/audits/claims.json' with { type: 'json' };
import extra from '../../../docs/audits/claims-extra.json' with { type: 'json' };
import { blobUrl, entries, recordsFor, rules } from '../../lib/evidence.ts';
import { matches } from '../../lib/evidence-filter.ts';
import { stops } from '../../lib/curriculum.ts';

const byId = new Map(entries.map((e) => [e.id, e]));
const get = (id: string) => byId.get(id)!;
const records = extra.records as Record<string, any>;

// A published anchor is a promise: readers and lessons link to it. Ids are added, never removed or renamed.
const published = [
  'no-cloning-distinct-rays', 'no-cloning-universal', 'bell-hensen-2015-chsh', 'np-in-bqp',
  'low-rank-unrestricted-normalized-sampling', 'low-rank-column-space-normalized-sampling',
  'no-signaling-local-channel', 'teleportation-one-ebit-two-bits', 'superdense-coding-capacity', 'holevo-bound',
  'quantum-data-processing', 'strong-subadditivity', 'chsh-tsirelson-bound', 'search-query-lower-bound',
  'grover-optimal-fixed-queries', 'deutsch-jozsa-query-separation', 'bernstein-vazirani-queries', 'simon-query-separation',
  'knill-laflamme-condition', 'eastin-knill', 'gottesman-knill-simulation', 'solovay-kitaev-length', 'naimark-dilation',
  'choi-kraus-characterization', 'entropic-uncertainty-quantum-memory', 'helstrom-bound',
  'bell-shalm-2015-pvalue', 'rcs-sycamore-2019-xeb', 'rcs-sycamore-2019-classical-estimate', 'rcs-pan-2022-classical-sampling',
  'surface-code-willow-2024-below-threshold', 'hardware-willow-2024-t1', 'gbs-jiuzhang-2020', 'gbs-jiuzhang4-2025',
  'resource-gidney-2025-rsa2048', 'surface-code-fowler-2012-threshold', 'logical-t-gate-perlin-2026',
];

test('Given the records, then every published anchor is there once and is a safe fragment', () => {
  const ids = entries.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, 'unique');
  for (const id of published) assert.ok(byId.has(id), `${id} was published and is gone`);
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  assert.equal(ids.length, claims.records.length);
});

test('Given the extra fields, then each record has them and each id in them is a record', () => {
  assert.deepEqual(Object.keys(records).sort(), claims.records.map((r) => r.id).sort());
  for (const [id, x] of Object.entries(records)) {
    assert.ok(x.title, id);
    assert.ok(x.lessons.length, `${id}: no lesson`);
    for (const l of x.lessons) {
      assert.ok(stops.has(l), `${id}: no stop ${l}`);
      assert.ok(existsSync(`src/content/stops/${l}.mdx`), `${id}: no lesson page ${l}`);
    }
  }
});

test('Given an experiment, then every unit, method, date, limit, source and data field is filled', () => {
  for (const r of claims.records) {
    const x = records[r.id].experiment;
    assert.equal(!!x, r.type === 'experiment', `${r.id}: experiment fields`);
    if (!x) continue;
    assert.ok(['measured', 'simulation', 'model', 'estimate'].includes(x.kind), `${r.id}: kind`);
    for (const k of ['device', 'method', 'reported']) assert.ok(x[k], `${r.id}: ${k}`);
    assert.match(x.reported, /^\d{4}(-\d{2}-\d{2})?$/, r.id);
    assert.ok(x.values.length, r.id);
    for (const v of x.values) for (const k of ['what', 'value', 'unit', 'per', 'uncertainty']) assert.ok(v[k], `${r.id}: ${v.what} ${k}`);
    assert.ok(['open', 'linked', 'in-paper', 'announced', 'restricted', 'none-linked', 'not-checked'].includes(x.data.access), `${r.id}: data`);
    assert.ok(x.data.note, r.id);
    if (x.data.access === 'open') assert.ok(x.data.url && x.data.license, `${r.id}: open data needs a link and a licence`);
    assert.ok(r.assumptions.length, `${r.id}: limits`);
    assert.ok(r.sources.length, `${r.id}: source`);
    for (const s of r.sources) assert.ok(s.locator && s.version && s.url.startsWith('https://'), `${r.id}: source`);
  }
});

test('Given any entry, then it has evidence of the right kind and links that exist', () => {
  const role: Record<string, string> = { PROVEN: 'proof', 'SOURCE-VERIFIED': 'source-report', FALSE: 'counterexample', UNRESOLVED: 'gap' };
  for (const e of entries) {
    assert.ok(e.evidence.some((a) => a.role === role[e.status]), `${e.id}: no ${role[e.status]}`);
    for (const a of [e.claim, ...e.evidence]) assert.match(a.url, /^https:\/\/github\.com\/alinademi\/quantum-computing-central\/blob\/[0-9a-f]{40}\/[\w./-]+\?plain=1#L\d+-L\d+$/);
    for (const d of [...e.needs, ...e.replaces, ...(e.replacedBy ? [e.replacedBy] : [])]) assert.ok(byId.has(d.id), `${e.id}: ${d.id}`);
    for (const l of e.lessons) assert.match(l.url, /^\/learn\/[a-z0-9-]+\/$/);
  }
});

test('Given an anchor, then the link opens the plain file at those lines, so Markdown keeps line numbers', () => {
  assert.equal(blobUrl({ revision: 'a'.repeat(40), path: 'docs/x.md', start: 2, end: 4 }),
    `https://github.com/alinademi/quantum-computing-central/blob/${'a'.repeat(40)}/docs/x.md?plain=1#L2-L4`);
});

test('Given a false or open claim, then it is shown as that, and the false one names its replacement', () => {
  const old = get('low-rank-unrestricted-normalized-sampling');
  assert.equal(old.statusWord, 'False');
  assert.equal(old.replacedBy?.id, 'low-rank-column-space-normalized-sampling');
  assert.deepEqual(get('low-rank-column-space-normalized-sampling').replaces.map((r) => r.id), [old.id]);
  assert.equal(get('np-in-bqp').statusWord, 'Open');
  assert.equal(get('np-in-bqp').part, 'proofs');
  assert.equal(get('bell-hensen-2015-chsh').statusWord, 'Checked at the source');
  assert.equal(get('bell-hensen-2015-chsh').part, 'experiments');
});

test('Given the search box and filters, then words, status and kind narrow the list', () => {
  const found = (q: string, status = '', kind = '') => entries.filter((e) => matches(e, { q, status, kind })).map((e) => e.id);
  assert.equal(found('').length, entries.length);
  assert.ok(found('grover').includes('grover-optimal-fixed-queries'));
  assert.ok(found('  TELEPORTATION bell ').includes('teleportation-one-ebit-two-bits'));
  assert.ok(found('tsirelson').includes('chsh-tsirelson-bound'));
  assert.deepEqual(found('', 'FALSE'), ['low-rank-unrestricted-normalized-sampling']);
  assert.deepEqual(found('', '', 'estimate').sort(), ['rcs-sycamore-2019-classical-estimate', 'resource-gidney-2025-rsa2048']);
  assert.deepEqual(found('qqqq'), []);
  // By assumption and by lesson name, not only by title (#345).
  assert.ok(found('noiseless channel').includes('superdense-coding-capacity'));
  assert.ok(found('dequantization').includes('low-rank-column-space-normalized-sampling'));
});

test('Given a lesson, then its records are listed, and a lesson without records has none', () => {
  assert.deepEqual(recordsFor('bbbv').map((e) => e.id).sort(), ['grover-optimal-fixed-queries', 'search-query-lower-bound']);
  assert.deepEqual(recordsFor('no-such-lesson'), []);
});

// How close "the same" is: the printed number's own rounding, or the rounding of its inputs where that is coarser.
// two-point-lambda drops the weights, so it may sit further from the paper's value.
const tolerance: Record<string, number> = { 'root-sum-square': 0.005, product: 0.00005, 'lambda-fit': 0.005, 'two-point-lambda': 0.01, 'gidney-days': 0.005, 'gate-infidelity': 0.0001 };

test('Given a derived number, then working it again from the printed values gives it', () => {
  const all = Object.entries(records).flatMap(([id, x]) => (x.experiment?.derived ?? []).map((d: any) => ({ id, ...d })));
  assert.ok(all.length >= 6);
  for (const d of all) {
    const got = rules[d.rule](d.inputs);
    assert.ok(Math.abs(got - d.printed) <= tolerance[d.rule], `${d.id} ${d.rule}: ${got} against ${d.printed}`);
  }
});

test('Given a derived number, then the page gets both what we worked out and what the paper prints', () => {
  const shown = entries.flatMap((e) => e.derived.map((d) => [d.got, d.printed]));
  assert.deepEqual(shown, [
    ['0.206', '0.21'], ['0.00374', '0.0037'], ['2.137', '2.14'], ['2.132', '2.14'], ['4.959', '4.96'], ['0.00255', '0.0026'],
  ]);
});

test('Given a source, then a reader sees its authors, year and title from the references, not our key', () => {
  const s = get('surface-code-willow-2024-below-threshold').sources[0];
  assert.equal(s.title, 'Quantum error correction below the surface code threshold');
  assert.match(s.authors, /Google/);
  assert.equal(s.year, '2024');
  for (const e of entries) for (const x of e.sources) assert.ok(x.authors && x.year && x.title, `${e.id}: ${x.key}`);
});
