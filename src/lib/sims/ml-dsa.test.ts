import test from 'node:test';
import assert from 'node:assert/strict';
import { SETS, SECRETS, ROLLS, sizes, zPass, loops, send, secretsFor, mathLab, guess } from './ml-dsa.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given the parameters, then the nine key and signature sizes are those of FIPS 204, Table 2', () => {
  assert.deepEqual(sizes(SETS[44]), { privateKey: 2560, publicKey: 1312, signature: 2420 });
  assert.deepEqual(sizes(SETS[65]), { privateKey: 4032, publicKey: 1952, signature: 3309 });
  assert.deepEqual(sizes(SETS[87]), { privateKey: 4896, publicKey: 2592, signature: 4627 });
});

test('Given the team approximation, then the loop counts round to those of Table 1', () => {
  assert.deepEqual([44, 65, 87].map((n) => Number(loops(SETS[n as 44]).toFixed(2))), [4.25, 5.09, 3.85]); // Table 1 prints 5.1
});

test('Given only the range check on z, then it passes about 54%, 62% and 66% of the time', () => {
  assert.deepEqual([44, 65, 87].map((n) => Number(zPass(SETS[n as 44]).toFixed(2))), [0.54, 0.62, 0.66]);
});

test('Given the check on, then every secret sends each z from -3 to 3 from exactly one of the 20 rolls', () => {
  assert.equal(ROLLS.length, 20);
  for (const s of SECRETS) {
    const sent = ROLLS.map((y) => send(y, s, true)).filter((z) => z !== null).sort((a, b) => a! - b!);
    assert.deepEqual(sent, [-3, -2, -1, 0, 1, 2, 3], `s = ${s}`);
  }
  assert.deepEqual(secretsFor(0, true), SECRETS);
});

test('Given the check off, then the range moves with s and a large z gives the secret away', () => {
  assert.equal(send(8, 2, false), 14);
  assert.equal(send(8, 2, true), null);
  assert.deepEqual(secretsFor(14, false), [2]);
  assert.deepEqual(secretsFor(-15, false), [-2]);
});

test('the lab: every setting runs and unknown values are refused', () => {
  let settings: Record<string, string>[] = [{}];
  for (const c of mathLab.controls) settings = settings.flatMap((s) => c.options!.map((o) => ({ ...s, [c.key]: o.value })));
  assert.equal(settings.length, 5 * 20 * 2);
  for (const s of settings) assert.ok(runMathLab(mathLab, s).every((x) => !/NaN|Infinity|undefined/.test(x.value)), JSON.stringify(s));
  for (const c of mathLab.controls) assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), [c.key]: 'constructor' }), InputError);
  assert.throws(() => send(11, 0, true), InputError);
  assert.throws(() => send(0, 3, true), InputError);
});

test('the lab: the first view shows a roll that is thrown away, and 7 of 20 rolls that send', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((x) => x.value), ['14', 'starts over and sends nothing', '−3 to 3', '7 of 20', 'nothing was sent']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), check: 'off' }).map((x) => x.value), ['14', 'sends z', '−3 to 16', '20 of 20', '2']);
});

test('the guess: the right answer is that a sent z tells nothing about s', () => {
  assert.equal(guess.answer, 0);
});
