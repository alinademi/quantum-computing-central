import test from 'node:test';
import assert from 'node:assert/strict';
import { SETS, fuse, final, multiplications, mathLab, guess, type SetName } from './statevector-sim.ts';
import { runMathLab, InputError } from './math-lab.ts';

const close = (s: { re: number; im: number }[], want: [number, number][]) =>
  s.forEach((a, i) => assert.ok(Math.hypot(a.re - want[i][0], a.im - want[i][1]) < 1e-12, `place ${i}: ${a.re}, ${a.im}`));
const zeros = (): [number, number][] => Array.from({ length: 8 }, () => [0, 0]);

test('Given each gate set, then the final lists match the hand calculation', () => {
  const r = Math.SQRT1_2;
  close(final(SETS.three.ops), zeros().map(() => [1 / Math.sqrt(8), 0]));
  const one = zeros(); // H T H on |0>: ((1 + w)/2, (1 - w)/2) with w = e^{i pi/4}
  one[0] = [(1 + r) / 2, r / 2]; one[1] = [(1 - r) / 2, -r / 2];
  close(final(SETS.one.ops), one);
  const ghz = zeros(); ghz[0] = [r, 0]; ghz[7] = [r, 0];
  close(final(SETS.ghz.ops), ghz);
});

test('Given any gate set, then one fused block gives the same list as gate by gate, from every start', async () => {
  const { basis } = await import('../quantum.ts');
  const { runOps } = await import('./gate-lab.ts');
  for (const name of Object.keys(SETS) as SetName[]) for (let start = 0; start < 8; start++) {
    const a = runOps(basis(3, start), SETS[name].ops), b = runOps(basis(3, start), [fuse(SETS[name].ops)]);
    close(b, a.map((x) => [x.re, x.im]));
  }
});

test('Given gates whose order matters, then the fused block keeps the order', async () => {
  const { basis, H, T } = await import('../quantum.ts');
  const { runOps, op } = await import('./gate-lab.ts');
  const ops = [op('H', H, 2), op('T', T, 2)];
  for (let start = 0; start < 8; start++) close(runOps(basis(3, start), [fuse(ops)]), runOps(basis(3, start), ops).map((x) => [x.re, x.im]));
});

test('Given dense blocks, then the counts are trips x 8 x block width', () => {
  assert.deepEqual(Object.values(SETS).map((s) => [multiplications(s.ops), multiplications([fuse(s.ops)])]), [[48, 16], [48, 64], [80, 64]]);
});

test('the lab: every set runs and says the two ways agree; bad input is refused', () => {
  for (const set of Object.keys(SETS)) {
    const rows = runMathLab(mathLab, { set });
    assert.equal(rows.find((x) => x.label === 'Same final list both ways')!.value, 'yes');
    assert.ok(rows.every((x) => !/NaN|undefined/.test(x.value)));
  }
  for (const set of ['', 'constructor', 'four']) assert.throws(() => runMathLab(mathLab, { set }), InputError);
});

test('the guess: the number of multiplications goes up', () => {
  assert.equal(guess.choices[guess.answer], 'It goes up');
});
