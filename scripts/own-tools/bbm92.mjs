import assert from 'node:assert/strict';

export default { lesson: 'bbm92', tool: 'qce-build-source', async run({ t, k }) {
  const put = (name) => t.getByRole('button', { name: `Put a pair into ${name}` }), take = (name) => t.getByRole('button', { name: `Take a pair out of ${name}` });
  await k.says(/^You make the pairs, and you are the spy\. Goal 1:/);
  await k.press(put('Ψ+'));
  await k.says(/^Errors in Z: 12\.5%\./);
  await k.press(take('Ψ+'));
  await k.press(put('Φ−'), 'Enter', 4);
  await k.says(/^Z reads the same on Φ\+ and Φ−, so it shows no errors, and you know every bit\. Now look at X\./);
  assert.deepEqual(await t.locator('[data-value]').allTextContents(), ['0%', '50%', '1 bit']);
  await k.press(take('Φ−'));
  await k.says(/^Errors show in X\. You know .* of 1 bit\./);
  await k.press(take('Φ−'), 'Enter', 3);
  await k.says(/^No errors in Z or X\. Only one source does that, all Φ\+, and then you know nothing\./);
} };
