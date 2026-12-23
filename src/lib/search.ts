// Site search (#379). Pure functions, no file reads: src/pages/search-index.json.ts builds the index, the search page script reads it.
import { fold } from './glossary.ts';

export type Kind = 'lesson' | 'planned' | 'word' | 'blog' | 'page';
export const kindLabel: Record<Kind, string> = { lesson: 'Lesson', planned: 'Planned', word: 'Glossary', blog: 'Blog', page: 'Page' };

export type Doc = { url: string; title: string; kind: Kind; id?: string; text?: string };
/**
 * words: word to the pages whose text has it, as gaps between page numbers counted from -1 ([4, 1, 1] is pages 3, 4, 5),
 * which compresses well. A gap with a minus marks a page that uses the word often (#613).
 */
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

// Often: of the pages with at least 4 uses of a word, the 5 with the most, a tie going to the earlier first use.
// Only these are marked: a mark on every repeated word makes the index too big for a phone.
// A word on one page only has nothing to order, so it has no mark.
const MARKED = 5, OFTEN = 4;
type Use = { page: number; count: number; first: number };

export function buildIndex(docs: Doc[]): Index {
  const found = new Map<string, Use[]>();
  docs.forEach((d, page) => {
    const uses = new Map<string, Use>();
    terms(d.text ?? '').forEach((w, at) => {
      const use = uses.get(w);
      if (use) use.count++;
      else uses.set(w, { page, count: 1, first: at });
    });
    for (const [w, use] of uses) found.set(w, [...(found.get(w) ?? []), use]);
  });
  const gaps = (uses: Use[]) => {
    const often = new Set(uses.filter((u) => uses.length > 1 && u.count >= OFTEN).sort((a, b) => b.count - a.count || a.first - b.first).slice(0, MARKED));
    return uses.map((u, k) => (often.has(u) ? -1 : 1) * (u.page - (uses[k - 1]?.page ?? -1)));
  };
  return {
    pages: docs.map(({ text, ...page }) => page),
    // fromEntries, so a word like "constructor" or "__proto__" is a plain key.
    words: Object.fromEntries([...found].map(([w, uses]) => [w, gaps(uses)])),
  };
}

// A word typed in part finds longer words. One letter alone matches only itself, or it would find everything.
const starts = (word: string, typed: string) => typed.length > 1 && word.startsWith(typed);

/**
 * The pages that have every word of the query, best first: the exact title or id, then all words in the title or id,
 * then words found in the text. Among those, a page that uses more of the words often comes first, then the map order.
 * A planned lesson has no text, so only its title and id find it.
 */
export function search(index: Index, query: string): Result[] {
  // Cut long input: nobody types this much, and each word is looked up in the whole list.
  const typed = [...new Set(terms(query.slice(0, 200)))].slice(0, 10);
  if (!typed.length) return [];
  const whole = terms(query.slice(0, 200)).join(' ');
  const words = Object.entries(index.words);
  const inText = typed.map((t) => {
    const exact = new Set<number>(), part = new Set<number>(), often = new Set<number>();
    for (const [w, gaps] of words) {
      if (w !== t && !starts(w, t)) continue;
      let at = -1;
      for (const gap of gaps) {
        (w === t ? exact : part).add((at += Math.abs(gap)));
        if (gap < 0) often.add(at);
      }
    }
    return { exact, part, often };
  });

  const hits: { page: Index['pages'][number]; tier: number; inTitle: number; often: number; i: number }[] = [];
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
    // Title matches (tiers 0 to 2) keep their own order.
    const often = tier < 3 ? 0 : inText.filter((w) => w.often.has(i)).length;
    hits.push({ page, tier, inTitle, often, i });
  });

  // Ties: more words in the title, then built before planned, then the shorter title for title matches or
  // more words used often for the rest, then index order.
  const planned = (h: (typeof hits)[number]) => Number(h.page.kind === 'planned');
  const size = (h: (typeof hits)[number]) => (h.tier < 3 ? h.page.title.length : 0);
  return hits
    .sort((a, b) => a.tier - b.tier || b.inTitle - a.inTitle || planned(a) - planned(b) || size(a) - size(b) || b.often - a.often || a.i - b.i)
    .map(({ page }) => ({ url: page.url, title: page.title, kind: page.kind }));
}
