// "Try to slip a fake past the check": all 121 secret keys (a, b) below 11, and which of them still fit. No DOM.
// The tag of a one-number message m is the remainder of a·m + b after dividing by 11, as in the lesson.
export const P = 11;
export type Key = readonly [a: number, b: number];
/** The message Alice tags, and the second one she tags when she uses the key again. */
export const SAID = [4, 7] as const;
/** The first key. Not the lesson's (3, 5): the reader tries a new case. */
export const START: Key = [8, 2];

export const tag = ([a, b]: Key, m: number): number => (a * m + b) % P;
export const keys: readonly Key[] = Array.from({ length: P * P }, (_, i) => [i % P, Math.floor(i / P)] as const);
/** The keys that fit the tags Eve saw. */
export const fitting = (key: Key, twice: boolean): Key[] => keys.filter((k) => SAID.slice(0, twice ? 2 : 1).every((m) => tag(k, m) === tag(key, m)));
/** The keys that let a fake through. */
export const passing = (m: number, t: number): Key[] => keys.filter((k) => tag(k, m) === t);
export const both = (key: Key, twice: boolean, m: number, t: number): Key[] => fitting(key, twice).filter((k) => tag(k, m) === t);
export const newKey = (random: () => number): Key => [Math.floor(random() * P), Math.floor(random() * P)];

const name = ([a, b]: Key) => `a = ${a}, b = ${b}`;
export const first = (): string => `Alice sent message ${SAID[0]} with tag ${tag(START, SAID[0])}. The dots are the ${P} secret keys that still fit. You are Eve: choose a message and a tag, and send your fake.`;
export function before(key: Key, twice: boolean, m: number, t: number): string {
  if (SAID.slice(0, twice ? 2 : 1).includes(m as 4)) return `Message ${m} is Alice's own. Choose another message for your fake.`;
  const seen = `Alice: message ${SAID[0]}, tag ${tag(key, SAID[0])}`;
  if (!twice) return `${seen}. Your fake: message ${m}, tag ${t}. It passes with ${both(key, false, m, t).length} of the ${P} keys that fit.`;
  return `${seen}; message ${SAID[1]}, tag ${tag(key, SAID[1])}. Only one key fits. ${both(key, true, m, t).length ? 'Your fake passes with it: send it.' : 'Your fake fails with it: change your tag.'}`;
}
/** After sending. `sent` counts the fakes sent against one tag. */
export function after(key: Key, twice: boolean, m: number, t: number, sent: number): string {
  const passed = tag(key, m) === t;
  if (twice) return passed ? `It passed. Two tags with one key left only ${name(key)}, so you can tag any message. A tag key must be used once.`
    : `Caught. But only one key fits both tags: ${name(key)}. Which tag passes with it?`;
  return `${passed ? 'It passed, by luck' : 'Caught'}. The key was ${name(key)}. ${sent > 1 ? `Whatever fake you choose, 1 key in ${P} lets it pass.` : 'Alice takes a new key: try another fake.'}`;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [first(), before([10, 10], false, 10, 10), before([3, 5], true, 10, 0), before([3, 5], true, 10, 2), after([10, 10], true, 10, 0, 1), after([10, 10], true, 10, 1, 1), after([10, 10], false, 10, 0, 1), after([10, 10], false, 10, 0, 2)];
