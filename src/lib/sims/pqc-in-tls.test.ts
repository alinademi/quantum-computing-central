import test from 'node:test';
import assert from 'node:assert/strict';
import { flight, mathLab, guess, type Choice } from './pqc-in-tls.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const pick = (sig: string, between: string, logs: string, share: string) => ({ sig, between, logs, share }) as Choice;

test('Given the old method, then the bytes are the hand count', () => {
  // 2 certificates of 65 + 64, one handshake signature of 64, two log signatures of 64, a 32-byte share.
  assert.equal(flight(pick('ecdsa', '1', 'ecdsa', 'x25519')).total, 258 + 64 + 128 + 32);
});

test('Given ML-DSA-44 everywhere with a hybrid key exchange, then the bytes are the hand count', () => {
  // 2 × (1312 + 2420) + 2420 + 2 × 2420 + 1120
  const r = flight(pick('mldsa44', '1', 'same', 'hybrid'));
  assert.deepEqual([r.certificates, r.handshake, r.logs, r.share, r.total], [7464, 2420, 4840, 1120, 15844]);
});

test('Given the other ML-DSA sizes, then the totals follow FIPS 204 Table 2', () => {
  assert.equal(flight(pick('mldsa65', '0', 'none', 'hybrid')).total, 1952 + 3309 + 3309 + 1120);
  assert.equal(flight(pick('mldsa87', '2', 'none', 'x25519')).total, 3 * (2592 + 4627) + 4627 + 32);
});

test('Given no log signatures or two ECDSA ones, then only that part changes', () => {
  const at = (logs: string) => flight(pick('mldsa44', '1', logs, 'hybrid')).logs;
  assert.deepEqual([at('none'), at('ecdsa'), at('same')], [0, 128, 4840]);
});

test('Given the key exchange, then the QUIC limit is three times what the client sent', () => {
  assert.equal(flight(pick('ecdsa', '1', 'none', 'x25519')).quic, 3 * 1200);
  assert.equal(flight(pick('ecdsa', '1', 'none', 'hybrid')).quic, 3 * 2400);
});

test('Given bytes at or under a limit, then the lab does not say that the message fits', () => {
  const rows = runMathLab(mathLab, defaults(mathLab));
  const over = rows.filter((r) => r.label.startsWith('Over'));
  assert.equal(over.length, 2);
  for (const r of over) assert.match(r.value, /^Not shown/);
});

test('Given bytes over a limit, then the lab says yes', () => {
  const rows = runMathLab(mathLab, pick('mldsa44', '1', 'same', 'hybrid'));
  for (const r of rows.filter((x) => x.label.startsWith('Over'))) assert.equal(r.value, 'Yes');
});

test('Given an unknown choice, then the lab refuses it', () => {
  for (const bad of [{ sig: 'other' }, { between: '3' }, { logs: '' }, { share: 'other' }] as Record<string, string>[])
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError);
});

test('Given the guess, then 15,844 bytes do not fit in 14,600', () => {
  assert.equal(guess.choices[guess.answer], 'No');
  assert.match(guess.question, /ML-DSA-44/);
});
