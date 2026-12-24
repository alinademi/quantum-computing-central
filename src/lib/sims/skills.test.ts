import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROLES, role, mathLab, guess, ADS } from './skills.ts';
import { runMathLab, InputError } from './math-lab.ts';

test('Given the survey table, then 19 named roles, 7 with a quantum skill and 12 with none', () => {
  assert.equal(ROLES.length, 19);
  assert.equal(new Set(ROLES.map((r) => r.id)).size, 19);
  assert.equal(ROLES.filter((r) => r.quantum.length).length, 7);
  assert.equal(ROLES.filter((r) => !r.quantum.length).length, 12);
});

test('the lab: it lists the table’s row for a role, and says when nothing passed one half', () => {
  assert.deepEqual(runMathLab(mathLab, { role: 'ec-scientist' }).map((r) => r.value), [
    'Error correction; Quantum algorithm development; Quantum science (chemistry, physics, etc.); Theoretical mathematics or statistics',
    'Error correction; Quantum algorithm development; Quantum science (chemistry, physics, etc.)',
  ]);
  assert.deepEqual(runMathLab(mathLab, { role: 'programmer' }).map((r) => r.value), ['Software development', 'None']);
  assert.deepEqual(runMathLab(mathLab, { role: 'device' }).map((r) => r.value), ['No skill passed one half', 'None']);
  assert.throws(() => role('astronaut'), InputError);
});

// The kid level says no listed role asked for all of math, physics, programs and building or testing.
test('Given the groups on the page, then no role has all of math, physics, software and lab', () => {
  const groups = [
    ['Theoretical mathematics or statistics'],
    ['Quantum science (chemistry, physics, etc.)', 'Quantum photonic/laser physics', 'Quantum sensor physics'],
    ['Software development', 'Quantum algorithm development', 'AI/ML algorithm development'],
    ['Circuit or system testing', 'Noise measurement and analysis', 'Device testing and characterization', 'Mechanical assembly', 'Cryogenic components or systems'],
  ];
  for (const r of ROLES) assert.ok(!groups.every((g) => g.some((s) => [...r.skills, ...r.quantum].includes(s))), r.name);
});

test('Given the two shares in the ads, then 100 ads hold 101 mentions of physics and communication', () => {
  const physics = 56;
  assert.equal(physics + ADS.communication - 100, 1);
  assert.equal(guess.choices[guess.answer], 'Communication');
});

test('Given the page, then it dates its sources, says whose ads, and gives no advice', () => {
  const page = readFileSync(new URL('../../content/stops/skills.mdx', import.meta.url), 'utf8');
  for (const text of ['Canada, the UK and the US', '2020', '131', '57', '2023-24', 'quantum skill', 'free and open']) assert.ok(page.includes(text), text);
  assert.doesNotMatch(page, /you should|start with|we recommend|best (course|way)/i);
});
