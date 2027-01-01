import assert from 'node:assert/strict';

export default { lesson: 'entanglement', tool: 'qce-split-pair', async run({ t, k }) {
  const a = t.getByRole('slider', { name: /^A/ }), b = t.getByRole('slider', { name: /^B/ }), pair = (n) => t.getByRole('button', { name: `Pair ${n}` });
  await k.says(/^Match 25%/);
  await k.slide(a, 45); await k.slide(b, 45);
  await k.says(/^Match 100%\. This pair splits/);
  await k.press(pair(2));
  await k.says(/^Match 50%\. Your two states do not make/);
  await k.slide(a, 0); await k.slide(a, 45);
  await k.says(/^Match 50%\. No two states get further than 50%/);
  await k.press(pair(3));
  await k.says(/^Match 0%\. Your two states do not make/);
  await k.slide(b, -45);
  await k.says(/^Match 100%\. This pair splits/);
  assert.match(await t.locator('[data-i="1"]').textContent(), /−0\.50\s*wanted −0\.50/);
} };
