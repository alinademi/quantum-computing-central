// The word pages (#349): src/content/words/*.md, checked. Every page that lists or links them asks this module, so bad data stops the build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import { stops, extraWords, notWords, isOpen } from './curriculum.ts';
import { glossaryEntries } from './glossary.ts';
import { checkWords, sourceRows } from './words.ts';

export const sources = sourceRows(readFileSync(join(process.cwd(), 'docs/references.md'), 'utf8'));
export const entries = glossaryEntries(stops.values(), extraWords, notWords);

export const loadWords = async () =>
  checkWords(await getCollection('words'), { isLesson: (id) => stops.has(id) && isOpen(id), sources, terms: entries.map((e) => e.name) });
