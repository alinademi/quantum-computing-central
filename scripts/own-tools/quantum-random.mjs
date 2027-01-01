import assert from 'node:assert/strict';

export default { lesson: 'quantum-random', tool: 'qce-catch-seed', async run({ t, k }) {
  const zero = t.getByRole('button', { name: 'Guess 0' }), one = t.getByRole('button', { name: 'Guess 1' });
  const words = t.locator('.tool-readout');
  await k.says(/^All 100 seeds can still be the one/);
  await k.press(zero);
  await k.says(/^Bit 1 was [01]: (right|wrong)\. \d+ seeds still fit\./);
  // Every seed from 1 to 100 is alone after 12 bits at most.
  for (let i = 0; i < 11; i++) await k.press(one);
  await k.says(/^Bit 12 was [01]: (right|wrong)\. Only seed \d+ fits, so you know every bit to come\./);
  const known = await t.locator('[data-next]').first().textContent();
  await k.press(known === '0' ? zero : one);
  await k.says(new RegExp(`^Bit 13 was ${known}: right\\.`));
  await k.press(t.getByRole('button', { name: 'Browser bits' }));
  await k.says(/^Now your browser’s secret generator/);
  for (let i = 0; i < 40 && !/No seed fits/.test(await words.textContent()); i++) await k.press(one);
  await k.says(/No seed fits, so this search does not catch these bits\. That proves nothing about their source\.$/);
  assert.equal(await t.locator('g.out').count(), 100);
} };
