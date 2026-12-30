// The Mindmap page's tree: the course, then its regions, then their stops. Read from curriculum.ts at build time.
// It has the shape markmap-view reads. Each content is HTML, so names are escaped.
import type { IPureNode } from 'markmap-common';
import { regions, stops, isOpen } from './curriculum.ts';

// The test reads the curriculum through here, not from curriculum.ts itself.
export { regions, stops, isOpen };

export const courseName = 'Quantum Computing Central';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The markmap tree. Each region and its stops carry the region's colour (a CSS variable of tokens.css) in payload.color. */
export function mindmapTree(): IPureNode {
  const all = [...stops.values()];
  return {
    content: esc(courseName),
    children: regions.map((r) => {
      const color = `var(--r-${r.id})`;
      return {
        content: esc(r.name),
        payload: { color },
        // A built stop links to its lesson. A planned one is a disabled link: it has no page yet.
        children: all.filter((s) => s.region === r.id).map((s) => ({
          content: isOpen(s.id) ? `<a href="/learn/${s.id}/">${esc(s.name)}</a>` : `<span role="link" aria-disabled="true">${esc(s.name)}</span>`,
          children: [],
          payload: { color },
        })),
      };
    }),
  };
}
