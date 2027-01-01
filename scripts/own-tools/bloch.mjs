import assert from 'node:assert/strict';

export default { lesson: 'bloch', tool: 'qce-bloch-clue', async run({ t, k }) {
  const theta = t.getByRole('slider', { name: /^θ/ }), phi = t.getByRole('slider', { name: /^φ/ }), go = t.getByRole('button', { name: 'Try this place' });
  await k.press(go);
  await k.says(/^No: θ = 45° gives 0 with chance 85%, not 75%/);
  await k.slide(theta, 60);
  for (const turn of [90, 180, 270]) { await k.slide(phi, turn); await k.press(go); }
  await k.says(/^Every place on this ring gives 0 with chance 75%/);
  await k.press(t.getByRole('button', { name: '100%' }));
  await k.slide(theta, 0);
  await k.press(go);
  await k.says(/^Yes, and it is the only place/);
  assert.equal(await t.getByRole('button', { name: '100%' }).getAttribute('aria-pressed'), 'true');
} };
