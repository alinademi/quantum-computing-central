import assert from 'node:assert/strict';

export default { lesson: 'bell-test', tool: 'qce-bell-cheat', async run({ t, k }) {
  const trick = t.getByRole('slider', { name: /^Rounds with the trick/ }), all = t.getByRole('checkbox', { name: /^Count every round/ });
  await k.says(/^Your score: 75%, 30 of 40 rounds\./);
  await k.slide(trick, 30);
  await k.says(/^Your score: .* of 34 counted rounds\. Above 75%/);
  await k.slide(trick, 70);
  await k.says(/^Your score: .* You beat the quantum 85\.4% with a plan fixed in advance/);
  await k.press(all, 'Space');
  await k.says(/^Every round counts: .* of 40 rounds\. A silent round is lost/);
  assert.equal(await t.getByRole('img').nth(1).getAttribute('aria-label'), 'Of 40 rounds: 23 won, 17 lost, 0 thrown out');
} };
