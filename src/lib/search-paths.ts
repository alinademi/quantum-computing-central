// Paths and topic dots in the site search. Pure functions on top of search.ts.
// Their own file: a path is no part of a lesson.
import { kindLabel, search, terms, type Doc, type Index, type Kind } from './search.ts';

export const label = { ...kindLabel, path: 'Path' };
// topic: the region that colors a lesson's or a path's dot. color: a path whose dot is not its topic's color.
export type TopicDoc = Doc & { topic?: string };
export type PathDoc = { url: string; title: string; topic: string; color?: string };
export type SiteIndex = Index & { pages: Omit<TopicDoc, 'text'>[]; paths: PathDoc[] };
export type Hit = { url: string; title: string; kind: Kind | 'path'; topic?: string; color?: string };

/** search.ts's order, with each path found by its name. A path never passes an exact match of a page. */
export function searchAll({ pages, words, paths }: SiteIndex, query: string): Hit[] {
  // Paths go last, so the page numbers in `words` still point at their pages.
  const all = [...pages, ...paths.map((p) => ({ ...p, kind: 'page' as const }))];
  // Words without a page of their own share their letter's address, so the address alone does not name a page.
  const key = (p: { url: string; title: string }) => `${p.url} ${p.title}`;
  const at = new Map<string, (typeof all)[number]>(all.map((p) => [key(p), p]));
  const isPath = new Set(paths.map((p) => p.url));
  const whole = terms(query.slice(0, 200)).join(' ');
  // Exact matches first, pages before paths; the rest keep their order.
  const rank = (hit: { url: string; title: string }) => {
    const p: { url: string; title: string; id?: string } = at.get(key(hit))!;
    return [p.title, p.id ?? ''].some((name) => terms(name).join(' ') === whole) ? Number(isPath.has(p.url)) : 2;
  };
  return search({ pages: all, words }, query)
    .sort((a, b) => rank(a) - rank(b))
    .map((hit) => {
      const { topic, color }: { topic?: string; color?: string } = at.get(key(hit))!;
      return { ...hit, kind: isPath.has(hit.url) ? 'path' : hit.kind, topic, color };
    });
}
