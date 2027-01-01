import assert from 'node:assert/strict';

export default { lesson: 'entanglement', tool: 'qce-split-pair', async run({ t, k }) {
  const a = t.getByRole('slider', { name: /^A/ }), b = t.getByRole('slider', { name: /^B/ }), pair = (n) => t.getByRole('button', { name: `Pair ${n}` });
  await k.says(/^Match 25%/);
  await k.slide(a, 45); await k.slide(b, 45);
  await k.says(/^Match 100%\. This pair splits/);
  await k.press(pair(2));
  await k.says(/^Match 50%\. Your two states do not make/);
  await k.slide(a, 0); await k.slide(a, 45);
  await k.says(/^Match 50%\. No two states get further than 50%/);
  await k.press(pair(3));
  await k.says(/^Match 0%\. Your two states do not make/);
  await k.slide(b, -45);
  await k.says(/^Match 100%\. This pair splits/);
  assert.match(await t.locator('[data-i="1"]').textContent(), /−0\.50\s*wanted −0\.50/);
  // Given a narrow phone and letters a little narrower or wider, when another pair is pressed, then the table keeps its height.
  const page = t.page(), size = page.viewportSize();
  if (size.width < 400) for (const width of [320, 330, 340, 350, 360]) for (const spacing of ['-.4px', '0px', '.4px']) {
    await page.setViewportSize({ ...size, width });
    const tall = await t.evaluate((tool, spacing) => {
      tool.querySelectorAll('[data-want]').forEach(e => { e.style.letterSpacing = spacing; });
      return [...tool.querySelectorAll('.presets button')].map(b => { b.click(); return tool.querySelector('table').offsetHeight; });
    }, spacing);
    assert.equal(new Set(tall).size, 1, `${width}px, letters ${spacing}: table heights ${tall}`);
  }
  await page.setViewportSize(size);
} };
