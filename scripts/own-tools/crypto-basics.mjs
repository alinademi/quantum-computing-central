export default { lesson: 'crypto-basics', tool: 'qce-crib-slide', async run({ t, k }) {
  const guess = t.getByRole('textbox', { name: /^Your guess/ }), at = t.getByRole('slider', { name: 'Place' });
  await k.says(/^Place 1: .*A dot is no capital or space/);
  await k.slide(at, 10);
  await k.press(t.getByRole('button', { name: 'One place right' }));
  await k.says(/^Place 11: “ UNDE”\. A real hit: your word is in note 1/);
  await guess.fill('harbour');
  await k.slide(at, 7);
  await k.says(/^Place 7: “TAZEOTT”\. Only capitals and spaces/);
  await k.slide(at, 16);
  await k.says(/^Place 16: “R THE B”\. A real hit/);
  await k.press(t.getByRole('switch', { name: 'New pad for note 2' }), 'Space');
  await k.says(/own pad now/);
} };
