// A toy key-encapsulation mechanism with the shape of ML-KEM: encrypt a random message, derive the
// randomness from it, and on decapsulation encrypt again and compare. It has no security at all.
// The equations are the lattice lesson's toy (two secret numbers mod 23); the hash is FNV-1a.
import { makeGuess } from '../guess.ts';
import { publicRows, roundTrip } from './lattice-crypto.ts';
import { InputError, type MathLab } from './math-lab.ts';

const P = 23, SECRET = [5, 8], REJECT_SECRET = 17;
export const BITS = 4;
export { publicRows };

export function fnv1a(text: string): number {
  let h = 0x811c9dc5;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return h;
}
const hex = (n: number): string => n.toString(16).padStart(8, '0');
const sharedKey = (m: number): string => hex(fnv1a(`key|${m}`));

// Three numbers per bit of the message. Which public rows are added comes from a hash of the message.
// The label "rows36" was picked so that no two messages give ciphertexts only one number apart,
// which this tiny toy would otherwise allow. The tests check every message and every change.
export function encrypt(m: number): number[] {
  return Array.from({ length: BITS }, (_, i) => {
    const mask = (fnv1a(`rows36|${m}|${i}`) % 15) + 1;
    const rows = [1, 2, 3, 4].filter((r) => (mask >> (r - 1)) & 1);
    const { u, v } = roundTrip((m >> (BITS - 1 - i)) & 1, rows, 1);
    return [...u, v];
  }).flat();
}

export function decrypt(c: number[]): number {
  let m = 0;
  for (let i = 0; i < BITS; i++) {
    const [a, b, v] = c.slice(3 * i, 3 * i + 3);
    const d = (((v - a * SECRET[0] - b * SECRET[1]) % P) + P) % P;
    m = 2 * m + (d > P / 4 && d < (3 * P) / 4 ? 1 : 0);
  }
  return m;
}

export const encapsulate = (m: number) => ({ c: encrypt(m), key: sharedKey(m) });

export function decapsulate(c: number[]) {
  const m = decrypt(c);
  const matches = encrypt(m).every((x, i) => x === c[i]);
  return { m, matches, key: matches ? sharedKey(m) : hex(fnv1a(`reject|${REJECT_SECRET}|${c.join(',')}`)) };
}

export function change(c: number[], position: number, amount: number): number[] {
  return c.map((x, i) => (i === position - 1 ? (x + amount) % P : x));
}

const bits = (m: number): string => m.toString(2).padStart(BITS, '0');
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const NAMES = ['first', 'second', 'third'];

export const mathLab: MathLab = {
  controls: [
    { key: 'message', label: "Bob's random message", initial: '11', options: range(16).map((m) => ({ value: String(m), label: bits(m) })) },
    { key: 'position', label: 'Number changed on the way', initial: '0', options: [{ value: '0', label: 'None' }, ...range(3 * BITS).map((i) => ({ value: String(i + 1), label: `Bit ${Math.floor(i / 3) + 1}, ${NAMES[i % 3]} number` }))] },
    { key: 'amount', label: 'Added to it, mod 23', initial: '11', options: [{ value: '1', label: '1' }, { value: '11', label: '11 (about half)' }] },
  ],
  run: (values) => {
    const m = Number(values.message), position = Number(values.position), amount = Number(values.amount);
    if (!/^\d+$/.test(values.message) || m > 15) throw new InputError('Choose a listed message.');
    if (!/^\d+$/.test(values.position) || position > 3 * BITS) throw new InputError('Choose a listed number to change.');
    if (amount !== 1 && amount !== 11) throw new InputError('Choose 1 or 11.');
    const sent = encapsulate(m);
    const arrived = change(sent.c, position, amount);
    const got = decapsulate(arrived);
    const groups = (c: number[]) => range(BITS).map((i) => `(${c.slice(3 * i, 3 * i + 3).join(', ')})`).join(' ');
    return [
      { label: 'Bob sends', value: groups(sent.c) },
      { label: 'Alice receives', value: groups(arrived) },
      { label: "Bob's shared key", value: sent.key },
      { label: 'Alice reads the message', value: `${bits(got.m)}${got.m === m ? ', as sent' : ', changed'}` },
      { label: 'Encrypting that message again gives what arrived', value: got.matches ? 'Yes' : 'No' },
      { label: "Alice's shared key", value: got.key },
      { label: 'The two keys', value: got.key === sent.key ? 'Equal' : 'Different, and Alice gets no error' },
      { label: 'Warning', value: 'A toy with no security. Its numbers are not from the standard.' },
    ];
  },
};

const sent = encapsulate(11);
const tampered = decapsulate(change(sent.c, 3, 11));
export const guess = makeGuess({
  question: 'Someone changes one number inside the message Bob sends. It still has the right shape. What does Alice get?',
  choices: ['An error message', 'A key, but not the same as Bob’s', 'The same key as Bob'],
  answer: tampered.key === sent.key ? 2 : 1,
  why: 'Alice encrypts what she read once more and compares. It does not match, so she quietly uses a different key made with a secret value of her own. The two sides notice when their messages do not decrypt.',
});
