import assert from 'node:assert/strict';
import test from 'node:test';
import { deadLessons, plainLinks } from './plain-links.ts';

const notOut = { page: (id: string) => id !== 'out', place: (id: string) => id === 'later' };
const run = (html: string) => plainLinks(html, notOut);

test('Given a link to a lesson that is out, then it stays as it is', () => {
  const html = '<p><a class="x" href="/learn/out/">Out</a> and <a href="/learn/out/#part">a part</a></p>';
  assert.equal(run(html), html);
});

test('Given a link to a lesson that is not out, then only its text stays', () => {
  assert.equal(run('<a class="btn" data-start href="/learn/later/#a">The <em>later</em> one</a>.'), '<span>The <em>later</em> one</span>.');
  assert.equal(run('<a href="/map/#later">Later</a>'), '<span>Later</span>');
});

test('Given a reader is sent to a lesson that is not out, then the text says it is coming', () => {
  const later = '<a href="/learn/later/">The later one</a>';
  const soon = '<span>The later one (coming soon)</span>';
  assert.equal(run(`<p>See ${later}.</p>`), `<p>See ${soon}.</p>`);
  assert.equal(run(`the Lesson\n${later} shows`), `the Lesson\n${soon} shows`);
  assert.equal(run(`(see ${later}).`), '(see <span>The later one, coming soon</span>).');
  assert.equal(run('always exist (<a href="/learn/later/#p">Proof</a>).'), 'always exist (<span>Proof, coming soon</span>).');
  assert.equal(run('see <a href="/map/#later">Later</a>'), 'see <span>Later (coming soon)</span>');
});

test('Given a lesson that is only named, or one that is out, then nothing is added', () => {
  for (const before of ['a ', '(', 'foresee ', 'the lessons ', '<em>see</em> '])
    assert.equal(run(`${before}<a href="/learn/later/">term</a>)`), `${before}<span>term</span>)`);
  const out = 'See <a href="/learn/out/">proof</a>).';
  assert.equal(run(out), out);
});

test('Given two links side by side, then each is judged alone', () => {
  assert.equal(run('<a href="/learn/later/">A</a>, <a href="/learn/out/">B</a>'), '<span>A</span>, <a href="/learn/out/">B</a>');
});

test('Given other links, then they stay', () => {
  const html = '<a href="/map/">All</a> <a href="/map/#no-path">None</a> <a href="/map/?line=x">Path</a> <a href="https://example.org/learn/later/">Away</a> <abbr>a</abbr>';
  assert.equal(run(html), html);
});

test('Given a built file, then lesson addresses with no page are named once', () => {
  const text = '<a href="/learn/out/">a</a> {"url":"/learn/gone/"} <loc>https://x.org/learn/gone/</loc>';
  assert.deepEqual(deadLessons(text, (id) => id === 'out'), ['gone']);
  assert.deepEqual(deadLessons('<a href="/learn/out/">a</a>', (id) => id === 'out'), []);
});
