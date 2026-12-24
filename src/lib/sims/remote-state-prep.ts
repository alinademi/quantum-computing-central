// Ideal remote state preparation of one qubit with one shared Bell pair: q0 (Alice), q1 (Bob), left to right.
// Alice knows the target ψ and measures her half in the basis {ψ*, its opposite}; * is the complex conjugate.
// Bit 0: Bob does nothing. Bit 1: Bob applies one fixed fix. Both results are worked out; nothing is sampled.
import { makeGuess } from '../guess.ts';
import { c, add, mul, conj, scale, inner, abs2, norm2, apply1, X, Y, Z, matVec, type State, type Matrix } from '../quantum.ts';
import { defaults, InputError, type MathLab } from './math-lab.ts';

export type Fix = 'z' | 'zx' | 'x';
const h = Math.SQRT1_2;
const tolerance = 1e-10;
const PHI: State = [c(h), c(0), c(0), c(h)];
export const TARGETS: Record<string, { label: string; state: State }> = {
  zero: { label: '|0⟩', state: [c(1), c(0)] },
  plus: { label: '(|0⟩ + |1⟩)/√2', state: [c(h), c(h)] },
  'plus-i': { label: '(|0⟩ + i|1⟩)/√2', state: [c(h), c(0, h)] },
  tilted: { label: '(√3|0⟩ + |1⟩)/2', state: [c(Math.sqrt(3) / 2), c(0.5)] },
  biased: { label: '(3|0⟩ + 4i|1⟩)/5', state: [c(3 / 5), c(0, 4 / 5)] },
};
// Each fix is a half turn of the Bloch sphere. Its circle is the great circle at right angles to the turn axis.
const FIXES: Record<Fix, { gates: Matrix[]; words: string; axis: Matrix }> = {
  z: { gates: [Z], words: 'Z', axis: Z },
  zx: { gates: [Z, X], words: 'Z, then X', axis: Y },
  x: { gates: [X], words: 'X', axis: X },
};

export function prepare(target: State, fix: Fix) {
  if (target.length !== 2 || target.some((z) => !Number.isFinite(z?.re) || !Number.isFinite(z?.im)) || Math.abs(norm2(target) - 1) > tolerance)
    throw new InputError('The target must be a normalized qubit.');
  if (!Object.hasOwn(FIXES, fix)) throw new InputError('Choose a listed fix.');
  const star = target.map(conj);
  const basis: State[] = [star, [scale(conj(star[1]), -1), conj(star[0])]];
  // Bob's part when Alice finds basis state v: Σ_a conj(v[a]) Φ+[a, j].
  const branches = basis.map((v, bit) => {
    const part = [0, 1].map((j) => add(mul(conj(v[0]), PHI[j]), mul(conj(v[1]), PHI[2 + j])));
    const chance = norm2(part);
    const bob = part.map((z) => scale(z, 1 / Math.sqrt(chance)));
    const fixed = bit ? FIXES[fix].gates.reduce((s, gate) => apply1(s, gate, 0), bob) : bob;
    return { bit, chance, bob, fixed, fidelity: abs2(inner(target, fixed)) };
  });
  // Before the bit arrives Bob holds his half of the pair: trace out Alice.
  const before: Matrix = [0, 1].map((i) => [0, 1].map((j) =>
    add(mul(PHI[i], conj(PHI[j])), mul(PHI[2 + i], conj(PHI[2 + j])))));
  return {
    basis, before, branches,
    average: branches.reduce((t, b) => t + b.chance * b.fidelity, 0),
    onCircle: Math.abs(inner(target, matVec(FIXES[fix].axis, target)).re) < tolerance,
  };
}

const num = (x: number) => String(Number(x.toFixed(6)) + 0);
const complex = (z: { re: number; im: number }) =>
  Math.abs(z.im) < 5e-7 ? num(z.re) : num(z.re) + (z.im < 0 ? ' − ' : ' + ') + num(Math.abs(z.im)) + 'i';
const ket = (s: State) => '(' + complex(s[0]) + ')|0⟩ + (' + complex(s[1]) + ')|1⟩';

export const mathLab: MathLab = {
  controls: [
    { key: 'fix', label: 'Agreed fix for bit 1, and the circle it serves', initial: 'zx', options: [
      { value: 'z', label: 'Z: the equator' }, { value: 'zx', label: 'Z, then X: real amplitudes' }, { value: 'x', label: 'X: real |0⟩, imaginary |1⟩' }] },
    { key: 'target', label: 'State Alice wants Bob to hold', initial: 'tilted', options: Object.entries(TARGETS).map(([value, t]) => ({ value, label: t.label })) },
    { key: 'bit', label: 'Alice’s result (the one bit she sends)', initial: '1', options: [{ value: '0', label: '0' }, { value: '1', label: '1' }] },
  ],
  run: ({ fix, target, bit }) => {
    const psi = TARGETS[target].state;
    const r = prepare(psi, fix as Fix);
    const chosen = r.branches[Number(bit)];
    return [
      { label: 'Target state ψ', value: ket(psi) },
      { label: 'Is the target on this fix’s circle?', value: r.onCircle ? 'yes' : 'no' },
      { label: 'Alice measures her half. State for bit 0 (ψ*)', value: ket(r.basis[0]) },
      { label: 'State for bit 1 (at right angles to ψ*)', value: ket(r.basis[1]) },
      { label: 'Chance of each bit', value: num(r.branches[0].chance) + ' and ' + num(r.branches[1].chance) },
      { label: 'Bob’s density matrix before the bit arrives', value: r.before.map((row) => '[' + row.map(complex).join(', ') + ']').join('\n') },
      { label: 'Bob’s qubit for bit ' + bit + ', before the fix', value: ket(chosen.bob) },
      { label: 'Bob’s fix for bit ' + bit, value: chosen.bit ? FIXES[fix as Fix].words : 'nothing' },
      { label: 'Bob’s qubit after the fix', value: ket(chosen.fixed) },
      { label: 'Fidelity |⟨ψ|Bob⟩|² for bit ' + bit, value: num(chosen.fidelity) },
      { label: 'Average fidelity over both bits', value: num(r.average) },
      { label: 'Classical bits sent', value: '1. Teleportation sends 2.' },
      { label: 'Precision', value: 'Ideal values, no shots, rounded to six decimals.' },
    ];
  },
};

const asked = prepare(TARGETS.tilted.state, 'z').branches[1].fidelity;
export const guess = makeGuess({
  question: 'Alice wants Bob to hold (√3|0⟩ + |1⟩)/2. They use the equator fix Z. Her bit is 1 and Bob applies Z. What is the fidelity of his qubit with the target?',
  choices: ['1', '3/4', '0'],
  answer: [1, 0.75, 0].findIndex((f) => Math.abs(asked - f) < tolerance),
  why: 'Set the fix to Z, the state to (√3|0⟩ + |1⟩)/2 and the bit to 1: the fidelity is 0.75. The state is not on the equator. With the fix "Z, then X" it is 1.',
});
