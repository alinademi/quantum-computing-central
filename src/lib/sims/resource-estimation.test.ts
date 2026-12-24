import test from 'node:test';
import assert from 'node:assert/strict';
import { TASKS, distance, bill, duration, formulaTStates, mathLab, guess } from './resource-estimation.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

// Beverland and others, arXiv:2211.07629v1, Table IV (p. 18), the 16 gate-based rows, typed from the paper.
// task, error rate, gate clock, distance d, factory share %, total physical qubits (millions), its rounding, run time in seconds.
const MINUTE = 60, HOUR = 3600, DAY = 86400, YEAR = 365.25 * DAY, MONTH = YEAR / 12;
const TABLE = [
  ['spin', '0.001', 'slow', 19, 95, 3.0, 0.05, 29 * MINUTE], ['spin', '0.0001', 'slow', 9, 95, 0.68, 0.005, 14 * MINUTE],
  ['spin', '0.001', 'fast', 19, 98, 8.2, 0.05, 1.1], ['spin', '0.0001', 'fast', 9, 95, 0.68, 0.005, 0.56],
  ['fewer', '0.001', 'slow', 21, 56, 0.46, 0.005, 5.3 * HOUR], ['fewer', '0.0001', 'slow', 11, 50, 0.11, 0.005, 2.8 * HOUR],
  ['fewer', '0.001', 'fast', 21, 78, 0.94, 0.005, 13], ['fewer', '0.0001', 'fast', 11, 50, 0.11, 0.005, 6.7],
  ['chemistry', '0.001', 'slow', 33, 6.9, 6.4, 0.05, 260 * YEAR], ['chemistry', '0.0001', 'slow', 17, 5.9, 1.6, 0.05, 130 * YEAR],
  ['chemistry', '0.001', 'fast', 33, 14, 6.9, 0.05, 2.0 * MONTH], ['chemistry', '0.0001', 'fast', 17, 15, 1.9, 0.05, 1.0 * MONTH],
  ['factoring', '0.001', 'slow', 27, 0.6, 37, 0.5, 6.2 * YEAR], ['factoring', '0.0001', 'slow', 13, 0.8, 8.6, 0.05, 3.0 * YEAR],
  ['factoring', '0.001', 'fast', 27, 1.3, 37, 0.5, 1.5 * DAY], ['factoring', '0.0001', 'fast', 13, 1.1, 8.7, 0.05, 18 * HOUR],
] as const;

test('Given the error model and budget of the paper, then every gate-based row has its published distance', () => {
  for (const [task, p, , d] of TABLE) assert.equal(distance(TASKS[task], Number(p)), d, task + ' ' + p);
});

test('Given the step time (4 gates + 2 measurements) x d, then every row has its published run time', () => {
  for (const [task, p, clock, , , , , seconds] of TABLE) {
    const got = bill(task, p, clock).seconds;
    // The paper prints two figures and does not say how long its month is.
    assert.ok(Math.abs(got / seconds - 1) < 0.07, task + ' ' + p + ' ' + clock + ': ' + got + ' against ' + seconds);
  }
});

test('Given 2 d squared per logical qubit, then data qubits fit the published total less its factory share', () => {
  const misfits: string[] = [];
  for (const [task, p, clock, , share, total, rounding] of TABLE) {
    const half = share % 1 ? 0.05 : 0.5, data = bill(task, p, clock).dataQubits / 1e6;
    const low = (total - rounding) * (1 - (share + half) / 100), high = (total + rounding) * (1 - (share - half) / 100);
    assert.ok(data >= low && data <= high * 1.03, task + ' ' + p + ' ' + clock + ': ' + data);
    if (data > high) misfits.push(task + ' ' + p + ' ' + clock);
  }
  // In three rows the paper's own total and share leave a little less room than 2 d squared Q needs.
  assert.deepEqual(misfits, ['chemistry 0.0001 slow', 'factoring 0.0001 slow', 'factoring 0.001 fast']);
});

test('Given 12,581 algorithm qubits, then the layout formula of the paper gives 25,481 logical qubits', () => {
  assert.equal(TASKS.factoring.logical, 2 * 12581 + Math.ceil(Math.sqrt(8 * 12581)) + 1);
  assert.equal(TASKS.factoring.logical, 25481);
});

test('Given the worked example, then 27 is the distance, 1,458 the patch and 1.5 days the run time', () => {
  const b = bill('factoring', '0.001', 'fast');
  assert.deepEqual([b.d, b.patch, b.dataQubits], [27, 1458, 37151298]);
  assert.ok(Math.abs(b.seconds - 129600) < 1);
});

test('Given a time in seconds, then it is written in the unit a reader would use', () => {
  assert.deepEqual([0.57, 13, 1710, 18900, 129600, 5.41e6, 1.944e8].map(duration),
    ['0.57 seconds', '13 seconds', '29 minutes', '5.3 hours', '1.5 days', '63 days', '6.2 years']);
});

test('Given each row, then the lab shows the published total beside its own data-qubit count', () => {
  assert.deepEqual(defaults(mathLab), { task: 'factoring', error: '0.001', clock: 'fast' });
  for (const [task, error, clock, , share, total] of TABLE) {
    const rows = runMathLab(mathLab, { task, error, clock });
    const paper = rows.find((r) => r.label.startsWith('Published in the paper'))!.value as string;
    assert.ok(paper.includes(total.toFixed(total < 1 ? 2 : total < 10 ? 1 : 0) + ' million'), paper);
    assert.ok(paper.includes(share + '% of them'), paper);
    assert.ok(rows.some((r) => r.label.includes('factories not counted')));
  }
  assert.throws(() => runMathLab(mathLab, { task: 'factoring', error: '0.01', clock: 'fast' }), InputError);
});

test('Given the Guess, then about 2 is right: 27 squared over 19 squared', () => {
  assert.equal(Math.round(27 ** 2 / 19 ** 2), 2);
  assert.equal(guess.choices[guess.answer], 'About 2 times');
  // About 10 million times more logical-qubit steps, as the question says.
  const ratio = (25481 * 1.2e10) / (230 * 1.5e5);
  assert.ok(ratio > 8e6 && ratio < 1e7);
});

test('Given the formula of the paper and its printed counts, then the spin T count is 602,000, not 2.4 million', () => {
  // p. 33: 30,100 rotations, no Toffolis, no T gates, failure budget 0.001.
  assert.equal(formulaTStates(30100, 0, 0, 0.001), 602000);
  assert.equal(Math.round(TASKS.spin.tStates / 602000), 4);
  // Control: the same formula gives the printed chemistry count, 5.44 x 10^11 on p. 34.
  assert.ok(Math.abs(formulaTStates(2.06e8, 1.35e11, 5.53e7, 0.01) / 5.44e11 - 1) < 0.003);
});

test('Given either spin setting, then the lab says where its T count comes from and what the formula gives', () => {
  for (const task of ['spin', 'fewer']) {
    const rows = runMathLab(mathLab, { task, error: '0.001', clock: 'fast' });
    assert.equal(rows.find((r) => r.label.startsWith('T states'))!.value, '2,400,000');
    assert.equal(rows.find((r) => r.label === 'About this T count')?.value,
      'Copied from the paper. Its own formula gives 602,000 from the counts it prints. The published totals below fit the printed count. Which is right is not known.');
  }
  for (const task of ['factoring', 'chemistry']) {
    assert.ok(!runMathLab(mathLab, { task, error: '0.001', clock: 'fast' }).some((r) => r.label === 'About this T count'));
  }
});
