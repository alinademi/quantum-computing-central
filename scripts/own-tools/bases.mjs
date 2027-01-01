export default { lesson: 'bases', tool: 'qce-turn-ruler', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn the ruler' });
  await k.says(/^One state: 0\.6\|0⟩ \+ 0\.8\|1⟩/);
  await k.slide(turn, 20);
  await k.says(/^The arrow did not move\. Its numbers did/);
  await k.slide(turn, 53);
  await k.says(/^Axis A now lies along the arrow/);
  await k.press(t.getByRole('button', { name: '+ and −' }));
  await k.says(/it is 0\.99\|\+⟩ − 0\.14\|−⟩/);
  await k.press(t.getByRole('button', { name: '0 and 1' }));
  await k.says(/^The same arrow, read with \|0⟩ and \|1⟩/);
} };
