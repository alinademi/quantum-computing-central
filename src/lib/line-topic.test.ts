import test from 'node:test';
import assert from 'node:assert/strict';
import { lineTopic, NAMED_TOPICS } from './line-topic.ts';
import { lines, regions, stop } from './curriculum.ts';

// A path's topic colors its line. Most of its lessons decide; four paths are named by hand.
const topicCounts = (ids: string[]) => ids.reduce((n, id) => n.set(stop(id).region, (n.get(stop(id).region) ?? 0) + 1), new Map<string, number>());
const topicOf = (name: string) => lineTopic(lines.find((l) => l.name === name)!);

test('Given every path, when I ask for its topic, then it is a region of the curriculum', () => {
  const ids = regions.map((r) => r.id);
  for (const l of lines) assert(ids.includes(lineTopic(l)), `${l.name}: ${lineTopic(l)}`);
});

test('Given the four named paths, then each is a real path with that topic', () => {
  assert.deepEqual(Object.entries(NAMED_TOPICS), [['Noise and channels', 'information'], ['Beyond Bell', 'information'], ['Grading a machine', 'hardware'], ['Road to advantage', 'industry']]);
  for (const [name, topic] of Object.entries(NAMED_TOPICS)) assert.equal(topicOf(name), topic);
});

test('Given any other path, then one topic has the most of its lessons, and that is its topic', () => {
  for (const l of lines.filter((x) => !(x.name in NAMED_TOPICS))) {
    const [first, second] = [...topicCounts(l.stops)].sort((a, b) => b[1] - a[1]);
    assert(!second || first[1] > second[1], `${l.name}: tie for most`);
    assert.equal(lineTopic(l), first[0], l.name);
  }
});

test('Given Stabilizer codes, Search and Math warm-up, then they are qec, algorithms and math', () => {
  assert.deepEqual(['Stabilizer codes', 'Search', 'Math warm-up'].map(topicOf), ['qec', 'algorithms', 'math']);
});
