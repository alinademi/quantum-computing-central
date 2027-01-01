// The Mindmap page's tree: the course, then its regions, then their stops. Read from curriculum.ts at build time.
// It has the shape markmap-view reads. Each content is HTML, so names are escaped.
import type { IPureNode } from 'markmap-common';
import { regions, stops, isOpen } from './curriculum.ts';

// The test reads the curriculum through here, not from curriculum.ts itself.
export { regions, stops, isOpen };

export const courseName = 'Quantum Computing Central';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The line of a name: teal when there is a lesson to open, dim when not yet. CSS variables of tokens.css, so they follow the theme. */
export const lineColor = (out: boolean) => out ? 'var(--quantum)' : 'var(--off)';

/** The markmap tree. Each node carries the colour of its line in payload.color. */
export function mindmapTree(): IPureNode {
  const all = [...stops.values()];
  return {
    content: esc(courseName),
    payload: { color: 'var(--trail)' },
    children: regions.map((r) => {
      const own = all.filter((s) => s.region === r.id), out = own.some((s) => isOpen(s.id));
      return {
        content: out ? esc(r.name) : `<span class="soon">${esc(r.name)}</span>`,
        payload: { color: lineColor(out) },
        // A built stop links to its lesson. A planned one is a disabled link: it has no page yet.
        children: own.map((s) => ({
          content: isOpen(s.id) ? `<a href="/learn/${s.id}/">${esc(s.name)}</a>` : `<span role="link" aria-disabled="true">${esc(s.name)}</span>`,
          children: [],
          payload: { color: lineColor(isOpen(s.id)) },
        })),
      };
    }),
  };
}
