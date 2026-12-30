import test from 'node:test';
import assert from 'node:assert/strict';
import * as q from '../quantum.ts';
import {
  BAND, EDGE, LAMBDA, SCREEN, SPACING_UM, WIDTH,
  beta, binOf, binProbs, intensity, intensityMax, describe, integrate, mm, paths, phaseGap, rate, sampleY, sinc, spread, stripeGap,
} from './double-slit.ts';

const close = (a: number, b: number, eps = 1e-12) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);
const um = (v: number) => v / 1000;
const spacings = Array.from({ length: (SPACING_UM.max - SPACING_UM.min) / SPACING_UM.step + 1 }, (_, i) => um(SPACING_UM.min + i * SPACING_UM.step));
const ys = Array.from({ length: 401 }, (_, i) => -EDGE + (i * 2 * EDGE) / 400);

// ---- Setup

test('setup: 500 nm light, 0.020 mm slits, screen 1 m away; band 25 mm, screen shown to 50 mm', () => {
  close(LAMBDA, 500e-6); close(WIDTH, 0.02); close(SCREEN, 1000);
  close(BAND, 25, 1e-9); close(EDGE, 50, 1e-9);
  // The shown screen ends on a zero of the one-slit pattern: beta = 2 pi.
  close(beta(EDGE), 2 * Math.PI, 1e-9);
});

test('slider spacings run 0.04 to 0.20 mm and never let the slits overlap (d >= 2a)', () => {
  assert.equal(spacings[0], 0.04); assert.equal(spacings.at(-1), 0.2);
  assert.ok(SPACING_UM.start >= SPACING_UM.min && SPACING_UM.start <= SPACING_UM.max);
  for (const d of spacings) assert.ok(d >= 2 * WIDTH - 1e-12);
});

test('far field holds over the whole slider: L >> d^2 / lambda (at least 10 times), and L >> a^2 / lambda', () => {
  for (const d of spacings) assert.ok(SCREEN >= (10 * d * d) / LAMBDA, `d=${d}: d^2/lambda = ${(d * d) / LAMBDA} mm`);
  assert.ok(SCREEN >= (1000 * WIDTH * WIDTH) / LAMBDA);
  close((0.2 * 0.2) / LAMBDA, 80, 1e-9); // the largest spacing: d^2/lambda = 80 mm, against L = 1000 mm
});

test('sinc: 1 at 0, sin(x)/x elsewhere, zero at multiples of pi', () => {
  assert.equal(sinc(0), 1);
  close(sinc(1e-9), 1);
  close(sinc(0.5), Math.sin(0.5) / 0.5);
  for (const k of [1, 2, 3]) close(sinc(k * Math.PI), 0, 1e-15);
});

// ---- Amplitudes and the Born rule

test('each slit is passed with amplitude 1/sqrt(2): at the center both paths are 1/sqrt(2), in phase', () => {
  const [a, b] = paths(0, 0.1);
  close(a.re, Math.SQRT1_2); close(a.im, 0); close(b.re, Math.SQRT1_2); close(b.im, 0);
});

test('far field: each path alone gives the same one-slit pattern |psi_j|^2 = sinc(beta)^2 / 2', () => {
  for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    const [a, b] = paths(y, d), one = sinc(beta(y)) ** 2 / 2;
    close(q.abs2(a), one); close(q.abs2(b), one);
  }
});

test('relative phase between the paths is 2 pi (d y / L) / lambda, the path difference in wavelengths', () => {
  for (const y of [0.3, 1, 2.2]) {
    const [a, b] = paths(y, 0.1), rel = q.arg(q.mul(q.conj(a), b));
    close(rel, phaseGap(y, 0.1), 1e-9);
    close(phaseGap(y, 0.1), (2 * Math.PI * ((0.1 * y) / SCREEN)) / LAMBDA, 1e-9);
  }
});

test('a phase on both paths (global phase) changes nothing', () => {
  for (const y of [0, 1.3, 7, -12]) {
    const [a, b] = paths(y, 0.1), g = q.expi(1.234);
    close(q.abs2(q.add(q.mul(g, a), q.mul(g, b))), q.abs2(q.add(a, b)));
  }
});

test('Born rule, no mark: chance is |psi1 + psi2|^2, the amplitudes add', () => {
  for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    const [a, b] = paths(y, d);
    close(intensity(y, d, 1), q.abs2(q.add(a, b)));
  }
});

test('Born rule, full mark: chance is |psi1|^2 + |psi2|^2, the chances add', () => {
  for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    const [a, b] = paths(y, d);
    close(intensity(y, d, 0), q.abs2(a) + q.abs2(b));
  }
});

test('closed form matches OpenStax eq. 4.4 times two-slit fringes: 2 sinc^2(pi a y/lambda L) cos^2(pi d y/lambda L)', () => {
  for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    const p = (Math.PI * y) / (LAMBDA * SCREEN);
    close(intensity(y, d, 1), 2 * sinc(p * WIDTH) ** 2 * Math.cos(p * d) ** 2);
  }
});

test('intensity never goes above intensityMax, so the rejection sampler is exact', () => {
  for (const g of [0, 0.4, 1]) for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    const p = intensity(y, d, g);
    assert.ok(p >= -1e-15 && p <= intensityMax(g) + 1e-12);
  }
  close(intensity(0, 0.1, 1), intensityMax(1)); close(intensity(0, 0.1, 0), intensityMax(0));
});

test('the pattern is mirror symmetric: P(-y) = P(y)', () => {
  for (const g of [0, 1]) for (const y of ys) close(intensity(-y, 0.13, g), intensity(y, 0.13, g));
});

// ---- Stripes

test('bright stripes sit at y = m lambda L / d, so the gap is lambda L / d (OpenStax eq. 3.6)', () => {
  close(stripeGap(0.1), 5, 1e-9); close(stripeGap(0.2), 2.5, 1e-9); close(stripeGap(0.04), 12.5, 1e-9);
  for (const d of spacings) for (let m = -3; m <= 3; m++) {
    const y = m * stripeGap(d);
    close(intensity(y, d, 1), 2 * sinc(beta(y)) ** 2, 1e-9); // cos^2 = 1: the two paths arrive in phase
  }
});

test('closer slits make wider stripes: the gap shrinks as d grows', () => {
  for (let i = 1; i < spacings.length; i++) assert.ok(stripeGap(spacings[i]) < stripeGap(spacings[i - 1]));
});

test('dark nominal fringe positions: interference factor vanishes (numerical tolerance)', () => {
  for (const d of spacings) for (let m = -3; m < 3; m++) {
    const y = (m + 0.5) * stripeGap(d), [a, b] = paths(y, d);
    assert.ok(intensity(y, d, 1) < 1e-20, `d=${d} m=${m}`);
    if (Math.abs(y) < BAND) assert.ok(q.abs2(a) > 1e-3 && q.abs2(b) > 1e-3); // in the middle band, each path alone does reach this spot
  }
});

test('discrete detector pixel: amplitudes 1/2 and -1/2 give 0, one path alone gives 1/4 (Aaronson, eq. 2.3)', () => {
  close(q.abs2(q.add(q.c(0.5), q.c(-0.5))), 0);
  close(q.abs2(q.c(0.5)), 0.25);
  close(q.abs2(q.c(0.5)) + q.abs2(q.c(-0.5)), 0.5);
});

test('OpenStax Example 4.4: d = 0.20 mm, a = 0.020 mm gives 19 bright stripes in the middle band, m = 10 and 20 missing', () => {
  const d = 0.2, top = intensity(0, d, 1);
  let bright = 0;
  for (let m = -30; m <= 30; m++) {
    const y = m * stripeGap(d);
    if (Math.abs(y) < BAND - 1e-9 && intensity(y, d, 1) > 1e-6 * top) bright++;
  }
  assert.equal(bright, 19);
  for (const m of [10, -10, 20]) assert.ok(intensity(m * stripeGap(d), d, 1) < 1e-20, `m=${m}`);
});

test('OpenStax Example 4.3: d = 3a, the m = 1 stripe has 0.684 of the center, m = 3 is missing', () => {
  const d = 3 * WIDTH;
  close(intensity(stripeGap(d), d, 1) / intensity(0, d, 1), 0.684, 5e-4);
  close(intensity(stripeGap(d), d, 1) / intensity(0, d, 1), sinc(Math.PI / 3) ** 2, 1e-12);
  assert.ok(intensity(3 * stripeGap(d), d, 1) < 1e-20);
});

test('intensity is relative, not a probability: it peaks at 2, while the strip chances sum to 1', () => {
  close(intensity(0, 0.1, 1), 2);
  assert.ok(intensity(0, 0.1, 1) > 1);
  close(binProbs(0.1, 1, 51).reduce((t, p) => t + p, 0), 1, 1e-12);
});

test('stripeGap marks nominal stripe positions: the one-slit band pulls the true peak toward the center', () => {
  for (const d of [0.04, 0.06, 0.1, 0.2]) {
    const g = stripeGap(d);
    assert.ok(intensity(g * 0.998, d, 1) > intensity(g, d, 1), `d=${d}`);
  }
});

test('true first side peak: about 1% of a spacing inside the nominal place at d = 0.10 mm, about 9% at 0.04 mm', () => {
  // Own closed form, lengths in mm: (sin(b)/b)^2 cos^2(pi d y / 0.5) with b = pi 0.02 y / 0.5.
  for (const [d, want] of [[0.1, 0.0135], [0.04, 0.0869]]) {
    const gap = 0.5 / d, b = (y: number) => (Math.PI * 0.02 * y) / 0.5;
    const own = (y: number) => (Math.sin(b(y)) / b(y)) ** 2 * Math.cos((Math.PI * d * y) / 0.5) ** 2;
    const grid = Array.from({ length: 8001 }, (_, i) => gap * (0.6 + i / 10000));
    const top = (f: (y: number) => number) => grid.reduce((m, y) => (f(y) > f(m) ? y : m));
    close((gap - top(own)) / gap, want, 5e-4);
    close(top((y) => intensity(y, d, 1)), top(own), gap / 5000);
  }
});

test('the shared factor left out of the two amplitudes has the same size at every y, but its phase changes', () => {
  // Paths added up over both slits with the exact path length sqrt(L^2 + (y - x)^2), against the page formula.
  const L = 1000, lam = 5e-4, a = 0.02, n = 200;
  for (const d of [0.04, 0.1, 0.2]) {
    const field = (y: number) => {
      let re = 0, im = 0;
      for (const c of [d / 2, -d / 2]) for (let i = 0; i < n; i++) {
        const ph = ((2 * Math.PI) / lam) * (Math.hypot(L, y - (c - a / 2 + ((i + 0.5) * a) / n)) - L);
        re += Math.cos(ph) / n / Math.SQRT2; im += Math.sin(ph) / n / Math.SQRT2;
      }
      return { re, im };
    };
    for (let y = -50; y <= 50; y += 1.7) close(q.abs2(field(y)), intensity(y, d, 1), 0.004);
    assert.ok(Math.abs(q.arg(field(20)) - q.arg(field(0))) > 0.05);
  }
});

// ---- Marking the slit

test('full mark: no stripes; the pattern is the one-slit band and does not depend on d', () => {
  for (const y of ys) {
    const band = sinc(beta(y)) ** 2;
    for (const d of spacings) close(intensity(y, d, 0), band);
  }
});

test('with a marker of real overlap g: P(y) = sinc^2(beta) (1 + g cos phi), as on the engineer page', () => {
  for (const g of [0, 0.3, 0.8, 1]) for (const d of [0.04, 0.1, 0.2]) for (const y of ys) {
    close(intensity(y, d, g), sinc(beta(y)) ** 2 * (1 + g * Math.cos(phaseGap(y, d))));
  }
});

test('stripe contrast equals the overlap <m1|m2>: P / sinc^2 runs from 1 - overlap to 1 + overlap', () => {
  const d = 0.1;
  for (const g of [0, 0.25, 0.5, 1]) {
    const hi = intensity(0, d, g) / sinc(beta(0)) ** 2;
    const yd = stripeGap(d) / 2, lo = intensity(yd, d, g) / sinc(beta(yd)) ** 2;
    close(hi, 1 + g, 1e-12); close(lo, 1 - g, 1e-12);
    close((hi - lo) / (hi + lo), g, 1e-12);
  }
});

// ---- Strips of the screen and random shots

test('binOf: the left edge is strip 0, the right edge the last strip, the center the middle strip', () => {
  assert.equal(binOf(-EDGE, 201), 0); assert.equal(binOf(EDGE, 201), 200); assert.equal(binOf(0, 201), 100);
  assert.equal(binOf(-EDGE - 1, 201), 0); assert.equal(binOf(EDGE + 1, 201), 200);
});

test('binProbs: non-negative, sums to 1, mirror symmetric, brightest in the middle', () => {
  for (const g of [0, 1]) for (const d of [0.04, 0.1, 0.2]) {
    const p = binProbs(d, g, 201);
    assert.ok(p.every((x) => x >= 0));
    close(p.reduce((s, x) => s + x, 0), 1, 1e-12);
    p.forEach((x, i) => close(x, p[200 - i], 1e-12));
    assert.equal(p.indexOf(Math.max(...p)), 100);
  }
});

test('integrate: Simpson rule is exact for cubics and close for smooth curves', () => {
  close(integrate((x) => x ** 3 - 2 * x + 1, -1, 2, 2), 3.75, 1e-12);
  close(integrate((x) => Math.sin(x), 0, Math.PI, 64), 2, 1e-6);
});

/** The 0.999 point of the chi-square curve with df degrees of freedom (Wilson-Hilferty, good to about 1%). */
const chi999 = (df: number) => df * (1 - 2 / (9 * df) + 3.0902 * Math.sqrt(2 / (9 * df))) ** 3;

/** Pearson chi-square of counts against probabilities, over strips that expect at least 5 shots. */
function chiSquare(counts: number[], p: number[], n: number): { chi: number; df: number } {
  let chi = 0, df = -1;
  p.forEach((pi, i) => { const e = n * pi; if (e >= 5) { chi += (counts[i] - e) ** 2 / e; df++; } });
  return { chi, df };
}

test('sampleY keeps a point with chance P(y) / max: an exact dark spot is never kept, the bright center is', () => {
  const script = (xs: number[]) => { let i = 0; return () => { if (i >= xs.length) throw new Error('script ran out'); return xs[i++]; }; };
  const u = (y: number) => (y / EDGE + 1) / 2; // the rand value that picks screen point y
  // First try: the dark stripe at 2.5 mm (P = 0) is thrown away even with a tiny draw. Second try: the center (P = max) is kept.
  assert.equal(sampleY(0.1, 1, script([u(2.5), 1e-9, u(0), 0.999])), 0);
  // With a full mark the same spot has P = sinc^2(0.1 pi) = 0.968 of the max, so a draw of 0.9 keeps it.
  close(intensity(2.5, 0.1, 0), sinc(0.1 * Math.PI) ** 2, 1e-12);
  close(sampleY(0.1, 0, script([u(2.5), 0.9])), 2.5, 1e-9);
});

test('seeded run of 20,000 agrees with binProbs (approximate chi-square cutoff)', () => {
  for (const g of [0, 1]) {
    const rand = q.rng(7 + g), bins = 21, n = 20000, counts = new Array(bins).fill(0);
    for (let k = 0; k < n; k++) {
      const y = sampleY(0.1, g, rand);
      assert.ok(y >= -EDGE && y <= EDGE);
      counts[binOf(y, bins)]++;
    }
    const { chi, df } = chiSquare(counts, binProbs(0.1, g, bins), n);
    assert.ok(df >= 18);
    assert.ok(chi < chi999(df), `overlap ${g}: chi-square ${chi.toFixed(1)} on ${df} df`);
  }
});

test('shots show stripes without a mark and none with a mark', () => {
  const d = 0.1, gap = stripeGap(d), n = 20000;
  const ratio = (g: number) => {
    const rand = q.rng(11);
    let bright = 0, dark = 0;
    for (let k = 0; k < n; k++) {
      const y = sampleY(d, g, rand);
      if (Math.abs(y) < 0.5) bright++;
      else if (Math.abs(y - gap / 2) < 0.5) dark++;
    }
    return bright / dark;
  };
  assert.ok(ratio(1) > 10);
  const r = ratio(0);
  assert.ok(r > 0.9 && r < 1.2, `marked ratio ${r}`);
});

test('spread: a bell curve cut at 2.4, centered on 0', () => {
  const rand = q.rng(3);
  let sum = 0, squares = 0;
  for (let k = 0; k < 20000; k++) { const v = spread(rand); assert.ok(Math.abs(v) <= 2.4); sum += v; squares += v * v; }
  assert.ok(Math.abs(sum / 20000) < 0.03);
  // A standard bell curve cut at c = 2.4 has mean square 1 - 2 c f(c) / (area inside) = 1 - 4.8 x 0.022395 / 0.983605 = 0.8907.
  assert.ok(Math.abs(squares / 20000 - 0.8907) < 0.04, String(squares / 20000));
});

test('rate: 6 photons a second at first, faster as dots land, capped at 9,600', () => {
  assert.equal(rate(0), 6); assert.equal(rate(1e6), 9600);
  for (let n = 1; n < 20000; n += 97) assert.ok(rate(n) >= rate(n - 1));
});

// ---- Readout words

test('readout: no mark names the stripe gap from stripeGap; a mark says the stripes vanish', () => {
  assert.equal(mm(0.1, 2), '0.10 mm'); assert.equal(mm(stripeGap(0.07), 1), '7.1 mm');
  for (const d of spacings) {
    // wavelength x screen distance / spacing = 0.5 mm x mm / d; 1e-9 keeps a half from rounding down.
    const gap = (0.5 / d + 1e-9).toFixed(1);
    assert.equal(describe(d, false), `Slits ${d.toFixed(2)} mm apart, and nothing records which slit each photon takes. The amplitudes for the two paths add, so they build up in some places and cancel in others: bright stripes about ${gap} mm apart.`);
    assert.equal(describe(d, true), `Slits ${d.toFixed(2)} mm apart, and a marker records which slit each photon takes. The two paths can now be told apart, so their chances add, not their amplitudes. Nothing cancels, so the stripes vanish. What is left is the pattern of one slit alone: a broad band, with a faint band on each side.`);
  }
  assert.ok(describe(0.1, false, 5000).startsWith('5,000 simulated detections in window. '));
  assert.ok(describe(0.1, true, 1).startsWith('1 simulated detection in window. '));
});

import { guess as auditGuess } from "./double-slit.ts";
import * as lab from './double-slit.ts';
test("audit: prediction has an independent expected answer", () => {
  assert.equal(auditGuess.question, "With slits 0.10 mm apart, about how far apart are the bright stripes?");
  assert.deepEqual(auditGuess.choices, ["2.5 mm", "5 mm", "10 mm"]);
  assert.equal(auditGuess.choices[auditGuess.answer], "5 mm");
  // 500 nm = 0.0005 mm, 1 m = 1,000 mm; the reason must name the lab setting and the readout that shows the answer.
  assert.equal(SPACING_UM.start, 100);
  // The lesson's lab starts elsewhere, so its readout does not answer the guess.
  assert.notEqual(SPACING_UM.lesson, 100);
  assert.ok(!describe(SPACING_UM.lesson / 1000, false).includes('5.0 mm'));
  close(LAMBDA, 0.0005); close(SCREEN, 1000); close((0.0005 * 1000) / 0.1, 5, 1e-9);
  assert.equal(auditGuess.why, 'With "Slit spacing" at 0.10 mm, the text below it says the bright stripes are about 5.0 mm apart. That is wavelength times screen distance divided by slit spacing: 0.0005 mm × 1,000 mm / 0.10 mm = 5 mm.');
  assert.ok(describe(0.1, false).includes("bright stripes about 5.0 mm apart"));
});

test('readout, word for word: no mark adds amplitudes, a mark adds chances and leaves one band with two faint ones', () => {
  assert.equal(describe(0.1, false), 'Slits 0.10 mm apart, and nothing records which slit each photon takes. The amplitudes for the two paths add, so they build up in some places and cancel in others: bright stripes about 5.0 mm apart.');
  assert.equal(describe(0.1, true), 'Slits 0.10 mm apart, and a marker records which slit each photon takes. The two paths can now be told apart, so their chances add, not their amplitudes. Nothing cancels, so the stripes vanish. What is left is the pattern of one slit alone: a broad band, with a faint band on each side.');
  // The faint bands: between the first zero (25 mm) and the edge (50 mm) the marked pattern peaks once, near 36 mm, at about 4.7% of the center.
  const ysOut = Array.from({ length: 2499 }, (_, i) => 25.01 + i / 100), own = (y: number) => (Math.sin((Math.PI * y) / 25) / ((Math.PI * y) / 25)) ** 2;
  const peak = ysOut.reduce((m, y) => (intensity(y, 0.1, 0) > intensity(m, 0.1, 0) ? y : m));
  close(peak, 35.76, 0.02); close(intensity(peak, 0.1, 0), own(peak)); close(own(peak), 0.0472, 1e-4);
});

test('Given detections landing, then no report is longer than the one for the whole batch its room is made from', () => {
  for (const d of [20, 50, 100, 250]) for (const marked of [false, true]) {
    const room = lab.describe(d, marked, 30000).length;
    for (let n = 0; n <= 30000; n += 1) assert(lab.describe(d, marked, n).length <= room, `${n}`);
  }
});
