import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import type { IPureNode } from 'markmap-common';
import { courseName, mindmapTree, regions, stops, isOpen } from './mindmap.ts';

const tree = mindmapTree();
const all = [...stops.values()];
// The text of a node: its HTML without tags, with the entities put back.
const named: Record<string, string> = { quot: '"', apos: "'", lt: '<', gt: '>', amp: '&' };
const text = (n: IPureNode) => n.content.replace(/<[^>]*>/g, '').replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, hex, dec, name) => hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : named[name] ?? m);

// Given the curriculum
// When the Mindmap tree is built
// Then the root is the course and its children are the regions, in curriculum order.
test('root is the course, then one node per region, in order', () => {
  assert.equal(text(tree), courseName);
  assert.deepEqual(tree.children.map(text), regions.map((r) => r.name));
});

// Then each region holds exactly its own stops, in curriculum order, with their names unchanged
// (names with brackets, #, + or quotes must stay as written).
test('each region lists its stops by name, in order', () => {
  regions.forEach((r, i) => {
    const own = all.filter((s) => s.region === r.id);
    assert.deepEqual(tree.children[i].children.map(text), own.map((s) => s.name), r.name);
    for (const leaf of tree.children[i].children) assert.equal(leaf.children.length, 0, 'a stop has no children');
  });
  assert.equal(tree.children.reduce((n, r) => n + r.children.length, 0), stops.size);
});

// Given a name with HTML's own characters, then it is shown as written and never becomes markup.
test('<, > and & in a name are escaped', () => {
  const stop = all.find((s) => isOpen(s.id))!, name = stop.name;
  stop.name = '<b> & "x" &amp;';
  try {
    const region = regions.findIndex((r) => r.id === stop.region);
    const leaf = mindmapTree().children[region].children[all.filter((s) => s.region === stop.region).indexOf(stop)];
    assert.equal(leaf.content, `<a href="/learn/${stop.id}/">&lt;b&gt; &amp; &quot;x&quot; &amp;amp;</a>`);
  } finally {
    stop.name = name;
  }
});

// Then a built stop links to its lesson and a planned stop is plain text with no link.
test('built stops link to /learn/<id>/, planned stops have no link', () => {
  let built = 0;
  regions.forEach((r, i) => all.filter((s) => s.region === r.id).forEach((s, j) => {
    const html = tree.children[i].children[j].content;
    if (isOpen(s.id)) { built++; assert.match(html, new RegExp(`^<a href="/learn/${s.id}/">.*</a>$`), s.id); }
    else assert.doesNotMatch(html, /<a[\s>]/, s.id);
  }));
  assert(built > 0, 'the curriculum has built stops');
});

// Given a lesson that is not out, then its name is a disabled link: no address, and a screen reader says so.
test('a planned stop is a disabled link with its name escaped', () => {
  const stop = all[0], { id, name } = stop;
  stop.id = 'not-out-yet';
  stop.name = 'A <b>';
  try {
    const region = regions.findIndex((r) => r.id === stop.region);
    assert.equal(mindmapTree().children[region].children[0].content, '<span role="link" aria-disabled="true">A &lt;b&gt;</span>');
  } finally {
    Object.assign(stop, { id, name });
  }
});

// Then each line says whether there is a lesson to open: teal, or dim for a name that is not out. Both are CSS variables that tokens.css defines.
test('every node carries the colour of its line', () => {
  const tokens = readFileSync('src/styles/tokens.css', 'utf8');
  const colors = () => { const t = mindmapTree(); return [t, ...t.children.flatMap((r) => [r, ...r.children])].map((n) => String(n.payload?.color)); };
  for (const color of new Set(colors())) assert(tokens.includes(`${color.slice(4, -1)}:`), `tokens.css defines ${color}`);
  assert.equal(tree.payload?.color, 'var(--trail)');
  // One topic with no lesson out: its name and its lines are dim, and the other topics stay as they are.
  const region = regions[1], own = all.filter((s) => s.region === region.id), ids = own.map((s) => s.id);
  own.forEach((s, i) => { s.id = `not-out-yet-${i}`; });
  try {
    const [gone, other] = [mindmapTree().children[1], mindmapTree().children[0]];
    assert.equal(gone.content, `<span class="soon">${region.name}</span>`);
    assert.deepEqual([...new Set([gone, ...gone.children].map((n) => n.payload?.color))], ['var(--off)']);
    assert.deepEqual([other.content, other.payload?.color], [regions[0].name, 'var(--quantum)']);
    own[0].id = ids[0];
    const some = mindmapTree().children[1];
    assert.deepEqual([some.content, some.payload?.color, some.children[0].payload?.color, some.children[1].payload?.color], [region.name, 'var(--quantum)', 'var(--quantum)', 'var(--off)']);
  } finally { own.forEach((s, i) => { s.id = ids[i]; }); }
});
