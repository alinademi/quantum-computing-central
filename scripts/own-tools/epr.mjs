import assert from 'node:assert/strict';

export default { lesson: 'epr', tool: 'qce-epr-momentum', async run({ t, k }) {
  const go = (name) => t.getByRole('button', { name, exact: true });
  await k.says(/^No pair sent yet/);
  await k.press(go('Alice measures position'));
  await k.says(/^Position: .* typical miss of 0\.027 mm/);
  await k.press(go('Alice measures momentum'));
  await k.says(/^Either question gives a sharp guess\. The two widths multiplied are 5 times smaller/);
  await k.press(go('Slit at Bob, then momentum'));
  await k.says(/^With the slit .* at least 18\.5 ħ per mm, not 3\.7 ħ per mm\. No pair gave you both\./);
  assert.equal(await t.getByRole('img').nth(2).getAttribute('aria-label'), 'Momentum, after a slit at Bob: 20 pairs');
} };
