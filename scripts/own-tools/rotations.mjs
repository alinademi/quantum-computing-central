import assert from 'node:assert/strict';

export default { lesson: 'rotations', tool: 'qce-turn-arms', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn path A' }), both = t.getByRole('checkbox', { name: 'Turn path B the same way' });
  const exit2 = t.locator('[data-chance="1"]');
  await k.says(/^Both arrows point the same way/);
  await k.slide(turn, 180);
  await k.says(/^Arrow A is turned 180°.* Exit 1 gets 50% .* exit 2 gets 50%/);
  await k.slide(turn, 360);
  await k.says(/^One full turn: .* every particle now leaves by exit 2/);
  assert.equal(await exit2.textContent(), '100%');
  await k.slide(turn, 720);
  await k.says(/^Two full turns: arrow A is back/);
  await k.slide(turn, 360);
  await k.press(both, 'Space');
  await k.says(/^One full turn on both paths: every particle still leaves by exit 1/);
  assert.equal(await exit2.textContent(), '0%');
} };
