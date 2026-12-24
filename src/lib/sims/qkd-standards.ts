// Key counts on the two sides of a QKD link, using the call names of ETSI GS QKD 014 V1.1.1.
// Its Get key and Get key with key IDs remove delivered keys from that side's store. The counts are invented.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, parseBoundedDecimal, type MathLab } from './math-lab.ts';

/** Both sides start with the same number of keys. App A takes some; app B may then fetch those. */
export function pools(stored: number, take: number, fetched: boolean) {
  const handedToB = fetched ? take : 0;
  return { a: stored - take, b: stored - handedToB, handedToB };
}

const whole = (text: string, label: string) => {
  const n = parseBoundedDecimal(numericInput(text), label, 0, 1000, 8);
  if (!Number.isInteger(n)) throw new InputError(label + ': enter a whole number.');
  return n;
};

export const mathLab: MathLab = {
  controls: [
    { key: 'stored', label: 'Keys stored on each side at the start', initial: '5' },
    { key: 'take', label: 'Keys app A takes with Get key', initial: '2' },
    {
      key: 'fetched', label: 'Has app B used Get key with key IDs?', initial: 'yes',
      options: [{ value: 'yes', label: 'Yes, for the same IDs' }, { value: 'no', label: 'Not yet' }],
    },
  ],
  run: (values) => {
    if (values.fetched !== 'yes' && values.fetched !== 'no') throw new InputError('Choose yes or not yet from the list.');
    const stored = whole(values.stored, 'Stored keys');
    const take = whole(values.take, 'Keys for app A');
    if (take > stored) throw new InputError('App A cannot take more keys than are stored.');
    const { a, b, handedToB } = pools(stored, take, values.fetched === 'yes');
    return [
      { label: 'Keys handed to app A', value: String(take) },
      { label: 'Keys left on side A', value: String(a) },
      { label: 'Keys handed to app B', value: String(handedToB) },
      { label: 'Keys left on side B', value: String(b) },
    ];
  },
};

const choices = ['5', '3', '1'];

export const guess = makeGuess({
  question: '5 keys are stored on each side. App A takes 2 with Get key. App B fetches the same 2 by their IDs. How many keys are left on each side?',
  choices,
  answer: choices.indexOf(String(pools(5, 2, true).a)),
  why: 'The same 2 keys are handed out once on each side and then removed from that store, so 5 minus 2 is 3 on both.',
});
