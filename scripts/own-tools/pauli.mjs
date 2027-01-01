export default { lesson: 'pauli', tool: 'qce-one-gate', async run({ t, k }) {
  const left = t.getByRole('group', { name: 'Many turns' }), right = t.getByRole('group', { name: 'One gate' });
  const turn = (g) => k.press(left.getByRole('button', { name: g, exact: true })), note = (g) => k.press(right.getByRole('button', { name: g, exact: true }));
  await k.says(/^Turn the left box/);
  await turn('X'); await turn('Z');
  await k.says(/^Left: X, Z\. The boxes differ/);
  await note('Y');
  await k.says(/^Left: X, Z\. One Y does the same\.$/);
  await turn('X'); await note('Z');
  await k.says(/^Left: X, Z, X\. One Z does the same\.$/);
  await turn('Z'); await note('I');
  await k.says(/Equal with I: no turn at all\. The box has only four poses/);
} };
