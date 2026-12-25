import test from 'node:test';
import assert from 'node:assert/strict';
import { chanceText, guess, readout, sizeText, stabilizerText } from './classical-simulation-words.ts';

// Numbers worked out apart from the lab: docs/audits/stops/classical-simulation.md, Lab.
test('a size is marked as rounded only when three decimals do not hold it', () => {
  for (const [bytes, text] of [
    [320n, '320 bytes'], [1023n, '1,023 bytes'], [1024n, '1 KiB (1,024 bytes)'], [1152n, '1.125 KiB (1,152 bytes)'], [1600n, '≈ 1.563 KiB (1,600 bytes)'],
    [43648n, '42.625 KiB (43,648 bytes)'], [44739200n, '≈ 42.667 MiB (44,739,200 bytes)'], [45812984448n, '≈ 42.667 GiB (45,812,984,448 bytes)'],
    [46912496118400n, '≈ 42.667 TiB (46,912,496,118,400 bytes)'], [48038396025285248n, '≈ 42.667 PiB (48,038,396,025,285,248 bytes)'], [2n ** 54n, '16 PiB (18,014,398,509,481,984 bytes)'],
  ] as const) assert.equal(sizeText(bytes), text);
});
test('chances: exact multiples of 1/64 in full, others rounded and marked, a small one never as 0', () => {
  // (2 ± √2)/4 are the odds of T|+⟩ in the X basis.
  const a = 0.8535533905932737, b = 0.14644660940672624;
  assert.deepEqual([1 / 16, 1 / 8, 1 / 4, 1 / 2, 0.9999999999999996, a * a * b * b, a ** 4, a ** 3 * b, a * b ** 3, b ** 4, 0].map(chanceText),
    ['6.25%', '12.5%', '25%', '50%', '100%', '1.5625%', '≈ 53%', '≈ 9.1%', '≈ 0.27%', '≈ 0.046%', '0%']);
});
test('stabilizer line and readout to their ends', () => {
  assert.equal(stabilizerText(50, 'GHZ'), 'Stabilizer rules: 632 bytes for 50 rules of 101 bits.');
  assert.equal(stabilizerText(10, 'Product'), 'Stabilizer rules: 27 bytes for 10 rules of 21 bits.');
  assert.equal(stabilizerText(10, 'T product'), 'Not a stabilizer state, so it has no such list of rules. Its bond dimension is still 1.');
  const at = (o: Record<number, number>) => Array.from({ length: 16 }, (_, i) => o[i] ?? 0);
  assert.equal(readout(50, 'Crossed Bell pairs', 'Z', at({ 0: 20, 5: 30, 10: 26, 15: 24 }), at({ 0: .25, 5: .25, 10: .25, 15: .25 })),
    'Started as |0000⟩, prepared Crossed Bell pairs. For 50 qubits the bond dimension at the middle cut is 33,554,432. 100 four-qubit shots in Z: 0000 20 (ideal 25%); 0101 30 (ideal 25%); 1010 26 (ideal 25%); 1111 24 (ideal 25%).');
  assert.equal(readout(20, 'Product', 'X', at({ 0: 7 }), at({ 0: 1, 1: 1e-33 })),
    'Started as |0000⟩, prepared Product. For 20 qubits the bond dimension at the middle cut is 1. 7 four-qubit shots in X (0 means +, 1 means −): 0000 7 (ideal 100%).');
});
test('the readout skips only impossible results, also when the first one is impossible', () => {
  assert.equal(readout(10, 'GHZ', 'Z', [0, 3], [0, 1]), 'Started as |0000⟩, prepared GHZ. For 10 qubits the bond dimension at the middle cut is 2. 3 four-qubit shots in Z: 0001 3 (ideal 100%).');
});
test('the Guess: ten doublings of 16 GiB are 16 TiB', () => {
  assert.equal(guess.question, 'A full list for 30 qubits takes 16 GiB. How much does a full list for 40 qubits take?');
  assert.deepEqual(guess.choices, ['About 21 GiB', '160 GiB', '16 TiB']);
  assert.equal(guess.answer, 2);
  assert.equal(guess.why, 'Ten more qubits double the list ten times, a factor of 1,024. Set “Number of qubits” to 40 and read the Dense line.');
});
