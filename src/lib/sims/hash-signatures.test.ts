import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hash, node, SECRETS, PUBLIC, MESSAGES, LEAVES, sign, verify, signable, differingBits, root, rootFromPath, mathLab, guess } from './hash-signatures.ts';
import { defaults, runMathLab, InputError } from './math-lab.ts';

const lesson = () => readFileSync(new URL('../../content/stops/hash-signatures.mdx', import.meta.url), 'utf8');

test('Given any message, then its signature verifies and no other message accepts it', () => {
  for (const m of MESSAGES) for (const other of MESSAGES) assert.equal(verify(other, sign(m)), m === other, `${m} ${other}`);
});

test('Given the published values, then every secret hashes to a different one for each bit', () => {
  for (let i = 0; i < 3; i++) assert.notEqual(PUBLIC[i][0], PUBLIC[i][1]);
  assert.deepEqual(PUBLIC, [[87, 29], [58, 38], [32, 61]]);
});

test('Given two signatures, then the forger can sign exactly 2^d messages, checked against the verifier', () => {
  for (const a of MESSAGES) for (const b of MESSAGES) {
    const known = SECRETS.map((_, i) => new Set([sign(a)[i], sign(b)[i]]));
    // Brute force: every choice of revealed secrets, tried against every message.
    const found = MESSAGES.filter((m) => [...known[0]].some((x) => [...known[1]].some((y) => [...known[2]].some((z) => verify(m, [x, y, z])))));
    assert.deepEqual(signable([a, b]), found);
    assert.equal(found.length, 2 ** differingBits(a, b).length, `${a} ${b}`);
  }
});

test('Given the toy hash, then it really is easy to undo, as the page says', () => {
  for (let x = 0; x < 101; x++) assert.equal((29 * (hash(x) - 3 + 101)) % 101, x);
});

test('Given the 4-leaf tree, then the worked numbers hold and each honest path rebuilds the root', () => {
  assert.equal(node(21, 35), 30);
  assert.equal(node(52, 64), 61);
  assert.equal(root(LEAVES), 76);
  const beside = [node(21, 35), node(52, 64)];
  LEAVES.forEach((leaf, at) => {
    assert.equal(rootFromPath(leaf, at, LEAVES[at ^ 1], beside[at < 2 ? 1 : 0]), 76);
    assert.notEqual(rootFromPath((leaf + 1) % 101, at, LEAVES[at ^ 1], beside[at < 2 ? 1 : 0]), 76);
  });
  for (const value of ['21, 35, 52, 64', 'node(21, 35) = 30', 'node(52, 64) = 61', 'node(30, 61) = 76']) assert.ok(lesson().includes(value), value);
});

test('the lab: every setting returns a result and the forger count matches the two messages', () => {
  const [first, second] = mathLab.controls;
  for (const a of first.options!) for (const b of second.options!) {
    const rows = runMathLab(mathLab, { first: a.value, second: b.value });
    const all = rows.find((r) => r.label === 'Messages the forger can sign')!.value;
    const count = b.value === 'none' ? 1 : 2 ** differingBits(a.value, b.value).length;
    assert.ok(all.endsWith(`= ${count}`), `${a.value} ${b.value} ${all}`);
    assert.ok(rows.every((r) => !/NaN|undefined/.test(r.value)), JSON.stringify(rows));
  }
  const start = runMathLab(mathLab, defaults(mathLab));
  assert.equal(start.at(-1)!.value, '001, 111 (2^2 − 2 = 2)');
  assert.equal(runMathLab(mathLab, { first: '101', second: 'none' }).at(-1)!.value, 'none from the revealed secrets');
  assert.throws(() => runMathLab(mathLab, { first: '102', second: 'none' }), InputError);
  assert.throws(() => runMathLab(mathLab, { first: '101', second: 'toString' }), InputError);
});

test('Guess: two new messages', () => {
  assert.equal(guess.choices[guess.answer], '2');
});

test('Given the page, then the toy is called easy to undo in the lab and SP 800-230 is called a draft where it is used', () => {
  const page = lesson();
  assert.match(page, /<Lab [^>]*toy that is easy to undo/);
  const line = page.split('\n').find((l) => l.includes('SP 800-230'))!;
  assert.match(line, /\*\*draft\*\*/);
  for (const size of ['7,856', '49,856', '3,856', '2^{64}', '2^{24}', '2^{25}']) assert.ok(page.includes(size), size);
});
