import assert from 'node:assert/strict';

export default { lesson: 'e91', tool: 'qce-spy-score', async run({ t, k }) {
  const spy = (name) => t.getByRole('button', { name, exact: true }), send = t.getByRole('button', { name: 'Send 100 pairs' });
  await k.says(/^Send pairs and watch the score\./);
  for (let i = 0; i < 6; i++) await k.press(send);
  await k.says(/^Score \d\.\d+ from \d+ test pairs\. No spy\. In the long run it goes to 2\.83\.$/);
  assert.match(await t.locator('[data-wrong]').textContent(), /^0 of \d+$/);
  await k.press(spy('half'));
  await k.says(/^Send pairs/);
  for (let i = 0; i < 3; i++) await k.press(send);
  await k.says(/ Half were spied/);
  await k.press(spy('all'));
  await k.press(send);
  await k.says(/ Every pair was spied/);
} };
