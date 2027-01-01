// "Compare three bits with three qubits": the same eight patterns, visited by three bits and spread over by three qubits. No DOM.
// Qubits start at |000⟩. A Hadamard gate on a qubit gives (|0⟩ + |1⟩)/√2; with h of them, 2^h patterns have the amplitude 1/√(2^h).
export const N = 3;
export const PATTERNS: readonly string[] = Array.from({ length: 2 ** N }, (_, i) => i.toString(2).padStart(N, '0'));

/** The eight amplitudes; `gates` says for each qubit, qubit 0 first, if it had a Hadamard gate. */
export function amplitudes(gates: readonly boolean[]): number[] {
  const spread = gates.filter(Boolean).length;
  return PATTERNS.map((p) => ([...p].every((bit, q) => bit === '0' || gates[q]) ? 1 / Math.sqrt(2 ** spread) : 0));
}
/** One reading of all three qubits. */
export function read(gates: readonly boolean[], random: () => number): string {
  return gates.map((g) => (g && random() < 0.5 ? '1' : '0')).join('');
}

/** What was read, and on how many gates it was. */
export type Reading = { got: string; gates: number } | null;
export function report(visited: number, gates: number, reading: Reading): string {
  const all = 2 ** N;
  if (visited === 1 && !gates && !reading) return 'Both start at 000. How many patterns can three bits show? Flip them and count.';
  const bits = visited === all ? `Bits: all ${all} patterns seen, one at a time.` : `Bits: ${visited} pattern${visited === 1 ? '' : 's'} seen so far.`;
  if (visited === all && reading?.gates === N) return `You read ${reading.got}: ${N} bits, as from the other machine. Both have the same ${all} patterns. Only the qubits had a list of ${all} amplitudes, and reading ended it.`;
  const filled = (h: number, one: string, more: string) => `Qubits: ${2 ** h} of ${all} amplitudes ${h ? more : one} not 0`;
  return `${bits} ${!reading ? `${filled(gates, 'is', 'are')} now.` : `${filled(reading.gates, 'was', 'were')}. You read ${reading.got}, only ${N} bits.`}`;
}
/** The longest reports, for the room the lab keeps. */
export const reports = (): string[] => [report(1, 0, null), report(8, 3, { got: '000', gates: 3 }), report(7, 3, { got: '000', gates: 3 })];
