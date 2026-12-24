// Writes a few small circuits as QIR 2.0, Base Profile. Our own generator, following
// qir-spec at commit b1dd5bef0c4e0a6b987c86e67291ca9848b2ae7c, specification/profiles/Base_Profile.md.
// It is not a QIR checker: it knows only h, x, cnot, mz and "act if a result is 1".
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export type Gate = ['h', number] | ['x', number] | ['cnot', number, number];
export type Op = Gate | ['mz', number, number] | ['if', number, Gate];

export const PROGRAMS = {
  bell: { label: 'Bell pair', ops: [['h', 0], ['cnot', 0, 1], ['mz', 0, 0], ['mz', 1, 1]] as Op[] },
  flip: { label: 'Bell pair, one flip', ops: [['h', 0], ['cnot', 0, 1], ['x', 1], ['mz', 0, 0], ['mz', 1, 1]] as Op[] },
  branch: { label: 'Flip only if 1', ops: [['h', 0], ['mz', 0, 0], ['if', 0, ['x', 1]], ['mz', 1, 1]] as Op[] },
  reuse: { label: 'Gate after measuring', ops: [['h', 0], ['mz', 0, 0], ['h', 0], ['mz', 0, 1]] as Op[] },
};

const qubitsOf = (op: Op): number[] =>
  op[0] === 'cnot' ? [op[1], op[2]] : op[0] === 'if' ? qubitsOf(op[2]) : [op[1]];

/** Why the Base Profile cannot hold these steps, or '' when it can. */
export function outside(ops: Op[]): string {
  const measured = new Set<number>();
  for (const op of ops) {
    if (op[0] === 'if') return 'it acts on a result, and Base Profile branches must be unconditional';
    if (qubitsOf(op).some((q) => measured.has(q))) return 'it uses a qubit after measuring it';
    if (op[0] === 'mz') measured.add(op[1]);
  }
  return '';
}

const at = (n: number, extra = '') => (n === 0 ? `ptr ${extra}null` : `ptr ${extra}inttoptr (i64 ${n} to ptr)`);
const NAME = { h: '__quantum__qis__h__body', x: '__quantum__qis__x__body', cnot: '__quantum__qis__cnot__body' };

function call(op: Gate | ['mz', number, number]): string {
  if (op[0] === 'mz') return `call void @__quantum__qis__mz__body(${at(op[1])}, ${at(op[2], 'writeonly ')})`;
  return `call void @${NAME[op[0]]}(${op.slice(1).map((q) => at(q as number)).join(', ')})`;
}

export const sizes = (ops: Op[]) => ({
  qubits: 1 + Math.max(...ops.flatMap(qubitsOf)),
  results: ops.filter((op) => op[0] === 'mz').length,
});

/** The whole file. Only for steps the Base Profile can hold. */
export function listing(ops: Op[]): string {
  const why = outside(ops);
  if (why) throw new InputError(`Outside the Base Profile: ${why}.`);
  const gates = ops.filter((op): op is Gate => op[0] !== 'mz' && op[0] !== 'if');
  const measures = ops.filter((op): op is ['mz', number, number] => op[0] === 'mz');
  const { qubits, results } = sizes(ops);
  const labels = ['t0', ...measures.map((_, i) => `r${i}`)];
  const block = (lines: string[]) => lines.map((line) => `  ${line}`);
  return [
    ...labels.map((label, i) => `@${i} = internal constant [3 x i8] c"${label}\\00"`),
    '',
    'define i64 @main() #0 {',
    'entry:',
    ...block(['call void @__quantum__rt__initialize(ptr null)', 'br label %body']),
    'body:',
    ...block([...gates.map(call), 'br label %measurements']),
    'measurements:',
    ...block([...measures.map(call), 'br label %output']),
    'output:',
    ...block([
      `call void @__quantum__rt__tuple_record_output(i64 ${results}, ptr @0)`,
      ...measures.map((m, i) => `call void @__quantum__rt__result_record_output(${at(m[2])}, ptr @${i + 1})`),
      'ret i64 0',
    ]),
    '}',
    '',
    ...[...new Set(gates.map((g) => g[0]))].map((name) => `declare void @${NAME[name]}(${name === 'cnot' ? 'ptr, ptr' : 'ptr'})`),
    'declare void @__quantum__qis__mz__body(ptr, ptr writeonly) #1',
    'declare void @__quantum__rt__initialize(ptr)',
    'declare void @__quantum__rt__tuple_record_output(i64, ptr)',
    'declare void @__quantum__rt__result_record_output(ptr, ptr)',
    '',
    `attributes #0 = { "entry_point" "qir_profiles"="base_profile" "output_labeling_schema"="labels" "required_num_qubits"="${qubits}" "required_num_results"="${results}" }`,
    'attributes #1 = { "irreversible" }',
    '',
    '!llvm.module.flags = !{!0, !1, !2, !3}',
    '!0 = !{i32 1, !"qir_major_version", i32 2}',
    '!1 = !{i32 7, !"qir_minor_version", i32 0}',
    '!2 = !{i32 1, !"dynamic_qubit_management", i1 false}',
    '!3 = !{i32 1, !"dynamic_result_management", i1 false}',
  ].join('\n');
}

const words = (op: Op): string =>
  op[0] === 'mz' ? `measure q${op[1]} into r${op[2]}`
    : op[0] === 'if' ? `if r${op[1]} is 1: ${words(op[2])}`
      : `${op[0]} ${op.slice(1).map((q) => `q${q}`).join(' ')}`;

export const mathLab: MathLab = {
  controls: [{
    key: 'program', label: 'Circuit', initial: 'bell', hint: 'Small circuits on one or two qubits.',
    options: Object.entries(PROGRAMS).map(([value, p]) => ({ value, label: p.label })),
  }],
  run: (values) => {
    if (!Object.hasOwn(PROGRAMS, values.program)) throw new InputError('Choose one of the circuits.');
    const { ops } = PROGRAMS[values.program as keyof typeof PROGRAMS];
    const why = outside(ops);
    const calls = why ? '' : ops.map((op) => call(op as Gate).replace('call void @__quantum__qis__', '')).join('; ');
    return [
      { label: 'Steps', value: ops.map(words).join('; ') },
      { label: 'Base Profile', value: why ? `Cannot hold it: ${why}.` : 'Can hold it.' },
      { label: 'QIR calls (names start __quantum__qis__)', value: why ? 'Not written here.' : calls },
      { label: 'Qubits and results', value: `${sizes(ops).qubits} and ${sizes(ops).results}` },
    ];
  },
};

const choices = ['Yes', 'No'];
export const guess = makeGuess({
  question: 'A program applies X only if a measurement gave 1. Can the Base Profile hold it?',
  choices,
  answer: outside(PROGRAMS.branch.ops) ? 1 : 0,
  why: 'Base Profile branches must be unconditional. The Adaptive Profile, another profile of the same specification, allows acting on a result.',
});
