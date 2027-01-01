export default { lesson: 'qubit', tool: 'qce-two-bits', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn its state' }), pick = (m) => t.getByRole('button', { name: m, exact: true });
  await k.says(/^Right 50% of the time.*A plain bit can get 75%/);
  await k.press(pick('10'));
  await k.slide(turn, 180);
  await k.press(pick('11'));
  await k.slide(turn, 180);
  await k.says(/^Right 75% of the time.*only matches one plain bit/);
  for (const [m, a] of [['00', 45], ['01', 315], ['10', 135], ['11', 225]]) { await k.press(pick(m)); await k.slide(turn, a); }
  await k.says(/^Right 85\.4% of the time.*nothing here does better\. Still not two bits/);
} };
