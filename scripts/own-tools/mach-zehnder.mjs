export default { lesson: 'mach-zehnder', tool: 'qce-choose-late', async run({ t, k }) {
  const phi = t.getByRole('slider', { name: /^Phase/ }), press = (name) => k.press(t.getByRole('button', { name }));
  await k.says(/^Send a photon/);
  await press('Send a photon');
  await k.says(/^The photon is inside/);
  await press('Put BS2 in');
  await k.says(/^D[01] clicked\. Clicks at D1, φ = 60°: BS2 in, [01] of 1\. Out, 0 of 0\./);
  await press('Send a photon');
  await press('Leave it out');
  await k.says(/Out, [01] of 1\./);
  await k.slide(phi, 0);
  await press('200 more, coin picks');
  await k.says(/^Clicks at D1, φ = 0°: BS2 in, 0 of \d+\./);
  await k.slide(phi, 180);
  await press('200 more, coin picks');
  await k.says(/follows φ\. Out: about half at every φ\. So it was not too late/);
} };
