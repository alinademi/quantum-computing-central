// Site search (#379). Pure functions, no file reads: src/pages/search-index.json.ts builds the index, the search page script reads it.
import { fold } from './glossary.ts';

export type Kind = 'lesson' | 'planned' | 'word' | 'blog' | 'page';
export const kindLabel: Record<Kind, string> = { lesson: 'Lesson', planned: 'Planned', word: 'Glossary', blog: 'Blog', page: 'Page' };

export type Doc = { url: string; title: string; kind: Kind; id?: string; text?: string };
/** words: word to the pages whose text has it, as gaps between page numbers ([3, 1, 1] is pages 3, 4, 5), which compresses well. */
export type Index = { pages: Omit<Doc, 'text'>[]; words: Record<string, number[]> };
export type Result = { url: string; title: string; kind: Kind };

/** The words of a text, ready to compare: no case, no accents, T₁ as T1, "Shor's" as "Shor". */
export const terms = (s: string) =>
  fold(s.normalize('NFKD')).replace(/ø/g, 'o').replace(/['’]s(?![\p{L}\p{N}])/gu, '').replace(/['’]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean);

// A component tag, its attributes included: they may hold ">" inside quotes or braces.
const TAG = /<\/?[A-Z]\w*(?:\s+(?:\{[^{}]*\}|\w+(?:=(?:"[^"]*"|\{(?:[^{}]|\{[^{}]*\})*\}))?))*\s*\/?>/g;
// What a reader sees of a tag: a lab's title, intro and "not shown" line, and the quoted steps of Try this.
const SEEN = /\b(?:title|intro|notShown)="([^"]*)"|'((?:[^'\\\n]|\\.)*)'/g;

/** The reading text of a lesson's or post's MDX source, without imports, formulas, addresses and component code. */
export const plainText = (mdx: string) =>
  mdx
    .replace(/^(?:import|export) .*$/gm, ' ')
    .replace(/\$\$[\s\S]*?\$\$|\$[^$\n]*\$/g, ' ')
    .replace(TAG, (tag) => [...tag.matchAll(SEEN)].map((m) => m[1] ?? m[2]).join(' '))
    .replace(/\]\((?:[^()\n]|\([^()\n]*\))*\)/g, '] ')
    .replace(/https?:\/\/\S+/g, ' ');

export function buildIndex(docs: Doc[]): Index {
  const found = new Map<string, number[]>();
  docs.forEach((d, i) => {
    for (const w of new Set(terms(d.text ?? ''))) found.set(w, [...(found.get(w) ?? []), i]);
  });
  return {
    pages: docs.map(({ text, ...page }) => page),
    // fromEntries, so a word like "constructor" or "__proto__" is a plain key.
    words: Object.fromEntries([...found].map(([w, at]) => [w, at.map((n, k) => n - (at[k - 1] ?? 0))])),
  };
}

// A word typed in part finds longer words. One letter alone matches only itself, or it would find everything.
const starts = (word: string, typed: string) => typed.length > 1 && word.startsWith(typed);

/**
 * The pages that have every word of the query, best first: the exact title or id, then all words in the title or id,
 * then words found in the text. A planned lesson has no text, so only its title and id find it.
 */
export function search(index: Index, query: string): Result[] {
  // Cut long input: nobody types this much, and each word is looked up in the whole list.
  const typed = [...new Set(terms(query.slice(0, 200)))].slice(0, 10);
  if (!typed.length) return [];
  const whole = terms(query.slice(0, 200)).join(' ');
  const words = Object.entries(index.words);
  const inText = typed.map((t) => {
    const exact = new Set<number>(), part = new Set<number>();
    for (const [w, gaps] of words) {
      if (w !== t && !starts(w, t)) continue;
      let at = 0;
      for (const gap of gaps) (w === t ? exact : part).add((at += gap));
    }
    return { exact, part };
  });

  const hits: { page: Index['pages'][number]; tier: number; inTitle: number; i: number }[] = [];
  index.pages.forEach((page, i) => {
    const title = terms(page.title), id = terms(page.id ?? ''), name = [...title, ...id];
    let inTitle = 0, partTitle = false, partText = false;
    for (const [k, t] of typed.entries()) {
      if (name.includes(t)) inTitle++;
      else if (name.some((w) => starts(w, t))) { inTitle++; partTitle = true; }
      else if (inText[k].exact.has(i)) continue;
      else if (inText[k].part.has(i)) partText = true;
      else return;
    }
    const tier = whole === title.join(' ') || whole === id.join(' ') ? 0 : inTitle === typed.length ? (partTitle ? 2 : 1) : partTitle || partText ? 4 : 3;
    hits.push({ page, tier, inTitle, i });
  });

  // Ties: more words in the title, then built before planned, then the shorter title for title matches, then index order.
  const planned = (h: (typeof hits)[number]) => Number(h.page.kind === 'planned');
  const size = (h: (typeof hits)[number]) => (h.tier < 3 ? h.page.title.length : 0);
  return hits
    .sort((a, b) => a.tier - b.tier || b.inTitle - a.inTitle || planned(a) - planned(b) || size(a) - size(b) || a.i - b.i)
    .map(({ page }) => ({ url: page.url, title: page.title, kind: page.kind }));
}
