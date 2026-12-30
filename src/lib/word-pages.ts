// The word pages: src/content/words/*.md, checked. Every page that lists or links them asks this module, so bad data stops the build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import { stops, extraWords, notWords, isOpen } from './curriculum.ts';
import { glossaryEntries } from './glossary.ts';
import { checkWords, pageFor, sourceRows, type WordFile } from './words.ts';

export const sources = sourceRows(readFileSync(join(process.cwd(), 'docs/references.md'), 'utf8'));
export const entries = glossaryEntries(stops.values(), extraWords, notWords);

export const loadWords = async () =>
  checkWords(await getCollection('words'), { isLesson: (id) => stops.has(id), sources, terms: entries.map((e) => e.name) });

/** The terms the Glossary shows: a lesson title when the lesson is out, another word when it has a page. */
export const listed = (words: WordFile[]) => {
  const pageOf = pageFor(words);
  return entries.filter((e) => (e.stop ? isOpen(e.stop.id) : pageOf(e)));
};
