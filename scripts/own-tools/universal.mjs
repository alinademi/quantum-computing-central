import assert from 'node:assert/strict';

export default { lesson: 'universal', tool: 'qce-fill-circle', async run({ t, k }) {
  const steps = t.getByRole('slider', { name: 'Steps taken' }), size = (name) => t.getByRole('button', { name, exact: true });
  await k.says(/^No steps yet\./);
  await k.slide(steps, 12);
  await k.says(/^You are back at 0°: more steps only repeat these places\. Try the other size\.$/);
  assert.deepEqual(await t.locator('[data-figure]').allTextContents(), ['8', '10°', '45°']);
  await k.press(size('62.8°'));
  await k.says(/^Nearest dot: .* off\. Not there yet\. Add more steps\.$/);
  await k.slide(steps, 36);
  await k.says(/^Reached\. A step that never comes back to 0° gets as near as you like to any mark\. Near, not exactly\.$/);
} };
