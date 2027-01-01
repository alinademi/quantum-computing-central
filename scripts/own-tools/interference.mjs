export default { lesson: 'interference', tool: 'qce-mirror-strips', async run({ t, k }) {
  const strip = (n) => t.getByRole('button', { name: `Cover strip ${n}`, exact: true });
  await k.says(/^All 16 ways are open, but the detector is nearly dark: 0\.02/);
  // The arrows of these strips point left: 90° to 270° from the first.
  await k.press(strip(3));
  await k.says(/^15 ways open: brightness 1\.\d+, up from 0\.02 with all 16\. Can you pass 20\?/);
  for (const n of [4, 7, 8, 11, 12, 15]) await k.press(strip(n));
  await k.says(/^9 ways open: brightness 28\.6, up from 0\.02\. Fewer ways, more light/);
  await k.press(t.getByRole('button', { name: 'Use the middle of the mirror' }));
  await k.says(/^All 16 ways are open here in the middle: brightness 249/);
  await k.press(strip(1));
  await k.says(/^15 ways open: brightness \d+, down from 249\./);
} };
