// Harvest now, decrypt later: which recordings a later machine could still use, in whole years from today.
// x: years the data must stay secret (above 0). y: years until the switch is done. z: years until a machine
// that can break the old key exchange. It is taken to open a recording as soon as it has both.
import { makeGuess } from '../guess.ts';
import { InputError, numericInput, type MathLab } from './math-lab.ts';

export const LIMITS = { x: [1, 50], y: [0, 50], z: [0, 100] } as const;

/** Years of data sent from today until the switch that could still be opened. Needs x above 0. */
export const openAhead = (x: number, y: number, z: number) => Math.max(0, Math.min(y, x + y - z));
/** Years of data sent before today that could still be opened, if recorded then. */
export const openBefore = (x: number, z: number) => Math.max(0, x - z);

const years = (n: number) => n + (n === 1 ? ' year' : ' years');
const NAMES = { x: 'Years the data must stay secret', y: 'Years until the switch is done', z: 'Years until such a machine' } as const;

function whole(text: string, key: keyof typeof LIMITS): number {
  const s = numericInput(text), n = Number(s), [low, high] = LIMITS[key];
  if (!/^\d{1,3}$/.test(s) || n < low || n > high)
    throw new InputError(NAMES[key] + ': enter a whole number from ' + low + ' to ' + high + '.');
  return n;
}

function ahead(x: number, y: number, z: number): string {
  const n = openAhead(x, y, z);
  if (!n) return y ? 'Nothing.' : 'Nothing: the switch is already done.';
  const span = n === y ? 'from today to year ' + y : 'between year ' + (y - n) + ' and year ' + y;
  return 'Could be opened: data sent ' + span + ' (' + years(n) + ').';
}

export const mathLab: MathLab = {
  controls: [
    { key: 'x', label: NAMES.x, initial: '10', hint: '1 to 50.' },
    { key: 'y', label: NAMES.y, initial: '5', hint: '0 to 50. 0 means it is done today.' },
    { key: 'z', label: NAMES.z, initial: '12', hint: '0 to 100. Your assumption: nobody knows it.' },
    { key: 'key', label: 'How the old connection gets its key', initial: 'public', options: [
      { value: 'public', label: 'A public-key exchange that Shor can solve' },
      { value: 'shared', label: 'A strong secret shared in advance' }] },
  ],
  run: (values) => {
    const x = whole(values.x, 'x'), y = whole(values.y, 'y'), z = whole(values.z, 'z');
    const labels = ['Mosca’s rule: x + y against z', 'Data sent today', 'Sent from today until the switch', 'Sent before today', 'Only if'];
    const past = openBefore(x, z);
    const found = values.key === 'shared'
      ? ['Not needed here: the recording holds no public-key exchange.',
        'Nothing by this route.', 'Nothing by this route.', 'Nothing by this route.',
        'The shared secret was never sent over a public-key exchange and stays secret.']
      : [x + ' + ' + y + ' = ' + (x + y) + (x + y > z ? ' is more than ' + z + ': by this rule, worry.' : ' is not more than ' + z + ': no gap by this rule.'),
        x > z ? 'Could be opened: it must still be secret when the machine arrives.' : 'Still safe: its secrecy ends by the time the machine arrives.',
        ahead(x, y, z),
        past ? 'Could be opened: data sent in the last ' + years(past) + '.' : 'Nothing.',
        'Someone recorded the data, and the machine opens a recording as soon as it arrives.'];
    return labels.map((label, i) => ({ label, value: found[i] }));
  },
};

// The Guess uses the lab's own starting numbers.
const [X, Y, Z] = ['x', 'y', 'z'].map((key) => Number(mathLab.controls.find((c) => c.key === key)!.initial));
const span = 'Data sent between year ' + (Y - openAhead(X, Y, Z)) + ' and year ' + Y;
export const guess = makeGuess({
  question: 'Data must stay secret for ' + X + ' years. Switching takes ' + Y + ' years. A machine that breaks the old key exchange arrives in ' + Z + ' years. Which data sent from today on could be opened, if someone records it?',
  choices: ['Nothing: ' + X + ' years is less than ' + Z, 'Only data sent today', span],
  answer: openAhead(X, Y, Z) ? (openAhead(X, Y, Z) < Y ? 2 : 1) : 0,
  why: 'Data sent in year ' + (Y - openAhead(X, Y, Z) + 1) + ', before the switch is done, must stay secret until year ' + (Y - openAhead(X, Y, Z) + 1 + X) + ', after the machine has arrived. The starting numbers in the lab show the whole stretch.',
});
