import assert from 'node:assert/strict';

export default { lesson: 'powers-and-logs', tool: 'qce-few-questions', async run({ t, k }) {
  const cut = t.getByRole('slider', { name: 'Cut after card' }), ask = t.getByRole('button', { name: 'Which side?' });
  await k.says(/^9 cards, and one of them/);
  await k.press(ask);
  await k.says(/^The larger side stays: 8 cards\. 1 question so far/);
  // Always one card at a time: the slow way.
  await k.press(ask, 'Enter', 7);
  await k.says(/^Found, but it took 8 questions\. 4 are enough/);
  await k.press(t.getByRole('button', { name: '9 cards' }));
  for (const at of [4, 2, 1]) { await k.slide(cut, at); await k.press(ask); }
  await k.press(ask);
  await k.says(/^Found with 4 questions, the fewest.*rounded up: 4\.$/);
  assert.equal(await t.locator('[data-rows] g').count(), 5, 'one row for each pile left');
} };
