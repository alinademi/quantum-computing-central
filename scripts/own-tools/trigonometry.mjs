export default { lesson: 'trigonometry', tool: 'qce-radius-walk', async run({ t, k }) {
  const walk = t.getByRole('slider', { name: 'Walk along the circle' });
  await k.says(/^You stand at the start/);
  await k.slide(walk, 10);
  await k.says(/^You walked 1 radius length: the angle is 1 radian, about 57\.3°/);
  await k.press(t.getByRole('button', { name: 'Large' }));
  await k.says(/^You walked 1 radius length.*The count did not/);
  await k.slide(walk, 63);
  await k.says(/All the way round is 2π, about 6\.28 radius lengths, on every circle/);
} };
