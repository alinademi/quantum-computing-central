// A toy Lamport one-time signature on 3-bit messages, and a toy 4-leaf Merkle tree.
// Both "hashes" are easy to undo on purpose: they are small enough to check by hand.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const hash = (x: number): number => (7 * x + 3) % 101;
export const node = (a: number, b: number): number => (7 * a + 11 * b + 3) % 101;

/** secrets[bit position][bit value] */
export const SECRETS = [[12, 47], [80, 5], [33, 66]] as const;
export const PUBLIC = SECRETS.map((pair) => pair.map(hash));
export const MESSAGES = [...Array(8).keys()].map((m) => m.toString(2).padStart(3, '0'));

export const sign = (message: string): number[] => [...message].map((bit, i) => SECRETS[i][Number(bit)]);
export const verify = (message: string, signature: number[]): boolean =>
  [...message].every((bit, i) => hash(signature[i]) === PUBLIC[i][Number(bit)]);

/** Every message whose secrets are all among those revealed by the signed messages. */
export function signable(signed: string[]): string[] {
  return MESSAGES.filter((m) => [...m].every((bit, i) => signed.some((s) => s[i] === bit)));
}

export const differingBits = (a: string, b: string): number[] => [...a].flatMap((bit, i) => (bit === b[i] ? [] : [i + 1]));

export const LEAVES = [21, 35, 52, 64] as const;
export const root = (l: readonly number[]): number => node(node(l[0], l[1]), node(l[2], l[3]));
/** Rebuild the root from one leaf, its position (0 to 3) and the two values beside its path. */
export function rootFromPath(leaf: number, position: number, sibling: number, other: number): number {
  const pair = position % 2 ? node(sibling, leaf) : node(leaf, sibling);
  return position < 2 ? node(pair, other) : node(other, pair);
}

// ---- The lab

const listed = (items: (string | number)[]) => items.join(', ');

export const mathLab: MathLab = {
  controls: [
    { key: 'first', label: 'First message signed', initial: '101', options: MESSAGES.map((m) => ({ value: m, label: m })) },
    { key: 'second', label: 'Second message, same key', initial: '011', options: [{ value: 'none', label: 'None' }, ...MESSAGES.map((m) => ({ value: m, label: m }))] },
  ],
  run: ({ first, second }) => {
    if (!MESSAGES.includes(first)) throw new InputError('First message: choose one of the listed messages.');
    if (second !== 'none' && !MESSAGES.includes(second)) throw new InputError('Second message: choose one of the listed messages.');
    const signed = second === 'none' || second === first ? [first] : [first, second];
    const d = signed.length === 2 ? differingBits(first, second).length : 0;
    const all = signable(signed);
    const fresh = all.filter((m) => !signed.includes(m));
    return [
      { label: 'Published hashes, for 0 and 1', value: PUBLIC.map((p, i) => `bit ${i + 1}: ${listed(p)}`).join('; ') },
      ...signed.map((m) => ({ label: `Signature of ${m}: revealed secrets`, value: `${listed(sign(m))} (each hashes to its published value)` })),
      { label: 'Bits where the signed messages differ', value: d ? `d = ${d} (${d === 1 ? 'bit' : 'bits'} ${listed(differingBits(first, second))})` : 'd = 0: only one message was signed' },
      { label: 'Messages the forger can sign', value: `${listed(all)}. Two secrets at each differing bit and one at each other bit give 2^${d} = ${all.length}` },
      { label: 'New forgeries', value: fresh.length ? `${listed(fresh)} (2^${d} − ${signed.length} = ${fresh.length})` : 'none from the revealed secrets' },
    ];
  },
};

const newAfterTwo = signable(['101', '011']).length - 2;
const CHOICES = ['0', '2', '4'];
export const guess = makeGuess({
  question: 'One key signs 101 and then 011. How many new messages can a forger sign from the revealed secrets?',
  choices: CHOICES,
  answer: CHOICES.indexOf(String(newAfterTwo)),
  why: 'The two messages differ in 2 bits, so the forger can sign 2 × 2 = 4 messages. Two of them you signed, so 2 are new: 001 and 111.',
});
