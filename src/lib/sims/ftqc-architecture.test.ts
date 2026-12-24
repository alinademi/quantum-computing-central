import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { machine, duration, mathLab, guess } from './ftqc-architecture.ts';
import { defaults, runMathLab } from './math-lab.ts';

const near = (a: number, b: number, rel: number) => assert.ok(Math.abs(a - b) <= rel * b, `${a} is not ${b}`);
const run = (block: 'compact' | 'intermediate' | 'fast', factories: number, more = {}) =>
  machine({ block, factories, d: 13, reactionUs: 10, layers: 1e6, ...more });

// Published values: Litinski, arXiv:1808.02892v3, pages 17 to 19.
test('Given the three mixes of the paper, then tiles, qubits and time are the printed ones', () => {
  const small = run('compact', 1), middle = run('intermediate', 2), big = run('fast', 11);
  assert.deepEqual([small.tiles, middle.tiles, big.tiles], [164, 226, 363]);
  near(small.qubits, 55_400, 0.001);
  near(middle.qubits, 76_400, 0.001);
  near(big.qubits, 123_000, 0.003);
  near(small.seconds, 13 * 11 * 1e8 * 1e-6, 1e-12);
  near(middle.seconds, 7150, 1e-12);
  assert.equal(big.seconds, 1300); // 21 minutes and 40 seconds
  near(small.errors, 0.002, 0.2);
  near(run('compact', 1, { d: 11 }).errors, 0.198, 0.003);
});

// Independent construction: play factories and block one state at a time.
function steps(block: number, factories: number, states: number) {
  const ready = Array.from({ length: factories }, () => 11); // when each factory's next state is done
  let free = 0;
  for (let n = 0; n < states; n++) {
    const i = ready.indexOf(Math.min(...ready));
    const start = Math.max(free, ready[i]);
    free = start + block;
    ready[i] += 11;
  }
  return free;
}

test('Given any mix, then the count per state matches playing the states one by one', () => {
  for (const [name, block] of [['compact', 9], ['intermediate', 5], ['fast', 1]] as const)
    for (const k of [1, 2, 3, 11]) {
      const s = run(name, k).stepsPerState, states = 11_000;
      near(steps(block, k, states) / states, s, 0.01);
    }
});

test('Given a slow answer, then the reaction time sets a floor the factories cannot beat', () => {
  const slow = run('fast', 11, { reactionUs: 100, layers: 1e8 });
  assert.equal(slow.seconds, 10_000);
  assert.equal(slow.pace, 'waiting for answers');
  assert.equal(run('fast', 11).floorSeconds, 10);
  assert.equal(run('fast', 11).pace, 'factories and data block together');
});

test('Given each mix, then the lab names what sets the pace and whose count it is', () => {
  assert.equal(run('compact', 1).pace, 'factories');
  assert.equal(run('compact', 2).pace, 'data block, counted at its slowest');
  assert.equal(run('intermediate', 2).pace, 'factories');
  assert.equal(run('fast', 2).tiles, 231 + 22 + 2);
  const rows = (v: Record<string, string>) => Object.fromEntries(runMathLab(mathLab, { ...defaults(mathLab), ...v }).map((r) => [r.label, r.value]));
  assert.equal(rows({})['Run time'], '3.97 h');
  assert.match(rows({})['Whose mix'], /Litinski/);
  assert.match(rows({ factories: '2' })['Whose mix'], /our count/);
  assert.equal(rows({ block: 'fast', factories: '11' })['Run time'], '21 min 40 s');
  assert.equal(rows({ distance: '11' })['Chance of a logical error in the run'], 'at most about 20%');
  assert.match(rows({ block: 'fast', factories: '11', distance: '11', reaction: '1000', layers: '100000000' })['Chance of a logical error in the run'], /no limit/);
  for (const c of mathLab.controls) for (const o of c.options!) assert.ok(runMathLab(mathLab, { ...defaults(mathLab), [c.key]: o.value }).every((r) => !/NaN|Infinity|undefined/.test(r.value)), c.key + o.value);
});

test('times read in fitting units', () => {
  assert.deepEqual([duration(10), duration(100), duration(1300), duration(14_300), duration(1_000_000)], ['10 s', '1 min 40 s', '21 min 40 s', '3.97 h', '11.6 days']);
});

test('Given the guess, then a second factory does not halve the time of the smallest machine', () => {
  near(run('compact', 2).seconds / run('compact', 1).seconds, 9 / 11, 1e-12);
  assert.equal(guess.choices[guess.answer], 'No: it falls only to about 3.25 hours');
});

test('Given the page, then assumptions, estimates and the preprint are said', () => {
  const page = readFileSync(new URL('../../content/stops/ftqc-architecture.mdx', import.meta.url), 'utf8');
  for (const text of ["not today's hardware", 'our estimate', 'preprint', 'up to 9', 'up to 5', '99.9%', 'data block', 'factor', 'decoder', 'reaction time']) assert.ok(page.includes(text), text);
});
