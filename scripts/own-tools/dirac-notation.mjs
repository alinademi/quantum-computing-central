export default { lesson: 'dirac-notation', tool: 'qce-bra-row', async run({ t, k }) {
  const one = t.getByRole('slider', { name: 'Ket entry 1' }), two = t.getByRole('slider', { name: 'Ket entry 2' });
  const same = t.getByRole('button', { name: 'Row: same' }), mirrored = t.getByRole('button', { name: 'Row: mirrored' });
  await k.says(/^Same: the sum lands on 5, the squared length\. Does it for every ket\?/);
  await k.press(mirrored);
  await k.says(/^Mirrored: .*both rules make the same row\./);
  await k.press(one, 'ArrowUp');
  await k.says(/^Mirrored: the sum lands on 6, the squared length\. Now try the other rule/);
  await k.press(same);
  await k.says(/^Same: the sum lands on 4 \+ 4i, not on 6, the squared length\.$/);
  // The ket (1, i): not zero, and the same-as-ket row gets 0.
  await k.press(one, 'ArrowLeft');
  await k.press(one, 'ArrowDown', 2);
  await k.press(one, 'ArrowUp');
  await k.press(two, 'ArrowLeft');
  await k.press(two, 'ArrowUp');
  await k.says(/^Same: the sum lands on 0, but this ket is not zero\./);
  await k.press(mirrored);
  await k.says(/^Mirrored: the sum lands on 2, the squared length, as it does for every ket\. This row is the bra ⟨v\|\.$/);
} };
