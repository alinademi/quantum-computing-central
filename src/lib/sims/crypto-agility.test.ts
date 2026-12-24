import test from 'node:test';
import assert from 'node:assert/strict';
import { mathLab, guess, negotiate, type Setting } from './crypto-agility.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const sides = ['old', 'both', 'new'] as const;
const every: Setting[] = [];
for (const client of sides) for (const server of sides) for (const policy of ['allowed', 'off'] as const)
  for (const attacker of ['no', 'yes'] as const) for (const protection of ['yes', 'no'] as const)
    every.push({ client, server, policy, attacker, protection });
const set = (s: Partial<Setting>): Setting => ({ client: 'both', server: 'both', policy: 'allowed', attacker: 'no', protection: 'yes', ...s });

test('Given no attacker, then the result is this table, and protection changes nothing', () => {
  // Written out by hand: rows are what the client supports, columns what the server supports.
  const allowed = { old: ['old', 'old', 'none'], both: ['old', 'new', 'new'], new: ['none', 'new', 'new'] };
  const off = { old: ['none', 'none', 'none'], both: ['none', 'new', 'new'], new: ['none', 'new', 'new'] };
  for (const client of sides) sides.forEach((server, i) => {
    for (const protection of ['yes', 'no'] as const) {
      assert.equal(negotiate(set({ client, server, protection })), allowed[client][i], `${client}-${server}`);
      assert.equal(negotiate(set({ client, server, protection, policy: 'off' })), off[client][i], `off ${client}-${server}`);
    }
  });
});

test('Given an attacker and no protection, then "new" is lost, and the old one is used only if both still allow it', () => {
  const at = (client: 'old' | 'both' | 'new', server: 'old' | 'both' | 'new', policy: 'allowed' | 'off' = 'allowed') =>
    negotiate(set({ client, server, policy, attacker: 'yes', protection: 'no' }));
  assert.equal(at('both', 'both'), 'old');
  assert.equal(at('both', 'new'), 'none');
  assert.equal(at('new', 'both'), 'none');
  assert.equal(at('old', 'both'), 'old');
  assert.equal(at('both', 'both', 'off'), 'none');
});

test('Given an attacker and protection, then a changed offer stops the connection', () => {
  for (const s of every.filter((s) => s.attacker === 'yes' && s.protection === 'yes')) {
    const offeredNew = s.client !== 'old';
    if (offeredNew) assert.equal(negotiate(s), 'stopped', JSON.stringify(s));
    else assert.equal(negotiate(s), negotiate({ ...s, attacker: 'no' }), 'nothing to remove: ' + JSON.stringify(s));
  }
});

test('Given any setting, then a switched-off algorithm is never used and nothing unsupported is used', () => {
  assert.equal(every.length, 72);
  for (const s of every) {
    const got = negotiate(s);
    if (s.policy === 'off') assert.notEqual(got, 'old');
    if (got === 'old') { assert.notEqual(s.client, 'new'); assert.notEqual(s.server, 'new'); }
    if (got === 'new') { assert.notEqual(s.client, 'old'); assert.notEqual(s.server, 'old'); assert.equal(s.attacker, 'no'); }
  }
});

test('Given the lab, then every setting gives words for the same result, and never claims to find the attacker', () => {
  for (const s of every) {
    const rows = runMathLab(mathLab, s), result = rows.find((r) => r.label === 'Result')!.value;
    const start = { old: 'The old algorithm is used.', new: 'The new algorithm is used.', none: 'No connection:', stopped: 'The connection stops.' }[negotiate(s)];
    assert.ok(result.startsWith(start), result);
    assert.doesNotMatch(rows.map((r) => r.value).join(' '), /detect|finds? the attacker|is found|caught/i);
  }
  assert.ok(runMathLab(mathLab, defaults(mathLab)).length > 0);
  assert.throws(() => runMathLab(mathLab, { ...set({}), client: 'all' }), InputError);
});

test('Given the Guess, then the answer is what the lab computes for its setting', () => {
  assert.equal(negotiate(set({ attacker: 'yes', protection: 'no' })), 'old');
  assert.equal(guess.choices[guess.answer], 'The old one');
  assert.equal(guess.choices.length, 3);
});
