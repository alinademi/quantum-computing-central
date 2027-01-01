import assert from 'node:assert/strict';

export default { lesson: 'shots', tool: 'qce-fit-chances', async run({ t, k }) {
  const p = t.getByRole('slider', { name: 'p, the chance of a 1' });
  await k.says(/^A secret circuit gave 0 ones in 100 shots\. Move p/);
  await k.slide(p, 100);
  await k.says(/^At p = 10%, 0 ones comes in <0\.1% of runs: under 2\.5%, so no fit\. Find both ends of what fits\.$/);
  await k.slide(p, 0);
  await k.says(/it fits\. All that fit: 0% to 3\.6%\. One count, a whole range of chances\.$/);
  await k.press(t.getByRole('button', { name: /^1 of 20/ }));
  await k.says(/^A secret circuit gave 1 one in 20 shots\./);
  await k.press(t.getByRole('button', { name: /^5 of 100/ }));
  await k.slide(p, 200);
  await k.says(/All that fit: 1\.7% to 11\.2%/);
  await k.press(t.getByRole('button', { name: /^20 of 400/ }));
  await k.slide(p, 0);
  await k.says(/All that fit: 3\.1% to 7\.6%\. 20 of 400 has 4 times the shots of 5 of 100: a narrower range\.$/);
  assert.match(await t.getByRole('button', { name: /^0 of 100/ }).textContent(), /0% to 3\.6%/);
  assert.match(await t.getByRole('button', { name: /^1 of 20/ }).textContent(), /not found/);
} };
