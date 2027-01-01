import assert from 'node:assert/strict';

export default { lesson: 'polarization', tool: 'qce-hidden-angle', async run({ t, k }) {
  const filter = t.getByRole('slider', { name: 'Your filter' }), one = t.getByRole('button', { name: 'Send 1', exact: true }), ten = t.getByRole('button', { name: 'Send 10' });
  await k.says(/^No photon sent yet/);
  await k.press(one);
  await k.says(/at filter 0°\. Only one angle is ruled out: (0|90)°\. One photon cannot tell you the angle\.$/);
  await k.slide(filter, 45);
  for (let i = 0; i < 3; i++) await k.press(ten);
  await k.says(/^31 photons\. At 45°/);
  await k.press(t.getByRole('button', { name: 'Show angle' }));
  await k.says(/Secret: \d+°\.$/);
  await k.press(t.getByRole('button', { name: 'New angle' }));
  await k.says(/^No photon sent yet/);
  assert.equal(await t.locator('[data-cross]').getAttribute('d'), '');
} };
