export default { lesson: 'privacy-amplification', tool: 'qce-mixer', async run({ t, k }) {
  const wire = (b, key) => k.press(t.getByRole('button', { name: `b${b} to k${key}` }));
  const aim = t.getByRole('button', { name: 'Let her aim' }), late = t.getByRole('button', { name: '20 wirings after her look' });
  await k.says(/^You keep b1 and b2/);
  await wire(1, 1);
  await k.says(/^k1 has no wire/);
  await wire(1, 1); await wire(3, 1);
  await k.says(/^Not safe yet\. A look at b2 tells her k2\.$/);
  await wire(3, 2);
  await k.says(/^Safe against a look at any one bit/);
  await k.press(aim);
  await k.says(/^She knew your wiring and looked at b1 XOR b3: it tells her k1\./);
  await k.press(late);
  await k.says(/^Her look, b1 XOR b3, helps her with \d+ of 20 wirings picked later\. Press again\.$/);
  await k.press(late);
  await k.says(/of 40 wirings picked later\. On average it is 1 in 5/);
  await wire(4, 1);
  await k.says(/^(Not safe yet|Safe against|k1 (and k2|has no wire))/);
} };
