export default { lesson: 'phase', tool: 'qce-turn-onto', async run({ t, k }) {
  const turn = t.getByRole('slider', { name: 'Turn both arrows of A' }), pair = (n) => t.getByRole('button', { name: n, exact: true });
  await k.says(/^No arrow of A lies on B yet/);
  await k.press(pair('2'));
  await k.slide(turn, 90);
  await k.says(/^Only the arrow of 0 fits.*two different states\. Asked "\+ or −"/);
  await k.press(pair('3'));
  await k.slide(turn, 90);
  await k.says(/^Both arrows of A lie on B\. No test can tell them apart/);
} };
