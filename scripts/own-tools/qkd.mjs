export default { lesson: 'qkd', tool: 'qce-time-window', async run({ t, k }) {
  const width = t.getByRole('slider', { name: 'Window' }), fiber = t.getByRole('slider', { name: 'Fiber' });
  await k.says(/^Real photons come close to time 0/);
  await k.slide(width, 20);
  await k.says(/Can you get more\?$/);
  await k.slide(width, 8);
  await k.says(/This is the best window at 150 km\. Now change the fiber\.$/);
  await k.slide(fiber, 190);
  await k.says(/no key\. At 190 km no window gives one/);
  await k.slide(fiber, 170);
  await k.slide(width, 5);
  await k.says(/the most at 170 km\. Best window: 0\.8 ns at 150 km, 0\.5 ns at 170 km\. A longer fiber needs a narrower one\.$/);
} };
