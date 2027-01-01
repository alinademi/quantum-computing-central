export default { lesson: 'circuit-identities', tool: 'qce-push-gate', async run({ t, k }) {
  const top = t.getByRole('button', { name: /^Top box/ }), bottom = t.getByRole('button', { name: /^Bottom box/ });
  const input = (bits) => t.getByRole('button', { name: new RegExp(`^${bits}`) }), level = (name) => t.getByRole('button', { name, exact: true });
  await k.says(/^No gates after the CNOT yet\./);
  await k.press(level('Z bottom'));
  await k.says(/^New gates\./);
  await k.press(bottom, 'Enter', 2);
  await k.press(input('00'));
  await k.says(/^Input 00: upper \|00⟩, lower \|00⟩\. Match\. Tested 1 of 4/);
  await k.press(input('10'));
  await k.says(/It matches on some inputs and fails on 10: not equal\.$/);
  await k.press(top, 'Enter', 2);
  await k.says(/^New gates\./);
  for (const bits of ['00', '01', '10', '11']) await k.press(input(bits));
  await k.says(/All four match: the circuits are equal\. A Z on the bottom wire comes out as two Z gates\.$/);
} };
