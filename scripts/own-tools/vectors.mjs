import assert from 'node:assert/strict';

export default { lesson: 'vectors', tool: 'qce-turn-second', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn the second arrow' });
  await k.says(/^The sum is 10 long/);
  await k.slide(turn, 90);
  await k.says(/^The sum is about 7\.07 long, longer/);
  await k.slide(turn, 120);
  await k.says(/^The sum is 5 long, exactly as long as each arrow/);
  assert.equal(await t.locator('.seen').count(), 9, 'one point for each turn tried');
  await k.slide(turn, 180);
  await k.says(/^The sum is 0\./);
} };
