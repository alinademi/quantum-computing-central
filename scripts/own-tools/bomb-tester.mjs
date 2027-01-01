import assert from 'node:assert/strict';

export default { lesson: 'bomb-tester', tool: 'qce-bomb-crate', async run({ t, k }) {
  const bomb = (n) => t.getByRole('button', { name: new RegExp(`^Bomb ${n}:`) }), open = t.getByRole('button', { name: /^(Open the crate|Take a new crate)$/ });
  await k.says(/^12 bombs, each live or dud\. Press a bomb/);
  await k.press(bomb(1));
  await k.says(/^Bright click on bomb 1: now 20% likely live, not zero/);
  await k.press(bomb(6));
  await k.says(/^Boom\. Bomb 6 was live/);
  await k.press(open);
  await k.says(/^4 were live: 0 proven, 1 blown up, 3 left\. At 50%, endless tries prove 33% of them on average\. Now pick another chance at the top\.$/);
  assert.equal(await bomb(1).getAttribute('aria-label'), 'Bomb 1: was a dud');
  await k.press(t.getByRole('button', { name: '10%' }));
  await k.says(/^12 bombs, each live or dud\. Press a bomb/);
  await k.press(bomb(1)); await k.press(open);
  await k.says(/endless tries prove 47% of them on average\. A smaller chance proves more, but never half\.$/);
} };
