// Word pages (#349): the checks and links. No file reads here: word-pages.ts loads the files.
import { termKey, type Entry } from './glossary.ts';
import { plainText, type Doc } from './search.ts';

export type Word = { slug: string; title: string; definition: string; lessons: string[]; sources: { key: string; part: string; link: string }[] };
export type WordFile = { id: string; data: Word; body?: string };
export type SourceRow = { authors: string; year: string; title: string };

export const wordUrl = (slug: string) => `/words/${slug}/`;

/** The key, authors, year and title of each row in the Sources table of docs/references.md. */
export function sourceRows(md: string) {
  const table = md.split('\n## Sources\n')[1].split('\n## ')[0];
  const rows = table.split('\n').filter((r) => r.startsWith('| ')).slice(1).map((r) => r.slice(2, -2).split(' | '));
  return new Map<string, SourceRow>(rows.map(([key, authors, year, title]) => [key, { authors, year, title }]));
}

const SECTIONS = ['Notation and assumptions', 'Example', 'Common mistake'].join();

type Known = { isLesson: (id: string) => boolean; sources: { has: (key: string) => boolean }; terms: string[] };

/** The word files in title order. Throws on anything a reader would see broken, so the build stops. */
export function checkWords<T extends WordFile>(words: T[], { isLesson, sources, terms }: Known): T[] {
  const slugs = new Set<string>(), pages = new Set<string>(), termKeys = new Set(terms.map(termKey));
  for (const { data: { slug, title, lessons, sources: cited }, body = '' } of words) {
    const fail = (why: string) => { throw new Error(`words: ${why}`); };
    if (slugs.has(slug)) fail(`duplicate slug ${slug}`);
    if (pages.has(termKey(title))) fail(`two pages for ${title}`);
    slugs.add(slug);
    pages.add(termKey(title));
    if (!termKeys.has(termKey(title))) fail(`${slug}: ${title} is not a glossary term`);
    for (const id of lessons) if (!isLesson(id)) fail(`${slug}: no lesson ${id}`);
    for (const { key, link } of cited) {
      if (!sources.has(key)) fail(`${slug}: no source ${key}`);
      if (!/^https:\/\/(?!(dx\.)?doi\.org\/)/.test(link)) fail(`${slug}: bad reader link ${link}`);
    }
    if ([...body.matchAll(/^## (.+?)\s*$/gm)].map((m) => m[1]).join() !== SECTIONS) fail(`${slug}: sections must be ${SECTIONS}`);
  }
  return [...words].sort((a, b) => a.data.title.localeCompare(b.data.title, 'en'));
}

/** The word page of a glossary entry. A lesson title has none: it keeps its lesson link. */
export function pageFor(words: WordFile[]) {
  const slugs = new Map(words.map((w) => [termKey(w.data.title), w.data.slug]));
  return (e: Entry) => {
    const slug = e.stop ? undefined : slugs.get(termKey(e.name));
    return slug ? wordUrl(slug) : undefined;
  };
}

/** Search documents for the terms that are not lesson titles: the word's page with its text, else its letter in the Glossary. */
export function wordDocs(entries: Entry[], words: WordFile[]): Doc[] {
  const at = pageFor(words);
  const byUrl = new Map(words.map((w) => [wordUrl(w.data.slug), w]));
  return entries.filter((e) => !e.stop).map((e) => {
    const url = at(e), w = url ? byUrl.get(url) : undefined;
    if (!w) return { url: `/words/#letter-${e.name[0].toUpperCase()}`, title: e.name, kind: 'word' };
    const text = `${w.data.definition} ${plainText((w.body ?? '').replace(/^## .*$/gm, ' '))}`;
    return { url: url!, title: e.name, kind: 'word', id: w.data.slug, text };
  });
}
