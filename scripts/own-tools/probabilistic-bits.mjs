import assert from 'node:assert/strict';

export default { lesson: 'probabilistic-bits', tool: 'qce-three-people', async run({ t, k }) {
  const who = (n) => t.getByRole('slider', { name: `${n}: chance of 1` });
  await k.says(/^The coin lies covered/);
  await k.slide(who('Ann'), 100); await k.slide(who('Ann'), 50);
  await k.press(t.getByRole('button', { name: 'Play 2000 rounds' }));
  await k.says(/Move the sliders of Ann and Cy to their bars/);
  assert.match(await t.locator('[data-share]').nth(0).textContent(), /^100%$/);
  assert.match(await t.locator('[data-share]').nth(1).textContent(), /^(4[5-9]|5[0-5])%$/);
  assert.match(await t.locator('[data-share]').nth(2).textContent(), /^(7[5-9]|8[0-5])%$/);
  await k.slide(who('Ann'), 100);
  await k.says(/Move Cy's slider to the bar/);
  await k.slide(who('Cy'), 80);
  await k.says(/^All three fit\. One coin, three different pairs of chances/);
} };
