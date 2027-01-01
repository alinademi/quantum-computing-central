export default { lesson: 'no-cloning', tool: 'qce-bad-copy', async run({ t, k }) {
  const input = t.getByRole('slider', { name: 'Input' }), read = t.getByRole('slider', { name: 'Reading direction' });
  await k.says(/This input: each copy scores 100%\. The worst input here scores 50%\. Turn/);
  await k.slide(read, 90);
  await k.says(/This input: each copy scores 50%/);
  await k.slide(read, 45);
  await k.says(/75%.*some input always stays at 50%/);
  await k.press(t.getByRole('button', { name: 'Best for every qubit' }));
  await k.slide(input, 90);
  await k.says(/scores 83%\. So does every other input.*could reach 85%/);
} };
