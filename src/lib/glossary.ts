// The Glossary page's term list. Pure functions: no file reads, so the page script can import `fold` too.
import type { Stop } from './curriculum.ts';

export type Entry = { name: string; stop?: Stop };

/** Lowercase with accents removed, for search: "Schrödinger" is found by "schrod". */
export const fold = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

/** One key per term: the same words give the same key, singular or plural ("Density matrices" and "density matrix"). */
export const termKey = (name: string) => fold(name).replace(/matrices$/, 'matrix').replace(/s$/, '');

/** The extra words that name something not already listed, in their order. A stop's own title wins. */
export function extrasToShow(stopNames: string[], extras: string[]): string[] {
  const seen = new Set(stopNames.map(termKey));
  return extras.filter((w) => {
    const key = termKey(w);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// A stop title counts as a word unless it is industry or software, or reads like a sentence.
const isWord = (s: Stop, notWords: string[]) => !notWords.includes(s.id) && !['industry', 'software'].includes(s.region) && !/[:?]| 101|^(How|Why|What|Where|Who) /.test(s.name);

/** Every glossary term, A to Z: the stop titles that are words, plus the extra words that no stop already covers. */
export function glossaryEntries(stops: Iterable<Stop>, extraWords: string[], notWords: string[]): Entry[] {
  const words = [...stops].filter((s) => isWord(s, notWords));
  return [
    ...words.map((s) => ({ name: s.name, stop: s })),
    ...extrasToShow(words.map((s) => s.name), extraWords).map((w) => ({ name: w[0].toUpperCase() + w.slice(1) })),
  ].sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}
