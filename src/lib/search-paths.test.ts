import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildIndex } from './search.ts';
import { searchAll, type PathDoc, type TopicDoc } from './search-paths.ts';

// No lesson ids here: these checks are about paths, not about one lesson's science.
const path = (title: string, color?: string): PathDoc => ({ url: `/map/?line=${title}`, title, topic: 'some-topic', color });
const found = (q: string, docs: TopicDoc[], paths: PathDoc[]) => searchAll({ ...buildIndex(docs), paths }, q).map((r) => `${r.kind} ${r.title}`);

test('Given a path, then only its name finds it', () => {
  assert.deepEqual(found('road to shor', [], [path('Road to Shor')]), ['path Road to Shor']);
  assert.deepEqual(found('factoring numbers', [], [path('Road to Shor')]), []);
});

test('Given a path and a lesson of the same name, then the lesson comes first, built or planned', () => {
  const lesson: TopicDoc = { url: '/learn/x/', title: 'Query complexity', kind: 'lesson' };
  const planned: TopicDoc = { url: '/map/#x', title: 'Query complexity', kind: 'planned' };
  for (const l of [lesson, planned]) assert.deepEqual(found('query complexity', [l], [path('Query complexity')]), [`${l.kind} Query complexity`, 'path Query complexity']);
});

test('Given a page found by its exact id, then a path with that title does not pass it', () => {
  const lesson: TopicDoc = { url: '/learn/x/', title: 'Heat and light', kind: 'lesson', id: 'heat' };
  assert.deepEqual(found('heat', [lesson], [path('Heat')]), ['lesson Heat and light', 'path Heat']);
});

test('Given words of a page text, then a path found by name keeps the page order of the word list', () => {
  const lesson: TopicDoc = { url: '/learn/x/', title: 'Other', kind: 'lesson', text: 'a road' };
  assert.deepEqual(found('road', [lesson], [path('Road to Shor')]), ['path Road to Shor', 'lesson Other']);
});

test('Given a topic and a color, then each result carries its own', () => {
  const docs: TopicDoc[] = [{ url: '/learn/x/', title: 'First light', kind: 'lesson', topic: 'light' }, { url: '/words/#letter-F', title: 'First', kind: 'word' }, { url: '/words/#letter-F', title: 'Firstly', kind: 'word' }];
  assert.deepEqual(searchAll({ ...buildIndex(docs), paths: [path('First steps', 'var(--trail)')] }, 'first').map((r) => [r.title, r.topic, r.color]), [
    ['First', undefined, undefined], ['First light', 'light', undefined], ['First steps', 'some-topic', 'var(--trail)'], ['Firstly', undefined, undefined],
  ]);
});
