import test from 'node:test';
import assert from 'node:assert/strict';
import { step, inTime, mathLab, guess } from './hybrid-hpc.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1e-12 * Math.abs(b), `${a} != ${b}`);
const job = { shots: 10_000, shot: 100e-6, classical: 1, queue: 0 };

test('Given 10,000 shots of 100 µs, 1 s of classical work and a 100 ms link, then a step takes 2.1 s', () => {
  near(step({ ...job, link: 0.1 }), 2.1);
  near(step({ ...job, link: 4e-6 }), 2.000004);
  near(step({ ...job, link: 0.1 }) / step({ ...job, link: 4e-6 }), 2.1 / 2.000004);
});

test('Given an answer needed inside one run, then a 4 µs link fits in 100 µs and a 1 ms link does not', () => {
  assert.equal(inTime(4e-6), true);
  assert.equal(inTime(1e-3), false);
  assert.equal(inTime(0.1), false);
});

test('Given a negative or unbounded time, then it is refused', () => {
  for (const bad of [-1, NaN, Infinity]) assert.throws(() => step({ ...job, link: bad }), InputError);
});

test('the lab: every setting runs, the four shares add to 100%, and unknown values are refused', () => {
  const keys = mathLab.controls.map((c) => c.key);
  let settings: Record<string, string>[] = [{}];
  for (const c of mathLab.controls) settings = settings.flatMap((s) => c.options!.map((o) => ({ ...s, [c.key]: o.value })));
  for (const s of settings) {
    const rows = runMathLab(mathLab, s);
    assert.ok(rows.every((x) => !/NaN|Infinity|undefined/.test(x.value)), JSON.stringify(rows));
    const total = rows.slice(1, 5).reduce((sum, x) => sum + parseFloat(x.value), 0);
    assert.ok(Math.abs(total - 100) < 1.5, `${total} ${JSON.stringify(s)}`); // each share is rounded to 2 figures
  }
  for (const key of keys) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [key]: 'constructor' }), InputError);
});

test('the lab: the default job reads as in the lesson, and says its numbers are made up', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  assert.deepEqual(rows.slice(0, 6).map((x) => x.value), ['2.1 s', '48%', '48%', '4.8%', '0%', '2.1 s']);
  assert.match(rows[6].label, /made up/);
  assert.match(rows[6].value, /too late/);
  assert.match(runMathLab(mathLab, { ...defaults(mathLab), link: '0.000004' })[6].value, /in time/);
});

test('Guess: a link 25,000 times faster makes this step about 5% faster', () => {
  assert.equal(guess.choices[guess.answer], 'About 5% faster');
});
