// Four views of a one-qubit state (#376): words, ket, density matrix and circuit, all from one calculation.
// Gate golf (gate-golf.ts) uses the same moves, ket text and circuit drawing. Record: docs/audits/tools-376-381.md.
import { basis, apply1, cnot, H, X, Z, S, T, c, mul, conj, abs, abs2, arg, type C, type State } from './quantum.ts';

const gates = { H, X, Z, S, T };
export const viewGates = ['H', 'X', 'Z', 'S', 'T'] as const;
export const maxViewGates = 4;

// ---- Moves: 'H0' is H on wire q0, 'CNOT01' is CNOT with control q0 and target q1.
export function parseMove(move: string, wires: number): { gate: string; on: number[] } {
  const m = /^(?:([HXZST])([01])|(CNOT)([01])([01]))$/.exec(move);
  const on = m ? (m[1] ? [Number(m[2])] : [Number(m[4]), Number(m[5])]) : [];
  if (!m || on.some(q => q >= wires) || new Set(on).size !== on.length) throw new RangeError('invalid move: ' + move);
  return { gate: m[1] ?? m[3], on };
}
/** The state after the moves, from all zeros, by the site's simulator. */
export const run = (moves: readonly string[], wires: number): State => moves.reduce((state, move) => {
  const { gate, on } = parseMove(move, wires);
  return gate === 'CNOT' ? cnot(state, on[0], on[1]) : apply1(state, gates[gate as keyof typeof gates], on[0]);
}, basis(wires, 0));

/** One change to a list of moves: add a gate, 'undo' or 'reset'. A change that cannot be made gives a sentence instead. */
export function change(moves: readonly string[], action: string, allowed: readonly string[], max: number, refusal: string): { moves: string[]; error?: string } {
  const same = (error: string) => ({ moves: [...moves], error });
  if (action === 'reset') return { moves: [] };
  if (action === 'undo') return moves.length ? { moves: moves.slice(0, -1) } : same('There is nothing to undo.');
  if (!allowed.includes(action)) return same(refusal);
  if (moves.length >= max) return same(`At most ${max} gates fit here. Use Undo or Reset first.`);
  return { moves: [...moves, action] };
}
export const step = (moves: readonly string[], action: string) => change(moves, action, viewGates, maxViewGates, 'That gate is not in this tool.');

// ---- Numbers as text. A number within TOL of one in a list is printed exactly, otherwise rounded.
const TOL = 1e-9;
type Names = [number, string][];
const sizes: Names = [[1, '1'], [Math.SQRT1_2, '1/√2'], [0.5, '1/2'], [Math.cos(Math.PI / 8), 'cos(π/8)'], [Math.sin(Math.PI / 8), 'sin(π/8)']];
const squares: Names = [[0, '0'], [1, '1'], [0.5, '1/2'], [0.25, '1/4'], [Math.SQRT2 / 4, '√2/4'], [(2 + Math.SQRT2) / 4, '(2+√2)/4'], [(2 - Math.SQRT2) / 4, '(2−√2)/4']];
const name = (list: Names, x: number) => list.find(([v]) => Math.abs(v - x) < TOL)?.[1];
/** The phase of a, in eighths of a turn (0 to 7), or undefined if it is not a whole number of them. */
function eighth(a: C): number | undefined {
  const turns = arg(a) / (Math.PI / 4), k = Math.round(turns);
  return Math.abs(turns - k) < TOL ? (k + 8) % 8 : undefined;
}
const phases = ['', 'e^(iπ/4)', 'i', 'e^(i3π/4)', '−', 'e^(−i3π/4)', '−i', 'e^(−iπ/4)'];
const fixed = (x: number) => x.toFixed(3).replace('-', '−');

/** Drops the global phase: the first amplitude that is not zero becomes real and positive. */
export function unphase(state: State): State {
  const lead = state.find(a => abs(a) > TOL)!;
  const turn = conj(c(lead.re / abs(lead), lead.im / abs(lead)));
  return state.map(a => mul(a, turn));
}

/** A ket, from a state whose global phase is already dropped. */
export function ketText(state: State): string {
  const wires = Math.log2(state.length);
  let text = '';
  state.forEach((a, i) => {
    if (abs(a) <= TOL) return;
    const size = name(sizes, abs(a)), k = eighth(a);
    let minus = false, body: string;
    if (size !== undefined && k !== undefined) {
      minus = k === 4 || k === 6;
      const turn = phases[minus ? k - 4 : k];
      const value = size === '1' ? '' : /^(1\/|√)/.test(size) ? `(${size})` : size;
      body = [turn, value].filter(Boolean).join(' ');
    } else if (Math.abs(a.im) <= TOL) {
      minus = a.re < 0;
      body = fixed(Math.abs(a.re));
    } else body = `(${fixed(a.re)}${a.im < 0 ? '−' : '+'}${fixed(Math.abs(a.im))}i)`;
    text += `${text ? (minus ? ' − ' : ' + ') : minus ? '−' : ''}${body}|${i.toString(2).padStart(wires, '0')}⟩`;
  });
  return text;
}

/** One entry of the density matrix, a times the conjugate of b. */
function entry(a: C, b: C): string {
  const z = mul(a, conj(b));
  if (abs(z) <= TOL) return '0';
  const size = name(squares, abs(z))!, k = eighth(z)!;
  if (size === '1') return phases[k] === '−' ? '−1' : phases[k] || '1';
  if (k === 0) return size;
  if (k === 4) return '−' + size;
  if (size.startsWith('1/')) return phases[k] + size.slice(1);
  return phases[k] + (k % 2 ? ' ' : '') + size;
}

const angles = ['0', 'π/4 (45°)', 'π/2 (90°)', '3π/4 (135°)', 'π (180°)', '−3π/4 (−135°)', '−π/2 (−90°)', '−π/4 (−45°)'];
function chance(p: number): string {
  const percent = 100 * p;
  return `${name(squares, p)} (${Math.abs(percent - Math.round(percent)) < TOL ? Math.round(percent) : 'about ' + percent.toFixed(2)}%)`;
}

/** All four views of the state that up to 4 gates make from |0⟩. */
export function views(list: readonly string[]) {
  if (list.length > maxViewGates || list.some(g => !(viewGates as readonly string[]).includes(g))) throw new RangeError('invalid gate list');
  const moves = list.map(g => g + '0');
  const state = unphase(run(moves, 1));
  const [a, b] = state;
  const chances = state.map(x => chance(abs2(x)));
  const relative = abs(a) <= TOL || abs(b) <= TOL
    ? 'No relative phase: only one of the two amplitudes is not zero.'
    : eighth(b) === 0 ? 'Relative phase: 0. The two amplitudes point the same way.'
      : `Relative phase: ${angles[eighth(b)!]}. The amplitude of 1 is turned by this angle from the amplitude of 0.`;
  return {
    state,
    chances,
    words: [`Chance of reading 0: ${chances[0]}.`, `Chance of reading 1: ${chances[1]}.`, relative],
    ket: ketText(state),
    matrix: state.map(x => state.map(y => entry(x, y))),
    moves,
  };
}

// ---- The circuit drawing, shared with gate golf.
const gateWords = (move: string, wires: number) => {
  const { gate, on } = parseMove(move, wires);
  return gate === 'CNOT' ? `CNOT with control q${on[0]} and target q${on[1]}` : wires === 1 ? gate : `${gate} on q${on[0]}`;
};
export const circuitLabel = (moves: readonly string[], wires: number) =>
  `Circuit: start at ${'0'.repeat(wires)}` + (moves.length ? moves.map(m => ', then ' + gateWords(m, wires)).join('') + '.' : '. No gate yet.');

/** SVG markup for the circuit. Its text comes only from checked moves. Colors come from .circuit in the page's styles. */
export function circuitSvg(moves: readonly string[], wires: number): string {
  const y = (q: number) => 24 + 40 * q, width = 48 + 40 * Math.max(moves.length, 2), height = 8 + 40 * wires;
  let out = '';
  for (let q = 0; q < wires; q++) out += `<text x="2" y="${y(q) + 4}">|0⟩</text><path d="M30 ${y(q)}H${width - 4}"/>`;
  moves.forEach((move, i) => {
    const { gate, on } = parseMove(move, wires), x = 56 + 40 * i;
    if (gate !== 'CNOT') out += `<rect x="${x - 14}" y="${y(on[0]) - 14}" width="28" height="28" rx="4"/><text class="gate" x="${x}" y="${y(on[0]) + 4}" text-anchor="middle">${gate}</text>`;
    else out += `<path d="M${x} ${y(on[0])}V${y(on[1])}"/><circle class="control" cx="${x}" cy="${y(on[0])}" r="5"/><circle cx="${x}" cy="${y(on[1])}" r="11"/><path d="M${x - 11} ${y(on[1])}h22M${x} ${y(on[1]) - 11}v22"/>`;
  });
  return `<svg class="circuit" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${circuitLabel(moves, wires)}">${out}</svg>`;
}
