import test from 'node:test';
import assert from 'node:assert/strict';
import { c, abs2, inner, norm2, type State, type Matrix } from '../quantum.ts';
import { startState, odds, NAMED } from './bases.ts';
import { eigenvalues } from './separability.ts';
import { STRENGTHS, probed, kept, errorChance, spyGuess, averages, unseen, mathLab, guess } from './bb84.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const bits = [0, 1] as const;
const spies = ['none', 'weak', 'medium', 'copy'] as const;
function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-10, `${a} != ${b}`); }
// Alice's four states, named by hand: basis '0' is 0/1, basis '1' is +/−.
const alice = (bit: 0 | 1, basis: '0' | '1') => startState(basis === '0' ? (bit ? '1' : '0') : (bit ? '-' : '+'));
// The probe written out by hand: sent |0⟩ leaves the spy qubit at |0⟩, sent |1⟩ turns it by γ. Order: sent, spy.
const byHand = (psi: State, degrees: number): State => {
  const h = (degrees * Math.PI) / 360;
  return [psi[0], c(0), c(psi[1].re * Math.cos(h)), c(psi[1].re * Math.sin(h))];
};
const row = (values: Record<string, string>, start: string) =>
  runMathLab(mathLab, values).find((r) => r.label.startsWith(start))!.value;

test('Given each spy strength, then the probe state is the one written by hand and keeps norm 1', () => {
  assert.deepEqual(STRENGTHS, { none: 0, weak: 45, medium: 90, copy: 180 });
  for (const g of Object.values(STRENGTHS)) for (const bit of bits) for (const basis of ['0', '1'] as const) {
    const s = probed(g, bit, basis), want = byHand(alice(bit, basis), g);
    s.forEach((z, i) => { near(z.re, want[i].re); near(z.im, 0); });
    near(norm2(s), 1);
  }
});

test('Given every pair of 8-basis strings, then exactly the matching positions are kept, 4 on average', () => {
  let total = 0;
  for (let a = 0; a < 256; a++) for (let b = 0; b < 256; b++) {
    const x = a.toString(2).padStart(8, '0'), y = b.toString(2).padStart(8, '0');
    const got = kept(x, y);
    assert.equal(got.length, [...x].filter((t, i) => t === y[i]).length);
    assert.ok(got.every((i) => x[i] === y[i]));
    total += got.length;
  }
  assert.equal(total / 65536, 4);
});

test('Given no spy, when the bases match, then Bob is never wrong', () => {
  for (const bit of bits) for (const basis of ['0', '1'] as const) near(errorChance(0, bit, basis), 0);
  assert.deepEqual(averages(0), { error: 0, guess: 0.5 });
  for (const k of [5, 20, 100]) assert.equal(unseen(0, k), 1);
});

test('Given a probe of strength γ, then errors show only on +/−, and the spy learns only on 0/1', () => {
  for (const g of Object.values(STRENGTHS)) {
    const h = (g * Math.PI) / 360;
    for (const bit of bits) {
      near(errorChance(g, bit, '0'), 0);
      near(errorChance(g, bit, '1'), (1 - Math.cos(h)) / 2);
    }
    near(spyGuess(g, '0'), (1 + Math.sin(h)) / 2);
    near(spyGuess(g, '1'), 0.5);
    // The same best guess from the two spy states' eigenvalues: 1/2 + (sum of |eigenvalues of their difference|)/4.
    for (const basis of ['0', '1'] as const) {
      const [r0, r1] = bits.map((bit): Matrix => {
        const s = byHand(alice(bit, basis), g);
        return [0, 1].map((i) => [0, 1].map((j) => c(s[i].re * s[j].re + s[2 + i].re * s[2 + j].re)));
      });
      const diff = r0.map((line, i) => line.map((z, j) => c(z.re - r1[i][j].re)));
      near(spyGuess(g, basis), 0.5 + eigenvalues(diff).reduce((t, v) => t + Math.abs(v), 0) / 4);
    }
  }
});

test('Given the full copy, then it matches measuring in 0/1 and sending on: 1 kept bit in 4 wrong, guess 3/4', () => {
  let total = 0;
  for (const bit of bits) for (const basis of ['0', '1'] as const) {
    const at = basis === '0' ? NAMED.Z : NAMED.X;
    // The spy reads 0 or 1 and sends that state on; Bob reads it in Alice's basis.
    const seen = odds(alice(bit, basis), NAMED.Z);
    const wrong = seen.reduce((t, p, r) => t + p * odds(startState(r ? '1' : '0'), at)[1 - bit], 0);
    near(errorChance(180, bit, basis), wrong);
    total += wrong / 4;
  }
  near(total, 0.25);
  near(averages(180).error, 0.25);
  near(averages(180).guess, 0.75);
});

test('Given the text’s spy, who measures in a random one of the two bases and sends on, then 1 kept bit in 4 is wrong', () => {
  let wrong = 0;
  for (const bit of bits) for (const basis of ['0', '1'] as const) for (const eve of [NAMED.Z, NAMED.X]) {
    const psi = alice(bit, basis), at = basis === '0' ? NAMED.Z : NAMED.X;
    const seen = odds(psi, eve);
    const sent = eve === NAMED.Z ? [startState('0'), startState('1')] : [startState('+'), startState('-')];
    wrong += seen.reduce((t, p, r) => t + p * odds(sent[r], at)[1 - bit], 0) / 8;
  }
  near(wrong, 0.25);
  assert.equal((100 * (1 - wrong) ** 20).toPrecision(3), '0.317');
});

test('Given any two of Alice’s four states, then a third is at right angles to neither (the step of the page’s proof)', () => {
  const four = bits.flatMap((bit) => (['0', '1'] as const).map((basis) => alice(bit, basis)));
  for (const a of four) for (const b of four) assert.ok(four.some((x) => abs2(inner(a, x)) > 0.1 && abs2(inner(x, b)) > 0.1));
});

test('the worked example of the page: positions 1, 3, 5, 8 are kept and give 1100', () => {
  const d = defaults(mathLab);
  assert.deepEqual(d, { bits: '10110010', alice: '00110101', bob: '01100011', spy: 'none', compared: '20' });
  assert.equal(row(d, 'Positions kept'), '1, 3, 5, 8');
  assert.equal(row(d, 'Alice’s kept bits'), '1100');
  assert.equal(row(d, 'Bob’s kept bits'), '1100');
  assert.equal(row({ ...d, spy: 'copy' }, 'Bob’s kept bits'), '1?0?');
  assert.equal(row({ ...d, spy: 'copy' }, 'Chance that Bob is wrong'), '1 (0/1): 0%\n3 (+/−): 50%\n5 (0/1): 0%\n8 (+/−): 50%');
});

test('all 12 spy and compare settings run, with the numbers of the page', () => {
  assert.deepEqual(mathLab.controls.find((x) => x.key === 'spy')!.options!.map((o) => o.value), [...spies]);
  assert.deepEqual(mathLab.controls.find((x) => x.key === 'compared')!.options!.map((o) => o.value), ['5', '20', '100']);
  const want = { none: ['0%', '50%', '100%'], weak: ['1.9%', '59.6%', '68.1%'], medium: ['7.32%', '67.7%', '21.9%'], copy: ['25%', '75%', '0.317%'] };
  for (const spy of spies) for (const compared of ['5', '20', '100']) {
    const v = { ...defaults(mathLab), spy, compared };
    assert.equal(row(v, 'Average chance'), want[spy][0]);
    assert.equal(row(v, 'Spy’s best chance'), want[spy][1]);
    if (compared === '20') assert.equal(row(v, 'Chance that 20'), want[spy][2]);
    else assert.ok(row(v, 'Chance that ' + compared));
  }
  assert.equal(row({ ...defaults(mathLab), spy: 'copy', compared: '100' }, 'Chance that 100'), 'under 0.0001%');
});

test('Given no matching bases, then nothing is kept', () => {
  const v = { ...defaults(mathLab), alice: '00000000', bob: '11111111', spy: 'copy' };
  for (const start of ['Positions kept', 'Alice’s kept bits', 'Bob’s kept bits', 'Chance that Bob is wrong']) assert.equal(row(v, start), 'none');
});

test('Guess and input errors', () => {
  assert.equal(guess.choices[guess.answer], 'Only bits sent in +/−');
  const d = defaults(mathLab);
  for (const v of [{ ...d, bits: '1011001' }, { ...d, bits: '101100101' }, { ...d, alice: '0011010x' }, { ...d, bob: '' },
    { ...d, spy: 'all' }, { ...d, compared: '21' }, { bits: d.bits }, { ...d, extra: '1' }])
    assert.throws(() => runMathLab(mathLab, v), InputError);
});
