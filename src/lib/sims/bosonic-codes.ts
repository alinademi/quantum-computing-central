// Two ideal pictures of codes in one oscillator: the smallest binomial code under lost photons,
// and a square GKP code under one shift. No time, no noise in the checks or the correction.
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab, type MathValues } from './math-lab.ts';

export type Start = '0' | '1' | 'plus';
export type Lost = 0 | 1 | 2;

/** Amplitudes over photon numbers 0 to 4. Logical 0 is (|0⟩ + |4⟩)/√2 and logical 1 is |2⟩. */
type Fock = number[];
const R = Math.SQRT1_2;
export const ZERO: Fock = [R, 0, 0, 0, R];
export const ONE: Fock = [0, 0, 1, 0, 0];
const START: Record<Start, Fock> = { '0': ZERO, '1': ONE, plus: ZERO.map((a, n) => R * (a + ONE[n])) };

const dot = (a: Fock, b: Fock) => a.reduce((sum, x, n) => sum + x * b[n], 0);
const normalize = (v: Fock) => v.map((x) => x / Math.sqrt(dot(v, v)));
/** One photon is lost: the lowering operator, then scaled back to length 1. */
export const lose = (v: Fock): Fock => normalize(v.map((_, n) => (n < 4 ? Math.sqrt(n + 1) * v[n + 1] : 0)));

/** Odd parity means one photon is missing: |3⟩ goes back to logical 0 and |1⟩ to logical 1. Even parity changes nothing. */
export function recover(v: Fock): { parity: 'even' | 'odd'; after: Fock } {
  const odd = v[1] ** 2 + v[3] ** 2;
  if (odd < 0.5) return { parity: 'even', after: v };
  return { parity: 'odd', after: ZERO.map((z, n) => v[3] * z + v[1] * ONE[n]) };
}

export function binomial(start: Start, lost: Lost) {
  let v = START[start];
  for (let k = 0; k < lost; k++) v = lose(v);
  const { parity, after } = recover(v);
  const zero = dot(after, ZERO) ** 2, one = dot(after, ONE) ** 2;
  return { parity, zero, one, outside: Math.max(0, 1 - zero - one), same: dot(after, START[start]) ** 2 };
}

/** The same start kept in 0 or 1 photons, with no code. null: it does not hold that many photons. */
export function plain(start: Start, lost: Lost): number | null {
  if (lost === 0) return 1;
  if (lost === 2 || start === '0') return null;
  return start === '1' ? 0 : 0.5;
}

/** Square GKP code, one shift of position, in units of √π. The correction moves to the nearest whole multiple. */
export function gkp(shift: number): 'corrected' | 'flip' | 'tie' {
  if (Math.abs(Math.abs(shift % 1) - 0.5) < 1e-9) return 'tie';
  return Math.abs(Math.round(shift)) % 2 ? 'flip' : 'corrected';
}

const LOST = ['0', '1', '2'], SHIFTS = ['0.2', '0.4', '0.5', '0.6', '1', '1.4', '1.6'];
const STARTS = [{ value: '0', label: 'Logical 0' }, { value: '1', label: 'Logical 1' }, { value: 'plus', label: 'Plus (both together)' }];
const SHIFT_TEXT = {
  corrected: 'Corrected: the stored qubit is as before',
  flip: 'Wrong fix: the stored qubit is flipped',
  tie: 'Tie: two fixes fit the reading equally well',
};

function parse({ start, lost, shift }: MathValues) {
  if (!(STARTS.some((s) => s.value === start) && LOST.includes(lost) && SHIFTS.includes(shift))) throw new InputError('Choose one of the listed settings.');
  return { start: start as Start, lost: Number(lost) as Lost, shift: Number(shift) };
}

const three = (x: number) => String(Number(x.toFixed(3)));

export const mathLab: MathLab = {
  controls: [
    { key: 'start', label: 'Binomial code: the stored state', initial: 'plus', options: STARTS },
    { key: 'lost', label: 'Binomial code: photons lost before the check', initial: '1', options: LOST.map((v) => ({ value: v, label: v })) },
    { key: 'shift', label: 'GKP code: shift of position, in units of √π', initial: '0.2', options: SHIFTS.map((v) => ({ value: v, label: v })) },
  ],
  run: (values) => {
    const { start, lost, shift } = parse(values);
    const r = binomial(start, lost), bare = plain(start, lost);
    return [
      { label: 'Parity check reads', value: r.parity === 'odd' ? 'odd: the correction puts one photon back' : 'even: the correction does nothing' },
      { label: 'Chance of reading logical 0, logical 1, or outside the code', value: [r.zero, r.one, r.outside].map(three).join(', ') },
      { label: 'Binomial code: chance it is still the stored state', value: three(r.same) },
      { label: 'No code, in 0 or 1 photons: chance it is still the stored state', value: bare === null ? 'Cannot happen: it does not hold that many photons' : three(bare) },
      { label: 'GKP code after the fix', value: SHIFT_TEXT[gkp(shift)] },
    ];
  },
};

const CHOICES = ['That two photons are gone', 'That nothing happened', 'That one photon is gone'];
export const guess = makeGuess({
  question: 'A binomial qubit loses two photons before the parity check. What does the check report?',
  choices: CHOICES,
  answer: binomial('plus', 2).parity === 'even' ? 1 : 2,
  why: 'Two photons fewer leaves an even number again. The check only sees odd or even.',
});
