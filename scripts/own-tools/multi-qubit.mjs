import assert from 'node:assert/strict';

export default { lesson: 'multi-qubit', tool: 'qce-two-machines', async run({ t, k }) {
  const bit = (n) => t.getByRole('button', { name: new RegExp(`^Bit ${n}`) }), qubit = (n) => t.getByRole('button', { name: `Qubit ${n}` });
  await k.says(/^Both start at 000/);
  await k.press(bit(2));
  await k.says(/^Bits: 2 patterns seen so far\. Qubits: 1 of 8 amplitudes is/);
  // One flip at a time through all eight patterns.
  for (const n of [1, 2, 0, 2, 1, 2]) await k.press(bit(n));
  await k.says(/^Bits: all 8 patterns seen/);
  for (const n of [0, 1, 2]) await k.press(qubit(n));
  await k.says(/Qubits: 8 of 8 amplitudes are not 0 now/);
  await k.press(t.getByRole('button', { name: 'Read the qubits' }));
  await k.says(/^You read [01]{3}: 3 bits, as from the other machine\. Both have the same 8 patterns/);
  assert.equal(await t.locator('[data-q] i[style*="100%"]').count(), 1, 'one pattern is left');
} };
