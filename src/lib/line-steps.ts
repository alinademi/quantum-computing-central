// Where a stop sits on each line, and what comes next (#578). Reads the Lines table through curriculum.ts.
import { lines } from './curriculum.ts';

export type LineStep = { lineIndex: number; name: string; step: number; total: number; next: string | null };

/** One entry per line the stop is on, in curriculum order: its place (1-based), the line's length and the next stop id (null at the end). */
export const lineSteps = (id: string): LineStep[] =>
  lines.flatMap((l, lineIndex) => {
    const k = l.stops.indexOf(id);
    return k < 0 ? [] : [{ lineIndex, name: l.name, step: k + 1, total: l.stops.length, next: l.stops[k + 1] ?? null }];
  });

/** The beginner path (#590) is the First steps line. A stop's place on it and the first stop of the path, or null for a stop not on it. */
export const beginnerStep = (id: string) => {
  const s = lineSteps(id).find((x) => x.name === 'First steps');
  return s ? { step: s.step, total: s.total, start: lines[s.lineIndex].stops[0], next: s.next } : null;
};

/**
 * What the end of a lesson shows: one main button on the first line that goes on,
 * smaller links for the other lines that go on, and a note for each line the stop ends.
 */
export function nextBlock(id: string) {
  const all = lineSteps(id), goesOn = all.filter((s) => s.next);
  return { main: goesOn[0] ?? null, also: goesOn.slice(1), done: all.filter((s) => !s.next) };
}
