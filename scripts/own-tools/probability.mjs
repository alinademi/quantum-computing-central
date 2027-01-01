export default { lesson: 'probability', tool: 'qce-two-wholes', async run({ t, k }) {
  const first = t.getByRole('slider', { name: 'First bit is 1' }), zero = t.getByRole('slider', { name: 'Second bit is 1, if the first is 0' });
  await k.says(/^The full color is 90% of one whole and 42\.9% of the other/);
  await k.slide(first, 50);
  await k.says(/^The full color is 90% of one whole and 75% of the other/);
  await k.slide(zero, 10);
  await k.says(/^Both chances are 90%\. The first bit is 1 as often as the second/);
} };
