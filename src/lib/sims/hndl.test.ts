import test from 'node:test';
import assert from 'node:assert/strict';
import { LIMITS, openAhead, openBefore, mathLab, guess } from './hndl.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Independent count, from the meaning only: data sent at time t could be opened when the machine,
// which opens it at max(t, z), gets there before its secrecy ends at t + x. Quarter-year midpoints.
function counted(x: number, y: number, z: number) {
  let ahead = 0, before = 0;
  for (let i = -240; i < 4 * y; i++) {
    const t = (i + 0.5) / 4;
    if (Math.max(t, z) < t + x) t < 0 ? (before += 0.25) : (ahead += 0.25);
  }
  return { ahead, before };
}
const run = (x: number, y: number, z: number, key = 'public') => runMathLab(mathLab, { x: String(x), y: String(y), z: String(z), key });
const value = (rows: ReturnType<typeof run>, start: string) => rows.find((r) => r.label.startsWith(start))!.value;

test('Given any x above 0, then the two stretches equal a count of the data that could be opened', () => {
  for (let x = 1; x <= 20; x++) for (let y = 0; y <= 20; y++) for (let z = 0; z <= 30; z++) {
    const want = counted(x, y, z);
    assert.equal(openAhead(x, y, z), want.ahead, `ahead ${x} ${y} ${z}`);
    assert.equal(openBefore(x, z), want.before, `before ${x} ${z}`);
    assert.equal(openAhead(x, y, z) + openBefore(x, z), Math.max(0, x + y - z));
  }
});

test('Given x + y = z, then nothing could be opened', () => {
  assert.equal(openAhead(10, 5, 15), 0);
  assert.equal(openBefore(10, 15), 0);
  assert.match(value(run(10, 5, 15), 'Mosca'), /10 \+ 5 = 15 is not more than 15/);
});

test('Given every lab range, then the rule says worry exactly when some data could be opened', () => {
  for (let x = 1; x <= 50; x += 7) for (let y = 0; y <= 50; y += 5) for (let z = 0; z <= 100; z += 9) {
    assert.equal(x + y > z, openAhead(x, y, z) + openBefore(x, z) > 0);
    assert.equal(/worry/.test(value(run(x, y, z), 'Mosca')), x + y > z);
  }
});

test('Given the switch is already done, then nothing sent from now is at risk but old recordings are', () => {
  const rows = run(20, 0, 12);
  assert.equal(value(rows, 'Sent from today'), 'Nothing: the switch is already done.');
  assert.match(value(rows, 'Sent before today'), /the last 8 years/);
});

test('Given the lesson examples, then the lab shows the same stretches in words', () => {
  const first = run(10, 5, 12);
  assert.match(value(first, 'Data sent today'), /^Still safe/);
  assert.equal(value(first, 'Sent from today'), 'Could be opened: data sent between year 2 and year 5 (3 years).');
  assert.equal(value(first, 'Sent before today'), 'Nothing.');
  const record = run(25, 5, 12);
  assert.match(value(record, 'Data sent today'), /^Could be opened/);
  assert.equal(value(record, 'Sent from today'), 'Could be opened: data sent from today to year 5 (5 years).');
  assert.equal(value(record, 'Sent before today'), 'Could be opened: data sent in the last 13 years.');
  assert.equal(value(run(2, 1, 2), 'Sent from today'), 'Could be opened: data sent from today to year 1 (1 year).');
});

test('Given any setting, then results say "could be opened" and name the conditions', () => {
  for (let x = 1; x <= 50; x += 7) for (let y = 0; y <= 50; y += 10) for (let z = 0; z <= 100; z += 20) {
    const rows = run(x, y, z), all = rows.map((r) => r.value).join(' ');
    assert.doesNotMatch(all, /\b(is|are|was|will be|gets?) opened|\bexposed\b/);
    assert.match(value(rows, 'Only if'), /recorded/);
    assert.match(value(rows, 'Only if'), /as soon as it arrives/);
  }
});

test('Given a secret shared in advance, then this route opens nothing', () => {
  for (const [x, y, z] of [[1, 0, 0], [10, 5, 12], [50, 50, 0]]) {
    const rows = run(x, y, z, 'shared');
    for (const start of ['Data sent today', 'Sent from today', 'Sent before today'])
      assert.equal(value(rows, start), 'Nothing by this route.');
    assert.match(value(rows, 'Mosca'), /Not needed/);
    assert.match(value(rows, 'Only if'), /stays secret/);
  }
});

test('Given x = 0 or other bad input, then the lab says what to enter', () => {
  assert.deepEqual(LIMITS, { x: [1, 50], y: [0, 50], z: [0, 100] });
  const good = { x: '10', y: '5', z: '12', key: 'public' };
  for (const bad of [{ x: '0' }, { x: '51' }, { y: '-1' }, { y: '51' }, { z: '101' }, { x: '' }, { y: '2.5' }, { z: 'soon' }])
    assert.throws(() => runMathLab(mathLab, { ...good, ...bad }), InputError, JSON.stringify(bad));
  assert.ok(runMathLab(mathLab, defaults(mathLab)).length > 0);
});

test('Given the Guess, then the answer is the stretch counted from its own numbers', () => {
  assert.deepEqual(counted(10, 5, 12), { ahead: 3, before: 0 });
  assert.equal(guess.choices[guess.answer], 'Data sent between year 2 and year 5');
  assert.equal(guess.choices.length, 3);
});
