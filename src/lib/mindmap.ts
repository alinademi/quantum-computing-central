// The Mindmap page's tree: the course, then its regions, then their stops. Read from curriculum.ts at build time.
// markmap-lib reads Markdown, so the tree is written as Markdown first. Names are escaped, so "[[n,k,d]]" and "Q#" stay as written.
import { Transformer } from 'markmap-lib';
import type { IPureNode } from 'markmap-common';
import { regions, stops, isOpen } from './curriculum.ts';

// The test reads the curriculum through here: a test that imports curriculum.ts itself is added to every stop's audit-evidence fingerprint (scripts/check_audit_evidence.py).
export { regions, stops, isOpen };

export const courseName = 'Quantum Computing Central';

// A backslash before any ASCII punctuation makes it plain text in Markdown.
const plain = (s: string) => s.replace(/[!-/:-@[-`{-~]/g, '\\$&');

export function mindmapMarkdown(): string {
  const all = [...stops.values()];
  return [
    `# ${plain(courseName)}`,
    ...regions.flatMap((r) => [
      `## ${plain(r.name)}`,
      // A built stop links to its lesson. A planned one is plain text: it has no page yet.
      ...all.filter((s) => s.region === r.id).map((s) => (isOpen(s.id) ? `- [${plain(s.name)}](/learn/${s.id}/)` : `- ${plain(s.name)}`)),
    ]),
  ].join('\n');
}

const paint = (node: IPureNode, color: string) => {
  node.payload = { ...node.payload, color };
  node.children.forEach((c) => paint(c, color));
};

/** The markmap tree. Each region and its stops carry the region's colour (a CSS variable of tokens.css) in payload.color. */
export function mindmapTree(): IPureNode {
  const { root } = new Transformer([]).transform(mindmapMarkdown());
  root.children.forEach((region, i) => paint(region, `var(--r-${regions[i].id})`));
  return root;
}
