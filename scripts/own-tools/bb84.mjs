export default { lesson: 'bb84', tool: 'qce-when', async run({ t, k }) {
  const at = (name) => k.press(t.getByRole('button', { name }));
  await k.says(/When should Alice say them\?/);
  await at('Before Bob has them');
  await k.says(/had to guess the bases.*But what if she can keep the photons and wait\?$/);
  await k.press(t.getByRole('button', { name: 'Let the spy wait' }));
  await k.says(/while she kept the photons\. She is sure of all 10 bits and leaves no error\. Try a later moment\.$/);
  await at('Before the spy has them');
  await k.says(/^The spy heard the bases in time/);
  await at('After Bob measured');
  await k.says(/^The spy had to guess the bases\. She is sure of \d+ of 10 bits, and Bob has \d+ wrong(: this time she was lucky)?\. Here even a spy who can wait must guess: speak only after Bob measured/);
} };
