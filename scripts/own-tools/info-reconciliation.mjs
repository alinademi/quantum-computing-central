export default { lesson: 'info-reconciliation', tool: 'qce-hunt-errors', async run({ t, k }) {
  const ask = (block, times = 1) => k.press(t.getByRole('button', { name: new RegExp(`: ${block}$`) }), 'Enter', times);
  const check = () => k.press(t.getByRole('button', { name: 'Check all 16' }));
  await k.says(/Told the stranger: 0 bits\.$/);
  await ask('Bits 1 to 4', 4);
  await k.says(/^Bit 3 flipped\./);
  for (const block of ['Bits 5 to 8', 'Bits 9 to 12', 'Bits 13 to 16']) await ask(block);
  await check();
  await k.says(/^The lists are not the same yet\. Every block of pass 1 matches.*6 bits/);
  await k.press(t.getByRole('button', { name: 'Pass 2: mixed' }));
  await ask('Mixed block A', 5);
  await k.says(/^Bit 6 flipped\. Pass 1: bits 5 to 8 now differ\./);
  await k.press(t.getByRole('button', { name: 'Pass 1: in order' }));
  await ask('Bits 5 to 8', 3);
  await check();
  await k.says(/^All 16 match\. Told the stranger: 12 bits\..*fixing it gave away the other\.$/);
  await k.press(t.getByRole('button', { name: 'Start again' }));
  await k.says(/0 bits\.$/);
} };
