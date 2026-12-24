// Where can anyone read the public key? A lookup from the cited pages, not a safety check.
// Bitcoin output types: Babbush et al., arXiv:2603.28846v2, pp. 12-13. P2MR: BIP 360 (Draft).
// Ethereum accounts: ethereum.org, read 24 December 2026.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const TYPES = [
  { id: 'p2pk', name: 'Bitcoin P2PK (early kind)', shows: 'always', why: 'The public key itself is written into the output.' },
  { id: 'p2ms', name: 'Bitcoin P2MS (several keys)', shows: 'always', why: 'All the public keys are written into the output.' },
  { id: 'p2pkh', name: 'Bitcoin P2PKH or P2WPKH (hash of a key)', shows: 'after', why: 'The output holds only a hash of the key until a spend shows the key.' },
  { id: 'p2sh', name: 'Bitcoin P2SH or P2WSH (hash of a script)', shows: 'after', why: 'The output holds only a hash of the script until a spend shows it, keys included.' },
  { id: 'p2tr', name: 'Bitcoin P2TR (Taproot, 2021)', shows: 'always', why: 'A tweaked public key is written into the output.' },
  { id: 'p2mr', name: 'Bitcoin P2MR (proposed, not in use)', shows: 'after', why: 'The draft would store a hash, and drop the Taproot spend that uses the stored key.' },
  { id: 'eth', name: 'Ethereum account', shows: 'after', why: 'The address is not the key. The first transaction the account sends makes the key visible.' },
] as const;

export function visible(type: string, sent: boolean): boolean {
  const t = TYPES.find((x) => x.id === type);
  if (!t) throw new InputError('Choose a listed kind.');
  return t.shows === 'always' || sent;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'type', label: 'Kind of address', initial: 'p2pkh', options: TYPES.map((t) => ({ value: t.id, label: t.name })) },
    { key: 'sent', label: 'Has it sent before, and does it still hold coins?', initial: 'no', options: [{ value: 'no', label: 'No, it has only received' }, { value: 'yes', label: 'Yes' }] },
  ],
  run: ({ type, sent }) => {
    if (sent !== 'no' && sent !== 'yes') throw new InputError('Choose yes or no.');
    const shown = visible(type, sent === 'yes');
    const t = TYPES.find((x) => x.id === type)!;
    return [
      { label: 'Public key visible on the chain now', value: shown ? 'Yes' : 'No' },
      { label: 'Why', value: shown && t.shows === 'after' ? 'An earlier spend from this address already showed it.' : t.why },
      { label: 'Public key visible while a new payment from it waits', value: 'Yes' },
      { label: 'Not covered', value: 'Keys shared outside the chain. This says nothing about any real wallet.' },
    ];
  },
};

const choices = ['The public key itself', 'Only a hash of the public key'];
export const guess = makeGuess({
  question: 'A Bitcoin P2PKH address has only received coins. What can anyone read on the chain about its key?',
  choices,
  answer: visible('p2pkh', false) ? 0 : 1,
  why: 'This kind stores a hash. The key itself appears only when the coins are spent. Shor’s algorithm needs the key, not its hash.',
});
