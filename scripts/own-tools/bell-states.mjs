import assert from 'node:assert/strict';

export default { lesson: 'bell-states', tool: 'qce-bell-reader', async run({ t, k }) {
  const add = (name) => t.getByRole('button', { name, exact: true }), back = add('Take the last gate off');
  await k.says(/^No gate yet\. .* right 50% of the time/);
  await k.press(add('H on top'));
  await k.says(/right 25% of the time: each result can come from any of the 4 pairs/);
  await k.press(add('H below'));
  await k.says(/right 50% of the time.*No gate here joins the two wires/);
  await k.press(back, 'Enter', 2);
  await k.press(add('CNOT'));
  await k.press(add('H on top'));
  await k.says(/^100%: each result comes from one pair only/);
  assert.equal(await t.getByRole('img').getAttribute('aria-label'), 'A Bell pair, CNOT, then H on top, then both qubits read');
  assert.deepEqual(await t.locator('[data-says]').allTextContents(), ['Φ+', 'Ψ+', 'Φ−', 'Ψ−']);
} };
