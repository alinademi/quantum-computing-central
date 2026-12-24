// A small reader for a few OpenQASM 3 statements, run exactly. It is not an OpenQASM parser:
// a line it rejects may still be valid OpenQASM.
import { apply1, basis, c, controlled, norm2, H, X, Z, type State } from '../quantum.ts';
import { makeGuess } from '../guess.ts';
import { InputError, type MathLab } from './math-lab.ts';

export const MAX_LINES = 20, MAX_LENGTH = 60;
const ONE_QUBIT = { h: H, x: X, z: Z };

const ONE = /^([hxz])\s+q\s*\[\s*(\d)\s*\]\s*;$/;
const CX = /^cx\s+q\s*\[\s*(\d)\s*\]\s*,\s*q\s*\[\s*(\d)\s*\]\s*;$/;
const MEASURE = /^c\s*\[\s*(\d)\s*\]\s*=\s*measure\s+q\s*\[\s*(\d)\s*\]\s*;$/;
const IF = /^if\s*\(\s*c\s*\[\s*(\d)\s*\]\s*==\s*([01])\s*\)\s*(.+)$/;

/** The program on the page. The reader can change its lines 6 and 9. */
export const program = (gate = 'h q[0];', cond = 'if (c[0] == 1) x q[1];'): string => [
  'OPENQASM 3.1;', 'include "stdgates.inc";', 'qubit[2] q;', 'bit[2] c;', 'reset q;',
  gate, 'cx q[0], q[1];', 'c[0] = measure q[0];', cond, 'c[1] = measure q[1];',
].join('\n');

// One way the measurements can have gone. The squared length of the state is its chance.
type Branch = { state: State; bits: (number | undefined)[] };

/** The exact chance of each result, keyed by the bits c[0], c[1], ... ("-" for a bit never written). */
export function run(source: string): Record<string, number> {
  const lines = source.split('\n');
  if (lines.length > MAX_LINES) throw new InputError(`Use at most ${MAX_LINES} lines.`);
  let version = false, library = false, qubits = 0, size = 0, reset = false, started = false;
  let branches: Branch[] = [{ state: [c(1)], bits: [] }];

  lines.forEach((raw, at) => {
    const fail: (why: string) => never = (why) => { throw new InputError(`Line ${at + 1}: ${why}`); };
    if (raw.length > MAX_LENGTH) fail(`use at most ${MAX_LENGTH} characters.`);
    const line = raw.trim();
    if (!line) return;
    if (!version) {
      if (!/^OPENQASM\s+3(\.[01])?\s*;$/.test(line)) fail('start with OPENQASM 3.1; (this small reader asks for the version line).');
      version = true;
      return;
    }
    const qubit = (text: string) => (Number(text) < qubits ? Number(text) : fail(`q has no qubit ${text}.`));
    const bit = (text: string) => (Number(text) < size ? Number(text) : fail(`c has no bit ${text}.`));
    const needReset = () => { if (!reset) fail('reset q first: OpenQASM 3 does not promise where a qubit starts.'); };

    // A gate line, as a change to a state; undefined when the text is not one.
    const gate = (text: string): ((state: State) => State) | undefined => {
      const one = ONE.exec(text), two = CX.exec(text);
      if (!one && !two) return undefined;
      if (!library) fail('h, x, z and cx come from stdgates.inc: include it first.');
      needReset();
      started = true;
      if (one) {
        const target = qubit(one[2]), matrix = ONE_QUBIT[one[1] as keyof typeof ONE_QUBIT];
        return (state) => apply1(state, matrix, target);
      }
      const control = qubit(two![1]), target = qubit(two![2]);
      if (control === target) fail('cx needs two different qubits.');
      return (state) => controlled(state, X, [control], target);
    };

    let found: RegExpExecArray | null;
    if (/^include\s+"stdgates\.inc"\s*;$/.test(line) && !library) library = true;
    else if ((found = /^qubit\s*\[\s*([1-3])\s*\]\s*q\s*;$/.exec(line)) && !qubits) {
      qubits = Number(found[1]);
      branches = [{ state: basis(qubits, 0), bits: branches[0].bits }];
    } else if ((found = /^bit\s*\[\s*([1-3])\s*\]\s*c\s*;$/.exec(line)) && !size) size = Number(found[1]);
    else if (/^reset\s+q\s*;$/.test(line) && qubits) {
      if (started) fail('this small reader takes reset only before the first gate or measurement.');
      reset = true;
    } else if ((found = MEASURE.exec(line))) {
      const into = bit(found[1]), from = qubit(found[2]);
      needReset();
      started = true;
      branches = branches.flatMap((branch) => [0, 1].map((value) => {
        const bits = [...branch.bits];
        bits[into] = value;
        const state = branch.state.map((z, i) => (((i >> (qubits - 1 - from)) & 1) === value ? z : c(0)));
        return { state, bits };
      })).filter((branch) => norm2(branch.state) > 1e-12);
    } else if ((found = IF.exec(line))) {
      const read = bit(found[1]), wanted = Number(found[2]);
      if (branches.some((branch) => branch.bits[read] === undefined)) fail(`c[${read}] has no value yet: measure into it first.`);
      const then = gate(found[3]);
      if (!then) fail('after the condition this small reader takes one gate line. Your line may still be valid OpenQASM.');
      branches = branches.map((branch) => (branch.bits[read] === wanted ? { ...branch, state: then(branch.state) } : branch));
    } else {
      const apply = gate(line);
      if (!apply) fail('this small reader does not know this line. It may still be valid OpenQASM.');
      branches = branches.map((branch) => ({ ...branch, state: apply(branch.state) }));
    }
  });
  if (!version) throw new InputError('The program is empty.');

  const chances: Record<string, number> = {};
  for (const { state, bits } of branches) {
    const key = Array.from({ length: size }, (_, i) => bits[i] ?? '-').join('');
    chances[key] = (chances[key] ?? 0) + norm2(state);
  }
  return chances;
}

/** The chance that c[i] reads 1. */
export const chanceOne = (chances: Record<string, number>, i: number): number =>
  Object.entries(chances).reduce((sum, [key, p]) => (key[i] === '1' ? sum + p : sum), 0);

const percent = (p: number) => `${Math.round(1000 * p) / 10}%`;

export const mathLab: MathLab = {
  controls: [
    { key: 'gate', label: 'Line 6, before the cx', initial: 'h q[0];', hint: 'Try x q[0]; or leave it empty.' },
    { key: 'cond', label: 'Line 9, the if line', initial: 'if (c[0] == 1) x q[1];', hint: 'Try z q[1]; after the condition, or == 0.' },
  ],
  run: ({ gate, cond }) => {
    const chances = run(program(gate, cond));
    const results = Object.entries(chances).sort(([a], [b]) => a.localeCompare(b));
    return [
      { label: 'Chance c[0] reads 1', value: percent(chanceOne(chances, 0)) },
      { label: 'Chance c[1] reads 1', value: percent(chanceOne(chances, 1)) },
      { label: 'What can be read', value: results.map(([key, p]) => `c[0]=${key[0]}, c[1]=${key[1]}: ${percent(p)}`).join('; ') },
    ];
  },
};

const choices = ['Never', 'Half the time', 'Every time'] as const;
const withZ = chanceOne(run(program('h q[0];', 'if (c[0] == 1) z q[1];')), 1);
export const guess = makeGuess({
  question: 'Change x to z in the if line. How often does c[1] read 1?',
  choices,
  answer: withZ < 1e-9 ? 0 : withZ > 1 - 1e-9 ? 2 : 1,
  why: 'z only changes a sign, which a reading in 0 and 1 cannot see, so q[1] still matches c[0]. Type if (c[0] == 1) z q[1]; in the second box.',
});
