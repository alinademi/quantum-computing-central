// Three rewrite moves on short circuits of CNOT, RZ and RX: cancel, merge and reorder.
// Every rewrite is judged by comparing the full matrices before and after.
import { c, mul, add, conj, abs, type Matrix } from '../quantum.ts';
import { cx, rotation, fullMatrix, matrixGap, num, type Op } from './gate-lab.ts';
import { layers } from './circuit-cost.ts';
import { makeGuess } from '../guess.ts';
import { type MathLab } from './math-lab.ts';

export type Gate = { name: 'CNOT' | 'RZ' | 'RX'; wires: number[]; deg?: number };
export const cnot = (control: number, target: number): Gate => ({ name: 'CNOT', wires: [control, target] });
export const rz = (wire: number, deg: number): Gate => ({ name: 'RZ', wires: [wire], deg });
export const rx = (wire: number, deg: number): Gate => ({ name: 'RX', wires: [wire], deg });
export const text = (g: Gate): string => g.name === 'CNOT' ? 'CNOT(' + g.wires.join(',') + ')' : g.name + '(' + g.deg + '°) q' + g.wires[0];
export const toOp = (g: Gate): Op => g.name === 'CNOT' ? cx(g.wires[0], g.wires[1]) : rotation(g.name[1], g.deg!, g.wires[0]);

const touches = (a: Gate, b: Gate) => a.wires.some((w) => b.wires.includes(w));
/** True when a listed rule says the two gates may swap. The rules are enough for a swap, not needed for one. */
export function mayPass(a: Gate, b: Gate): boolean {
  if (!touches(a, b)) return true;
  if (a.name === 'CNOT' && b.name === 'CNOT') return a.wires[0] !== b.wires[1] && a.wires[1] !== b.wires[0];
  // An RZ turn passes a CNOT on its control, an RX turn on its target.
  if (a.name === 'CNOT') return b.wires[0] === a.wires[b.name === 'RZ' ? 0 : 1];
  if (b.name === 'CNOT') return a.wires[0] === b.wires[a.name === 'RZ' ? 0 : 1];
  return a.name === b.name;
}

/** 'careless' moves gates without asking a rule, to show the matrix check catching it. */
export type Mode = 'neighbours' | 'rules' | 'careless' | 'drop';
const PASS = { neighbours: (a: Gate, b: Gate) => !touches(a, b), rules: mayPass, careless: () => true };

// Cancel or merge any pair that can be brought side by side, until none is left.
function shrink(ops: Gate[], pass: (a: Gate, b: Gate) => boolean): Gate[] {
  for (let i = 0; i < ops.length; i++) for (let j = i + 1; j < ops.length; j++) {
    const a = ops[i], b = ops[j];
    if (a.name !== b.name || a.wires.join() !== b.wires.join()) continue;
    // Two equal CNOTs vanish. Turns add; a sum of 360° is minus the identity, a global phase.
    const sum = (a.deg ?? 0) + (b.deg ?? 0), made = a.name === 'CNOT' || sum % 360 === 0 ? [] : [{ ...a, deg: sum }];
    const between = ops.slice(i + 1, j), head = ops.slice(0, i), tail = ops.slice(j + 1);
    if (between.every((g) => pass(g, b))) return shrink([...head, ...made, ...between, ...tail], pass);
    if (between.every((g) => pass(a, g))) return shrink([...head, ...between, ...made, ...tail], pass);
  }
  return ops;
}

// Fill one layer at a time with gates that may move to the front. Greedy: not claimed to give the least depth.
function pack(ops: Gate[]): Gate[] {
  const left = [...ops], out: Gate[] = [];
  while (left.length) {
    const layer: Gate[] = [];
    for (let i = 0; i < left.length; i++) {
      if (layer.some((g) => touches(g, left[i])) || !left.slice(0, i).every((g) => mayPass(g, left[i]))) continue;
      layer.push(...left.splice(i--, 1));
    }
    out.push(...layer);
  }
  return out;
}

const SMALL = 3; // degrees
export function rewrite(ops: Gate[], mode: Mode): { after: Gate[]; dropped: Gate[] } {
  const pass = PASS[mode === 'drop' ? 'rules' : mode];
  let after = shrink(ops, pass);
  const small = (g: Gate) => mode === 'drop' && g.deg !== undefined && Math.abs(g.deg) < SMALL;
  const dropped = after.filter(small);
  if (dropped.length) after = shrink(after.filter((g) => !small(g)), pass);
  return { after: mode === 'rules' || mode === 'drop' ? pack(after) : after, dropped };
}

/** Largest entry difference as they stand, and after the one global phase that fits best in total squared difference. */
export function compare(n: number, before: Gate[], after: Gate[]): { raw: number; gap: number } {
  const a = fullMatrix(n, before.map(toOp)), b: Matrix = fullMatrix(n, after.map(toOp));
  const overlap = b.reduce((t, row, i) => row.reduce((s, z, j) => add(s, mul(conj(z), a[i][j])), t), c(0));
  const size = abs(overlap), phase = size > 1e-12 ? c(overlap.re / size, overlap.im / size) : c(1);
  return { raw: matrixGap(a, b), gap: matrixGap(a, b.map((row) => row.map((z) => mul(phase, z)))) };
}

export const depth = (n: number, ops: Gate[]): number => Math.max(0, ...layers(ops.map(toOp), n));
/** For turns of at most 180°, the operator distance to the identity after the best phase is 2 sin(θ/4). Errors add at most. */
export const bound = (dropped: Gate[]): number => dropped.reduce((t, g) => t + 2 * Math.sin((Math.abs(g.deg!) * Math.PI) / 180 / 4), 0);

export const CIRCUITS = {
  hidden: { label: 'Two CNOTs with turns between', n: 2, ops: [cnot(0, 1), rz(0, 90), rx(1, 90), cnot(0, 1)] },
  layers: { label: 'Four CNOTs that all commute', n: 4, ops: [cnot(0, 1), cnot(0, 2), cnot(3, 2), cnot(3, 1)] },
  stay: { label: 'Two equal CNOTs with another between', n: 3, ops: [cnot(0, 1), cnot(1, 2), cnot(0, 1)] },
  small: { label: 'Two half turns and a small turn', n: 2, ops: [rz(0, 180), cnot(0, 1), rz(0, 180), rz(1, 2.8125)] },
};
export type CircuitName = keyof typeof CIRCUITS;
const REWRITES: [Mode, string][] = [
  ['neighbours', 'Only gates side by side'],
  ['rules', 'Also move gates that a rule lets pass'],
  ['careless', 'Move gates without asking a rule (a mistake)'],
  ['drop', 'Use the rules, then drop turns under 3°'],
];

export function judge(name: CircuitName, mode: Mode) {
  const { n, ops } = CIRCUITS[name], { after, dropped } = rewrite(ops, mode), { raw, gap } = compare(n, ops, after);
  const verdict = raw < 1e-12 ? 'Exactly the same matrix' : gap < 1e-12 ? 'The same up to a global phase'
    : dropped.length ? 'Not equal: close, within the bound below' : 'Not equal: this rewrite is wrong';
  const count = (list: Gate[]) => ({ gates: list.length, cnots: list.filter((g) => g.name === 'CNOT').length, depth: depth(n, list) });
  return { ops, after, dropped, raw, gap, verdict, before: count(ops), now: count(after) };
}

export const mathLab: MathLab = {
  controls: [
    { key: 'circuit', label: 'Circuit', initial: 'hidden', options: (Object.keys(CIRCUITS) as CircuitName[]).map((value) => ({ value, label: CIRCUITS[value].label })) },
    { key: 'rewrite', label: 'Rewrite', initial: 'neighbours', options: REWRITES.map(([value, label]) => ({ value, label })) },
  ],
  run: ({ circuit, rewrite: mode }) => {
    const r = judge(circuit as CircuitName, mode as Mode), change = (a: number, b: number) => a + ' before, ' + b + ' after';
    return [
      { label: 'Before', value: r.ops.map(text).join(', ') },
      { label: 'After', value: r.after.map(text).join(', ') || 'no gates' },
      { label: 'Gates', value: change(r.before.gates, r.now.gates) },
      { label: 'CNOT gates', value: change(r.before.cnots, r.now.cnots) },
      { label: 'Layers (depth)', value: change(r.before.depth, r.now.depth) },
      { label: 'Largest difference between the two full matrices, after one global phase', value: num(Number(r.gap.toPrecision(3))) },
      { label: 'Verdict', value: r.verdict },
      ...(r.dropped.length ? [{ label: 'Proven limit on the change of any outcome probability', value: num(Number(bound(r.dropped).toPrecision(3))) }] : []),
    ];
  },
};

// The answer is the number of CNOTs the rules remove from the first circuit.
const first = judge('hidden', 'rules'), removed = first.before.cnots - first.now.cnots;
export const guess = makeGuess({
  question: 'Two equal CNOTs have a Z turn on the control and an X turn on the target between them. How many of the two CNOTs can be removed?',
  choices: ['None', 'Only one', 'Both'],
  answer: removed,
  why: 'Each turn may pass the CNOT, so the two CNOTs can be brought side by side, where they cancel. Pick “Two CNOTs with turns between” and “Also move gates that a rule lets pass”.',
});
