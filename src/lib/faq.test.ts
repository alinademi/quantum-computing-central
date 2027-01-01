import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { faqGroups, lessonFaq, siteFaq } from './faq.ts';

const myth = (claim: string) => ({ claim, truth: 'The truth.' });

test('a lesson gives two questions built from its title, answer and myth', () => {
  assert.deepEqual(lessonFaq('Bell states', 'They are entangled.', myth('H is random.')), [
    { q: 'What does the Bell states lesson teach?', a: 'They are entangled.' },
    { q: 'Is this true? H is random.', a: 'The truth.' },
  ]);
});

test('a title that starts with an article reads with one article only', () => {
  const question = (name: string) => lessonFaq(name, 'a', myth('b.'))[0].q;
  assert.equal(question('The measurement problem'), 'What does the measurement problem lesson teach?');
  assert.equal(question('A short history'), 'What does the short history lesson teach?');
  assert.equal(question('An example'), 'What does the example lesson teach?');
  assert.equal(question('Theory of angles'), 'What does the Theory of angles lesson teach?');
});

test('the claim is kept as written, with its own capital and ending', () => {
  for (const c of ['A conscious observer helps.', 'Is it fast?', 'It is fast!', 'no ending']) assert.equal(lessonFaq('X', 'a', myth(c))[1].q, `Is this true? ${c}`);
});

test('empty text is rejected', () => {
  assert.throws(() => lessonFaq('', 'a', myth('b.')));
  assert.throws(() => lessonFaq('X', ' ', myth('b.')));
  assert.throws(() => lessonFaq('X', 'a', { claim: 'b.', truth: '' }));
});

test('given the FAQ list, when a reader goes through it, then it has named groups, at least 25 questions and none twice', () => {
  assert.deepEqual(faqGroups.map((g) => g.name), ['Starting out', 'How quantum computers work', 'Myths and news', 'This site']);
  assert.ok(siteFaq.length >= 25, `${siteFaq.length} questions`);
  assert.deepEqual(siteFaq, faqGroups.flatMap((g) => g.items));
  assert.equal(new Set(siteFaq.map((i) => i.q.toLowerCase())).size, siteFaq.length);
  for (const i of siteFaq) assert.ok(i.q.endsWith('?') && !(i.q + i.a).includes(String.fromCharCode(0x2014)), i.q);
});

test('given a question outside "This site", when its answer is read, then it has 2 to 4 sentences', () => {
  for (const i of faqGroups.slice(0, -1).flatMap((g) => g.items)) {
    const n = i.a.split(/(?<=[.?!])\s+/).length;
    assert.ok(n >= 2 && n <= 4, `${i.q} ${n} sentences`);
  }
});

// A link whose text is not in its answer is dropped by the page without a word, so it fails here.
test('given a link, when the page is built, then its text stands in the answer and a lesson link names a lesson that is here', () => {
  for (const { q, a, link } of siteFaq) {
    if (!link) continue;
    assert.ok(a.includes(link.text), `${q}: "${link.text}" is not in the answer`);
    if (link.href.startsWith('https://')) continue;
    const id = link.href.match(/^\/learn\/([\w-]+)\/$/)?.[1];
    assert.ok(id && existsSync(`src/content/stops/${id}.mdx`), `${q}: ${link.href}`);
  }
});
