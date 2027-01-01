import test from 'node:test';
import assert from 'node:assert/strict';
import { H, apply1, abs2, basis, rng } from '../quantum.ts';
import { N, PATTERNS, amplitudes, read, report } from './multi-qubit.ts';

const settings = PATTERNS.map((p) => [...p].map((b) => b === '1'));

test('the amplitudes are those of the gates, for all eight settings', () => {
  for (const gates of settings) {
    let s = basis(3, 0);
    gates.forEach((g, q) => { if (g) s = apply1(s, H, q); });
    amplitudes(gates).forEach((a, i) => {
      assert(Math.abs(s[i].re - a) < 1e-12 && Math.abs(s[i].im) < 1e-12, `${gates} ${i}`);
      assert(Math.abs(abs2(s[i]) - a * a) < 1e-12);
    });
  }
  assert.equal(amplitudes([true, true, true])[5].toFixed(3), '0.354');
});
test('a reading only gives patterns with an amplitude, each about as often', () => {
  for (const gates of settings) {
    const random = rng(7), count = new Map<string, number>();
    for (let i = 0; i < 8000; i++) { const r = read(gates, random); count.set(r, (count.get(r) ?? 0) + 1); }
    amplitudes(gates).forEach((a, i) => assert(Math.abs((count.get(PATTERNS[i]) ?? 0) / 8000 - a * a) < 0.025));
  }
});
test('the finding shows only when all patterns were seen and all three qubits were spread and read', () => {
  for (let v = 1; v <= 8; v++) for (let g = 0; g <= N; g++) for (const r of [null, 0, 1, 2, 3]) {
    const words = report(v, g, r === null ? null : { got: '010', gates: r });
    assert.equal(/Both have the same/.test(words), v === 8 && r === 3);
  }
});
test('the words', () => {
  assert.match(report(1, 0, null), /^Both start at 000/);
  assert.equal(report(2, 0, null), 'Bits: 2 patterns seen so far. Qubits: 1 of 8 amplitudes is not 0 now.');
  assert.equal(report(1, 2, null), 'Bits: 1 pattern seen so far. Qubits: 4 of 8 amplitudes are not 0 now.');
  assert.equal(report(3, 0, { got: '010', gates: 1 }), 'Bits: 3 patterns seen so far. Qubits: 2 of 8 amplitudes were not 0. You read 010, only 3 bits.');
  assert.match(report(7, 3, { got: '101', gates: 3 }), /8 of 8 amplitudes were not 0\. You read 101, only 3 bits\.$/);
  assert.match(report(8, 0, { got: '000', gates: 0 }), /1 of 8 amplitudes was not 0\. You read 000/);
});
