import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JOB_TYPES, COMPANIES, companies, mathLab, guess } from './careers.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

test('Given the shares of 21 companies, then each is a whole number of companies', () => {
  assert.deepEqual(JOB_TYPES.map((j) => companies(j.id)), [20, 18, 12, 9, 7, 4, 2, 2]);
  // Backwards: each count rounds to the printed share.
  for (const j of JOB_TYPES) assert.equal(Math.round((100 * companies(j.id)) / COMPANIES), j.percent);
  assert.throws(() => companies('chef'), InputError);
});

test('Given the shares add to more than 100, then they cannot be shares of jobs', () => {
  assert.equal(JOB_TYPES.reduce((a, j) => a + j.percent, 0), 353);
});

test('the lab: every job type, and no share of jobs or pay', () => {
  assert.equal(runMathLab(mathLab, defaults(mathLab))[1].value, 'about 20 of 21');
  for (const j of JOB_TYPES) {
    const rows = runMathLab(mathLab, { job: j.id });
    assert.equal(rows[2].value, 'Not measured');
    assert.equal(rows[3].value, 'Not in this study');
  }
  assert.equal(guess.choices[guess.answer], '20 of the 21 companies had engineers');
});

test('Given the page, then the age of the data is said first and no salary is promised', () => {
  const page = readFileSync(new URL('../../content/stops/careers.mdx', import.meta.url), 'utf8');
  const answer = page.match(/^answer: "(.*)"$/m)![1];
  for (const year of ['2019', '2020', '2023']) assert.ok(answer.includes(year), year);
  for (const text of ['not a share of jobs', '353%', '20 of 21', 'companies only', 'Germany', 'Physics and algorithms', 'at least one employee with a PhD in physics', 'many research roles']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /salar|dream job|high[- ]paying|booming|exciting|in demand/i);
});
