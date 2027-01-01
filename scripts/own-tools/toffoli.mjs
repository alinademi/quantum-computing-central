export default { lesson: 'toffoli', tool: 'qce-undo-and', async run({ t, k }) {
  const a = t.getByRole('button', { name: 'Keep a' }), b = t.getByRole('button', { name: 'Keep b' });
  const at = (bits) => t.getByRole('button', { name: new RegExp(`^Input ${bits}`) });
  // The goal stands above the picture, so the report only names what is shown.
  await k.says(/^This is AND: two bits in, one bit out\.$/);
  await k.press(a);
  await k.says(/^Keeping a: the inputs 00 and 01 still meet at 00\./);
  await k.press(b);
  await k.says(/^With t at 0 no lines meet\. Now t may start at 1 too/);
  await k.press(at('001'));
  await k.says(/^4 lines still meet in pairs: the thick ones\./);
  await k.press(at('011'));
  await k.press(at('101'));
  await k.says(/^No two lines meet, and no other choice does that: .*This is the Toffoli gate\.$/);
} };
