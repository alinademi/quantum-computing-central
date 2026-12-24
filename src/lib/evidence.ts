// The public proof and experiment list (#345, #344), from the claim records in docs/audits/.
// claims.json is the record contract (docs/audits/claims.md); claims-extra.json holds titles, lessons and experiment fields.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import claims from '../../docs/audits/claims.json' with { type: 'json' };
import extra from '../../docs/audits/claims-extra.json' with { type: 'json' };
import { href, stops } from './curriculum.ts';
import { fold } from './glossary.ts';
import { sourceRows } from './words.ts';

type Anchor = { role?: string; revision: string; path: string; start: number; end: number };
type Source = { key: string; version: string; url: string; locator: string; accessed_on: string; license: string };
type Claim = {
  id: string; version: number; date: string; type: 'theorem' | 'experiment' | 'open-question'; status: string; statement: string;
  assumptions: string[]; depends_on: string[]; claim: Anchor; evidence: Anchor[]; sources: Source[]; superseded_by?: string;
};
export type Experiment = {
  kind: string; device: string; method: string; reported: string;
  values: { what: string; value: string; uncertainty: string; unit: string; per: string }[];
  derived?: { what: string; rule: string; inputs: unknown[]; printed: number; digits: number }[];
  data: { access: string; note: string; url?: string; license?: string };
};
type Extra = { title: string; lessons: string[]; experiment?: Experiment };

export const statusWords: Record<string, string> = { PROVEN: 'Proved', 'SOURCE-VERIFIED': 'Checked at the source', FALSE: 'False', UNRESOLVED: 'Open' };
export const kindWords: Record<string, string> = { theorem: 'Theorem', 'open-question': 'Open question', measured: 'Measured', simulation: 'Computer simulation', model: 'Inferred with a model', estimate: 'Estimate' };
export const roleWords: Record<string, string> = { proof: 'Proof lines', 'source-report': 'Source check lines', counterexample: 'Counterexample lines', gap: 'What is missing' };

// ?plain=1: GitHub renders Markdown and MDX, and a rendered page has no line numbers.
export const blobUrl = (a: Anchor) => `https://github.com/alinademi/quantum-computing-central/blob/${a.revision}/${a.path}?plain=1#L${a.start}-L${a.end}`;

// Derived numbers: the page and the test work them again with these, from the values the source prints.
export const rules: Record<string, (i: any[]) => number> = {
  'root-sum-square': (i) => Math.hypot(...i),
  product: ([a, b]) => a * b,
  // Weighted least squares of ln(error) against x = (d + 1) / 2; the slope is -ln(Λ).
  'lambda-fit': (rows) => {
    let W = 0, X = 0, Y = 0, XX = 0, XY = 0;
    for (const [d, e, s] of rows) {
      const w = (e / s) ** 2, x = (d + 1) / 2, y = Math.log(e);
      W += w; X += w * x; Y += w * y; XX += w * x * x; XY += w * x * y;
    }
    return Math.exp(-(W * XY - X * Y) / (W * XX - X * X));
  },
  'two-point-lambda': ([d3, d7]) => Math.sqrt(d3 / d7),
  'gidney-days': ([hours, shots, ok]) => (hours * shots) / 24 / ok,
  'gate-infidelity': ([f, n]) => 1 - f ** (1 / n),
};

// Readers see a source by authors, year and title, not by its registry key.
const registry = sourceRows(readFileSync(join(process.cwd(), 'docs/references.md'), 'utf8'));

const records = claims.records as unknown as Claim[];
const extras = extra.records as unknown as Record<string, Extra>;
const ref = (id: string) => ({ id, title: extras[id].title });

export const entries = records.map((c) => {
  const x = extras[c.id];
  const lessons = x.lessons.map((id) => ({ id, url: href(id), name: stops.get(id)!.name }));
  const kind = x.experiment?.kind ?? c.type;
  return {
    id: c.id, version: c.version, date: c.date, statement: c.statement, assumptions: c.assumptions,
    sources: c.sources.map((s) => ({ ...s, ...registry.get(s.key)! })),
    // One digit more than the paper prints, so the reader sees how close it is.
    derived: (x.experiment?.derived ?? []).map((d) => ({ what: d.what, got: rules[d.rule](d.inputs).toFixed(d.digits + 1), printed: d.printed.toFixed(d.digits) })),
    title: x.title, experiment: x.experiment, lessons, kind, kindWord: kindWords[kind],
    part: c.type === 'experiment' ? 'experiments' as const : 'proofs' as const,
    status: c.status, statusWord: statusWords[c.status],
    claim: { url: blobUrl(c.claim) },
    evidence: c.evidence.map((a) => ({ role: a.role!, label: roleWords[a.role!], url: blobUrl(a) })),
    needs: c.depends_on.map(ref),
    replacedBy: c.superseded_by ? ref(c.superseded_by) : undefined,
    replaces: records.filter((o) => o.superseded_by === c.id).map((o) => ref(o.id)),
    q: fold([x.title, c.statement, ...c.assumptions, ...lessons.map((l) => `${l.name} ${l.id}`), c.id,
      x.experiment ? `${x.experiment.device} ${x.experiment.method}` : ''].join(' ')),
  };
});
export type Entry = (typeof entries)[number];

export const recordsFor = (lesson: string) => entries.filter((e) => e.lessons.some((l) => l.id === lesson));
