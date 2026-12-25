// Texts of the simulation-memory lab. They live here because reviewed lessons track classical-simulation.ts.
import { makeGuess } from '../guess.ts';
import { formatBytes, memory, storage } from './classical-simulation.ts';

const powers: Record<string, number> = { PiB: 50, TiB: 40, GiB: 30, MiB: 20, KiB: 10 };
/** formatBytes with "≈" when its three decimals are not the exact size. */
export function sizeText(bytes: bigint): string {
  const text = formatBytes(bytes), power = powers[text.split(' ')[1]];
  return (power && bytes * 1000n % 2n ** BigInt(power) ? '≈ ' : '') + text;
}
/** The exact chances of these five states that are multiples of 1/64 print in full; the rest keep two digits. */
export function chanceText(p: number): string {
  const n = Math.round(p * 64);
  return Math.abs(p * 64 - n) < 1e-10 ? n / 64 * 100 + '%' : '≈ ' + Number((p * 100).toPrecision(2)) + '%';
}
export function stabilizerText(n: number, shape: string): string {
  const m = memory(n, shape);
  return m.stabilizer ? 'Stabilizer rules: ' + m.generatorBytes + ' bytes for ' + n + ' rules of ' + (2 * n + 1) + ' bits.' : 'Not a stabilizer state, so it has no such list of rules. Its bond dimension is still 1.';
}
export function readout(n: number, shape: string, basis: string, counts: number[], p: number[]): string {
  return 'Started as |0000⟩, prepared ' + shape + '. For ' + n + ' qubits the bond dimension at the middle cut is ' + memory(n, shape).bond.toLocaleString('en-US') + '. '
    + counts.reduce((a, b) => a + b, 0) + ' four-qubit shots in ' + basis + (basis === 'X' ? ' (0 means +, 1 means −)' : '') + ': '
    + counts.map((v, i) => p[i] > 1e-12 ? i.toString(2).padStart(4, '0') + ' ' + v + ' (ideal ' + chanceText(p[i]) + ')' : '').filter(Boolean).join('; ') + '.';
}
const forty = formatBytes(storage(40)).split(' (')[0];
export const guess = makeGuess({
  question: 'A full list for 30 qubits takes 16 GiB. How much does a full list for 40 qubits take?',
  choices: ['About 21 GiB', '160 GiB', '16 TiB'],
  answer: ['About 21 GiB', '160 GiB', '16 TiB'].indexOf(forty),
  why: 'Ten more qubits double the list ten times, a factor of 1,024. Set “Number of qubits” to 40 and read the Dense line.',
});
