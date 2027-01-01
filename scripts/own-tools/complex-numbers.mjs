import assert from 'node:assert/strict';

export default { lesson: 'complex-numbers', tool: 'qce-build-product', async run({ t, k }) {
  const press = (n, times) => k.press(t.getByRole('button', { name: n, exact: true }), 'Enter', times);
  await k.says(/^You are at 0, the start\. The ring is at 1 \+ 3i/);
  await press('Copies of z: more');
  await k.says(/^You are at 2 \+ i\./);
  await press('Copies of iz: more');
  await k.says(/^There: \(1 \+ i\)·z = 1 \+ 3i/);
  await press('z·z');
  await k.says(/^You are at 1 \+ 3i\. The ring is at 3 \+ 4i/);
  await press('Copies of z: more');
  await k.says(/^There: z·z = 3 \+ 4i.*not on the flat line/);
  await press('(2 − i)·z');
  await press('Copies of iz: less', 2);
  await k.says(/^There: \(2 − i\)·z = 5\..*size squared/);
  assert.equal(await t.locator('[data-walk] path').count(), 3, 'three copies are drawn');
} };
