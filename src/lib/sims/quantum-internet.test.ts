import test from 'node:test';
import assert from 'node:assert/strict';
import { STAGES, ABILITIES, NEW_AT, stageOf, needsTrust, relay, mathLab, guess } from './quantum-internet.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

/** Every on/off setting of the five abilities. */
const settings = Array.from({ length: 32 }, (_, n) => ABILITIES.map((_, i) => Boolean(n >> i & 1)));
const values = (on: boolean[]) => Object.fromEntries(ABILITIES.map((a, i) => [a.key, on[i] ? 'yes' : 'no']));
const row = (on: boolean[], start: string) => runMathLab(mathLab, values(on)).find((r) => r.label.startsWith(start))!.value;

test('Given the six stages, then they are in the order of Wehner, Elkouss and Hanson', () => {
  assert.deepEqual([...STAGES], ['Trusted repeater', 'Prepare and measure', 'Entanglement distribution', 'Quantum memory', 'Few-qubit fault tolerant', 'Quantum computing']);
  assert.equal(ABILITIES.length, STAGES.length - 1);
  assert.equal(NEW_AT.length, STAGES.length);
});

test('Given no ability beyond hop keys, then the network is stage 1 and not nothing', () => {
  assert.equal(stageOf([false, false, false, false, false]), 1);
  assert.equal(defaults(mathLab) && runMathLab(mathLab, defaults(mathLab))[0].value, '1 of 6: Trusted repeater');
});

test('Given abilities added in order, then each one adds one stage', () => {
  for (let k = 0; k <= 5; k++) assert.equal(stageOf(ABILITIES.map((_, i) => i < k)), k + 1);
});

test('Given an ability above a gap, then it does not count', () => {
  assert.equal(stageOf([false, true, true, true, true]), 1);
  assert.equal(stageOf([true, false, true, false, false]), 2);
  for (const on of settings) {
    const stage = stageOf(on);
    assert.ok(on.slice(0, stage - 1).every(Boolean));
    assert.ok(stage === 6 || !on[stage - 1]);
  }
  assert.equal(row([true, false, true, false, false], 'Switched on but not counted'), ABILITIES[2].label);
  assert.equal(row([true, true, false, false, false], 'Switched on but not counted'), 'None');
});

test('Given a higher stage, then it keeps what every lower stage can do', () => {
  for (let k = 1; k <= 5; k++) {
    const kept = row(ABILITIES.map((_, i) => i < k), 'Also keeps');
    for (const earlier of NEW_AT.slice(0, k)) assert.ok(kept.includes(earlier), `stage ${k + 1} lost: ${earlier}`);
  }
});

test('Given stage 1 only, then a key needs trusted middle stations', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(needsTrust), [true, false, false, false, false, false]);
});

test('Given all 256 pairs of four-bit hop keys, then Bob gets the first key and the station knows it', () => {
  for (let k1 = 0; k1 < 16; k1++) for (let k2 = 0; k2 < 16; k2++) assert.equal(relay(k1, k2).bob, k1);
  assert.deepEqual(relay(0b1011, 0b0110), { announced: 0b1101, bob: 0b1011 });
});

test('Given an outsider who sees only the announcement, then every first key stays equally likely', () => {
  for (let seen = 0; seen < 16; seen++) {
    const counts = Array(16).fill(0);
    for (let k1 = 0; k1 < 16; k1++) for (let k2 = 0; k2 < 16; k2++) if (relay(k1, k2).announced === seen) counts[k1]++;
    assert.deepEqual(counts, Array(16).fill(1));
  }
});

test('lab rows for every switch setting; anything else is an input error', () => {
  assert.equal(mathLab.controls.length, 5);
  for (const control of mathLab.controls) assert.deepEqual(control.options!.map((o) => o.value), ['no', 'yes']);
  for (const on of settings) {
    const stage = stageOf(on);
    assert.equal(row(on, 'Stage'), `${stage} of 6: ${STAGES[stage - 1]}`);
    assert.equal(row(on, 'Trust in the middle stations'), stage === 1 ? 'Needed for a key' : 'Not needed for a key');
    assert.equal(row(on, 'New at this stage'), NEW_AT[stage - 1]);
  }
  for (const bad of [{ ...defaults(mathLab), send: 'maybe' }, { ...defaults(mathLab), big: '' }, { send: 'no' }, {}]) assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
});

test('Guess: the first stage without trusted stations is stage 2', () => {
  assert.match(guess.choices[guess.answer], /^Stage 2:/);
});
