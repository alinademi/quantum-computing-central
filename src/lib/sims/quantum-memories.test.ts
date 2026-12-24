import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RESULTS, TO_OUTPUT, fibre, qualify, mathLab, guess } from './quantum-memories.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const lesson = readFileSync(new URL('../../content/stops/quantum-memories.mdx', import.meta.url), 'utf8');
const ids = (rows: readonly { id: string }[]) => rows.map((r) => r.id);

test('Given a fibre that halves light in 70 µs, then the share left is 2^(−t/70 µs)', () => {
  assert.equal(fibre(0), 1);
  assert.equal(fibre(70e-6), 0.5);
  assert.equal(fibre(140e-6), 0.25);
  assert.ok(Math.abs(fibre(300e-6) - 0.0513) < 1e-4);
  // 15 km for half the light is the loss per km stated on the page.
  assert.ok(Math.abs((10 * Math.log10(2)) / 15 - 0.2) < 1e-3);
});

test('Given each listed result, then it has a time, an efficiency, a light type and a page the lesson also links', () => {
  for (const r of RESULTS) {
    assert.ok(r.time > 0 && r.eff > 0 && r.eff < 1, r.id);
    assert.ok(r.light === 'single' || r.light === 'pulses', r.id);
    assert.match(r.page, /^https:\/\/arxiv\.org\/pdf\/[\d.]+v\d+#page=\d+$/, r.id);
    assert.ok(lesson.includes(r.page.split('#')[0]), r.id);
    assert.ok(r.text.includes(String(Number((100 * r.eff).toPrecision(4)))), r.id + ' ' + r.text);
  }
  assert.equal(new Set(ids(RESULTS)).size, RESULTS.length);
});

test('Given a wait and a floor, then a result measured exactly there qualifies and one just short does not', () => {
  assert.ok(ids(qualify(300e-6, 0.1036, 'any')).includes('er-300us'));
  assert.ok(!ids(qualify(301e-6, 0.1036, 'any')).includes('er-300us'));
  assert.ok(!ids(qualify(300e-6, 0.104, 'any')).includes('er-300us'));
  assert.deepEqual(ids(qualify(1, 0, 'any')), ['eu-5s', 'eu-5min']);
  assert.ok(qualify(0, 0, 'single').every((r) => r.light === 'single'));
  assert.deepEqual(qualify(3600, 0, 'any'), []);
  assert.deepEqual(qualify(1, 0, 'single'), []);
});

test('the lab: every setting runs, lists only what qualifies and says when nothing does', () => {
  const [wait, least, light] = mathLab.controls;
  let count = 0;
  for (const w of wait.options!) for (const e of least.options!) for (const l of light.options!) {
    const rows = runMathLab(mathLab, { wait: w.value, least: e.value, light: l.value });
    assert.ok(rows.every((x) => !/NaN|Infinity|∞|undefined|(^|\s)0%/.test(x.value)), JSON.stringify(rows));
    const found = qualify(Number(w.value), Number(e.value), l.value);
    if (!found.length) assert.equal(rows[0].value, 'none of the results listed here');
    else assert.equal(rows[0].value.split('\n').length, found.length);
    count++;
  }
  assert.equal(count, wait.options!.length * least.options!.length * light.options!.length);
  const hour = runMathLab(mathLab, { ...defaults(mathLab), wait: '3600' });
  assert.equal(hour[1].value, 'under 0.001%');
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), wait: '2' }), InputError);
  assert.throws(() => runMathLab(mathLab, { ...defaults(mathLab), light: 'constructor' }), InputError);
});

test('Guess: after 300 µs at 1.5 µm more energy arrives through the fibre than out of the crystal set-up', () => {
  // The paper's own count: about 720 photons in, 20% to the output fibre, 10.36% memory efficiency, about 14 out.
  assert.equal(Math.floor(720 * TO_OUTPUT * 0.1036), 14);
  assert.ok(fibre(300e-6) > 2 * TO_OUTPUT * 0.1036);
  assert.match(guess.question, /energy/);
  assert.match(guess.why, /720 photons/);
  assert.equal(guess.choices[guess.answer], 'The fibre');
});
