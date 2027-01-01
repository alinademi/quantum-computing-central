import assert from 'node:assert/strict';

export default { lesson: 'cnot', tool: 'qce-cnot-boxes', async run({ t, k }) {
  const box = (n) => t.getByRole('button', { name: new RegExp(`^${n}`) });
  await k.says(/^Not the same state\. One of the boxes/);
  await k.press(box('11'));
  await k.says(/^Same state, though the control can be 1/);
  assert.equal(await t.getByRole('img').getAttribute('aria-label'), 'After CNOT: 00 plus, 01 empty, 10 plus, 11 plus');
  await k.press(box('11'));
  await k.says(/^Not the same state\. All 0\/1 chances are as before/);
  await k.press(box('00'), 'Enter', 2);
  await k.says(/^Same state\. Every arrow turned over/);
} };
