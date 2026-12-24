import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ESTIMATES, READ, differences, estimate, mathLab, guess } from './q-day.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const run = (first: string, second: string) => {
  const rows = runMathLab(mathLab, { first, second });
  return Object.fromEntries(rows.map((r) => [r.label, r.value]));
};

test('Given the 2019 and 2025 estimates on one machine, then they are like for like and the time cost is shown', () => {
  const out = runMathLab(mathLab, defaults(mathLab)).map((r) => r.value).join(' ');
  assert.deepEqual(differences(estimate('gidney-2019'), estimate('gidney-2025')), []);
  assert.match(out, /Yes: the same size of number/);
  assert.match(out, /Over 20 times fewer qubits/);
  assert.match(out, /from 8 hours to a stated bound of under a week\. Both are estimates, not runs\./);
  // Order does not change the statement, which names the years.
  assert.equal(run('gidney-2025', 'gidney-2019')['What the gap shows'], run('gidney-2019', 'gidney-2025')['What the gap shows']);
});

test('Given estimates with other assumptions, then the lab says which differ and draws no progress from the gap', () => {
  const atoms = run('gidney-2025', 'cain-fast-2026');
  assert.equal(atoms['Like for like?'], 'No. These differ: the speed of the machine; the code and the links between qubits.');
  assert.match(atoms['What the gap shows'], /Do not read the gap as progress/);
  assert.match(run('fowler-2012', 'gidney-2019')['Like for like?'], /the size of the number/);
  assert.match(run('gidney-2025', 'pinnacle-2026')['Like for like?'], /^No\. These differ: the code and the links between qubits\.$/);
  assert.match(run('gidney-2025', 'cat-2026')['Like for like?'], /the error rate/);
});

test('Given any two different estimates, then only the two Gidney rows and the two Cain layouts are like for like', () => {
  const like: string[] = [];
  for (const [i, a] of ESTIMATES.entries()) for (const b of ESTIMATES.slice(i + 1)) if (!differences(a, b).length) like.push(`${a.id} ${b.id}`);
  assert.deepEqual(like, ['gidney-2019 gidney-2025', 'cain-fast-2026 cain-small-2026']);
});

test('Given the same estimate twice, then the lab says so', () => {
  assert.equal(run('xue-2026', 'xue-2026')['What the gap shows'], 'This is the same estimate twice.');
});

test('Given any estimate, then it shows date, review status, maker and the day read, and its source is registered', () => {
  const references = readFileSync(new URL('../../../docs/references.md', import.meta.url), 'utf8');
  for (const e of ESTIMATES) {
    const source = run(e.id, e.id)['First: source'];
    for (const part of [e.date, e.status, e.who, `Read ${READ}.`]) assert.ok(source.includes(part), `${e.id}: ${part}`);
    assert.match(e.status, /^(Preprint\.|Published in )/);
    assert.ok(references.includes(`| ${e.source} |`), `${e.source} is not registered`);
  }
});

test('Given an estimate made by a company of its own kind of machine, then the row says so', () => {
  for (const [id, who] of [['gidney-2025', 'Google'], ['pinnacle-2026', 'Iceberg Quantum'], ['pinnacle-fixed-2026', 'Iceberg Quantum'], ['beverland-2022', 'Microsoft'], ['cain-small-2026', 'Oratomic'], ['cat-2026', 'Alice & Bob']]) {
    assert.ok(estimate(id).who.includes(who) && /own/.test(estimate(id).who), id);
  }
});

test('Given an elliptic curve estimate or any unlisted setting, then the lab refuses it', () => {
  assert.throws(() => run('babbush-2026', 'gidney-2025'), InputError);
  assert.throws(() => run('gidney-2019', ''), InputError);
  assert.throws(() => estimate('toString'), InputError);
});

test('Given the Guess, then the right choice is that the estimated time grows', () => {
  assert.equal(guess.answer, 2);
});
