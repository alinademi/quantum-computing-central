import test from 'node:test';
import assert from 'node:assert/strict';
import { BOMBS, SHARES, best, chance, clickText, crate, openText, send, startText, tally, type Bomb, type Click } from './bomb-tester.ts';

// Independent of the model: real amplitudes on the two arms, written out here.
function byHand(r: number) {
  const [t, s] = [Math.sqrt(1 - r), Math.sqrt(r)];
  const free = t, bomb = s; // after the first splitter
  // A live bomb takes the bomb arm; what is left meets the splitter that undoes the first.
  return { boom: bomb * bomb, bright: (t * free) ** 2, dark: (s * free) ** 2 };
}
const whole = (live: boolean, brights = 0): Bomb => ({ live, brights, end: null });

test('the clicks of a live bomb come at r, (1 − r)² and r(1 − r)', () => {
  for (const r of SHARES) {
    const want = byHand(r), seen = { boom: 0, bright: 0, dark: 0 }, c = crate(1), n = 200000;
    for (let i = 0; i < n; i++) { c.bombs[0] = whole(true); seen[send(c, 0, r)!]++; }
    for (const k of ['boom', 'bright', 'dark'] as Click[]) assert(Math.abs(seen[k] / n - want[k]) < 0.005, `${r} ${k} ${seen[k] / n}`);
    c.bombs[0] = whole(false);
    for (let i = 0; i < 1000; i++) assert.equal(send(c, 0, r), 'bright');
  }
});
test('the bar follows Bayes: fair prior, one bright click at a time', () => {
  for (const r of SHARES) {
    let live = 0.5, dud = 0.5;
    for (let m = 0; m <= 30; m++) {
      assert(Math.abs(chance(whole(true, m), r) - live / (live + dud)) < 1e-12, `${r} ${m}`);
      live *= byHand(r).bright;
    }
  }
  assert(Math.abs(chance(whole(true, 1), 0.5) - 0.2) < 1e-12);
  assert(Math.abs(chance(whole(true, 3), 0.5) - 1 / 65) < 1e-12);
  assert.equal(chance({ live: true, brights: 2, end: 'dark' }, 0.2), 1);
});
test('trying until an answer proves (1 − r)/(2 − r), worked values, never half', () => {
  for (const r of SHARES) {
    const h = byHand(r);
    assert(Math.abs(best(r) - h.dark / (h.dark + h.boom)) < 1e-12);
  }
  assert.deepEqual([0.5, 0.2, 0.1].map((r) => +best(r).toFixed(3)), [0.333, 0.444, 0.474]);
  for (let r = 1e-4; r <= 1; r += 0.01) assert(best(r) < 0.5);
});
test('a proven or blown bomb takes no more photons; the tally counts each live bomb once', () => {
  const c = crate(2);
  assert.equal(c.bombs.length, BOMBS);
  for (let round = 0; round < 200; round++) c.bombs.forEach((_, i) => send(c, i, 0.5));
  for (const b of c.bombs) assert.equal(!!b.end, b.live);
  c.bombs.forEach((b, i) => { if (b.live) assert.equal(send(c, i, 0.5), null); });
  const t = tally(c);
  assert.equal(t.proven + t.boom + t.unproven, t.live);
  assert.equal(t.live, c.bombs.filter((b) => b.live).length);
  assert.deepEqual(crate(2).bombs, crate(2).bombs.map((b) => ({ ...b })));
});
test('what each sentence says', () => {
  assert.match(startText, /^12 bombs, each live or dud\. Press a bomb/);
  assert.doesNotMatch(startText, /half|proves nothing/);
  assert.match(clickText('dark', 2, 1), /^Dark click: bomb 3 is live/);
  assert.match(clickText('bright', 0, 0.2), /now 20% likely live, not zero/);
  assert.match(openText(crate(1), 0.5, false), /^Opened with no photon sent/);
  const c = crate(1); c.bombs.forEach((_, i) => send(c, i, 0.1));
  const t = tally(c);
  assert.match(openText(c, 0.1, false), /on average\. Now pick another chance at the top\.$/);
  assert.match(openText(c, 0.1, true), /A smaller chance proves more, but never half\.$/);
  assert(openText(c, 0.1, false).startsWith(`${t.live} were live: ${t.proven} proven, ${t.boom} blown up, ${t.unproven} left. At 10%, endless tries prove 47% of them`));
});
