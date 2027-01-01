export default { lesson: 'double-slit', tool: 'qce-slit-lamp', async run({ t, k }) {
  const wave = t.getByRole('slider', { name: 'Lamp wavelength' });
  await k.says(/^Every electron meets one photon of the lamp\. Stripe depth 94%/);
  await k.slide(wave, 6); // 4 slit gaps
  await k.says(/^Stripe depth 67%\. This wave tells something/);
  await k.slide(wave, 4); // 2 slit gaps
  await k.says(/^Stripe depth 8%\. A short wave tells much more/);
} };
