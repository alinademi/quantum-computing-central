// The colors of the midnight look, read from tokens.css on their own.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const css = readFileSync('src/styles/tokens.css', 'utf8');
const hexes = (block: string) => Object.fromEntries([...block.matchAll(/(--[\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
const light = hexes(css.slice(0, css.indexOf('@media')));
const dark = { ...light, ...hexes(css.slice(css.indexOf(':root[data-theme="dark"]'))) };

// Contrast (WCAG), and CIEDE2000 distance as seen with each common kind of color blindness (Machado et al. 2009, full strength).
const linear = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
const lum = (hex: string) => linear(hex).reduce((t, c, i) => t + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const SEES = {
  normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritan: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
function lab(hex: string, m: number[][]) {
  const v = linear(hex);
  const [r, g, b] = m.map((row) => Math.min(1, Math.max(0, row[0] * v[0] + row[1] * v[1] + row[2] * v[2])));
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047), y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b), z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function de2000([L1, a1, b1]: number[], [L2, a2, b2]: number[]) {
  const rad = Math.PI / 180, pow7 = (c: number) => Math.sqrt(c ** 7 / (c ** 7 + 25 ** 7));
  const G = 0.5 * (1 - pow7((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2));
  const p1 = (1 + G) * a1, p2 = (1 + G) * a2, C1 = Math.hypot(p1, b1), C2 = Math.hypot(p2, b2);
  const h1 = (Math.atan2(b1, p1) / rad + 360) % 360, h2 = (Math.atan2(b2, p2) / rad + 360) % 360;
  const dh = C1 * C2 ? ((h2 - h1 + 540) % 360) - 180 : 0, dH = 2 * Math.sqrt(C1 * C2) * Math.sin((dh / 2) * rad);
  const Lm = (L1 + L2) / 2, Cm = (C1 + C2) / 2;
  const hm = !(C1 * C2) ? h1 + h2 : Math.abs(h1 - h2) <= 180 ? (h1 + h2) / 2 : (h1 + h2 + (h1 + h2 < 360 ? 360 : -360)) / 2;
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const dL = (L2 - L1) / (1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2)), dC = (C2 - C1) / (1 + 0.045 * Cm), dHs = dH / (1 + 0.015 * Cm * T);
  const RT = -2 * pow7(Cm) * Math.sin(60 * rad * Math.exp(-(((hm - 275) / 25) ** 2)));
  return Math.sqrt(dL * dL + dC * dC + dHs * dHs + RT * dC * dHs);
}
const apart = (a: string, b: string, kind: keyof typeof SEES) => de2000(lab(a, SEES[kind]), lab(b, SEES[kind]));
const kinds = Object.keys(SEES) as (keyof typeof SEES)[];
const closest = (a: string, others: string[], with_: (keyof typeof SEES)[]) => Math.min(...others.flatMap((b) => with_.map((k) => apart(a, b, k))));
const themes = [['light', light], ['dark', dark]] as const;

// Rows of the test data by Sharma, Wu and Dalal, who wrote the implementation notes on the formula (2005):
// https://hajim.rochester.edu/ece/sites/gsharma/ciede2000/dataNprograms/ciede2000testdata.txt
// Each row: L1 a1 b1, L2 a2 b2, distance.
const PAIRS = [
  [50, 2.6772, -79.7751, 50, 0, -82.7485, 2.0425],
  [50, -1.3802, -84.2814, 50, 0, -82.7485, 1.0],
  [50, 0, 0, 50, -1, 2, 2.3669],
  [50, 2.49, -0.001, 50, -2.49, 0.0009, 7.1792],
  [50, 2.49, -0.001, 50, -2.49, 0.0011, 7.2195],
  [50, -0.001, 2.49, 50, 0.0011, -2.49, 4.7461],
  [50, 2.5, 0, 73, 25, -18, 27.1492],
  [50, 2.5, 0, 56, -27, -3, 31.903],
  [60.2574, -34.0099, 36.2677, 60.4626, -34.1751, 39.4387, 1.2644],
  [22.7233, 20.0904, -46.694, 23.0331, 14.973, -42.5619, 2.0373],
  [90.9257, -0.5406, -0.9208, 88.6381, -0.8985, -0.7239, 1.5381],
  [2.0776, 0.0795, -1.135, 0.9033, -0.0636, -0.5514, 0.9082],
];

test('Given published CIEDE2000 pairs, then the helper gives the published distances', () => {
  // Black to white is 100; a color to itself is 0.
  assert.ok(Math.abs(apart('#000000', '#ffffff', 'normal') - 100) < 0.01);
  assert.equal(apart('#123456', '#123456', 'normal'), 0);
  for (const r of PAIRS) assert.ok(Math.abs(de2000(r.slice(0, 3), r.slice(3, 6)) - r[6]) < 0.00005, `${r}: ${de2000(r.slice(0, 3), r.slice(3, 6))}`);
});

for (const [theme, t] of themes) {
  test(`Given ${theme}, then the math and secret key colors are apart from the copper, the teal and the other topics, also to color blind eyes`, () => {
    const topics = Object.keys(t).filter((k) => k.startsWith('--r-'));
    assert.equal(topics.length, 12);
    for (const name of ['--r-math', '--r-protocols']) {
      const others = [...topics.filter((k) => k !== name), '--trail', '--signal', '--quantum', '--ink'].map((k) => t[k]);
      assert.ok(closest(t[name], others, ['normal']) >= 14, `${theme} ${name} ${t[name]}: ${closest(t[name], others, ['normal']).toFixed(1)}`);
      assert.ok(closest(t[name], others, kinds) >= 8, `${theme} ${name} ${t[name]} color blind: ${closest(t[name], others, kinds).toFixed(1)}`);
    }
    for (const name of topics) for (const under of ['--paper', '--plate']) assert.ok(contrast(t[name], t[under]) >= 3, `${theme} ${name} on ${under}: ${contrast(t[name], t[under]).toFixed(2)}`);
  });

  // Many labs tell two things apart by these two colors.
  test(`Given ${theme}, then the two lab colors are apart for every kind of eye, and read as text`, () => {
    assert.ok(closest(t['--signal'], [t['--hot']], kinds) >= 8, `${theme}: ${closest(t['--signal'], [t['--hot']], kinds).toFixed(1)}`);
    for (const name of ['--signal', '--hot']) for (const under of ['--paper', '--plate']) assert.ok(contrast(t[name], t[under]) >= 4.5, `${theme} ${name} on ${under}`);
  });
}

test('Given the tokens, then each one is used', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.(astro|css|ts)$/.test(f) && !/\.test\.ts$/.test(f));
  const text = files.map((f) => readFileSync(`src/${f}`, 'utf8')).join('\n');
  const names = [...new Set([...css.matchAll(/(--[\w-]+):/g)].map((m) => m[1]))].filter((n) => !n.startsWith('--r-'));
  assert.deepEqual(names.filter((n) => !new RegExp(`var\\(${n}[),]|['\`]${n}['\`]`).test(text)), []);
  assert.doesNotMatch(css, /--card:/, '--plate is the one card color');
});

test('Given lab words that name a color, then they name the colors of this look', () => {
  const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /(components\/tools\/.*\.astro|lib\/sims\/(?!.*\.test).*\.ts)$/.test(f));
  assert.ok(files.length > 10); // a release copy holds only some labs
  assert.deepEqual(files.filter((f) => /\b(pink|orchid|vermilion)\b/i.test(readFileSync(`src/${f}`, 'utf8'))), []);
});
