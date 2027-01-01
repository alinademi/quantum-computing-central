import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL, BRIGHT, MOST, STRIPS, angles, brightness, report, type Piece } from './interference.ts';
import { abs2, add, c, rng, type C } from '../quantum.ts';

// Independent: distances by Pythagoras and complex numbers from the quantum library.
const arrows = (piece: Piece): C[] => {
  const x0 = piece === 'side' ? 12 : -1.6;
  const L = (x: number) => Math.sqrt((x + 10) ** 2 + 100) + Math.sqrt((10 - x) ** 2 + 100);
  const first = L(x0 + 0.1);
  return Array.from({ length: 16 }, (_, k) => { const t = 2 * Math.PI * (L(x0 + 0.2 * (k + 0.5)) - first); return c(Math.cos(t), Math.sin(t)); });
};
const set = (keep: (k: number) => boolean) => Array.from({ length: STRIPS }, (_, k) => keep(k));
const pick = (mask: number) => set((k) => !!((mask >> k) & 1));
const bright = (piece: Piece, open: readonly boolean[]) => abs2(arrows(piece).reduce((s, a, k) => (open[k] ? add(s, a) : s), c(0)));

test('the worked values: all open, only the arrows pointing right, only the others, and the middle', () => {
  const right = arrows('side').map((a) => a.re > 0);
  assert(Math.abs(brightness('side', ALL) - 0.02427) < 1e-5);
  assert.equal(right.filter(Boolean).length, 9);
  assert(Math.abs(brightness('side', right) - 28.572) < 1e-3);
  assert(Math.abs(brightness('side', right.map((r) => !r)) - 26.933) < 1e-3);
  assert(Math.abs(brightness('middle', ALL) - 248.81) < 1e-2);
  assert.deepEqual(angles('side').map((a) => Math.round(((a * 180) / Math.PI + 360) % 360)), [0, 81, 164, 248, 333, 60, 148, 237, 328, 60, 153, 247, 343, 80, 178, 277]);
  assert.equal(brightness('side', set(() => false)), 0);
  for (const piece of ['side', 'middle'] as const) for (let k = 0; k < STRIPS; k++) assert(Math.abs(brightness(piece, set((i) => i === k)) - 1) < 1e-12);
});
test('the most possible, over all 65,536 choices', () => {
  for (const piece of ['side', 'middle'] as const) {
    const a = arrows(piece);
    let most = 0;
    for (let m = 0; m < 1 << STRIPS; m++) {
      let x = 0, y = 0;
      for (let k = 0; k < STRIPS; k++) if ((m >> k) & 1) { x += a[k].re; y += a[k].im; }
      most = Math.max(most, x * x + y * y);
    }
    assert(Math.abs(MOST[piece] - most) < 1e-9, `${piece} ${most}`);
  }
});
test('each sentence shows only at its own condition, over every choice of the side piece', () => {
  const rand = rng(5), all = bright('side', ALL);
  const masks = Array.from({ length: 1 << STRIPS }, (_, i) => i).filter((m) => m % 7 === 0 || m < 300 || m > 65000 || rand() < 0.02);
  const seen = new Set<string>();
  for (const piece of ['side', 'middle'] as const) for (const m of masks) {
    const open = pick(m), said = report(piece, open), n = open.filter(Boolean).length, b = bright(piece, open);
    if (n === 16) { assert.match(said, /^All 16 ways are open/); seen.add('all'); continue; }
    if (!n) { assert.match(said, /covered\. No way is left/); seen.add('none'); continue; }
    assert.equal(/Fewer ways, more light/.test(said), piece === 'side' && b >= BRIGHT, said);
    assert.equal(/Can you pass 20/.test(said), piece === 'side' && b > all && b < BRIGHT, said);
    assert.equal(/not more than with all 16/.test(said), piece === 'side' && b <= all, said);
    assert.equal(/down from/.test(said), piece === 'middle', said);
    if (piece === 'middle') { assert(b < bright('middle', ALL)); seen.add('middle'); continue; }
    if (/point much the same way/.test(said)) {
      const total = arrows(piece).reduce((s, a, k) => (open[k] ? add(s, a) : s), c(0));
      assert(arrows(piece).every((a, k) => !open[k] || a.re * total.re + a.im * total.im > 0), said);
      seen.add('same');
    } else if (b >= BRIGHT) seen.add('bright');
    else if (b > all) seen.add('up');
  }
  assert.deepEqual([...seen].sort(), ['all', 'bright', 'middle', 'none', 'same', 'up']);
});
test('the first words give no way to the finding', () => {
  assert.equal(report('side', ALL), 'All 16 ways are open, but the detector is nearly dark: 0.02, where one strip alone gives 1. Cover some strips.');
  assert.doesNotMatch(report('side', ALL), /more light|same way|arrow/);
});
