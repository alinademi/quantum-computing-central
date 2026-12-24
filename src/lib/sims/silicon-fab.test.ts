import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wafer, model, range, mathLab, guess } from './silicon-fab.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);

test('Given the table, then the counts fit 16 sites in each of 232 devices', () => {
  assert.equal(3712 / wafer.devices, wafer.sites);
  assert.equal(3712 - 3703, wafer.failed);
  assert.equal(wafer.devices - wafer.goodDevices, wafer.failed);
});

test('Given independent faults, then both placements predict about the measured share', () => {
  close(model(9, 16).good, (3703 / 3712) ** 16);
  close(model(9, 4).good, (919 / 928) ** 4);
  for (const spots of [16, 4]) close(model(9, spots).good, wafer.goodDevices / wafer.devices, 0.0015);
});

test('Given a device of independent sites, then the two-or-more share matches a direct sum', () => {
  for (const [failed, spots] of [[9, 16], [9, 4], [200, 4]]) {
    const { q, twoOrMore } = model(failed, spots);
    let sum = 0, ways = 1;
    for (let k = 0; k <= spots; k++) {
      if (k >= 2) sum += ways * q ** k * (1 - q) ** (spots - k);
      ways = ways * (spots - k) / (k + 1);
    }
    close(twoOrMore, sum);
  }
});

test('Given a count of failed sites, then the good devices lie between one and all sites per device', () => {
  assert.deepEqual(range(9, 16), { fewest: 223, most: 231 });
  assert.deepEqual(range(9, 4), { fewest: 223, most: 229 });
  assert.deepEqual(range(0, 16), { fewest: 232, most: 232 });
  assert.deepEqual(range(200, 4), { fewest: 32, most: 182 });
});

test('the lab: it compares with the count and refuses bad input', () => {
  assert.deepEqual(runMathLab(mathLab, defaults(mathLab)).map((r) => r.value), ['0.24%', '96.2%', '223.2', '0.16', '223 to 231']);
  assert.deepEqual(runMathLab(mathLab, { ...defaults(mathLab), where: 'sensor' }).map((r) => r.value), ['0.97%', '96.2%', '223.1', '0.13', '223 to 229']);
  assert.equal(runMathLab(mathLab, { ...defaults(mathLab), failed: '0' })[1].value, '100.0%');
  for (const bad of [{ failed: '-1' }, { failed: '201' }, { failed: '1.5' }, { failed: '' }, { failed: '1e1' }, { where: 'edge' }] as Record<string, string>[]) {
    assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), ...bad }), InputError, JSON.stringify(bad));
  }
  assert.equal(guess.choices[guess.answer], '96%');
});

test('Given the page, then the yield carries its limits and every quality number its temperature', () => {
  const page = readFileSync(new URL('../../content/stops/silicon-fab.mdx', import.meta.url), 'utf8');
  for (const text of ['wafer the authors call representative, with the [outer ring of chips left out]', 'consistency check, not proof', 'weak check', 'at 20 mK', 'at 10 mK', 'at 1.6 K', '"functional and fully characterized"', 'should not be ranked']) assert.ok(page.includes(text), text);
  assert.ok(!/press release/i.test(page));
});
