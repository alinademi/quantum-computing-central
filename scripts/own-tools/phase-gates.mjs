export default { lesson: 'phase-gates', tool: 'qce-virtual-z', async run({ t, k }) {
  const before = t.getByRole('button', { name: /^Before the first pulse/ }), between = t.getByRole('button', { name: /^Between the two pulses/ }), end = t.getByRole('button', { name: /^Just before Read/ });
  await k.says(/^With no Z gate.*both pulses turn about the same axis\. Tap a gap\.$/);
  await k.press(before);
  await k.says(/^You read 1 in 100% of runs\. The first Z turns both pulses alike, so the odds stay\./);
  await k.press(before, 'Enter', 3);
  await k.says(/^You read 1 in 100% of runs\. No Z gate is in a gap\./);
  await k.press(between, 'Enter', 3);
  await k.says(/^1 never comes now\. The chip sends no Z pulse\. It sends the second pulse about another axis\. Goal reached\. Now try the gap just before Read\.$/);
  await k.press(end);
  await k.says(/^1 never comes now\..*Only the Z in the middle counts here\. Goal reached\. A Z only matters to the pulses after it\.$/);
  await k.press(between);
  await k.says(/^You read 1 in 100% of runs\. The Z just before Read changes nothing: no pulse comes after it\./);
} };
