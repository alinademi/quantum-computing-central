// Sort the cases (#629): which circuits the Gottesman-Knill theorem covers. The three conditions on the
// start, the gates and the measurement are computed from their matrices at build time.
import { H, I, S, T, X, Y, Z, add, c, dagger, expi, kron, matMul, matVec, scale, type Matrix, type State } from '../quantum.ts';
import { control } from '../sims/gate-lab.ts';

const gates: Record<string, Matrix> = { H, S, X, CNOT: control(X), CZ: control(Z), T, Toffoli: control(X, 2) };
export const gateNames = Object.keys(gates);

const times = (m: Matrix, k: number) => m.map(row => row.map(v => scale(v, k)));
const near = (a: Matrix, b: Matrix) => a.every((row, i) => row.every((v, j) => Math.abs(v.re - b[i][j].re) < 1e-12 && Math.abs(v.im - b[i][j].im) < 1e-12));
/** All Pauli strings on n qubits, the identity first. */
const paulis = (n: number): Matrix[] => n === 1 ? [I, X, Y, Z] : paulis(n - 1).flatMap(p => [I, X, Y, Z].map(q => kron(p, q)));
const isPauli = (m: Matrix) => paulis(Math.log2(m.length)).some(p => near(m, p) || near(m, times(p, -1)));

/** A Clifford gate maps every Pauli string to a Pauli string with a sign. */
export function isClifford(name: string): boolean {
  if (!Object.hasOwn(gates, name)) throw new Error('Unknown gate: ' + name);
  const u = gates[name];
  return paulis(Math.log2(u.length)).every(p => isPauli(matMul(matMul(u, p), dagger(u))));
}

/** A one-qubit state is a stabilizer state when ±X, ±Y or ±Z leaves it unchanged. */
const isStabilizer = (state: State) => [X, Y, Z].flatMap(p => [p, times(p, -1)])
  .some(p => matVec(p, state).every((v, i) => Math.abs(v.re - state[i].re) < 1e-12 && Math.abs(v.im - state[i].im) < 1e-12));

const zero: State = [c(1), c(0)];
const magic: State = [c(Math.SQRT1_2), scale(expi(Math.PI / 4), Math.SQRT1_2)]; // T|+⟩
const half: Matrix = times(X.map((row, i) => row.map((v, j) => add(v, Z[i][j]))), Math.SQRT1_2); // (X + Z)/√2

type Case = { text: string; start: State; gates: string[]; measure: Matrix; reason: string };
const cases: Case[] = [
  {
    text: '100 qubits start at |0⟩. One H, then 99 CNOT gates link them all. Measure Z on each qubit.',
    start: zero, gates: ['H', 'CNOT'], measure: Z,
    reason: 'H and CNOT are Clifford gates, |0⟩ is a stabilizer state and Z is a Pauli measurement. How much entanglement there is does not matter.',
  },
  {
    text: 'One qubit starts at |0⟩. Apply H, then T, then H. Measure Z.',
    start: zero, gates: ['H', 'T'], measure: Z,
    reason: 'T is not a Clifford gate. This circuit is still easy to simulate: one qubit has only 2 amplitudes.',
  },
  {
    text: 'Qubits start at |0⟩. Between Clifford gates, some qubits are measured in Z, and a fast classical rule (polynomial time) uses the results to choose the next Clifford gates.',
    start: zero, gates: ['H', 'S', 'CNOT', 'CZ'], measure: Z,
    reason: 'The theorem allows Pauli measurements and classical feed-forward that takes polynomial time.',
  },
  {
    text: 'Every qubit starts in the state T|+⟩. Then come Clifford gates and Z measurements.',
    start: magic, gates: ['H', 'CNOT'], measure: Z,
    reason: 'T|+⟩ is not a stabilizer state, so the start breaks a condition. The theorem does not say how hard this is.',
  },
  {
    text: 'Qubits start at |0⟩. Clifford gates run. At the end, measure (X + Z)/√2 on one qubit.',
    start: zero, gates: ['H', 'CNOT'], measure: half,
    reason: '(X + Z)/√2 is not a Pauli observable. This one is still easy: its expectation is (⟨X⟩ + ⟨Z⟩)/√2, and the rules of the theorem give both.',
  },
  {
    text: 'Qubits start at |0⟩. The only gates are X, CNOT and Toffoli. Measure Z on each qubit.',
    start: zero, gates: ['X', 'CNOT', 'Toffoli'], measure: Z,
    reason: 'Toffoli is not a Clifford gate. This circuit is still easy: from |0⟩ these gates only flip bits, so a computer can track them.',
  },
];

export const sortCases = {
  title: 'Sort the cases',
  task: 'For each circuit, pick whether the Gottesman–Knill theorem covers it.',
  note: 'The theorem says when a fast classical simulation is sure. It says nothing about the other circuits.',
  bins: ['Covered: a fast classical simulation is sure', 'Not covered: the theorem does not say'],
  cards: cases.map(item => {
    const covered = isStabilizer(item.start) && item.gates.every(isClifford) && isPauli(item.measure);
    return { text: item.text, answer: covered ? 0 : 1, reason: `${covered ? 'It is covered: ' : 'It is not covered: '}${item.reason}` };
  }),
};
