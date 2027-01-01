import assert from 'node:assert/strict';

export default { lesson: 'binary', tool: 'qce-hidden-wiring', async run({ t, k }) {
  const key = (n) => t.getByRole('button', { name: n });
  await k.says(/^All 16 wirings fit/);
  await k.press(key('Test'));
  await k.says(/^No switch was on.*Still 16 left/);
  // One switch at a time. The wiring is new on every visit, so the answer is read off the lamp.
  let found = '';
  for (let j = 1; j <= 4; j++) {
    if (j > 1) await k.press(key(`Switch ${j - 1}`));
    await k.press(key(`Switch ${j}`));
    await k.press(key('Test'));
    await k.says(j < 4 ? new RegExp(`${2 ** (4 - j)} wirings are left`) : /One wiring is left/);
    found += / lamp on\./.test(await t.locator('.tool-readout').textContent()) ? '1' : '0';
  }
  await k.says(new RegExp(`One wiring is left: ${found}\\.`));
  assert.equal(await t.locator('[data-s]:not([data-out])').textContent(), found);
  await k.press(key('New wiring'));
  await k.says(/^All 16 wirings fit/);
} };
