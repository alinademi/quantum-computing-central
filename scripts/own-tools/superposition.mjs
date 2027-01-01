export default { lesson: 'superposition', tool: 'qce-sure-question', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn the question' });
  await k.says(/^Each qubit is \|\+⟩.*Turn the question/);
  await k.slide(turn, 20);
  await k.says(/Not sure yet/);
  await k.slide(turn, 45);
  await k.says(/answer A every time/);
  await k.press(t.getByRole('button', { name: '|−⟩' }));
  await k.says(/answer B every time.*minus sign/);
  await k.press(t.getByRole('button', { name: '0 or 1, by coin' }));
  await k.says(/A 50%, B 50%\. Half of these qubits are 0 and half are 1/);
  await k.slide(turn, 70);
  await k.says(/A 50%, B 50%, as at every turn\. No question gets a sure answer from this box\.$/);
} };
