// A tag for a message of L numbers below a prime p: t = m1 a + m2 a^2 + ... + mL a^L + b (mod p), with a and b secret.
// The lab counts, over every key that still fits what Eve saw, how often the changed message she sends is accepted.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export const PRIMES = [11, 101, 1009] as const;
export const BLOCKS = [1, 4, 8] as const;
export type Line = 'none' | 'fresh' | 'same-key' | 'same-a';

const mod = (x: number, p: number) => ((x % p) + p) % p;
/** The part of the tag before b is added. */
export const hash = (m: number[], a: number, p: number): number => m.reduceRight((t, block) => mod((t + block) * a, p), 0);
export const tag = (m: number[], a: number, b: number, p: number): number => mod(hash(m, a, p) + b, p);
export const accepts = (m: number[], t: number, a: number, b: number, p: number): boolean => tag(m, a, b, p) === t;

/** The coefficients of a, a^2, ... in the product of (a - r) over the roots. The constant term is returned first. */
export function polynomial(roots: number[], p: number): number[] {
  return roots.reduce((c, r) => [0, ...c].map((v, i) => mod(v - r * (c[i] ?? 0), p)), [1]);
}

/** The best single try after one message and its tag: a change that is right for as many values of a as there are
 * blocks. `left` lists the values of a that Eve has not ruled out. */
export function forge(message: number[], t: number, p: number, left: number[]): { message: number[]; tag: number } {
  const [constant, ...d] = polynomial(left.slice(0, message.length), p);
  return { message: message.map((m, i) => mod(m + (d[i] ?? 0), p)), tag: mod(t - constant, p) };
}

export const FIRST = [3, 1, 4, 1, 5, 9, 2, 6], SECOND = [2, 7, 1, 8, 2, 8, 1, 8];
export const KEY = { a: 7, b: 5, next: 9 };

const all = (p: number) => Array.from({ length: p }, (_, a) => a);

/** One seen message: each a fits exactly one b. Count the values of a for which the forged pair passes.
 * With the same a and a fresh b, earlier messages add nothing, so this is also the try on a later message. */
export function oneSeen(p: number, blocks: number, sentBlocks = FIRST, b = KEY.b) {
  const message = sentBlocks.slice(0, blocks).map((v) => v % p), seen = tag(message, KEY.a, b, p);
  const passes = (forged: { message: number[]; tag: number }, a: number) =>
    accepts(forged.message, forged.tag, a, mod(seen - hash(message, a, p), p), p);
  const first = forge(message, seen, p, all(p).slice(1));
  const struck = all(p).filter((a) => passes(first, a));
  const left = all(p).filter((a) => !struck.includes(a));
  const second = forge(message, seen, p, left);
  return { message, seen, forged: first, keys: p, good: struck.length, next: { keys: left.length, good: left.filter((a) => passes(second, a)).length } };
}

/** Two messages with the same a and b. Twice the first minus the second has a tag that Eve can work out. */
export function sameKey(p: number, blocks: number) {
  const first = FIRST.slice(0, blocks).map((v) => v % p), second = SECOND.slice(0, blocks).map((v) => v % p);
  const [t1, t2] = [first, second].map((m) => tag(m, KEY.a, KEY.b, p));
  const fits = all(p).filter((a) => mod(hash(first, a, p) - hash(second, a, p), p) === mod(t1 - t2, p));
  const forged = { message: first.map((m, i) => mod(2 * m - second[i], p)), tag: mod(2 * t1 - t2, p) };
  const good = fits.filter((a) => accepts(forged.message, forged.tag, a, mod(t1 - hash(first, a, p), p), p)).length;
  return { first, second, t1, t2, forged, keys: fits.length, good };
}

const percent = (x: number) => Number((x * 100).toPrecision(3)) + '%';
const counted = (good: number, keys: number) => percent(good / keys) + ' (' + good + ' of ' + keys + (keys === 1 ? ' key)' : ' keys)');
const sent = (m: number[], t: number) => m.join(' ') + ', tag ' + t;
const bits = (p: number, numbers: number) => (numbers * Math.log2(p)).toFixed(1) + ' bits';

export const mathLab: MathLab = {
  controls: [
    { key: 'line', label: 'How the public line is checked', initial: 'none', options: [
      { value: 'none', label: 'Not at all' },
      { value: 'fresh', label: 'A tag with a fresh key for each message' },
      { value: 'same-key', label: 'The same key (a, b) for two messages' },
      { value: 'same-a', label: 'The same a, with a fresh b for each message' }] },
    { key: 'p', label: 'Tags are numbers below this prime p', initial: '101', options: PRIMES.map((v) => ({ value: String(v), label: String(v) })) },
    { key: 'blocks', label: 'Numbers in one message', initial: '1', options: BLOCKS.map((v) => ({ value: String(v), label: String(v) })) },
  ],
  run: (values) => {
    const line = values.line as Line, p = Number(values.p), blocks = Number(values.blocks);
    if (line === 'none') return [
      { label: 'Errors that Alice and Bob each see, with ideal devices', value: 'None' },
      { label: 'What Eve holds', value: 'Both keys: one shared with Alice, one with Bob' },
      { label: 'Chance that a changed message from Eve is accepted', value: '100%' },
      { label: 'Secret shared before the run', value: 'None' },
      { label: 'The prime p and the message length', value: 'Not used, since nothing is checked' },
    ];
    if (line === 'same-key') {
      const r = sameKey(p, blocks);
      return [
        { label: 'Alice sends first', value: sent(r.first, r.t1) },
        { label: 'Alice sends second', value: sent(r.second, r.t2) },
        { label: 'Keys that still fit both', value: String(r.keys) },
        { label: 'Eve’s new message: twice the first minus the second', value: sent(r.forged.message, r.forged.tag) },
        { label: 'Chance that it is accepted (one try, counted over the keys that fit)', value: counted(r.good, r.keys) },
        { label: 'Secret randomness for the two messages', value: bits(p, 2) },
      ];
    }
    const same = line === 'same-a';
    const r = same ? oneSeen(p, blocks, SECOND, KEY.next) : oneSeen(p, blocks), earlier = oneSeen(p, blocks);
    return [
      ...(same ? [{ label: 'Alice sends first', value: sent(earlier.message, earlier.seen) }] : []),
      { label: same ? 'Alice sends second, with a new b. Eve tries to change this one' : 'Alice sends', value: sent(r.message, r.seen) },
      { label: same ? 'Keys that still fit both (each fresh b hides what its tag says about a)' : 'Keys that still fit what Eve saw', value: String(r.keys) },
      { label: 'Eve’s changed message', value: sent(r.forged.message, r.forged.tag) },
      { label: same ? 'Chance that it is accepted (one try, after both messages)' : 'Chance that it is accepted (one try, after one message and its tag)', value: counted(r.good, r.keys) },
      { label: 'If that try is rejected, she strikes the keys that would have passed it. Her best next try', value: counted(r.next.good, r.next.keys) },
      { label: 'If she had seen no message: any made-up message and tag', value: percent(1 / p) },
      { label: 'Secret randomness: first message, then each later one', value: bits(p, 2) + ', then ' + bits(p, line === 'fresh' ? 2 : 1) },
    ];
  },
};

// The answer is counted: one block, p = 101, the same key on two messages.
const twice = sameKey(101, 1), chance = twice.good / twice.keys;
export const guess = makeGuess({
  question: 'Messages are one number each, p = 101, and Alice uses the same key (a, b) for two of them. Eve sees both. What is the chance that the new message she makes is accepted?',
  choices: ['1 in 101, as with a fresh key', '2 in 101, one for each message she saw', 'Certain'],
  answer: chance === 1 ? 2 : chance === 2 / 101 ? 1 : 0,
  why: 'Two tags give two equations. Here they give away a and b. Pick “The same key (a, b) for two messages” and compare.',
});
