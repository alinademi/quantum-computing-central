import test from 'node:test';
import assert from 'node:assert/strict';
import { c, conj, expi, scale, inner, abs2, type State } from '../quantum.ts';
import { prepare, mathLab, guess, TARGETS, type Fix } from './remote-state-prep.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const h = Math.SQRT1_2;
function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`); }
const overlap = (a: State, b: State) => abs2(inner(a, b));
const state = (theta: number, phi: number): State => [c(Math.cos(theta / 2)), scale(expi(phi), Math.sin(theta / 2))];
// Bloch vector from the amplitudes.
const bloch = ([a, b]: State) => ({
  x: 2 * (a.re * b.re + a.im * b.im), y: 2 * (a.re * b.im - a.im * b.re), z: abs2(a) - abs2(b),
});
const orthogonal = ([a, b]: State): State => [scale(conj(b), -1), conj(a)];
const FIXES: Fix[] = ['z', 'zx', 'x'];
const AXIS = { z: 'z', zx: 'y', x: 'x' } as const;
const many: State[] = [0, 0.4, 1.1, Math.PI / 2, 2.3, Math.PI].flatMap((t) => [0, 0.9, Math.PI / 2, 2.5, Math.PI, 4.4].map((p) => state(t, p)));

test('Given any target, then each bit has chance 1/2, Bob gets the target or its opposite, and before the bit he holds I/2', () => {
  for (const target of many) {
    const r = prepare(target, 'z');
    r.branches.forEach((b) => near(b.chance, 0.5));
    near(overlap(r.branches[0].bob, target), 1);
    near(overlap(r.branches[1].bob, orthogonal(target)), 1);
    r.before.forEach((row, i) => row.forEach((z, j) => { near(z.re, i === j ? 0.5 : 0); near(z.im, 0); }));
    // Alice's two measurement states are the conjugates, and are at right angles.
    near(overlap(r.basis[0], target.map(conj)), 1);
    near(overlap(r.basis[0], r.basis[1]), 0);
  }
});

test('Given any target and fix, then bit 0 is exact and bit 1 has fidelity 1 − (n·r)²', () => {
  for (const target of many) for (const fix of FIXES) {
    const [zero, one] = prepare(target, fix).branches;
    near(zero.fidelity, 1);
    near(one.fidelity, 1 - bloch(target)[AXIS[fix]] ** 2);
    near(overlap(one.fixed, target), one.fidelity);
    near(prepare(target, fix).average, (zero.fidelity + one.fidelity) / 2);
  }
});

test('Given a target on the agreed great circle, then both bits are exact', () => {
  for (const angle of [0, 0.3, 1, 2, 3.5, 5]) {
    const circle: Record<Fix, State> = {
      z: [c(h), scale(expi(angle), h)],
      zx: [c(Math.cos(angle / 2)), c(Math.sin(angle / 2))],
      x: [c(Math.cos(angle / 2)), c(0, Math.sin(angle / 2))],
    };
    for (const fix of FIXES) for (const b of prepare(circle[fix], fix).branches) near(b.fidelity, 1);
  }
});

test('the numbers in the worked example and the lab menu', () => {
  const tilted = TARGETS.tilted.state;
  near(tilted[0].re, Math.sqrt(3) / 2); near(tilted[1].re, 0.5);
  near(prepare(tilted, 'zx').average, 1);
  near(prepare(tilted, 'z').branches[1].fidelity, 0.75);
  near(prepare(tilted, 'z').average, 7 / 8);
  near(prepare(TARGETS.zero.state, 'z').branches[1].fidelity, 0);
  near(prepare(TARGETS.biased.state, 'x').average, 1);
});

test('all 30 lab settings run; the rows match the sim', () => {
  assert.deepEqual(mathLab.controls.map((x) => x.options!.map((o) => o.value)), [['z', 'zx', 'x'], ['zero', 'plus', 'plus-i', 'tilted', 'biased'], ['0', '1']]);
  let count = 0;
  for (const fix of FIXES) for (const target of Object.keys(TARGETS)) for (const bit of ['0', '1']) {
    const rows = runMathLab(mathLab, { fix, target, bit });
    const find = (start: string) => rows.find((r) => r.label.startsWith(start))!.value;
    const want = prepare(TARGETS[target].state, fix).branches[Number(bit)].fidelity;
    near(Number(find('Fidelity')), Math.round(want * 1e6) / 1e6);
    assert.equal(find('Chance of each bit'), '0.5 and 0.5');
    assert.equal(find('Is the target on this fix’s circle'), prepare(TARGETS[target].state, fix).onCircle ? 'yes' : 'no');
    count++;
  }
  assert.equal(count, 30);
  assert.deepEqual(defaults(mathLab), { fix: 'zx', target: 'tilted', bit: '1' });
});

// Many qubits, column method: m = n·2^n columns of n pairs; a column works with chance 2^−n.
test('the 10-qubit numbers on the page', () => {
  const n = 10, columns = n * 2 ** n;
  assert.equal(columns, 10240);
  assert.equal(Math.ceil(Math.log2(columns + 1)), 14); // the column number, or "none worked"
  assert.equal(14 + 2 * n, 34);
  const fail = (1 - 2 ** -n) ** columns;
  assert.ok(fail < Math.exp(-n) && Math.abs(fail - 0.0000452) < 1e-7, String(fail));
  assert.equal(n * columns, 102400);
});

test('Guess, input errors and invalid targets', () => {
  assert.equal(guess.choices[guess.answer], '3/4');
  const d = defaults(mathLab);
  for (const v of [{ ...d, fix: 'y' }, { ...d, target: 'x' }, { ...d, bit: '2' }, { fix: 'z' }, { ...d, extra: '1' }])
    assert.throws(() => runMathLab(mathLab, v), InputError);
  for (const s of [[c(1)], [c(1), c(1)], [c(0), c(0)], [c(NaN), c(1)], [c(Infinity), c(0)]]) assert.throws(() => prepare(s, 'z'), InputError);
  assert.throws(() => prepare([c(1), c(0)], 'no' as Fix), InputError);
});
