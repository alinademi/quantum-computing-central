// "Find the hidden wiring": four switches, one lamp; a secret string says which switches are wired. No DOM.
// Lamp = s·x mod 2 (is the number of wired switches among the ones set odd?). A string is a number from 0 to 15, first switch first.
export const SWITCHES = 4;
export const ALL: readonly number[] = Array.from({ length: 2 ** SWITCHES }, (_, s) => s);
export type Test = readonly [set: number, lamp: 0 | 1];

export const text = (s: number): string => s.toString(2).padStart(SWITCHES, '0');
/** Bit j of a string, counted from the left. */
export const bit = (s: number, j: number): 0 | 1 => ((s >> (SWITCHES - 1 - j)) & 1) as 0 | 1;
export function lamp(secret: number, set: number): 0 | 1 {
  let on = 0;
  for (let j = 0; j < SWITCHES; j++) on ^= bit(secret, j) & bit(set, j);
  return on as 0 | 1;
}
/** The wirings that fit every test so far. */
export const left = (tests: readonly Test[]): number[] => ALL.filter((s) => tests.every(([set, on]) => lamp(s, set) === on));
/** What the tests tell of the wire at switch j: wired, not wired, or not known yet. */
export const wire = (tests: readonly Test[], j: number): 'yes' | 'no' | 'open' => {
  const bits = new Set(left(tests).map((s) => bit(s, j)));
  return bits.size > 1 ? 'open' : bits.has(1) ? 'yes' : 'no';
};

export function report(tests: readonly Test[]): string {
  if (!tests.length) return 'All 16 wirings fit so far. Set some switches and test.';
  const [set, on] = tests.at(-1)!, before = left(tests.slice(0, -1)).length, now = left(tests);
  if (!set) return `No switch was on, so the lamp stays off for every wiring. ${now.length === 1 ? `The answer stays ${text(now[0])}.` : `Still ${now.length} left.`}`;
  const head = `${text(set)}: lamp ${on ? 'on' : 'off'}.`;
  if (before === now.length) return `${head} Your earlier tests already told you that. ${before === 1 ? `The answer stays ${text(now[0])}.` : `Still ${before} left.`}`;
  if (now.length === 1) return `${head} One wiring is left: ${text(now[0])}. A test that tells something new crosses out half: 16, 8, 4, 2, 1. Four such tests are enough.`;
  return `${head} An ${on ? 'odd' : 'even'} number of these switches is wired${on ? '' : ' (0 is even)'}. ${now.length} wirings are left.`;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report([]), report([[15, 0]]), report([[15, 1], [15, 1]]), report([[8, 1], [4, 1], [2, 1], [1, 1]]), report([[0, 0]])];
