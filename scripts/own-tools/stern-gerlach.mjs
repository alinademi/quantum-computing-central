export default { lesson: 'stern-gerlach', tool: 'qce-join-beams', async run({ t, k }) {
  const put = (name) => t.getByRole('button', { name });
  await k.says(/^Every atom goes in as "Z up".*100 of 100 up/);
  await k.press(put('A detector'));
  await k.says(/^The detector lets every atom through.*50 come out up and 50 down/);
  await k.press(put('A wall'));
  await k.says(/^The wall stops 50 of 100/);
  await k.press(put('Nothing'));
  await k.says(/^Nothing can tell which beam.*wiped nothing\.$/);
} };
