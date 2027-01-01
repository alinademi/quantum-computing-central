export default { lesson: 'matrices', tool: 'qce-cover-tile', async run({ t, k }) {
  const more = (n) => t.getByRole('button', { name: `${n}: more` }), less = (n) => t.getByRole('button', { name: `${n}: less` });
  await k.says(/^Not covered yet\. The round corner is at \(1, 0\)/);
  await k.press(less('First column, bottom'), 'Enter', 3);
  await k.says(/The round corner is at \(1, −1\)/);
  await k.press(more('First column, bottom'));
  await k.press(more('Second column, top'));
  await k.says(/^Covered\. Each column is the place of one corner/);
  await k.press(t.getByRole('button', { name: 'Tile 2' }));
  await k.press(more('Second column, bottom'));
  await k.says(/^Covered\. This tile was slanted first/);
  await k.press(t.getByRole('button', { name: 'Tile 3' }));
  await k.press(more('Second column, top'));
  await k.says(/^Covered\. This tile was made twice as tall first/);
} };
