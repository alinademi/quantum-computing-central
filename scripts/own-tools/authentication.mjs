import assert from 'node:assert/strict';

export default { lesson: 'authentication', tool: 'qce-key-grid', async run({ t, k }) {
  const message = t.getByRole('slider', { name: 'Your message' }), tag = t.getByRole('slider', { name: 'Your tag' });
  const send = t.getByRole('button', { name: 'Send the fake' });
  await k.says(/^Alice sent message 4 with tag 1/);
  await k.slide(message, 4);
  await k.says(/^Message 4 is Alice's own/);
  await k.slide(message, 9);
  await k.says(/It passes with 1 of the 11 keys that fit\.$/);
  await k.press(send);
  await k.says(/^(Caught|It passed, by luck)\. The key was a = \d+, b = \d+\. Alice takes a new key/);
  await k.slide(tag, 5); await k.press(send);
  await k.says(/Whatever fake you choose, 1 key in 11 lets it pass\.$/);
  await k.press(t.getByRole('button', { name: 'Two tags, same key' }));
  await k.says(/Only one key fits\./);
  assert.equal(await t.locator('.fits').count(), 1);
  // Caught first: the same key stays, and the reader works out its tag.
  const words = () => t.locator('.tool-readout').textContent();
  await k.slide(tag, 0);
  if (/passes with it/.test(await words())) await k.slide(tag, 1);
  await k.press(send);
  await k.says(/^Caught\. But only one key fits both tags/);
  const [, a, b] = (await words()).match(/a = (\d+), b = (\d+)/).map(Number);
  await k.slide(tag, (a * 9 + b) % 11);
  await k.says(/Your fake passes with it: send it\.$/);
  await k.press(send);
  await k.says(new RegExp(`^It passed\\. Two tags with one key left only a = ${a}, b = ${b},`));
} };
