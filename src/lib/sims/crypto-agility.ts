// Two sides agree on one of two algorithms, "old" and "new". A toy of algorithm negotiation: who supports what,
// whether both sides have switched the old one off, and whether someone can remove "new" from the offer unnoticed.
import { makeGuess } from '../guess.ts';
import { runMathLab, type MathLab } from './math-lab.ts';

export type Supports = 'old' | 'both' | 'new';
export type Setting = {
  client: Supports; server: Supports; policy: 'allowed' | 'off';
  attacker: 'no' | 'yes'; protection: 'yes' | 'no';
};
export type Result = 'old' | 'new' | 'none' | 'stopped';

const usable = (supports: Supports, policy: Setting['policy']) =>
  (['new', 'old'] as const).filter((a) => (supports === 'both' || supports === a) && !(a === 'old' && policy === 'off'));

/** The offer the client sends, as the server receives it. */
export function received(s: Setting): ('new' | 'old')[] {
  const offer = usable(s.client, s.policy);
  return s.attacker === 'yes' ? offer.filter((a) => a !== 'new') : offer;
}

export function negotiate(s: Setting): Result {
  const offer = received(s);
  // A protected choice: the two sides compare what was sent with what arrived before anything is used.
  if (s.protection === 'yes' && offer.length !== usable(s.client, s.policy).length) return 'stopped';
  const server = usable(s.server, s.policy);
  return offer.find((a) => server.includes(a)) ?? 'none';
}

const list = (a: string[]) => (a.length ? a.join(' and ') : 'nothing');
const supports = [
  { value: 'old', label: 'Old only' },
  { value: 'both', label: 'Old and new' },
  { value: 'new', label: 'New only' },
];

export const mathLab: MathLab = {
  controls: [
    { key: 'client', label: 'The client supports', initial: 'both', options: supports },
    { key: 'server', label: 'The server supports', initial: 'both', options: supports },
    { key: 'policy', label: 'The old algorithm, on both sides', initial: 'allowed', options: [
      { value: 'allowed', label: 'Still allowed' }, { value: 'off', label: 'Switched off' }] },
    { key: 'attacker', label: 'Someone removes “new” from the offer', initial: 'no', options: [
      { value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }] },
    { key: 'protection', label: 'The choice is protected against changes', initial: 'yes', options: [
      { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }] },
  ],
  run: (values) => {
    const s = values as unknown as Setting;
    const result = negotiate(s), sent = usable(s.client, s.policy), got = received(s);
    const words: Record<Result, string> = {
      new: 'The new algorithm is used.',
      old: 'The old algorithm is used.',
      none: 'No connection: the server can use nothing in the offer it received.',
      stopped: 'The connection stops. Nothing is sent with the changed choice.',
    };
    let why = 'Both sides can use “new”, and it is preferred.';
    if (result === 'stopped') why = 'The offer that arrived is not the offer that was sent, and the two sides compare them.';
    else if (result === 'none') why = got.length < sent.length ? 'The change took away the only choice they shared.' : 'They share no algorithm that is still allowed.';
    else if (result === 'old') why = got.length < sent.length ? 'The server never saw “new”, and nothing showed that the offer had changed.' : 'One side cannot use “new”, and the old one is still allowed.';
    return [
      { label: 'The client offers', value: list(sent) },
      { label: 'The server receives', value: list(got) },
      { label: 'Result', value: words[result] },
      { label: 'Why', value: why },
    ];
  },
};

// The Guess is the lab run with one setting.
const asked: Setting = { client: 'both', server: 'both', policy: 'allowed', attacker: 'yes', protection: 'no' };
const rows = runMathLab(mathLab, asked);
export const guess = makeGuess({
  question: 'Both sides support the old and the new algorithm, and both still allow the old one. Nothing protects the choice. Someone removes “new” from the offer. Which algorithm is used?',
  choices: ['The new one, because both sides support it', 'The old one', 'None: the connection always stops'],
  answer: ({ new: 0, old: 1, none: 2, stopped: 2 } as const)[negotiate(asked)],
  why: rows[3].value + ' Set “Someone removes new” to Yes and “protected” to No in the lab.',
});
