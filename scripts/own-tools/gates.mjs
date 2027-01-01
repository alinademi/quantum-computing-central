import assert from 'node:assert/strict';

export default { lesson: 'gates', tool: 'qce-make-gate', async run({ t }) {
  const cell = (row, from) => t.getByRole('combobox', { name: `to ${row} from ${from}` });
  const says = async (words) => assert.match(await t.locator('.tool-readout').innerText(), words);
  // A select is used by typing the start of its option.
  const set = async (row, from, label) => { await cell(row, from).focus(); await cell(row, from).selectOption({ label }); };
  await says(/^Not a gate: start 1 ends with total 0/);
  await set(0, 0, '0'); await set(1, 0, '1'); await set(0, 1, '1');
  await says(/^Every state keeps total 1/);
  assert.equal(await t.locator('.goals li[data-met="true"]').count(), 1);
  await set(0, 0, '1/√2'); await set(1, 0, '1/√2'); await set(0, 1, '1/√2'); await set(1, 1, '1/√2');
  await says(/\+ ends with total 2\. The two columns are not at right angles/);
  await set(1, 1, '−1/√2');
  await says(/^Every state keeps total 1/);
  assert.match(await t.locator('.goals li[data-met="true"]').textContent(), /\+ to 0/);
} };
