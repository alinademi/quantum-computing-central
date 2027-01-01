import assert from 'node:assert/strict';

export default { lesson: 'hadamard', tool: 'qce-hadamard-paths', async run({ t, k }) {
  const path = (via, end) => t.getByRole('button', { name: new RegExp(`ends ${end}\\s*, by ${via}`) }), mid = (name) => t.getByRole('button', { name, exact: true });
  await k.says(/^Four paths, each with a sign/);
  await k.press(path(0, 0));
  await k.press(path(1, 0));
  await k.says(/^These two have the same sign/);
  await k.press(path(0, 1));
  await k.press(path(1, 1));
  await k.says(/^The two paths to 1 had opposite signs, so they cancel: you always get 0/);
  await k.press(mid('Z'));
  await k.press(mid('Show me'));
  await k.says(/^Z flipped the signs .* you always get 1\./);
  assert.equal(await t.locator('[data-chance="1"]').textContent(), '100%');
  await k.press(mid('A look'));
  await k.press(path(0, 1));
  await k.press(path(1, 1));
  await k.says(/^No luck: .* 50% each/);
} };
