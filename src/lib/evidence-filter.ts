// The /evidence/ search and filters. Pure, so the page script can import it without the records.
import { fold } from './glossary.ts';

export type Filter = { q: string; status: string; kind: string };

/** Every typed word must be in the item's folded text; an empty status or kind means any. */
export const matches = (item: { q: string; status: string; kind: string }, f: Filter) =>
  (!f.status || item.status === f.status) && (!f.kind || item.kind === f.kind) && fold(f.q).split(/\s+/).every((w) => item.q.includes(w));
