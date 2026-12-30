import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import * as bt from './bomb-tester.ts';

const close = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const closeAll = (a: number[], b: number[], eps = 1e-12) => { assert.equal(a.length, b.length); a.forEach((x, i) => close(x, b[i], eps)); };
const sum = (xs: number[]) => xs.reduce((t, x) => t + x, 0);
const isUnitary = (m: q.Matrix) => {
  const p = q.matMul(q.dagger(m), m);
  p.forEach((row, i) => row.forEach((x, j) => { close(x.re, i === j ? 1 : 0); close(x.im, 0); }));
};
const Ns = [1, 2, 3, 4, 5, 7, 10, 13, 20, 50, 99, 100];
// Elitzur and Vaidman's symmetric splitter, |1> -> (|1> + i|2>)/sqrt2: a different but valid convention.
const S2 = Math.SQRT1_2;
const EV: q.Matrix = [[q.c(S2), q.c(0, S2)], [q.c(0, S2), q.c(S2)]];
/** Count the results of many shots and check each share is within 5 standard errors of the exact chance. */
function agrees(fire: (r: () => number) => number, exact: number[], shots = 20000, seed = 7) {
  const r = q.rng(seed), n = [0, 0, 0];
  for (let k = 0; k < shots; k++) n[fire(r)]++;
  exact.forEach((p, i) => {
    if (p === 0) assert.equal(n[i], 0, `result ${i} should never happen`);
    else if (p === 1) assert.equal(n[i], shots, `result ${i} should always happen`);
    else assert.ok(Math.abs(n[i] / shots - p) < 5 * Math.sqrt((p * (1 - p)) / shots), `result ${i}: ${n[i] / shots} vs ${p}`);
  });
}

test('the beam splitters are unitary, and the first gives each arm amplitude 1/sqrt2', () => {
  isUnitary(q.H); isUnitary(EV);
  for (const r of [0.01, 0.1, 0.25, 0.5, 0.9]) bt.splitters(r).forEach(isUnitary);
  const arms = q.matVec(q.H, q.ket0());
  close(arms[0].re, S2); close(arms[1].re, S2);
  closeAll(q.probs(arms), [0.5, 0.5]);
});

test('dud: the dark-port amplitudes cancel, so every photon reaches the bright detector', () => {
  const out = q.matVec(q.H, q.matVec(q.H, q.ket0()));
  assert.equal(q.abs2(out[1]), 0); // 1/2 - 1/2, exactly
  closeAll(bt.mzOdds('dud'), [0, 1, 0]);
  closeAll(bt.odds('basic', 'dud', 10), [0, 0, 1]);
});

test('live bomb, one photon: 1/2 boom, 1/4 bright, 1/4 dark (Zwiebach 2.25, Elitzur-Vaidman eq. 5)', () => {
  closeAll(bt.mzOdds('live'), [0.5, 0.25, 0.25]);
  closeAll(bt.odds('basic', 'live', 10), [0.5, 0.25, 0.25]);
  close(sum(bt.mzOdds('live')), 1);
});

test('the physics does not depend on the splitter convention: same odds with the Elitzur-Vaidman splitter', () => {
  // With EV splitters the dud goes to port 1, so port 1 is bright and port 0 is dark.
  closeAll(bt.mzOdds('dud', EV, EV), [0, 0, 1]);
  closeAll(bt.mzOdds('live', EV, EV), [0.5, 0.25, 0.25]);
  // A global phase on a splitter (like the i from a mirror) changes nothing.
  const iH = q.H.map((row) => row.map((x) => q.mul(q.c(0, 1), x)));
  closeAll(bt.mzOdds('live', iH, q.H), [0.5, 0.25, 0.25]);
  closeAll(bt.mzOdds('dud', iH, q.H), [0, 1, 0]);
});

test('a dark click proves the bomb is live: a dud never gives one, in exact odds or in shots', () => {
  assert.equal(bt.odds('basic', 'dud', 1)[1], 0);
  assert.equal(bt.odds('basic', 'dud', 1)[0], 0);
  agrees((r) => bt.shot('basic', 'dud', 1, r), [0, 0, 1]);
});

test('shots follow the Born rule: basic live bomb', () => {
  agrees((r) => bt.shot('basic', 'live', 1, r), [0.5, 0.25, 0.25]);
  agrees((r) => bt.mzShot('live', r) , bt.mzOdds('live'), 20000, 3);
});

test('resending after each bright click finds 1/3 of live bombs safely: 1/4 + 1/16 + ... (Elitzur-Vaidman sec. 4)', () => {
  close(bt.resendSafe(bt.mzOdds('live')), 1 / 3);
  let series = 0;
  for (let k = 1; k <= 60; k++) series += 0.25 ** k;
  close(series, 1 / 3);
});

test('unbalanced splitters: boom r, bright (1-r)^2, dark r(1-r); the safe share stays below 1/2', () => {
  for (const r of [0.5, 0.3, 0.1, 0.01, 1e-4]) {
    const [b1, b2] = bt.splitters(r);
    closeAll(bt.mzOdds('dud', b1, b2), [0, 1, 0]);
    const o = bt.mzOdds('live', b1, b2);
    closeAll(o, [r, (1 - r) ** 2, r * (1 - r)]);
    close(sum(o), 1);
    // Elitzur and Vaidman: dark / boom = a^2 with a^2 = 1 - r, so the resend share is a^2 / (1 + a^2).
    close(o[2] / o[0], 1 - r);
    close(bt.resendSafe(o), (1 - r) / (2 - r));
    assert.ok(bt.resendSafe(o) < 0.5);
  }
  closeAll(bt.mzOdds('live', ...bt.splitters(0.5)), bt.mzOdds('live'));
  assert.ok(bt.resendSafe(bt.mzOdds('live', ...bt.splitters(1e-6))) > 0.4999);
});

test('the Zeno turn is Aaronson R_eps, and N turns take |0> to |1>', () => {
  for (const n of Ns) {
    const e = Math.PI / (2 * n), R = bt.turn(n);
    closeAll(R.flat().map((x) => x.re), [Math.cos(e), -Math.sin(e), Math.sin(e), Math.cos(e)]);
    R.flat().forEach((x) => close(x.im, 0));
    let s = q.ket0();
    for (let k = 0; k < n; k++) s = q.matVec(R, s);
    closeAll(q.probs(s), [0, 1], 1e-10);
    close(bt.checkRisk(n), q.abs2(q.matVec(R, q.ket0())[1]));
  }
});

test('Zeno, live bomb: stepping the state matches cos^(2N)(pi/2N), and there is never a "reads 1"', () => {
  for (const n of Ns) {
    const o = bt.zenoOdds('live', n);
    close(o[1], Math.cos(Math.PI / (2 * n)) ** (2 * n), 1e-12);
    close(o[1], bt.zenoSafe(n));
    close(o[1], (1 - bt.checkRisk(n)) ** n);
    assert.equal(o[2], 0);
    close(sum(o), 1);
  }
});

test('Zeno, known values: N = 1 always goes off, N = 2 is 1/4, N = 3 is 27/64, N = 10 is about 78%', () => {
  closeAll(bt.zenoOdds('live', 1), [1, 0, 0]);
  close(bt.zenoSafe(2), 0.25);
  close(bt.zenoSafe(3), 27 / 64);
  close(bt.zenoSafe(4), ((2 + Math.SQRT2) / 4) ** 4);
  close(bt.zenoSafe(10), 0.78054606978, 1e-10);
  close(bt.zenoSafe(100), 0.97562691414, 1e-10);
  // N = 4 already beats the 1/2 limit of the one-pass scheme with resends.
  assert.ok(bt.zenoSafe(4) > 0.5 && bt.zenoSafe(3) < 0.5);
});

test('Zeno success grows with N, stays above 1 - pi^2/4N, tends to 1, and never reaches it', () => {
  for (let n = 1; n < 400; n++) {
    assert.ok(bt.zenoSafe(n + 1) > bt.zenoSafe(n), `N = ${n}`);
    assert.ok(bt.zenoSafe(n) >= bt.zenoBound(n), `N = ${n}`);
    assert.ok(bt.zenoSafe(n) < 1);
  }
  assert.ok(bt.zenoSafe(1e5) > 0.9999);
  assert.ok(bt.zenoSafe(1e5) < 1);
  // The bound is tight: boom chance times N / (pi^2/4) tends to 1.
  close((1 - bt.zenoSafe(1e5)) / (Math.PI ** 2 / 4e5), 1, 1e-4);
});

test('Zeno, dud: the turns add up to 90 degrees, so every photon reads 1; never boom, never reads 0', () => {
  for (const n of Ns) closeAll(bt.zenoOdds('dud', n), [0, 0, 1]);
  for (const n of Ns) assert.deepEqual(bt.odds('zeno', 'dud', n), [0, 0, 1]);
  agrees((r) => bt.shot('zeno', 'dud', 7, r), [0, 0, 1], 5000);
});

test('shots follow the Born rule: Zeno live bomb at several N', () => {
  for (const n of [1, 2, 3, 10, 40]) agrees((r) => bt.shot('zeno', 'live', n, r), bt.odds('zeno', 'live', n), 20000, n);
});

test('every exact odds list the tool shows is three chances in [0, 1] that sum to 1', () => {
  for (const method of ['basic', 'zeno'] as const)
    for (const bomb of ['live', 'dud'] as const)
      for (let n = bt.N_MIN; n <= bt.N_MAX; n++) {
        const o = bt.odds(method, bomb, n);
        o.forEach((p) => assert.ok(p >= 0 && p <= 1));
        close(sum(o), 1);
      }
});

test('share() reads chances in words and never shows a real chance as 0% or 100%', () => {
  assert.equal(bt.share(0), '0%');
  assert.equal(bt.share(1), '100%');
  assert.equal(bt.share(0.5), '50%');
  assert.equal(bt.share(0.25), '25%');
  assert.equal(bt.share(0.25000000000000006), '25%');
  assert.equal(bt.share(bt.zenoSafe(10)), '78%');
  assert.equal(bt.share(bt.zenoSafe(100)), '97.6%');
  assert.equal(bt.share(0.95), '95%');
  assert.equal(bt.share(bt.checkRisk(10)), '2.4%');
  assert.equal(bt.share(bt.checkRisk(100)), '0.025%');
  assert.equal(bt.share(0.9996), '99.9%');
  assert.equal(bt.share(0.99999), '99.9%');
  assert.equal(bt.share(1e-9), 'under 0.01%');
  assert.equal(bt.share(0.0005), '0.05%');
  for (let n = bt.N_MIN; n <= bt.N_MAX; n++) {
    for (const p of [bt.zenoSafe(n), bt.checkRisk(n)]) if (p > 0 && p < 1) assert.ok(!['0%', '100%', '0.0%', '100.0%'].includes(bt.share(p)), `${p}`);
  }
});

test('turnDeg labels the turn as 90/N degrees', () => {
  assert.equal(bt.turnDeg(1), '90°');
  assert.equal(bt.turnDeg(10), '9°');
  assert.equal(bt.turnDeg(7), 'about 12.9°');
  assert.equal(bt.turnDeg(100), '0.9°');
});

test('blochDeg is twice the turn: R_eps is RY(2 eps), so the Bloch vector turns by 180/N degrees', () => {
  assert.equal(bt.blochDeg(1), '180°');
  assert.equal(bt.blochDeg(10), '18°');
  assert.equal(bt.blochDeg(7), 'about 25.7°');
  for (const n of [1, 2, 10, 45]) {
    const [x, , z] = q.bloch(q.matVec(bt.turn(n), q.ket0()));
    close(Math.atan2(x, z) * 180 / Math.PI, 180 / n, 1e-9);
  }
});

test('dot piles: up to CAP dots always fit inside the box', () => {
  for (const [w, h] of [[60, 150], [72, 144], [72, 160], [181, 176], [190, 200], [300, 120], [30, 40]]) {
    for (const cap of [1, 100, 300, 1000]) {
      const g = bt.pile(w, h, cap, 16);
      assert.ok(g.pitch > 0.5 && g.pitch <= 16 && g.cols * g.pitch <= w + 1e-9);
      assert.ok(Math.ceil(cap / g.cols) * g.pitch <= h + 1e-9, `${w}x${h}, ${cap}`);
    }
    const g = bt.pile(w, h);
    assert.ok(g.pitch > 0.5 && g.cols >= 1);
    assert.ok(g.cols * g.pitch <= w + 1e-9);
    assert.ok(Math.ceil(bt.CAP / g.cols) * g.pitch <= h + 1e-9, `${w}x${h}`);
    for (const k of [0, g.cols - 1, g.cols, bt.CAP - 1]) {
      const [x, y] = bt.dotAt(k, g, h);
      assert.ok(x > 0 && x < w && y > 0 && y < h, `${k}: ${x},${y}`);
    }
  }
});

// Every text the page shows, with numbers worked out by hand: sin²45° = 1/2, sin²30° = 1/4, (3/4)³ = 27/64 = 42%.
test('readout, one pass: the counts go to the right words, and the exact chances follow', () => {
  const live = 'Model chances (rounded): 50% boom, 25% dark click (proof the bomb is live, and it did not go off), 25% bright click (no answer).';
  const dud = 'A dud changes nothing, so the two amplitudes at the dark detector cancel and it never clicks. Model chances for a dud (rounded): 0% boom, 0% dark click, 100% bright click.';
  assert.equal(bt.describe('basic', 'live', 10, [0, 0, 0]), live);
  assert.equal(bt.describe('basic', 'live', 10, [51, 26, 23]), `100 live bombs tested, one photon each: 51 went off, 26 gave a dark click, 23 gave a bright click. ${live}`);
  assert.equal(bt.describe('basic', 'live', 10, [0, 1, 0]), `1 live bomb tested, one photon each: 0 went off, 1 gave a dark click, 0 gave a bright click. ${live}`);
  assert.equal(bt.describe('basic', 'dud', 10, [0, 0, 0]), dud);
  assert.equal(bt.describe('basic', 'dud', 10, [0, 0, 100]), `100 duds tested, one photon each: 0 went off, 0 gave a dark click, 100 gave a bright click. ${dud}`);
  assert.equal(bt.describe('basic', 'dud', 10, [0, 0, 1]), `1 dud tested, one photon each: 0 went off, 0 gave a dark click, 1 gave a bright click. ${dud}`);
});

test('readout, many small turns: risk per check, safe share and boom at N = 1, 2, 3 and 100', () => {
  const proof = 'ends as 0 (proof it is live, and it did not go off)';
  assert.equal(bt.describe('zeno', 'live', 1, [0, 0, 0]), `Each check sets a live bomb off with chance 100%. Model chances (rounded): 0% it passes the check and ${proof}, 100% boom.`);
  assert.equal(bt.describe('zeno', 'live', 2, [74, 26, 0]),
    `100 live bombs tested, each by one photon making 2 rounds with a turn of 45° (90° on the Bloch sphere): 74 went off, 26 ended as 0, 0 ended as 1. Each check sets a live bomb off with chance 50%. Model chances (rounded): 25% it passes all 2 checks and ${proof}, 75% boom.`);
  assert.equal(bt.describe('zeno', 'live', 3, [0, 0, 0]), `Each check sets a live bomb off with chance 25%. Model chances (rounded): 42% it passes all 3 checks and ${proof}, 58% boom.`);
  assert.equal(bt.describe('zeno', 'live', 100, [0, 0, 0]), `Each check sets a live bomb off with chance 0.025%. Model chances (rounded): 97.6% it passes all 100 checks and ${proof}, 2.4% boom.`);
  const dud = (turns: string) => `With a dud the ${turns} 90°, so the photon always ends as 1. 90° here is the angle in the amplitudes, 180° on the Bloch sphere. Model chances for a dud (rounded): 0% boom, 0% ends as 0, 100% ends as 1.`;
  assert.equal(bt.describe('zeno', 'dud', 1, [0, 0, 1]), `1 dud tested, each by one photon making 1 round with a turn of 90° (180° on the Bloch sphere): 0 went off, 0 ended as 0, 1 ended as 1. ${dud('turn is')}`);
  assert.equal(bt.describe('zeno', 'dud', 10, [0, 0, 0]), dud('10 turns add up to'));
});

test('pile names, button, slider and diagram texts', () => {
  assert.deepEqual(bt.NAMES, { basic: ['Boom', 'Dark click: live, no boom', 'Bright click: no answer'], zeno: ['Boom', 'Ends as 0: live, no boom', 'Ends as 1: dud'] });
  // With a dud no pile may speak of a live bomb.
  assert.deepEqual(bt.pileNames('basic', 'live'), bt.NAMES.basic);
  assert.deepEqual(bt.pileNames('basic', 'dud'), ['Boom', 'Dark click: never with a dud', 'Bright click: no answer']);
  assert.deepEqual(bt.pileNames('zeno', 'dud'), ['Boom', 'Ends as 0: never with a dud', 'Ends as 1: dud']);
  assert.deepEqual([0, 100, 900, 1000].map(bt.runText), ['Test 100 bombs', 'Test 100 more bombs', 'Test 100 more bombs', 'Start over']);
  assert.equal(bt.turnNote(10), 'Turn per round: 9° (18° on the Bloch sphere)');
  assert.equal(bt.turnNote(16), 'Turn per round: about 5.6° (about 11.3° on the Bloch sphere)'); // 5.625, 11.25
  assert.equal(bt.turnNote(8), 'Turn per round: about 11.3° (22.5° on the Bloch sphere)'); // 11.25
  assert.equal(bt.turnLabel(7), 'turn 12.9°'); assert.equal(bt.turnLabel(10), 'turn 9°');
  assert.equal(bt.valueText(1), '1 round, each a turn of 90°, 180° on the Bloch sphere. A live bomb passes with chance 0%.');
  assert.equal(bt.valueText(2), '2 rounds, each a turn of 45°, 90° on the Bloch sphere. A live bomb passes with chance 25%.');
  const mz = 'Diagram: a photon enters a Mach-Zehnder interferometer: a beam splitter, two mirrors, a second beam splitter, then a bright detector and a dark detector. A ';
  assert.equal(bt.diagramText('basic', 'live', 10), mz + 'live bomb sits on the lower arm.');
  assert.equal(bt.diagramText('basic', 'dud', 10), mz + 'dud sits on the lower arm.');
  assert.equal(bt.diagramText('zeno', 'live', 10), 'Diagram: the photon starts as 0. Each round turns it by 9°, then the live bomb checks it. 10 rounds, then a final measurement.');
  assert.equal(bt.diagramText('zeno', 'dud', 1), 'Diagram: the photon starts as 0. Each round turns it by 90°, then it passes the dud. 1 round, then a final measurement.');
});

test('refused inputs, the simple bound and the smallest shown chance', () => {
  for (const r of [-0.1, 1.1, NaN]) assert.throws(() => bt.splitters(r), RangeError);
  assert.throws(() => bt.resendSafe([0, 1, 0]), RangeError);
  close(bt.zenoBound(10), 0.7532598899727658); // 1 - 9.869604401.../40
  assert.equal(bt.share(0.0001), '0.01%');
});

test('dots sit one pitch apart, row by row from the bottom', () => {
  const g = { pitch: 8, cols: 3, x0: 5 };
  assert.deepEqual([0, 1, 2, 3, 7].map((k) => bt.dotAt(k, g, 100)), [[9, 96], [17, 96], [25, 96], [9, 88], [17, 80]]);
});

test('Guess: question, choices and why as shown', () => {
  assert.equal(bt.guess.question, 'For a live bomb and two balanced splitters, what is the chance of a safe dark click per photon sent in?');
  assert.deepEqual(bt.guess.choices, ['0%', '25%', '50%']);
  assert.equal(bt.guess.why, 'With "Live" and "One pass" chosen, half of the bombs go off. In the other half nothing cancels, so half of those photons reach the dark detector: 1/2 × 1/2 = 1/4.');
});

import { guess as auditGuess } from "./bomb-tester.ts";
test("audit: prediction has an independent expected answer", () => assert.equal(auditGuess.choices[auditGuess.answer], "25%"));

test('a pile that the dots fill exactly keeps the largest dots', () => {
  assert.deepEqual(bt.pile(80, 80, 100, 8), { pitch: 8, cols: 10, x0: 0 });
});

test('splitters with reflectivity 0 send all light straight on', () => {
  for (const m of bt.splitters(0)) m.forEach((row, i) => row.forEach((x, j) => { close(x.re, i === j ? 1 : 0); close(x.im, 0); }));
});

// Given a live bomb, then the Zeno test never ends as 1, and the third pile says so instead of speaking of a dud.
test('with a live bomb no pile speaks of a dud', () => {
  for (let n = bt.N_MIN; n <= bt.N_MAX; n++) assert.equal(bt.zenoOdds('live', n)[2], 0);
  assert.equal(bt.pileNames('zeno', 'live')[2], 'Ends as 1: never with a live bomb');
  assert.equal(bt.pileNames('basic', 'live')[2], 'Bright click: no answer');
});

test('Given any count of duds or bombs tested, then no report is longer than its kept room', () => {
  for (const method of ['basic', 'zeno'] as const) for (const bomb of ['live', 'dud'] as const) for (let n = 1; n <= bt.N_MAX; n++) {
    const room = bt.longest(method, bomb, n).length;
    for (let t = 0; t <= bt.CAP; t += 13) {
      const words = bt.describe(method, bomb, n, [Math.floor(t / 3), Math.floor(t / 3), t - 2 * Math.floor(t / 3)]);
      assert(words.length <= room, `${method} ${bomb} ${n} rounds, ${t} tested: ${words.length} > ${room}`);
    }
  }
});
