import assert from 'node:assert/strict';

export default { lesson: 'intercept-resend', tool: 'qce-be-the-spy', async run({ t, k }) {
  const read = (basis) => t.getByRole('button', { name: `Read in ${basis}` });
  await k.says(/^Read 0 of 16\. Pick a basis/);
  await k.press(read('0/1'));
  await k.says(/^Read 1 of 16\. Other basis: [01]\. Of those, Bob wrong: [01]\.$/);
  await k.press(read('+/−'));
  await k.says(/^Read 2 of 16\./);
  await k.press(t.getByRole('button', { name: 'Rest at random' }));
  await k.says(/^All 16 read\..*in 0 of the rest\..*coin flip.*1 read signal in 4 makes an error\.$/);
  assert.equal(await t.locator('li[data-wrong]:not([data-other])').count(), 0);
  await k.press(t.getByRole('button', { name: 'Read 1,000' }));
  await k.says(/^1,000 read, basis at random\./);
  await k.press(t.getByRole('button', { name: 'New signals' }));
  await k.says(/^Read 0 of 16/);
} };
