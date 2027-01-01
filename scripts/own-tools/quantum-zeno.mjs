import assert from 'node:assert/strict';

export default { lesson: 'quantum-zeno', tool: 'qce-zeno-checks', async run({ t, k }) {
  const check = (n) => t.getByRole('slider', { name: `Check ${n}` });
  await k.says(/^Chance to end at 1: 81\.\d%\. Your longest wait with no check is 75% of the run/);
  await k.slide(check(3), 18);
  await k.says(/^Chance to end at 1: [\d.]+%\. Your longest wait with no check is 58\.3% of the run/);
  await k.slide(check(1), 6);
  await k.slide(check(2), 12);
  await k.says(/^Chance to end at 1: 37\.5%\. Three checks can do no better.* 33\.5%\./);
  assert.equal(await t.getByRole('img').getAttribute('aria-label'), 'Chance of reading 1 over the run. It ends at 37.5%.');
} };
