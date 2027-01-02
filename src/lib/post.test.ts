import assert from 'node:assert/strict';
import test from 'node:test';
import { halves, lessonIds, minutes } from './post.ts';

test('Given a text, then its minutes count words only, and never fall under one', () => {
  assert.equal(minutes('word '.repeat(1000)), 5);
  assert.equal(minutes('| - | = | '.repeat(1000)), 1);
  assert.equal(minutes('[two words](/a/very-long-address) '.repeat(200)), 2);
});

test('Given links in a text, then each lesson is named once, in order, and other links are left out', () => {
  assert.deepEqual(lessonIds('[b](/learn/b/) [a](/learn/a/#x) [b](/learn/b/) [p](/blog/learn/) [o](https://x.org/learn/c/)'), ['b', 'a']);
  assert.deepEqual(lessonIds('none'), []);
});

test('Given a post, then it is cut before the section nearest to its middle, and nothing is lost', () => {
  const part = (n: number) => `<h2 id="s${n}">S</h2><p>${'x'.repeat(100)}</p>`, html = '<p>start</p>' + [1, 2, 3, 4].map(part).join('');
  const [first, second] = halves(html);
  assert.equal(first + second, html);
  assert.ok(second.startsWith('<h2 id="s3">'));
  assert.deepEqual(halves('<p>no sections</p>'), ['<p>no sections</p>', '']);
});
