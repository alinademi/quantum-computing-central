// The names a search box offers to try. Each comes with its lesson, and is offered only when that lesson is out.
import { isOpen } from './curriculum.ts';
export const tryNames = (names: [name: string, lesson: string][]) => names.filter(([, lesson]) => isOpen(lesson)).map(([name]) => name);
export const tryHint = (names: [name: string, lesson: string][]) => {
  const offered = tryNames(names);
  return offered.length ? `Try: ${offered.join(', ')}` : 'Type a word';
};
