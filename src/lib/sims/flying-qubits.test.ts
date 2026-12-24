import test from 'node:test';
import assert from 'node:assert/strict';
import { CODES, SENT, NOISE, arrive, rightChance, turns, slotChances, usableShare, mathLab, guess } from './flying-qubits.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

function near(a: number, b: number) { assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`); }

test('Given nothing disturbs the photon, then every code and state reads right', () => {
  for (const code of CODES) for (const sent of SENT) near(rightChance(code, sent, 'none'), 1);
});

test('Given a polarization turn, then only the polarization code changes', () => {
  for (const noise of ['turn45', 'turn90'] as const) for (const sent of SENT) {
    near(rightChance('time-bin', sent, noise), 1);
    near(rightChance('frequency-bin', sent, noise), 1);
    assert.equal(turns('time-bin', noise), false);
    assert.equal(turns('polarization', noise), true);
  }
  for (const sent of SENT) near(rightChance('polarization', sent, 'turn45'), 0.5);
  for (const sent of SENT) near(rightChance('polarization', sent, 'turn90'), 0);
});

test('Given horizontal light turned by 45 degrees, then it arrives diagonal, the plus state', () => {
  const state = arrive('polarization', '0', 'turn45');
  near(state[0].re, Math.SQRT1_2);
  near(state[1].re, Math.SQRT1_2);
});

test('Given a phase between the two modes, then 0 and 1 read right and plus and minus follow cos²(φ/2)', () => {
  for (const code of CODES) for (const [noise, phi] of [['phase90', Math.PI / 2], ['phase180', Math.PI]] as const) {
    near(rightChance(code, '0', noise), 1);
    near(rightChance(code, '1', noise), 1);
    near(rightChance(code, 'plus', noise), Math.cos(phi / 2) ** 2);
    near(rightChance(code, 'minus', noise), Math.cos(phi / 2) ** 2);
  }
});

test('Given two unequal paths taken at random, then the three arrival slots get a quarter, a half and a quarter', () => {
  assert.deepEqual(slotChances(), [0.25, 0.5, 0.25]);
});

test('Given a time-bin superposition read passively, then only the middle slot answers', () => {
  for (const code of CODES) for (const sent of SENT) near(usableShare(code, sent), code === 'time-bin' && (sent === 'plus' || sent === 'minus') ? 0.5 : 1);
});

test('lab rows for every menu setting; anything else is an input error', () => {
  assert.deepEqual(mathLab.controls.map((x) => x.options!.map((o) => o.value)), [[...CODES], [...SENT], [...NOISE]]);
  for (const code of CODES) for (const sent of SENT) for (const noise of NOISE) {
    const rows = runMathLab(mathLab, { code, sent, noise });
    const find = (start: string) => rows.find((r) => r.label.startsWith(start))!.value;
    assert.equal(find('Chance to read'), Number((100 * rightChance(code, sent, noise)).toFixed(4)) + '%');
    assert.ok(find('Share of photons').startsWith(100 * usableShare(code, sent) + '%'));
  }
  const good = defaults(mathLab);
  assert.deepEqual(good, { code: 'polarization', sent: '0', noise: 'none' });
  for (const bad of [{ ...good, code: 'colour' }, { ...good, sent: '+' }, { ...good, noise: 'turn30' }, {}]) assert.throws(() => runMathLab(mathLab, bad as Record<string, string>), InputError);
});

test('Guess: horizontal light turned by 45 degrees reads right half the time', () => {
  assert.equal(guess.choices[guess.answer], '50%');
});
