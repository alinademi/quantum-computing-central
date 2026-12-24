// Who gets the key, worked out from stated definitions. A table of cases, not a simulation of any protocol.
// Each way of making a key has one or two parts. A failure hands the spy the parts it touches.
// A sound combiner keeps the combined key secret while either part is secret, so she needs every part.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Method = 'qkd' | 'pqc' | 'both';
export type Failure = 'none' | 'later' | 'device' | 'node';
type Part = 'qkd' | 'pqc';

const PARTS: Record<Method, readonly Part[]> = { qkd: ['qkd'], pqc: ['pqc'], both: ['qkd', 'pqc'] };
/** Which part of a key each failure gives away, on its own. */
const OPENS: Record<Failure, readonly Part[]> = { none: [], later: ['pqc'], device: ['qkd'], node: ['qkd'] };

export const spyGets = (method: Method, failures: readonly Failure[]): boolean =>
  PARTS[method].every((part) => failures.some((f) => OPENS[f].includes(part)));

const WHY: Record<Method, Record<Failure, string>> = {
  qkd: {
    none: 'The proof holds, and the node is in honest hands.',
    later: 'The key was not made from any math problem, so solving one does not turn what she recorded into a key. This holds even if a signature built on math proved who was talking.',
    device: 'The proof is about a model of the devices. A device that leaks outside the model can give her the key.',
    node: 'The node shares a key with each side, so it can read the key that passes from Alice to Bob. Whoever controls the node has it.',
  },
  pqc: {
    none: 'She sees every message but cannot solve the math problem.',
    later: 'She recorded the messages. With the problem solved, she works out the key from them.',
    device: 'No QKD device is used.',
    node: 'The exchange runs from Alice to Bob. The node only passes the signed messages on and never holds the key.',
  },
  both: {
    none: 'She has neither part.',
    later: 'She can work out the post-quantum part, but not the QKD part.',
    device: 'She may have the QKD part, but not the post-quantum part.',
    node: 'She has the QKD part from the node, but not the post-quantum part.',
  },
};

const METHODS = [
  { value: 'qkd', label: 'Quantum key distribution (QKD)' },
  { value: 'pqc', label: 'Post-quantum key exchange' },
  { value: 'both', label: 'Both, combined' },
];
const FAILURES = [
  { value: 'none', label: 'Nothing goes wrong' },
  { value: 'later', label: 'The hard math problem is solved later' },
  { value: 'device', label: 'A QKD device differs from its model' },
  { value: 'node', label: 'A trusted node is taken over' },
];

export const mathLab: MathLab = {
  controls: [
    { key: 'method', label: 'How the key is made', initial: 'qkd', options: METHODS },
    { key: 'failure', label: 'What goes wrong', initial: 'none', options: FAILURES },
  ],
  run: ({ method, failure }) => {
    if (!METHODS.some((m) => m.value === method) || !FAILURES.some((f) => f.value === failure))
      throw new InputError('Choose a listed value.');
    const m = method as Method, f = failure as Failure;
    return [
      { label: 'Does the spy get the key?', value: spyGets(m, [f]) ? 'Yes' : 'No' },
      { label: 'Why', value: WHY[m][f] },
    ];
  },
};

const open = (Object.keys(PARTS) as Method[]).filter((m) => spyGets(m, ['later']));
export const guess = makeGuess({
  question: 'Years after Alice and Bob made their key, the hard math problem is solved. The spy had recorded every message. With which way of making the key does she now get it?',
  choices: ['Only with the post-quantum key exchange', 'With all three ways', 'With none of them'],
  answer: open.length === 1 && open[0] === 'pqc' ? 0 : open.length === 3 ? 1 : 2,
  why: 'The post-quantum key can be worked out from the recorded messages. A QKD key was never made from them, and the combined key still has the QKD part.',
});
