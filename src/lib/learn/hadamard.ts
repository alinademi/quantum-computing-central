// "Cancel the paths": start 0, H, then nothing, Z or a look, then H. No DOM. Each H splits a path into 0 and 1; its
// sign flips only when the path goes from 1 to 1. Z flips the sign of a path that stands at 1. Each path has size 1/2,
// and paths cancel only when they end the same way and no look told them apart.
export type Mid = 'none' | 'z' | 'look';
export const MIDS: Record<Mid, string> = { none: 'Nothing', z: 'Z', look: 'A look' };
export type Path = { via: 0 | 1; end: 0 | 1; sign: 1 | -1 };

export const paths = (mid: Mid): Path[] => ([0, 1] as const).flatMap((via) => ([0, 1] as const).map((end) => ({
  via, end, sign: ((via && end ? -1 : 1) * (mid === 'z' && via ? -1 : 1)) as 1 | -1,
})));

export type Pair = 'cancel' | 'same' | 'ends' | 'seen';
/** What two different paths do to each other. */
export function pair(mid: Mid, i: number, j: number): Pair {
  const all = paths(mid), a = all[i], b = all[j];
  if (a.end !== b.end) return 'ends';
  if (mid === 'look' && a.via !== b.via) return 'seen';
  return a.sign === b.sign ? 'same' : 'cancel';
}
/** The two paths that cancel, if any. */
export const cancels = (mid: Mid): number[] => {
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (pair(mid, i, j) === 'cancel') return [i, j];
  return [];
};
/** Chances of ending at 0 and at 1: square the sum of signs inside each group that a look cannot tell apart. */
export const chances = (mid: Mid): number[] => [0, 1].map((end) => {
  const here = paths(mid).filter((p) => p.end === end);
  const groups = mid === 'look' ? here.map((p) => [p]) : [here];
  return groups.reduce((t, g) => t + (g.reduce((s, p) => s + p.sign, 0) / 2) ** 2, 0);
});

export const sign = (s: 1 | -1): string => (s > 0 ? '+' : '−');

export const WORDS = {
  start: 'Four paths, each with a sign. Two that end the same way with opposite signs undo each other. Tap such a pair.',
  one: (p: Path) => `Picked the path that ends at ${p.end} with ${sign(p.sign)}. Now tap its partner.`,
  ends: 'These two end in different places, so they cannot undo each other. Pick two with the same end.',
  same: 'These two have the same sign: they add up. Find a pair with opposite signs.',
  seen: 'No luck: one path was seen at 0 and the other at 1. After a look they cannot cancel or add. 50% each.',
  none: 'The two paths to 1 had opposite signs, so they cancel: you always get 0. Can you make it always give 1?',
  z: 'Z flipped the signs of the paths through 1. Now the paths to 0 cancel: you always get 1.',
} as const;
/** The sentence once the pair is gone, or once a look has stopped it. */
export const done = (mid: Mid): string => (mid === 'look' ? WORDS.seen : WORDS[mid]);

/** Every report a reader can get, for the room the lab keeps. */
export const reports = (): string[] => [WORDS.start, WORDS.one({ via: 1, end: 1, sign: -1 }), WORDS.ends, WORDS.same, WORDS.seen, WORDS.none, WORDS.z];
