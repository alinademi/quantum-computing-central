import test from 'node:test';
import assert from 'node:assert/strict';
import { RULES, NEEDS, LIFETIMES, GATE_TIMES, gatesPerLifetime, failed, mathLab, guess } from './divincenzo.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const yesNo = ['scale', 'reset', 'gates', 'read', 'convert', 'send'];
const row = (values: Record<string, string>, start: string) => runMathLab(mathLab, values).find((x) => x.label.startsWith(start))!.value;
const all = Object.fromEntries(yesNo.map((k) => [k, 'yes']));

test('Given each job, then computing needs rules 1 to 5, a key only rule 7, and a link all seven', () => {
  assert.equal(RULES.length, 7);
  assert.deepEqual(NEEDS.compute, [1, 2, 3, 4, 5]);
  assert.deepEqual(NEEDS.key, [7]);
  assert.deepEqual(NEEDS.link, [1, 2, 3, 4, 5, 6, 7]);
});

test('Given the two made-up qubits of the lesson, then A lives 10,000 times longer and fits twice the gates', () => {
  assert.equal(gatesPerLifetime('1 s', '100 µs'), 10_000);
  assert.equal(gatesPerLifetime('100 µs', '20 ns'), 5_000);
  assert.equal(LIFETIMES['1 s'] / LIFETIMES['100 µs'], 10_000);
});

test('Given the rule of thumb from 2000, then 10,000 gates per lifetime passes and fewer does not', () => {
  const at = (life: string, gate: string) => failed({ ...all, job: 'compute', life, gate });
  assert.deepEqual(at('1 s', '100 µs'), []);
  assert.deepEqual(at('10 ms', '1 µs'), []);
  assert.deepEqual(at('100 µs', '20 ns'), [3]);
});

test('Given every setting, then exactly the needed rules that are not met are reported', () => {
  let count = 0;
  for (const job of Object.keys(NEEDS) as (keyof typeof NEEDS)[])
    for (const life of Object.keys(LIFETIMES)) for (const gate of Object.keys(GATE_TIMES))
      for (let bits = 0; bits < 64; bits++) {
        const values: Record<string, string> = { job, life, gate };
        yesNo.forEach((k, i) => { values[k] = bits & (1 << i) ? 'yes' : 'no'; });
        const met: Record<number, boolean> = { 1: values.scale === 'yes', 2: values.reset === 'yes', 3: gatesPerLifetime(life, gate) >= 10_000, 4: values.gates === 'yes', 5: values.read === 'yes', 6: values.convert === 'yes', 7: values.send === 'yes' };
        const expected = NEEDS[job].filter((n) => !met[n]);
        assert.deepEqual(failed(values), expected);
        assert.equal(row(values, 'Result').startsWith('Meets'), expected.length === 0);
        count++;
      }
  assert.equal(count, 3 * 3 * 3 * 64);
});

test('lab: it opens on a passing computer, and anything outside the menus is an input error', () => {
  assert.equal(row(defaults(mathLab), 'Result'), 'Meets every requirement this job needs');
  assert.equal(row(defaults(mathLab), 'Gates'), '10,000');
  assert.equal(row({ ...defaults(mathLab), job: 'key', send: 'yes' }, 'Gates'), 'Not part of this job');
  for (const bad of [{ ...defaults(mathLab), job: 'toString' }, { ...defaults(mathLab), life: '2 s' }, { ...defaults(mathLab), gate: '' }, { ...defaults(mathLab), read: 'maybe' }, {}]) {
    assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
  }
});

test('Guess: sharing a key with light involves one of the seven', () => {
  assert.equal(guess.choices[guess.answer], 'Only one');
  assert.match(guess.why, /made and detected/);
});
