export default { lesson: 'euler-formula', tool: 'qce-euler-walk', async run({ t, k }) {
  const steps = t.getByRole('slider', { name: 'Number of steps' }), angle = t.getByRole('slider', { name: 'Angle θ' });
  const one = t.getByRole('button', { name: /^(Step|Start over)/ }), all = t.getByRole('button', { name: 'Walk all' });
  await k.says(/^θ = 180°: 3 steps, each 1\.05 times/);
  await k.press(one);
  await k.says(/^Step 1 of 3: length 1\.45, turned 46\.3° of 180°\.$/);
  await k.press(all);
  await k.says(/^3 steps: length 3\.0\d, .*Miss: 2\.37\. Try more steps\.$/);
  await k.slide(steps, 8);
  await k.press(all);
  await k.says(/^100 steps: .*Miss: 0\.05\. With 3 steps it was 2\.37\. With enough tiny steps you get as close to e\^\(iθ\) as you like\.$/);
  await k.slide(angle, 0);
  await k.says(/^θ = 0: the steps have no length/);
} };
