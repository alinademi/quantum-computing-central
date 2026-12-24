import test from 'node:test';
import assert from 'node:assert/strict';
import { STATES, deviceArrivals, arrivals, rightChance, bellBranches, passChance, mathLab, guess, PLANS } from './position-verification.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`); }
const best = Math.cos(Math.PI / 8) ** 2;

test('Given one device, then only at the claimed place are both answers on time', () => {
  assert.deepEqual(deviceArrivals(0), [2, 2]);
  for (const x of [-2, -0.75, -0.1, 0.1, 0.5, 3]) assert.ok(Math.max(...deviceArrivals(x)) > 2, `x = ${x}`);
});

test('Given the honest device or a plan that answers in time, then both answers arrive at t = 2', () => {
  for (const plan of ['honest', 'now-z', 'now-tilted', 'teleport'] as const) assert.deepEqual(arrivals(plan), [2, 2]);
});

test('Given the cheaters wait for the basis, then the answer is right but one side is late', () => {
  assert.deepEqual(arrivals('wait'), [2, 3]);
  for (const s of STATES) near(rightChance('wait', s), 1);
  near(passChance('wait', 1), 0);
});

test('Given an honest device, then all four states pass', () => {
  assert.equal(STATES.length, 4);
  for (const s of STATES) near(rightChance('honest', s), 1);
});

test('Given cheaters measure at once, then Z averages 75% and the halfway basis cos²(π/8)', () => {
  assert.deepEqual(STATES.map((s) => Number(rightChance('now-z', s).toFixed(12))), [1, 1, 0.5, 0.5]);
  for (const s of STATES) near(rightChance('now-tilted', s), best);
  near(passChance('now-z', 1), 0.75);
  near(passChance('now-tilted', 1), best);
});

test('Given one shared pair, then all 16 cases of state and Bell result give the right answer', () => {
  let cases = 0;
  for (const s of STATES) for (const b of bellBranches(s)) { near(b.chance, 0.25); near(b.right, 1); cases++; }
  assert.equal(cases, 16);
  near(passChance('teleport', 10), 1);
});

test('Given n rounds, then the pass chance is the one-round chance to the power n', () => {
  near(passChance('honest', 10), 1);
  near(passChance('now-z', 10), 0.75 ** 10);
  near(passChance('now-tilted', 10), best ** 10);
});

test('lab rows for every menu setting; anything else is an input error', () => {
  assert.deepEqual(mathLab.controls.map((x) => x.options!.map((o) => o.value)), [[...PLANS], ['1', '10']]);
  for (const plan of PLANS) for (const rounds of ['1', '10']) {
    const rows = runMathLab(mathLab, { plan, rounds });
    const find = (start: string) => rows.find((r) => r.label.startsWith(start))!.value;
    assert.equal(find('Answer reaches the right verifier'), plan === 'wait' ? 't = 3: late' : 't = 2: on time');
    assert.equal(find('Answer reaches the left verifier'), 't = 2: on time');
    assert.equal(find('Chance to pass every round'), Number((100 * passChance(plan, Number(rounds))).toFixed(4)) + '%');
  }
  assert.deepEqual(defaults(mathLab), { plan: 'honest', rounds: '1' });
  for (const bad of [{ plan: 'x', rounds: '1' }, { plan: 'honest', rounds: '2' }, { plan: 'honest', rounds: '01' }, { plan: 'honest' }, {}]) assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
});

test('Guess: with one shared pair the cheaters always pass', () => {
  assert.equal(guess.choices[guess.answer], '100%');
});
