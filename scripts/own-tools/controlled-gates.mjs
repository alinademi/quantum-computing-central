import assert from 'node:assert/strict';

export default { lesson: 'controlled-gates', tool: 'qce-one-box-phase', async run({ t, k }) {
  const a = t.getByRole('slider', { name: /^α/ }), b = t.getByRole('slider', { name: /^β/ }), g = t.getByRole('slider', { name: /^γ/ });
  await k.says(/^3 of 4 boxes match/);
  await k.slide(a, 30);
  await k.says(/^2 of 4 boxes match/);
  await k.slide(a, 45); await k.slide(b, 45);
  assert.deepEqual(await t.locator('[data-now]').allTextContents(), ['0°', '45°', '45°', '90°']);
  await k.slide(g, -45);
  await k.says(/^All 4 match\..*α and β each give half of 90°\.$/);
  await k.press(t.getByRole('button', { name: '180°' }));
  await k.slide(a, 90); await k.slide(b, 90); await k.slide(g, -90);
  await k.says(/This gate is CZ\.$/);
} };
