export default { lesson: 'circuits', tool: 'qce-make-table', async run({ t, k }) {
  const press = (name) => k.press(t.getByRole('button', { name, exact: true }));
  await k.says(/^Table 1: the start 00 should become/);
  await press('CNOT');
  await k.says(/^Table 1: \d of 4 columns fit/);
  await press('Take one back');
  await press('H on q0'); await press('CNOT');
  await k.says(/^Table 1 is made: H on q0, then CNOT\. Now make table 2\.$/);
  await press('Table 2');
  await k.says(/^Table 2: \d of 4 columns fit/);
  await press('CNOT'); await press('H on q0');
  await k.says(/^Table 2 is made: CNOT, then H on q0\. The same two gates, in the other order/);
  for (const g of ['H on q1', 'CNOT']) await press(g);
  await k.says(/No room for more gates: take one back\.$/);
} };
