// A toy two-part key exchange: each part gives a 4-bit secret and a ciphertext, and a mixing rule makes one key.
// It shows which weaknesses reach the key under each rule. It is not secure and copies no real algorithm.
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Mix = 'classical' | 'pq' | 'secrets' | 'all';
export type Weak = 'none' | 'leak-classical' | 'leak-pq' | 'leak-both' | 'twin-classical' | 'twin-pq';

export const SECRETS = { classical: 11, pq: 6 };
const SENT = ['C1', 'Q1'];
const VALUES = Array.from({ length: 16 }, (_, i) => i);

/** 32-bit FNV-1a. A stand-in for a hash, with none of the strength of one. */
export const fnv1a = (text: string): string => {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
};

const keyOf = (mix: Mix, s1: number, s2: number, sent: string[]): string =>
  fnv1a(mix === 'classical' ? String(s1) : mix === 'pq' ? String(s2) : mix === 'secrets' ? s1 + ',' + s2 : [s1, s2, ...sent].join(','));

/** A "twin" is a second ciphertext that opens to the same secret. Eve may ask the receiver to open any message but the real one. */
export function attack(weak: Weak, mix: Mix) {
  const { classical, pq } = SECRETS;
  const key = keyOf(mix, classical, pq, SENT);
  const altered = weak === 'twin-classical' ? ['C2', 'Q1'] : weak === 'twin-pq' ? ['C1', 'Q2'] : null;
  const opened = altered ? keyOf(mix, classical, pq, altered) : null;
  const first = weak === 'leak-classical' || weak === 'leak-both' ? [classical] : VALUES;
  const second = weak === 'leak-pq' || weak === 'leak-both' ? [pq] : VALUES;
  const candidates = new Set(opened === key ? [key] : first.flatMap((a) => second.map((b) => keyOf(mix, a, b, SENT))));
  return { key, altered, opened, candidates, left: candidates.size, learns: candidates.size === 1 };
}

const PARTS = { 'C1': 'classical', 'C2': 'altered classical', 'Q1': 'post-quantum', 'Q2': 'altered post-quantum' } as Record<string, string>;

export const mathLab: MathLab = {
  controls: [
    { key: 'weak', label: 'What is weak', initial: 'twin-classical', options: [
      { value: 'none', label: 'Nothing' },
      { value: 'leak-classical', label: 'Eve can work out the classical secret' },
      { value: 'leak-pq', label: 'Eve can work out the post-quantum secret' },
      { value: 'leak-both', label: 'Eve can work out both secrets' },
      { value: 'twin-classical', label: 'The classical part has twin ciphertexts' },
      { value: 'twin-pq', label: 'The post-quantum part has twin ciphertexts' }] },
    { key: 'mix', label: 'What goes into the key', initial: 'secrets', options: [
      { value: 'classical', label: 'The classical secret only' },
      { value: 'pq', label: 'The post-quantum secret only' },
      { value: 'secrets', label: 'Both secrets' },
      { value: 'all', label: 'Both secrets and both ciphertexts' }] },
  ],
  run: (values) => {
    const r = attack(values.weak as Weak, values.mix as Mix);
    return [
      { label: 'Key that Alice and Bob get (toy value)', value: r.key },
      ...(r.altered ? [
        { label: 'Eve asks the receiver to open', value: r.altered.map((c) => PARTS[c] + ' ' + c).join(' and ') + ', not the real message' },
        { label: 'The receiver gives back', value: r.opened! },
      ] : []),
      { label: 'Keys still possible for Eve', value: String(r.left) },
      { label: 'Does Eve get the key?', value: r.learns ? 'Yes' : 'No' },
    ];
  },
};

// The answer is computed: a twin in one part, with only the two secrets in the key.
const one = attack('twin-classical', 'secrets').learns, other = attack('twin-pq', 'secrets').learns;
export const guess = makeGuess({
  question: 'Only the two secrets go into the key. One part is weak: Eve can make a second ciphertext that opens to the same secret. She may ask the receiver to open any message except the real one. Neither secret leaks. Can she get the key?',
  choices: ['No, neither secret leaks', 'Only if both parts are weak this way', 'Yes'],
  answer: one && other ? 2 : one || other ? 1 : 0,
  why: 'The receiver opens the altered message, finds the same two secrets and hands back the real key. Pick “Both secrets and both ciphertexts” and it hands back another one.',
});
