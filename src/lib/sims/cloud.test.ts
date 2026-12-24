import test from 'node:test';
import assert from 'node:assert/strict';
import { ERROR_CHANCE, PROGRAMS, RUNS, DRAWS, odds, counts, mathLab, guess } from './cloud.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number[], b: number[], tolerance = 1e-12) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) < tolerance, `${a} is not ${b}`));

// Real 4×4 arrays, built without the sim. Outcomes in the order 00, 01, 10, 11.
const s = Math.SQRT1_2;
const H_FIRST = [[s, 0, s, 0], [0, s, 0, s], [s, 0, -s, 0], [0, s, 0, -s]];
const SECOND_IF_FIRST = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]];
const act = (m: number[][], v: number[]) => m.map((row) => row.reduce((t, x, i) => t + x * v[i], 0));
const IDEAL = act(SECOND_IF_FIRST, act(H_FIRST, [1, 0, 0, 0])).map((a) => a * a);

test('Given a Hadamard, then the second bit flipped when the first is 1, then the ideal chances are half 00 and half 11', () => {
  near(IDEAL, [0.5, 0, 0, 0.5]);
  near(odds('ideal'), IDEAL);
});

test('Given a program that only tosses a coin, then its chances equal the ideal ones', () => {
  near(odds('coin'), IDEAL);
});

test('Given each read bit flipped with the made-up chance, then 01 and 10 appear as the flip rule says', () => {
  const e = ERROR_CHANCE, flip = [[1 - e, e], [e, 1 - e]];
  const both = [0, 1, 2, 3].map((y) => [0, 1, 2, 3].map((x) => flip[y >> 1][x >> 1] * flip[y & 1][x & 1]));
  near(odds('noisy'), act(both, IDEAL));
  near([odds('noisy')[1] + odds('noisy')[2]], [2 * e * (1 - e)]);
});

test('Given any listed setting, then the counts add up, repeat with the same draw and follow their chances', () => {
  for (const program of Object.keys(PROGRAMS) as (keyof typeof PROGRAMS)[]) for (const runs of RUNS) for (const draw of DRAWS) {
    const got = counts(program, Number(runs), Number(draw));
    assert.equal(got.reduce((a, b) => a + b), Number(runs));
    assert.deepEqual(got, counts(program, Number(runs), Number(draw)));
    const p = odds(program);
    got.forEach((n, i) => assert.ok(Math.abs(n - Number(runs) * p[i]) <= 5 * Math.sqrt(Number(runs) * p[i] * (1 - p[i])) + 1e-9));
  }
  const noisy = counts('noisy', 1000, 1);
  assert.ok(noisy[1] + noisy[2] > 0);
});

test('Given the lab rows, then the noisy rule is named as made up and no program proves a chip ran', () => {
  const rows = (program: string) => Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), program }).map((r) => [r.label, r.value]));
  assert.match(rows('noisy')['Error rule'], /5%.*made up, not from a device/i);
  assert.equal(rows('coin')['Same chances as the ideal simulator?'], 'Yes');
  assert.equal(rows('noisy')['Same chances as the ideal simulator?'], 'No');
  for (const program of Object.keys(PROGRAMS)) assert.match(rows(program)['Do these counts prove a quantum chip ran it?'], /^No\./);
});

test('Given a setting that is not listed, then the lab refuses it', () => {
  const unlisted: Record<string, string>[] = [{ program: 'chip' }, { runs: '7' }, { draw: '9' }, { program: '__proto__' }];
  for (const bad of unlisted)
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the Guess, then the right answer is that an ordinary program can draw the same counts', () => {
  assert.match(guess.choices[guess.answer], /^No/);
});
