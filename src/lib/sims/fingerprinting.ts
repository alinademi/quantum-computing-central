// Quantum fingerprinting (Buhrman, Cleve, Watrous, de Wolf): two senders share no random numbers, a referee asks "same file?".
// The lab uses a toy code from 4 bits to 8, whose words differ in 4 or 8 places. Nothing is sampled.
import { makeGuess } from '../guess.ts';
import { c, abs2, inner, tensor, apply1, H, type State } from '../quantum.ts';
import { InputError, type MathLab } from './math-lab.ts';

const GENERATOR = ['11111111', '00001111', '00110011', '01010101'];

/** The code word of a 4-bit file: the XOR of the rows picked by its 1s. */
export function encode(x: string): string {
  return Array.from({ length: 8 }, (_, i) => GENERATOR.reduce((bit, row, k) => bit ^ (Number(x[k]) & Number(row[i])), 0)).join('');
}

/** Σ_i |i⟩|E_i(x)⟩/√8: three qubits for the place i, one for the code bit there. */
export function fingerprint(x: string): State {
  const word = encode(x), state = Array.from({ length: 16 }, () => c(0));
  for (let i = 0; i < 8; i++) state[2 * i + Number(word[i])] = c(1 / Math.sqrt(8));
  return state;
}

export const overlap = (x: string, y: string): number => tidy(inner(fingerprint(x), fingerprint(y)).re);
const tidy = (v: number) => Math.round(v * 1e12) / 1e12 + 0; // + 0 turns -0 into 0

/** Swap test on helper, Alice's 4 qubits, Bob's 4: chance that the helper reads 1, "different". */
export function differ(x: string, y: string): number {
  const both = tensor(fingerprint(x), fingerprint(y));
  const s = apply1([...both, ...both.map(() => c(0))], H, 0);
  const swapped = s.slice();
  for (let i = 0; i < 256; i++) swapped[256 + i] = s[256 + ((i % 16) * 16 + Math.floor(i / 16))];
  return tidy(apply1(swapped, H, 0).slice(256).reduce((t, z) => t + abs2(z), 0));
}

/** The classical try with no shared numbers: each sends one random place and its bit. Only the same place can prove a difference. */
export function naive(x: string, y: string): number {
  const a = encode(x), b = encode(y);
  return [...a].filter((bit, i) => bit !== b[i]).length / 64;
}

// ---- Message sizes for real files, per sender, for the simple protocols on the page, at 1% error.

const entropy = (p: number) => -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
/** Fewest tries so that missing every time, each with chance `miss`, has chance 1% or less. */
const tries = (miss: number) => Math.ceil(Math.log(0.01) / Math.log(miss));

/**
 * n is the file size in bits. A random linear code with at least n / (1 − H(1/4)) bits has, with some chance, every two words
 * different in at least a quarter of the places, so such a code exists. It is taken as a square, for the classical method.
 */
export function sizes(n: number) {
  const side = Math.ceil(Math.sqrt(n / (1 - entropy(0.25)))), codeBits = side * side;
  const place = Math.ceil(Math.log2(codeBits)), qubits = place + 1;
  const copies = tries((1 + 0.75 ** 2) / 2), rounds = tries(0.75), shared = tries(0.5);
  return {
    side, codeBits, qubits, copies, rounds,
    quantum: copies * qubits,
    grid: rounds * (side + Math.ceil(Math.log2(side))), // a row or a column of the square, and its number
    direct: rounds * (place + 1), // a place and its bit, when one sender can talk to the other
    shared, // one parity bit per round, when the random numbers are shared
  };
}

// ---- The lab

const FILES = { '1kB': ['1 kB', 8e3], '1MB': ['1 MB', 8e6], '1GB': ['1 GB', 8e9] } as const;
const percent = (p: number) => Number((100 * p).toPrecision(3)) + '%';
const count = (v: number) => v.toLocaleString('en-US');

function fourBits(value: string, field: string): string {
  if (!/^[01]{4}$/.test(value)) throw new InputError(field + ': enter exactly 4 digits, each 0 or 1.');
  return value;
}

export const mathLab: MathLab = {
  controls: [
    { key: 'x', label: 'Alice’s file', initial: '1011', hint: '4 digits, each 0 or 1.' },
    { key: 'y', label: 'Bob’s file', initial: '0010', hint: '4 digits, each 0 or 1.' },
    { key: 'copies', label: 'Fingerprint copies from each sender', initial: '1', options: ['1', '3', '10', '19'].map((v) => ({ value: v, label: v })) },
    { key: 'size', label: 'File size for the message sizes', initial: '1MB', options: Object.entries(FILES).map(([value, [label]]) => ({ value, label: label + (value === '1kB' ? ' (1,000 bytes)' : '') })) },
  ],
  run: ({ x, y, copies, size }) => {
    fourBits(x, 'Alice’s file');
    fourBits(y, 'Bob’s file');
    const a = encode(x), b = encode(y), k = Number(copies), p = differ(x, y);
    const [name, bits] = FILES[size as keyof typeof FILES], s = sizes(bits);
    return [
      { label: 'Alice’s code word', value: a },
      { label: 'Bob’s code word', value: b },
      { label: 'Places that agree', value: [...a].filter((bit, i) => bit === b[i]).length + ' of 8' },
      { label: 'Overlap of the two fingerprints', value: String(overlap(x, y)) },
      { label: 'One swap test says “different”', value: percent(p) },
      { label: (k === 1 ? 'That one test says' : 'All ' + k + ' tests say') + ' “same”', value: percent((1 - p) ** k) },
      { label: 'Classical, one random place from each: chance to prove a difference', value: percent(naive(x, y)) },
      { label: name + ': quantum, no shared numbers, per sender', value: count(s.quantum) + ' qubits' },
      { label: name + ': classical, no shared numbers, per sender', value: count(s.grid) + ' bits' },
      { label: name + ': classical, one sender talks to the other', value: count(s.direct) + ' bits' },
      { label: name + ': classical with shared random numbers, per sender', value: count(s.shared) + ' bits' },
      { label: 'Precision', value: 'Ideal values, no shots. Sizes are for the simple methods on this page, at 1% error, not the best possible.' },
    ];
  },
};

const choices = ['Never', '62.5% of the time', 'Every time'] as const;
const same = 1 - differ('1011', '0010');
export const guess = makeGuess({
  question: 'Two different files whose fingerprints have overlap 1/2. The referee runs one swap test. How often does it still say “same”?',
  choices,
  answer: same === 0 ? 0 : same === 1 ? 2 : 1,
  why: 'Keep the starting files. One test says “different” with chance 37.5%, so it says “same” the other 62.5% of the time.',
});
