// Word pages (#349): bad data stops the build, and the glossary and search link each word to its page.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkWords, pageFor, sourceRows, wordDocs, type WordFile } from './words.ts';
import { buildIndex, search } from './search.ts';

const body = '## Notation and assumptions\n\nA unit vector $v$.\n\n## Example\n\nZebra counts.\n\n## Common mistake\n\nNone.\n';
const word = (over: Partial<WordFile['data']> = {}, text = body): WordFile => ({
  id: over.slug ?? 'born-rule',
  body: text,
  data: {
    slug: 'born-rule', title: 'Born rule', definition: 'Odds from amplitudes.', lessons: ['lesson-a'],
    sources: [{ key: 'key-a', part: 'Section 1', link: 'https://example.org/notes.pdf#page=2' }], ...over,
  },
});
const known = { isLesson: (id: string) => id === 'lesson-a', sources: new Set(['key-a']), terms: ['Born rule', 'Unitary', 'Shot'] };

test('Given good word files, then they pass, in title order', () => {
  const out = checkWords([word({ slug: 'unitary', title: 'Unitary' }), word()], known);
  assert.deepEqual(out.map((w) => w.data.slug), ['born-rule', 'unitary']);
});

test('Given two files with one slug, then the check fails and names it', () => {
  assert.throws(() => checkWords([word(), word({ title: 'Unitary' })], known), /duplicate slug born-rule/);
});

test('Given two pages for one term, then the check fails', () => {
  assert.throws(() => checkWords([word(), word({ slug: 'born', title: 'born rules' })], known), /two pages for born rules/);
});

test('Given an unknown lesson id, then the check fails and names it', () => {
  assert.throws(() => checkWords([word({ lessons: ['lesson-a', 'no-such-lesson'] })], known), /born-rule: no lesson no-such-lesson/);
});

test('Given an unknown source key, then the check fails and names it', () => {
  const sources = [{ key: 'no-such-key', part: 'Section 1', link: 'https://example.org/a' }];
  assert.throws(() => checkWords([word({ sources })], known), /born-rule: no source no-such-key/);
});

test('Given a reader link that is not https or is a doi.org landing page, then the check fails', () => {
  for (const link of ['http://example.org/a', 'https://doi.org/10.1000/x', 'https://dx.doi.org/10.1000/x']) {
    assert.throws(() => checkWords([word({ sources: [{ key: 'key-a', part: 'x', link }] })], known), /born-rule: bad reader link/, link);
  }
});

test('Given a page whose title is not a glossary term, then the check fails: nothing would link to it', () => {
  assert.throws(() => checkWords([word({ title: 'Quokka' })], known), /born-rule: Quokka is not a glossary term/);
});

test('Given a missing, extra or moved section, then the check fails', () => {
  for (const text of [body.replace('## Example', '## Examples'), body.split('## Common')[0], body + '\n## More\n', body.replace('## Notation and assumptions', '')]) {
    assert.throws(() => checkWords([word({}, text)], known), /born-rule: sections/, text);
  }
});

test('Given the references file, then only the Sources table gives keys, with authors, year and title', () => {
  const md = '# R\n\n## Sources\n\n| key | Authors | Year | Title | Venue |\n|---|---|---|---|---|\n| key-a | Ada | 2020 | Notes on $x$ | N |\n\n## Learn more\n\n| stop | key |\n|---|---|\n| other-row | key-a |\n';
  assert.deepEqual([...sourceRows(md)], [['key-a', { authors: 'Ada', year: '2020', title: 'Notes on $x$' }]]);
});

const entries = [{ name: 'Born rule' }, { name: 'Shot' }, { name: 'Unitary', stop: {} as never }];

test('Given a word with a page, then its glossary entry links to it; an entry with a lesson or no page does not', () => {
  const at = pageFor([word(), word({ slug: 'unitary', title: 'Unitary' })]);
  assert.deepEqual(entries.map(at), ['/words/born-rule/', undefined, undefined]);
});

test('Given a word with its own page, when searched, then the page is found by its title and by its text', () => {
  const docs = wordDocs(entries, [word()]);
  assert.deepEqual(docs.map((d) => [d.title, d.url]), [['Born rule', '/words/born-rule/'], ['Shot', '/words/#letter-S']]);
  const index = buildIndex(docs);
  for (const q of ['born rule', 'amplitudes', 'zebra']) assert.deepEqual(search(index, q).map((r) => r.url), ['/words/born-rule/'], q);
  // The three section headings are on every word page, so they are not search words.
  assert.deepEqual(search(index, 'notation assumptions'), []);
});
