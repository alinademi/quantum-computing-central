// Browser regression gate for the built Astro site. Runs with Node's existing test runner.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { before, after, test } from 'node:test';
import { chromium } from 'playwright';
import axe from 'axe-core';
// The Guess of seven First steps sims, for the why test (#595).
import { guess as bitsGuess } from '../src/lib/sims/probabilistic-bits.ts';
import { guess as qubitGuess } from '../src/lib/sims/qubit.ts';
import { guess as superpositionGuess } from '../src/lib/sims/superposition.ts';
import { guess as randomGuess } from '../src/lib/sims/quantum-random.ts';
import { guess as blochGuess } from '../src/lib/sims/bloch.ts';
import { guess as phaseGuess } from '../src/lib/sims/phase.ts';
import { guess as interferenceGuess } from '../src/lib/sims/interference.ts';

const widths = [320, 390, 768, 1280];
const levels = ['kid', 'student', 'engineer'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const routes = ['/', '/map/', '/mindmap/', '/words/', '/timeline/', '/faq/', '/search/', '/tools/', '/evidence/', '/audits/', '/blog/', '/blog/why-learn-quantum-now/'];
const lessons = ['binary', 'cnot', 'hadamard', 'measurement', 'private-capacity'];
let preview, browser, origin;

before(async () => {
  // Reserve an available loopback port; Astro serves the already-built dist directory.
  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const { port } = probe.address();
  await new Promise((done, reject) => probe.close(error => error ? reject(error) : done()));
  origin = `http://127.0.0.1:${port}`;
  preview = spawn(process.execPath, [resolve('node_modules/astro/bin/astro.mjs'), 'preview', '--ignore-lock', '--host', '127.0.0.1', '--port', String(port)], {
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'inherit', 'inherit'],
  });
  for (let i = 0; i < 100; i++) {
    if (preview.exitCode !== null) throw new Error('Astro preview stopped. Run npm run build first.');
    if (await fetch(origin).then(r => r.ok, () => false)) break;
    assert(i < 99, 'Astro preview did not start');
    await delay(100);
  }
  const executablePath = process.env.QCE_BROWSER_EXECUTABLE;
  browser = await chromium.launch(executablePath ? { executablePath } : {});
  console.log(`Chromium ${browser.version()}; axe ${axe.version}`);
});

after(async () => {
  try { await browser?.close(); }
  finally {
    if (preview && preview.exitCode === null && preview.signalCode === null) {
      const exit = once(preview, 'exit');
      preview.kill();
      await exit;
    }
  }
});

// astro preview ignores public/_headers (Cloudflare applies it), so every page the suite opens gets the
// built dist/_headers rule for /* added to its document response. The Astro CSP <meta> tag is already in the HTML.
function builtHeaders() {
  const text = readFileSync(resolve('dist/_headers'), 'utf8');
  const lines = text.split('\n').filter(l => l.trim() && !l.startsWith('#'));
  const start = lines.findIndex(l => l === '/*');
  assert(start >= 0, 'dist/_headers has a /* rule');
  const headers = {};
  for (const line of lines.slice(start + 1)) {
    if (!/^\s/.test(line)) break;
    const i = line.indexOf(':');
    headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
  }
  return headers;
}
async function applyHeaders(page, headers = builtHeaders()) {
  await page.route('**/*', async route => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...headers } });
  });
}

async function visit(width, route, body, { status = 200, ...options } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', ...options });
  page.setDefaultTimeout(10_000);
  await applyHeaders(page);
  const errors = [];
  page.on('pageerror', error => errors.push(String(error)));
  page.on('console', message => {
    // Chromium logs the expected non-200 status of the page itself; any other resource error still counts.
    if (message.type() === 'error' && !(status !== 200 && message.location().url === origin + route)) errors.push(message.text());
  });
  try {
    const response = await page.goto(origin + route, { waitUntil: 'load' });
    assert.equal(response?.status(), status, `${route} returned ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('main').count(), 1, 'One main landmark');
    assert.equal(await page.locator('h1').count(), 1, 'One page title');
    // #577: one clear start, the same on every page.
    const start = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Start learning', exact: true });
    assert.equal(await start.count(), 1, 'Header start button says Start learning');
    assert.equal(await start.getAttribute('href'), '/learn/probabilistic-bits/');
    assert.equal(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), options.reducedMotion !== 'no-preference');
    await page.evaluate(axe.source); // not addScriptTag: the CSP blocks injected inline scripts
    await body(page);
    assert.deepEqual(errors, [], 'Browser errors');
  } finally { await page.close(); }
}

async function checkLayout(page) {
  const size = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert(size[0] <= size[1] + 1, `Page overflows: ${size.join(' > ')}`);
}
// axe judges target size and spacing in page coordinates, so a control that a test happened to scroll to the top edge has the sticky header
// (shown over it, or slid away just above it) as its neighbour. Where that scroll offset is incidental, check from the top, where nothing sits under the header.
async function checkAxeFromTop(page, location) {
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 60)))));
  await checkAxe(page, location);
}
// scope is an optional CSS selector: when a test is about one part of the page, axe checks only that part.
async function checkAxe(page, location, scope) {
  const result = await page.evaluate(async ({ tags, scope }) => {
    const { violations, passes, incomplete } = await window.axe.run(scope ?? document, { runOnly: { type: 'tag', values: tags } });
    return { violations: violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, reason: n.failureSummary })) })), passes: passes.length, incomplete: incomplete.map(rule => rule.id) };
  }, { tags, scope });
  assert(result.passes > 0, 'axe must run actual checks');
  assert.deepEqual(result.violations, [], `axe WCAG violations: ${location}`);
  console.log(`axe ${location}: ${result.passes} rules passed; manual review: ${result.incomplete.join(", ") || "none"}`);
}

async function checkLevels(page, width, lesson) {
  const dial = page.locator('input[name="depth"]');
  assert.equal(await dial.count(), 3);
  // Use native arrow-key navigation on the actual depth-dial radio group.
  await page.locator('input[name="depth"][value="student"]').focus();
  await page.keyboard.press('ArrowLeft');
  for (const [i, level] of levels.entries()) {
    if (i) await page.keyboard.press('ArrowRight');
    assert(await page.locator(`input[name="depth"][value="${level}"]`).isChecked(), `Depth dial ${level}`);
    for (const other of levels) {
      assert.equal(await page.locator(`[data-depth="${other}"]`).isVisible(), level === other, `Only ${level} shown`);
    }
    if (level === 'engineer') {
      const math = page.locator('[data-depth="engineer"] math').first();
      assert(await math.isVisible(), 'Native MathML must be visible');
      assert.equal(await math.evaluate(el => el.namespaceURI), 'http://www.w3.org/1998/Math/MathML');
      assert.equal(await math.evaluate(el => !!el.closest('[aria-hidden="true"]')), false);
      assert.equal(await page.locator('.katex-html').count(), 0, 'No duplicate visual KaTeX subtree');
      // If display math exceeds its own width, it must scroll independently and be keyboard reachable.
      await page.waitForFunction(() => [...document.querySelectorAll('[data-depth="engineer"] .katex:has(> math[display="block"])')]
        .every(el => el.scrollWidth <= el.clientWidth || (el.tabIndex === 0 && el.getAttribute('aria-label') === 'Scrollable equation')));
    }
    await checkLayout(page);
    await checkAxe(page, `${width}px ${lesson} ${level}`);
  }
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'engineer');
}

async function checkGuess(page) {
  // Independent expected answer: H swaps |0> with |+> and |-> with |1>, so between |0> and |-> goes to between |+> and |1>.
  const guess = page.locator('qce-guess');
  await guess.getByRole('radio', { name: 'Halfway between |−⟩ and |1⟩', exact: true }).focus();
  await page.keyboard.press('Space');
  await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
  assert.match(await guess.getByRole('status').innerText(), /^Not quite\./);
  await guess.locator('details[open]').waitFor();
  await guess.getByRole('radio', { name: 'Halfway between |+⟩ and |1⟩', exact: true }).focus();
  await page.keyboard.press('Space');
  await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
  assert.match(await guess.getByRole('status').innerText(), /^Right\./);
  assert.match(await guess.locator('details').innerText(), /Answer: Halfway between \|\+⟩ and \|1⟩/);
}

async function mathLab(page) {
  const tool = page.locator('qce-math-lab');
  await page.waitForFunction(() => customElements.get('qce-math-lab'));
  const a = tool.getByRole('textbox', { name: 'Bit string A' });
  const xor = () => tool.locator('[data-result] > div').filter({ hasText: 'A XOR B (different bits)' }).locator('dd').innerText();
  assert.equal(await xor(), '011');
  await a.fill('111');
  await tool.getByRole('button', { name: 'Calculate' }).press('Enter');
  assert.equal(await xor(), '001'); // 111 XOR 110
  await a.fill('bad');
  await tool.getByRole('button', { name: 'Calculate' }).press('Enter');
  assert.equal(await tool.locator('[data-result] > div').count(), 0, 'Invalid input clears stale results');
  assert((await tool.locator('[data-error]').innerText()).trim(), 'Invalid input explanation');
  await tool.getByRole('button', { name: 'Reset' }).press('Enter');
  assert.equal(await xor(), '011');
}
async function gateLab(page) {
  const tool = page.locator('qce-gate-lab');
  await page.waitForFunction(() => customElements.get('qce-gate-lab'));
  const concurrence = () => tool.locator('[data-details] > div').filter({ hasText: 'Concurrence (0:' }).locator('dd').innerText();
  assert.equal(Number(await concurrence()), 0);
  await tool.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 1); // Bell pair
  await tool.getByRole('button', { name: 'Next', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 0); // CNOT squared is identity
  await tool.getByRole('button', { name: 'Back', exact: true }).press('Enter');
  assert.equal(Number(await concurrence()), 1);
}
async function hadamardLab(page) {
  await page.waitForFunction(() => customElements.get('qce-hadamard-mirror'));
  await checkGuess(page);
  const tool = page.locator('qce-hadamard-mirror');
  const slider = tool.getByRole('slider');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await slider.inputValue(), '1');
  await tool.getByRole('button', { name: '|+⟩', exact: true }).press('Enter');
  await tool.getByRole('button', { name: 'New batch of shots' }).press('Enter');
  // Reduced motion: no wait for animated reveal. Every one of 100 Z shots is zero.
  assert.equal(await tool.locator('[data-n1="zAfter"]').innerText(), '100');
  assert.equal(await tool.locator('[data-n2="zAfter"]').innerText(), '0');
  const transition = await tool.getByRole('button', { name: 'New batch of shots' }).evaluate(el => getComputedStyle(el).transitionDuration);
  assert.equal(transition, '0s');
}
async function measurementLab(page) {
  const tool = page.locator('qce-measure-again');
  await page.waitForFunction(() => customElements.get('qce-measure-again'));
  await tool.locator('[data-b="1"]').press('Enter');
  await tool.getByRole('radio', { name: 'two fresh copies' }).press('Space');
  await tool.getByRole('button', { name: 'Run 10 times' }).press('Enter');
  assert.equal(await tool.locator('[data-n0]').innerText(), '0');
  assert.equal(await tool.locator('[data-n1]').innerText(), '10');
  assert.equal(await tool.locator('[data-m]').innerText(), '20 of 20');
  await tool.getByRole('button', { name: 'Clear', exact: true }).press('Enter');
  assert.equal(await tool.locator('[data-m]').innerText(), '0 of 0');
}
async function privateCapacityLab(page) {
  // #481: a pulse can carry several independent optical modes, each a use.
  const kid = await page.locator('[data-depth="kid"]').textContent();
  assert.match(kid, /two independent light modes/);
  assert.doesNotMatch(kid, /each sent pulse/);
  const engineer = await page.locator('[data-depth="engineer"]').innerText();
  assert.match(engineer, /bits per optical mode \(channel use\)/);
  assert.match(engineer, /vacuum environment/);
  assert.match(engineer, /unlimited authenticated public discussion/);
  assert.match(engineer, /no energy constraint/);
  const guess = page.locator('qce-guess');
  for (const [choice, verdict] of [['3/4 bit/use', /^Not quite\./], ['1/2 bit/use', /^Right\./]]) {
    await guess.getByRole('radio', { name: choice, exact: true }).focus();
    await page.keyboard.press('Space');
    await guess.getByRole('button', { name: 'Check my guess' }).press('Enter');
    assert.match(await guess.getByRole('status').innerText(), verdict);
  }
  const lab = page.locator('qce-math-lab');
  await page.waitForFunction(() => customElements.get('qce-math-lab'));
  const input = lab.getByRole('combobox', { name: 'Erasure probability' });
  for (const e of [0, .25, .5, .75, 1]) {
    // shortcut: a closed native select ignores Home/ArrowDown on macOS Chrome, so choose the option directly; the browser owns select keyboard use.
    await input.selectOption(String(e));
    assert.equal(await input.inputValue(), String(e));
    await lab.getByRole('button', { name: 'Calculate' }).press('Enter');
    const values = await lab.locator('[data-result] dd').allInnerTexts();
    // Independently count Bob's and Eve's flagged successful positions.
    const bob = 1 - e, eve = e, privateRate = Math.max(0, bob - eve);
    assert.deepEqual(values.slice(1, 8).map(Number), [bob, eve, bob - eve, privateRate, privateRate, bob, bob]);
    await page.waitForFunction(() => document.querySelector('qce-math-lab [data-announce]').textContent.includes('Unassisted private capacity'));
  }
  await lab.getByRole('button', { name: 'Reset' }).press('Enter');
  assert.equal(await input.inputValue(), '0.25');
}
// Below 64rem the main links wait in the Menu (#583): open it, then they are the visible copy.
const openMenuIfNarrow = async page => { const button = page.locator('body > header summary'); if (await button.isVisible()) await button.click(); };
const labChecks = { binary: mathLab, cnot: gateLab, hadamard: hadamardLab, measurement: measurementLab, 'private-capacity': privateCapacityLab };
async function glossaryPage(page, width) {
  // #581: menu name, search with a live count and a clear button, one entry per term.
  assert.match(await page.title(), /^Glossary /);
  assert.equal(await page.locator('h1').innerText(), 'Glossary');
  await openMenuIfNarrow(page);
  const main = page.getByRole('navigation', { name: 'Main' });
  assert.equal(await main.getByRole('link', { name: 'Glossary' }).getAttribute('href'), '/words/');
  assert.equal(await main.getByRole('link', { name: 'Words' }).count(), 0);
  const terms = () => page.$$eval('.letters li', els => els.filter(el => !el.hidden).map(el => el.firstChild.textContent.trim()));
  const letters = () => page.locator('.jump a:visible').allInnerTexts();
  const all = await terms();
  const total = all.length;
  const search = page.getByRole('searchbox', { name: 'Search the glossary' });
  const live = page.locator('#found');
  const clear = page.getByRole('button', { name: 'Clear search' });
  assert(await search.isVisible(), 'Search shows once the script runs');
  assert(!(await clear.isVisible()), 'No clear button while the box is empty');
  // One entry per term: the seven extra words that name a stop show once, as the stop (hand-checked list).
  for (const name of ['Clifford gates', 'Controlled gates', 'Density matrices', 'Expectation values', 'Observables', 'Tensor product', 'Threshold']) {
    assert.equal(all.filter(t => t === name).length, 1, `${name} shows once`);
    assert.equal(await page.locator('.letters li:not(.plain)').filter({ has: page.getByRole('link', { name, exact: true }) }).count(), 1, `${name} links to its stop`);
  }
  for (const name of ['Controlled gate', 'Density matrix', 'Expectation value', 'Observable']) assert(!all.includes(name), `${name} is not listed beside its plural`);
  assert.equal(await page.getByText('Word page coming').count(), 0);
  // #349, #352: every extra word has its own page.
  assert.equal(await page.locator('.letters li').filter({ has: page.getByText('Definition', { exact: true }) }).count(), 19);
  assert.equal(await page.getByText('No page yet').count(), 0);
  // Search "dens": only matching terms, the count, only the letters that still have terms.
  await search.fill('dens');
  assert.deepEqual(await terms(), ['Density matrices', 'Superdense coding']);
  assert.equal(await live.innerText(), `2 of ${total} terms`);
  assert.deepEqual(await letters(), ['D', 'S']);
  assert.equal(await page.locator('.letters section:visible').count(), 2);
  await checkLayout(page);
  // Accents do not matter.
  await search.fill('schrodinger');
  assert.deepEqual(await terms(), ['Schrödinger and Heisenberg pictures']);
  // Nothing matches: the live region says so and no letter is left.
  await search.fill('zzzz');
  assert.equal(await live.innerText(), 'No term matches.');
  assert.deepEqual(await terms(), []);
  assert.deepEqual(await letters(), []);
  await checkLayout(page);
  // Keyboard: type, Tab to Clear, press Enter. Everything is back and the box has focus.
  await search.fill('');
  await search.focus();
  await page.keyboard.type('bell');
  assert.deepEqual(await terms(), ['Bell measurement with photons', 'Bell states', 'Bell test (CHSH)']);
  await page.keyboard.press('Tab');
  assert(await clear.evaluate(el => el === document.activeElement), 'Tab reaches Clear');
  assert(await clear.evaluate(el => el.getBoundingClientRect().height >= 24));
  await page.keyboard.press('Enter');
  assert.equal(await search.inputValue(), '');
  assert(await search.evaluate(el => el === document.activeElement), 'Focus returns to the box');
  assert.equal((await terms()).length, total);
  assert.equal(await live.innerText(), `${total} terms`);
  assert(!(await clear.isVisible()));
  await checkLayout(page);
  await checkAxe(page, `${width}px /words/ after search`);
}

for (const width of widths) {
  for (const route of routes) test(`${width}px ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
    await checkLayout(page);
    await checkAxe(page, `${width}px ${route}`);
    if (route === '/') {
      const hero = page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true });
      assert.equal(await hero.count(), 1, 'Home button says Start learning');
      assert.equal(await hero.getAttribute('href'), '/learn/probabilistic-bits/');
      await page.keyboard.press('Tab');
      assert(await page.getByRole('link', { name: 'Skip to content' }).evaluate(el => el === document.activeElement));
      await page.keyboard.press('Enter');
      await page.waitForURL(url => new URL(url).hash === '#main', { timeout: 5000 });
      // #581: the menu says Glossary and opens /words/.
      await openMenuIfNarrow(page);
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Glossary' }).click();
      await page.waitForURL(url => new URL(url).pathname === '/words/', { timeout: 5000 });
    }
    if (route === '/words/') await glossaryPage(page, width);
    if (route === '/mindmap/') {
      // The description, built from the curriculum, says how many topics there are: the map must draw them all.
      const topics = Number((await page.locator('meta[name="description"]').getAttribute('content')).match(/(\d+) topics/)?.[1]);
      assert(topics > 0, 'The description names the number of topics');
      assert.equal(await page.locator('#mindmap g.markmap-node[data-depth="2"]').count(), topics, 'The mind map draws every topic');
    }
    if (route === '/map/') {
      const search = page.getByRole('searchbox', { name: 'Search lessons' });
      await search.fill('definitely-not-a-quantum-stop-63');
      assert.equal(await page.locator('.tile:visible').count(), 0);
      await search.fill('hadamard');
      assert(await page.locator('.tile:visible').count() > 0);
      await checkLayout(page);
    }
  }));
  for (const lesson of lessons) test(`${width}px /learn/${lesson}/`, { timeout: 180_000 }, () => visit(width, `/learn/${lesson}/`, async page => {
    await checkLevels(page, width, lesson);
    await labChecks[lesson](page);
    await checkLayout(page);
    await checkAxeFromTop(page, `${width}px ${lesson} after lab interaction`);
  }));
}

for (const width of widths) for (const colorScheme of ['light','dark']) for (const lesson of ['concatenated-codes','error-suppression','mitigation-zoo','qldpc','transversal-gates']) test(`math scroll ${width}px ${colorScheme} ${lesson}`, { timeout: 180_000 }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.emulateMedia({ colorScheme });
  await checkLevels(page, width, lesson);
  const boxes = page.locator('[data-depth="engineer"] .katex:has(> math[display="block"]), [data-depth="engineer"] .lesson-table-scroll');
  const overflow = await boxes.evaluateAll(es => es.filter(el => el.scrollWidth > el.clientWidth + 1).length);
  if (width === 320) assert(overflow > 0, 'Expected local scroll box');
  for (const box of await boxes.all()) {
    const need = await box.evaluate(el => el.scrollWidth > el.clientWidth + 1);
    if (!need) continue;
    await box.evaluate(el => el.scrollLeft = 0);
    await box.focus();
    assert.equal(await box.getAttribute('tabindex'), '0');
    assert.equal(await box.getAttribute('role'), 'region');
    assert.match(await box.getAttribute('aria-label'), /^Scrollable (equation|table)$/);
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(el => el.scrollLeft > 0, await box.elementHandle());
    await checkLayout(page);
  }
  await checkAxe(page, `math scroll ${width} ${colorScheme} ${lesson}`);
}));

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`double slit pause ${width}px ${colorScheme}`, { timeout: 180_000 }, async () => {
  await visit(width, '/', async page => {
    const tool = page.locator('qce-double-slit');
    const count = () => tool.locator('[data-n]').evaluate(e => Number(e.textContent.replaceAll(',', '')));
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await tool.getByRole('button', { name: 'Pause sampling' }).press('Enter');
    const paused = await count();
    assert(paused > 0 && paused < 9000);
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await delay(5200);
    assert.equal(await count(), paused, 'No sampling while paused, even on screen');
    await tool.getByRole('button', { name: 'Resume sampling' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, paused);
    await checkLayout(page);
    await checkAxe(page, `double slit pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, '/', async page => {
    const tool = page.locator('qce-double-slit');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '9,000');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '10,000');
    await checkLayout(page);
  }, { colorScheme });
});

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`double slit lesson pause ${width}px ${colorScheme}`, { timeout: 180_000 }, async () => {
  const route = '/learn/double-slit/';
  await visit(width, route, async page => {
    await checkLevels(page, width, 'double-slit');
    const tool = page.locator('qce-double-slit');
    const canvas = tool.locator('canvas');
    const count = () => tool.locator('[data-n]').evaluate(e => Number(e.textContent.replaceAll(',', '')));
    const pause = tool.locator('[data-pause]');
    const mark = tool.getByRole('switch', { name: 'Mark which slit' });
    const slider = tool.getByRole('slider', { name: 'Slit spacing' });
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await pause.press('Enter');
    assert.equal(await pause.innerText(), 'Resume sampling');
    const focused = await pause.evaluate(el => ({ focus: el === document.activeElement, style: getComputedStyle(el).outlineStyle, width: parseFloat(getComputedStyle(el).outlineWidth) }));
    assert(focused.focus && focused.style !== 'none' && focused.width > 0, 'Pause button has visible keyboard focus');
    await canvas.scrollIntoViewIfNeeded();
    const paused = await count();
    const pixels = await canvas.evaluate(el => el.toDataURL());
    await delay(5200);
    assert.equal(await count(), paused, 'Lesson sampling stays paused');
    assert.equal(await canvas.evaluate(el => el.toDataURL()), pixels, 'Lesson canvas stays frozen');
    await mark.press('Space');
    assert(await mark.isChecked());
    assert.equal(await count(), 0);
    const spacing = await slider.inputValue();
    await slider.press('ArrowRight');
    assert.notEqual(await slider.inputValue(), spacing);
    assert.equal(await pause.innerText(), 'Resume sampling');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await canvas.scrollIntoViewIfNeeded();
    await delay(800);
    assert.equal(await count(), 0, 'Marker, spacing and manual queue preserve pause');
    await pause.press('Enter');
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await checkLayout(page);
    await checkAxeFromTop(page, `double slit lesson pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, route, async page => {
    const tool = page.locator('qce-double-slit');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '5,000');
    await tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '6,000');
    await checkLayout(page);
  }, { colorScheme });
});

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const route of [...routes, '/learn/double-slit/']) test(`enlarged text ${width}px ${colorScheme} ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
  await page.emulateMedia({ colorScheme });
  await page.evaluate(() => document.documentElement.style.fontSize = '200%');
  await page.evaluate(() => document.fonts.ready);
  await checkLayout(page);
  if (route === '/map/') {
    await page.locator('[name="view"][value="region"]').focus();
    await page.keyboard.press('ArrowRight');
    assert(await page.locator('[name="view"][value="line"]').isChecked());
    await checkLayout(page);
    await page.getByRole('searchbox', { name: 'Search lessons' }).fill('Grover');
    await checkLayout(page);
  }
  await checkAxe(page, `enlarged text ${width} ${colorScheme} ${route}`);
}));

// Pick a reading level the way a pointer user does: click its label (the radio itself is a hidden 1px input).
async function pickLevel(page, level) {
  const radio = page.locator(`input[name="depth"][value="${level}"]`);
  await page.locator('.dial label').filter({ has: radio }).click({ timeout: 10_000 });
  assert(await radio.isChecked(), `Depth dial ${level}`);
}

// Every lesson route at root 200% (text-enlargement proxy, not browser zoom), each depth level: no page overflow.
// Several pages per test keep the run to minutes. Wide tables and formulas scroll in their own box.
const lessonRoutes = readdirSync(resolve('dist/learn'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => `/learn/${d.name}/`);
// A push to main sweeps light only (#602); the weekly and local runs sweep both.
const sweepColors = event => event === 'push' ? ['light'] : ['light', 'dark'];
test('all-lessons sweep: light only on a push to main, both colors otherwise', () => {
  assert.deepEqual(sweepColors('push'), ['light']);
  assert.deepEqual(sweepColors('schedule'), ['light', 'dark']);
  assert.deepEqual(sweepColors(undefined), ['light', 'dark']); // a local run
});
for (const width of widths) for (const colorScheme of sweepColors(process.env.GITHUB_EVENT_NAME)) test(`enlarged text, all lessons ${width}px ${colorScheme}`, { timeout: 900_000 }, async () => {
  assert(lessonRoutes.length > 300, 'Lesson routes come from dist/learn');
  const failures = [], queue = [...lessonRoutes];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let route; (route = queue.shift());) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', colorScheme });
      await applyHeaders(page);
      page.on('console', message => { if (message.type() === 'error') failures.push(`${route}: ${message.text()}`); });
      try {
        const response = await page.goto(origin + route, { waitUntil: 'load' });
        assert(response?.ok(), `${route} returned ${response?.status()}`);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
        for (const level of levels) {
          await pickLevel(page, level);
          const size = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
          if (size[0] > size[1] + 1) failures.push(`${route} ${level}: ${size.join(' > ')}`);
        }
      } catch (error) { failures.push(`${route}: ${String(error.message).split('\n')[0]}`); } finally { await page.close(); }
    }
  }));
  assert.deepEqual(failures, [], `Lesson pages overflow at ${width}px with root 200%`);
});

// Pages that overflowed at root 200% before #549, with the level that showed it: layout and axe (scroll regions need a keyboard stop).
const enlargedLessons = [
  ['/learn/measurement/', 'student'], ['/learn/partial-measurement/', 'student'], ['/learn/contextuality/', 'student'], ['/learn/schmidt/', 'student'],
  ['/learn/multi-qubit/', 'student'], ['/learn/purification/', 'student'], ['/learn/superposition/', 'student'],
  ['/learn/steering/', 'engineer'], ['/learn/transversal-gates/', 'engineer'], ['/learn/amplitude-amplification/', 'engineer'],
];
for (const colorScheme of ['light', 'dark']) for (const [route, level] of enlargedLessons) test(`enlarged text axe 320px ${colorScheme} ${level} ${route}`, { timeout: 180_000 }, () => visit(320, route, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await pickLevel(page, level);
  // Keyboard stops on scrolling boxes are set by a ResizeObserver after layout: let it run first.
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  await checkLayout(page);
  await checkAxe(page, `enlarged text 320 ${colorScheme} ${level} ${route}`);
}, { colorScheme }));

// At default text the magic-square sheets fit their scroll boxes: no scrolling, no keyboard stop (#549).
for (const width of [320, 390, 1280]) test(`default text magic-square sheets do not scroll ${width}px`, { timeout: 180_000 }, () => visit(width, '/learn/contextuality/', async page => {
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const boxes = await page.locator('qce-magic-square .sheets .lesson-table-scroll').evaluateAll(list => list.map(el => ({ scroll: el.scrollWidth, client: el.clientWidth, table: el.querySelector('table').getBoundingClientRect().width, tab: el.hasAttribute('tabindex') })));
  assert.equal(boxes.length, 2, 'Two answer sheets');
  for (const box of boxes) {
    assert(box.scroll <= box.client && box.table <= box.client + 0.5 && !box.tab, `Sheet scrolls at default text: ${JSON.stringify(box)}`);
  }
  assert.equal(await page.locator('main .lesson-table-scroll[tabindex]').count(), 0, 'No table scroll stops at default text');
  await checkLayout(page);
}));

// At default text inline math in a table must not make a scroll box scroll (either axis), or the browser adds a Tab stop (#549).
// Only at 320px the weights table is wider than the screen, as on main: it scrolls sideways with its own labeled stop.
for (const width of [320, 390, 1280]) test(`default text transversal-gates scroll boxes ${width}px`, { timeout: 180_000 }, () => visit(width, '/learn/transversal-gates/', async page => {
  await pickLevel(page, 'engineer');
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const boxes = await page.evaluate(() => [...document.querySelectorAll('main *')].filter(el => {
    const cs = getComputedStyle(el);
    return el.getClientRects().length && /auto|scroll/.test(`${cs.overflowX} ${cs.overflowY}`);
  }).map(el => ({ cls: el.className, text: el.textContent.trim().slice(0, 30), v: el.scrollHeight - el.clientHeight, h: el.scrollWidth - el.clientWidth, stop: el.matches('.lesson-table-scroll[tabindex="0"][role="region"]') })));
  for (const box of boxes) {
    assert(box.v <= 0, `Box scrolls up and down: ${JSON.stringify(box)}`);
    assert(box.h <= 0 || (width === 320 && box.stop && box.text.includes('weights')), `Box scrolls sideways: ${JSON.stringify(box)}`);
  }
  assert.equal(boxes.filter(box => box.h > 0).length, width === 320 ? 1 : 0, 'Only the weights table scrolls, at 320px only');
  await checkLayout(page);
}));

// Short values (readouts, counts, tool labels, table headers) must not split mid-token at default text size.
// Cases are pages where a body-wide overflow-wrap: anywhere once split them.
const atomic = '.tool output, .tool .val, .tool label, .doto, .count, main th';
const atomicCases = [
  ['/learn/entanglement-entropy/', 1280], ['/learn/entanglement-entropy/', 390], ['/learn/entanglement-entropy/', 320],
  ['/learn/state-discrimination/', 320], ['/learn/mixed-states/', 320], ['/learn/entanglement/', 390],
  ['/learn/interference/', 320], ['/learn/mach-zehnder/', 320], ['/map/', 320], ['/map/', 390],
  ['/learn/no-cloning/', 320], ['/learn/postulates/', 320], ['/learn/ghz-paradox/', 320], ['/learn/partial-measurement/', 320],
  ['/learn/classical-shadows/', 320],
];
for (const [route, width] of atomicCases) test(`default text keeps short values whole ${width}px ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
  const els = page.locator(atomic);
  assert(await els.count() > 0, `No short values matched on ${route}`);
  const split = await els.evaluateAll(list => list.flatMap(el => {
    const out = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n; (n = walker.nextNode());) for (const m of n.data.matchAll(/\S+/g)) {
      const r = document.createRange();
      r.setStart(n, m.index);
      r.setEnd(n, m.index + m[0].length);
      if (new Set([...r.getClientRects()].filter(b => b.width > 0).map(b => Math.round(b.top))).size > 1) out.push(m[0]);
    }
    return out;
  }));
  assert.deepEqual(split, [], `Split short values on ${route}`);
  await checkLayout(page);
}));

// Map (#580): planned stops start hidden. Built stops are the lessons in dist/learn; the expected values below come from there
// and from docs/curriculum.md, not from the Map's own data attributes.
const builtIds = new Set(lessonRoutes.map(r => r.split('/')[2]));
const firstSteps = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
  .find(r => r.startsWith('| First steps |')).split('|')[2].split(',').map(x => x.trim());
const mapState = page => page.evaluate(built => {
  const tiles = [...document.querySelectorAll('.tile')];
  const visible = tiles.filter(t => t.offsetParent !== null).map(t => t.id);
  const countMismatch = [...document.querySelectorAll('.region')]
    .filter(r => Number(r.querySelector('.count').textContent) !== visible.filter(id => r.contains(document.getElementById(id))).length).map(r => r.dataset.region);
  return {
    all: tiles.length, openIds: tiles.filter(t => built.includes(t.id)).map(t => t.id), planned: tiles.filter(t => !built.includes(t.id)).map(t => t.id),
    visible, countMismatch, found: document.querySelector('#found').textContent, q: document.querySelector('#q').value,
    line: document.querySelector('#line-pick').value, pressed: document.querySelectorAll('.chips [aria-pressed="true"]').length,
    plannedOn: document.querySelector('#show-planned').checked, focus: document.activeElement?.id,
  };
}, [...builtIds]);

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`map view counts ${width}px ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const search = page.getByRole('searchbox', { name: 'Search lessons' });
  const math = page.locator('.chips [data-region="math"]');
  await math.press('Enter');
  assert.equal(await math.getAttribute('aria-pressed'), 'true');
  await page.locator('[name="view"][value="region"]').focus();
  await page.keyboard.press('ArrowRight');
  assert(await page.locator('[name="view"][value="line"]').isChecked());
  await search.fill('Grover');
  const entries = page.locator('.track:visible li:visible');
  const ids = await entries.evaluateAll(es => es.map(e => e.dataset.stop));
  assert(ids.length > 0);
  const unique = new Set(ids).size;
  const total = (await mapState(page)).openIds.length;
  assert.equal(await page.locator('#found').innerText(), `${unique} of ${total} open lessons (${ids.length} path entries)`);
  assert.equal(await page.locator('.empty').isVisible(), false);
  await search.fill('definitely-not-a-quantum-stop-63');
  assert.equal(await entries.count(), 0);
  assert.equal(await page.locator('.empty').isVisible(), true);
  assert.match(await page.locator('#found').innerText(), /^0 of /);
  await search.fill('');
  assert.equal(await page.locator('.empty').isVisible(), false);
  await page.locator('[name="view"][value="line"]').focus();
  await page.keyboard.press('ArrowLeft');
  assert(await page.locator('[name="view"][value="region"]').isChecked());
  assert.equal(await math.getAttribute('aria-pressed'), 'true');
  const visible = await page.locator('.tile:visible').count();
  assert(visible > 0 && visible < total);
  assert.equal(await page.locator('#found').innerText(), `${visible} of ${total} open lessons`);
  await checkLayout(page);
  await checkAxe(page, `map filtering ${width} ${colorScheme}`);
}));

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`map control contrast ${width}px ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const ratios = await page.evaluate(() => {
    const luminance = rgb => {
      const v = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
      return .2126*v[0] + .7152*v[1] + .0722*v[2];
    };
    const ratio = (a,b) => (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    const plate = luminance(getComputedStyle(document.querySelector('.finder')).backgroundColor);
    return [...document.querySelectorAll('#q, #line-pick, .view div, .chips button')].map(el => {
      const s = getComputedStyle(el);
      return { name: el.id || el.textContent.trim(), ratio: ratio(luminance(s.borderTopColor), plate) };
    });
  });
  assert(ratios.length > 3);
  for (const entry of ratios) assert(entry.ratio >= 3, JSON.stringify(entry));
  console.log(colorScheme, width, 'minimum boundary contrast', Math.min(...ratios.map(x => x.ratio)));
  const search = page.locator('#q');
  await search.focus();
  assert.equal(await search.evaluate(el => getComputedStyle(el).outlineStyle), 'solid');
  await checkLayout(page);
  await checkAxe(page, `map contrast ${width} ${colorScheme}`);
}));

// Map start block, clear filters, built stops first (#580).
for (const width of widths) test(`map new-here block and built stops first ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const block = page.locator('.start');
  assert.equal(await block.count(), 1);
  assert.match(await block.innerText(), /^New here\?/);
  assert.match(await block.innerText(), /First steps/);
  assert.equal(await block.locator('a.btn').getAttribute('href'), `/learn/${firstSteps[0]}/`);
  assert(await page.evaluate(() => document.querySelector('.start').compareDocumentPosition(document.querySelector('.finder')) & Node.DOCUMENT_POSITION_FOLLOWING), 'New here comes before the Finder');
  assert.equal(await page.evaluate(() => document.querySelector('.page-head').compareDocumentPosition(document.querySelector('.start')) & Node.DOCUMENT_POSITION_FOLLOWING), 4, 'and after the page head');
  const s = await mapState(page);
  assert(s.openIds.length > 100, 'The curriculum has built stops');
  assert.equal(s.plannedOn, false);
  assert.deepEqual([...s.visible].sort(), [...s.openIds].sort(), 'Only built stops show by default');
  assert.equal(s.found, `${s.openIds.length} of ${s.openIds.length} open lessons`);
  assert.deepEqual(s.countMismatch, []);
  assert.equal(await page.locator('#clear-filters').isVisible(), false, 'No filter, no Clear filters');
  assert.equal(await page.locator('#show-planned').isVisible(), true);
  assert.equal(await page.getByLabel('Show planned lessons').count(), 1);
  await checkLayout(page);
  await checkAxe(page, `map default ${width}`);
}));

// Map heading (#593): the answer line and meta description say how many stops are built, and that number is what the default list shows.
for (const width of widths) test(`map heading says how many stops are built ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const s = await mapState(page);
  assert.equal(s.visible.length, builtIds.size, 'The default Map shows exactly the built lessons');
  const regions = await page.locator('.region').count();
  const answer = await page.locator('.page-head .answer').innerText();
  assert.match(answer, new RegExp(`^${s.all} lessons \\(${s.visible.length} built\\) in ${regions} topics, joined by \\d+ paths\\.`));
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  assert(description.includes(`${s.all} lessons (${s.visible.length} built) in ${regions} topics`), description);
  await checkLayout(page);
}));

// #609: a topic chip label never leaves its chip, at normal and 200% text.
for (const width of [320, 390]) for (const size of ['100%', '200%']) test(`map chip labels stay inside their chips ${width}px text ${size}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
  const chips = page.locator('.chips button');
  assert(await chips.count() > 0, 'No topic chips');
  const out = await chips.evaluateAll(list => list.flatMap(el => {
    const box = el.getBoundingClientRect(), range = document.createRange();
    range.selectNodeContents(el);
    return [...range.getClientRects()].some(r => r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1) ? [el.textContent.trim()] : [];
  }));
  assert.deepEqual(out, [], 'Labels past their chip border');
  await checkLayout(page);
}));

// #350: a chip focused by keyboard is wholly in the sideways row (WCAG 2.4.7). A mouse click moves neither row nor page.
for (const width of [320, 390]) for (const size of ['100%', '200%']) test(`map focused chips are wholly in view ${width}px text ${size}`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
  const names = await page.locator('.chips button').allTextContents();
  assert(names.length > 0, 'No topic chips');
  await page.locator('[name="view"][value="region"]').focus();
  const cut = [];
  for (const [key, order] of [['Tab', names], ['Shift+Tab', names.slice(0, -1).reverse()]]) for (const name of order) {
    await page.keyboard.press(key);
    const f = await page.evaluate(() => {
      const el = document.activeElement, box = el.getBoundingClientRect(), row = document.querySelector('.chips').getBoundingClientRect();
      return { name: el.textContent, inside: box.left >= row.left - 1 && box.right <= row.right + 1 };
    });
    assert.equal(f.name, name, `${key} order`);
    if (!f.inside) cut.push(`${key} ${name}`);
  }
  assert.deepEqual(cut, [], 'Focused chips cut by the row');
  const at = () => page.evaluate(() => [document.querySelector('.chips').scrollLeft, scrollY]);
  await page.evaluate(() => { document.activeElement.blur(); const row = document.querySelector('.chips'); row.scrollIntoView({ block: 'center' }); row.scrollLeft = 40; });
  const box = await page.locator('.chips button').first().boundingBox();
  const before = await at();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  assert.equal(await page.locator('.chips button').first().getAttribute('aria-pressed'), 'true', 'The click landed');
  assert.deepEqual(await at(), before, 'A click moves neither the row nor the page');
}));

for (const width of widths) test(`map clear filters, region counts and planned switch ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const search = page.getByRole('searchbox', { name: 'Search lessons' });
  const clear = page.locator('#clear-filters'), planned = page.locator('#show-planned'), foundations = page.locator('.chips [data-region="foundations"]');
  const base = await mapState(page);
  // Search "qiskit" plus region Foundations: zero results, and both Clear filters buttons offer the way out.
  await foundations.click();
  await search.fill('qiskit');
  let s = await mapState(page);
  assert.deepEqual(s.visible, []);
  assert(await page.locator('.empty').isVisible() && await clear.isVisible());
  const emptyClear = page.locator('.empty button', { hasText: 'Clear filters' });
  assert(await emptyClear.isVisible());
  assert.match(await page.locator('#found').innerText(), /^0 of /);
  await checkAxe(page, `map empty ${width}`);
  await emptyClear.click();
  s = await mapState(page);
  assert.deepEqual([...s.visible].sort(), [...base.openIds].sort(), 'Clear filters shows all built stops');
  assert.equal(`${s.q}|${s.line}|${s.pressed}|${s.plannedOn}`, '|-1|0|false', 'search, line, region cleared; planned switch kept');
  assert.notEqual(s.focus, 'q', 'A pointer click leaves focus alone, so a phone keeps its keyboard closed');
  assert.equal(await clear.isVisible(), false);
  assert.equal(await page.locator('.empty').isVisible(), false);
  // A region filter: every region count equals its visible cards (built only), and the numbers add up.
  await foundations.click();
  s = await mapState(page);
  assert(s.visible.length > 0 && s.visible.length < base.openIds.length);
  assert.deepEqual(s.countMismatch, []);
  const foundationsOpen = await page.locator('.region[data-region="foundations"] .tile').evaluateAll((els, built) => els.filter(e => built.includes(e.id)).length, [...builtIds]);
  assert.equal(await page.locator('#reg-foundations .count').innerText(), String(foundationsOpen));
  assert.equal(s.found, `${s.visible.length} of ${base.openIds.length} open lessons`);
  assert(await clear.isVisible());
  // The planned switch (keyboard): planned stops join in, counts follow, the text drops "open".
  await planned.focus();
  await page.keyboard.press('Space');
  s = await mapState(page);
  assert.equal(s.plannedOn, true);
  assert.deepEqual(s.countMismatch, []);
  assert.equal(s.found, `${s.visible.length} of ${base.all} lessons`);
  assert(Number(await page.locator('#reg-foundations .count').innerText()) >= foundationsOpen);
  // A search that only a planned stop answers: no result while planned are hidden, a result once shown.
  await page.locator('.chips [data-region="foundations"]').press('Enter'); // unpress the region
  // Once every stop is built, one is marked planned in the page, so the switch is still checked.
  const target = base.planned[0] ?? await page.locator('.tile').first().evaluate(el => (el.dataset.open = 'false', el.id));
  const name = await page.locator(`#${target} h4`).innerText();
  await search.fill(name);
  assert(await page.locator(`#${target}`).isVisible());
  await planned.press('Space');
  s = await mapState(page);
  assert.equal(s.plannedOn, false);
  assert(!s.visible.includes(target) && s.visible.every(id => base.openIds.includes(id)));
  assert.deepEqual(s.countMismatch, []);
  // Clear filters by keyboard leaves the planned switch as set.
  await planned.press('Space');
  await clear.press('Enter');
  s = await mapState(page);
  assert.equal(`${s.q}|${s.pressed}|${s.plannedOn}|${s.focus}`, '|0|true|q');
  assert.equal(s.visible.length, base.all);
  assert.equal(s.found, `${base.all} of ${base.all} lessons`);
  assert.deepEqual(s.countMismatch, []);
  await checkLayout(page);
  await checkAxe(page, `map planned on ${width}`);
}));

for (const width of widths) test(`map link to a planned stop shows and focuses its tile ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  let { planned, openIds } = await mapState(page);
  if (planned.length < 2) { // Fewer than two planned stops left: serve the Map with built tiles marked planned.
    const fake = [...planned, ...openIds.slice(-2)].slice(0, 2);
    await page.route(url => url.pathname === '/map/', async route => {
      const response = await route.fetch();
      const body = fake.reduce((html, id) => html.replace(new RegExp(`(id="${id}"[^>]*data-open=")true`), '$1false'), await response.text());
      await route.fulfill({ response, body });
    });
    await page.reload();
    [planned, openIds] = [fake, openIds.filter(id => !fake.includes(id))];
  }
  const [id, id2] = planned;
  assert.equal(await page.locator(`#${id}`).isVisible(), false);
  const focused = async want => {
    await page.waitForFunction(w => document.activeElement?.id === w, want);
    const s = await mapState(page);
    assert.equal(s.plannedOn, true, 'switch turned on');
    assert(s.visible.includes(want), 'tile shows');
    assert.deepEqual(s.countMismatch, []);
    const top = await page.locator(`#${want}`).evaluate(el => el.getBoundingClientRect().top);
    assert(top >= -1 && top < 900, `tile is in view, top ${top}`);
  };
  await page.evaluate(h => { location.hash = h; }, id); // hashchange on the open page
  await focused(id);
  // From the By line view the same link switches to By region, and a filter that hides the tile is cleared.
  await page.locator('#q').fill('zzz-nothing');
  await page.locator('[name="view"][value="region"]').focus();
  await page.keyboard.press('ArrowRight');
  assert(await page.locator('[name="view"][value="line"]').isChecked());
  await page.evaluate(h => { location.hash = h; }, id2);
  await focused(id2);
  assert(await page.locator('[name="view"][value="region"]').isChecked());
  assert.equal((await mapState(page)).q, '');
  // A fresh load with the hash does the same, and a built stop's hash leaves the switch off.
  await page.goto(`${origin}/map/?fresh#${id}`);
  await focused(id);
  await page.goto(`${origin}/map/?built#${openIds[0]}`);
  await page.waitForFunction(w => document.activeElement?.id === w, openIds[0]);
  assert.equal((await mapState(page)).plannedOn, false);
  await checkLayout(page);
  await page.evaluate(axe.source);
  await checkAxe(page, `map tile focus ${width}`);
}));

for (const width of widths) test(`map Learn more links say they leave the site ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const links = await page.locator('.refs a').evaluateAll(as => as.map(a => ({ href: a.href, text: a.textContent, target: a.getAttribute('target'), mark: a.querySelector('[aria-hidden="true"]')?.textContent ?? '', hidden: a.querySelector('.visually-hidden')?.textContent ?? '' })));
  assert(links.length > 100, 'Built tiles carry Learn more links');
  for (const l of links) {
    const host = new URL(l.href).hostname.replace(/^www\./, '');
    assert(l.text.includes(host), `${l.href}: link text names ${host}`);
    assert.equal(l.hidden.trim(), '(opens another site)');
    assert.equal(l.mark.trim(), '↗');
    assert.equal(l.target, null, 'same tab');
  }
  const tile = page.locator('.tile:visible', { has: page.locator('.refs') }).first();
  await tile.locator('summary').focus();
  await page.keyboard.press('Enter');
  const first = tile.locator('.refs a').first();
  assert(await first.isVisible());
  const host = new URL(await first.evaluate(a => a.href)).hostname.replace(/^www\./, '');
  assert.match(await first.innerText(), new RegExp(host.replaceAll('.', '\\.')));
  assert.match((await tile.getByRole('link', { name: /opens another site/ }).first().textContent()), new RegExp(host.replaceAll('.', '\\.')));
  await checkLayout(page);
  await checkAxeFromTop(page, `map learn more ${width}`);
}));

// #626: a tile's dot cloud is one path, not an element a dot. Given the Map, when it shows, then each cloud is decoration,
// 44px square, and paints its dots in its topic's colour.
for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`map dot clouds are painted, one path each ${width}px ${colorScheme} (#626)`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const shapes = await page.locator('.tile .cloud').evaluateAll(list => list.map(svg => [svg.getAttribute('aria-hidden'), svg.childElementCount, svg.firstElementChild.tagName]));
  assert.equal(shapes.length, await page.locator('.tile').count(), 'Every tile has a cloud');
  for (const shape of shapes) assert.deepEqual(shape, ['true', 1, 'path']);
  const first = await page.locator('.region').evaluateAll(list => list.map(r => r.querySelector('.tile:not(.off)')?.id).filter(Boolean));
  assert(first.length > 1, 'Several topics are shown');
  for (const id of first) {
    const cloud = page.locator(`[id="${id}"] .cloud`);
    const shot = (await cloud.screenshot()).toString('base64');
    const seen = await cloud.evaluate(async (svg, shot) => {
      const img = new Image();
      img.src = `data:image/png;base64,${shot}`;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.width; canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const data = ctx.getImageData(0, 0, img.width, img.height).data;
      const probe = document.createElement('canvas').getContext('2d');
      probe.fillStyle = getComputedStyle(svg).getPropertyValue('--c').trim();
      probe.fillRect(0, 0, 1, 1);
      const want = probe.getImageData(0, 0, 1, 1).data;
      let pixels = 0;
      for (let i = 0; i < data.length; i += 4) if ([0, 1, 2].every(k => Math.abs(data[i + k] - want[k]) <= 8)) pixels++;
      const box = svg.getBoundingClientRect();
      return { pixels, box: [box.width, box.height] };
    }, shot);
    assert.deepEqual(seen.box, [44, 44], id);
    // The smallest cloud has 7 dots of about 3.7px each.
    assert(seen.pixels >= 20, `${id}: ${seen.pixels} pixels in the topic colour`);
  }
}));

for (const width of widths) test(`map region chips ${width < 640 ? 'scroll in one row' : 'wrap'} ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const chips = () => page.evaluate(() => {
    const box = document.querySelector('.chips'), b = [...box.querySelectorAll('button')];
    return { rows: new Set(b.map(x => Math.round(x.getBoundingClientRect().top))).size, scrolls: box.scrollWidth > box.clientWidth + 1, overflowX: getComputedStyle(box).overflowX, minHeight: Math.min(...b.map(x => x.getBoundingClientRect().height)) };
  });
  const c = await chips();
  assert(c.minHeight >= 24, `Chip target height ${c.minHeight}`);
  if (width < 640) assert.deepEqual([c.rows, c.scrolls, c.overflowX], [1, true, 'auto']);
  else assert.deepEqual([c.rows > 1, c.scrolls], [true, false]);
  const last = page.locator('.chips button').last();
  await last.focus();
  const inside = await page.evaluate(() => {
    const box = document.querySelector('.chips').getBoundingClientRect(), r = document.activeElement.getBoundingClientRect();
    return r.left >= box.left - 1 && r.right <= box.right + 1;
  });
  assert(inside, 'A focused chip scrolls into view inside its row');
  await checkLayout(page);
  await checkAxe(page, `map chips ${width}`);
}));

for (const width of widths) test(`map new-here link shows the First steps line ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const expected = firstSteps.filter(id => builtIds.has(id));
  const check = async () => {
    const s = await mapState(page);
    assert(await page.locator('[name="view"][value="line"]').isChecked());
    assert.equal(await page.locator('#line-pick option:checked').innerText(), 'First steps');
    assert.deepEqual(await page.locator('.track:visible li:visible').evaluateAll(es => es.map(e => e.dataset.stop)), expected);
    assert.equal(await page.locator('.track:visible').count(), 1);
    assert.equal(await page.locator('.track:visible .count').innerText(), `${expected.length} lessons`);
    assert.equal(s.found, `${expected.length} of ${s.openIds.length} open lessons (${expected.length} path entries)`);
    assert(await page.locator('#clear-filters').isVisible());
  };
  await page.locator('.start a[data-show-line]').click();
  await check();
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'H3', 'focus moves to the line');
  await page.locator('#clear-filters').click();
  assert.equal(await page.locator('#line-pick').inputValue(), '-1');
  assert(await page.locator('.track:visible').count() > 1, 'Clear filters shows the other lines again');
  await page.goto(`${origin}/map/?line=First+steps`); // the same link on a fresh load
  await check();
  await checkLayout(page);
}));

// Without JavaScript nothing is filtered, so planned stops show too, region counts are the full numbers, and the controls that need script stay hidden.
test('map without JavaScript shows every stop and no dead controls (#580)', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/map/`, { waitUntil: 'load' });
    const total = await page.locator('.tile').count();
    assert(total > 500);
    assert.equal(await page.locator('.tile:visible').count(), total);
    assert.equal(await page.locator('#show-planned').isVisible(), false);
    assert.equal(await page.locator('#clear-filters').isVisible(), false);
    assert.equal(await page.locator('.empty').isVisible(), false);
    assert.equal(await page.locator('#reg-math .count').innerText(), String(await page.locator('.region[data-region="math"] .tile').count()));
    assert.equal(await page.locator('#found').innerText(), `${total} lessons`);
    assert.equal(await page.locator('.start a.btn').getAttribute('href'), `/learn/${firstSteps[0]}/`);
  } finally { await page.close(); }
});

// One clear start (#577). Bits and coins opens First steps with Qubit next and never says its path ends.
for (const width of widths) test(`${width}px /learn/probabilistic-bits/ is the start of First steps`, { timeout: 180_000 }, () => visit(width, '/learn/probabilistic-bits/', async page => {
  const bar = page.locator('.lines-here').filter({ hasText: 'First steps line' });
  assert.equal(await bar.count(), 1);
  assert.equal(await bar.locator('b').innerText(), 'Bits and coins');
  assert.equal(await bar.locator('a').count(), 1, 'Only a next link, no previous');
  assert.match(await bar.locator('a').innerText(), /^Qubit/);
  assert.equal(await bar.locator('a').getAttribute('href'), '/learn/qubit/');
  const text = await page.locator('main').innerText();
  assert.doesNotMatch(text, /The end of this path/);
  assert.doesNotMatch(text, /Start here/);
  await checkLayout(page);
  await checkAxe(page, `${width}px probabilistic-bits start`);
}));

// Same issue, every built page: no "Start here" (only a link to Bits and coins may say it), "No prerequisites." for a stop with no Needs,
// and no "The end of this path" on a stop that has a next stop on a line. The lines are read here from docs/curriculum.md, not from the site code.
test('built pages: Start here only points at Bits and coins, and no path ends before its next stop', () => {
  const files = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(resolve(dir, e.name)) : e.name.endsWith('.html') ? [resolve(dir, e.name)] : []);
  const lineRows = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
    .filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => r.split('|').map(c => c.trim()).filter(Boolean)[1].split(',').map(x => x.trim()));
  const hasNext = new Set(lineRows.flatMap(seq => seq.slice(0, -1)));
  assert(hasNext.has('probabilistic-bits') && hasNext.size > 100, 'The lines were read');
  const pages = files(resolve('dist')).map(file => ({ file, html: readFileSync(file, 'utf8') }));
  assert(pages.length > 300);
  const startHere = pages.filter(p => /Start here/.test(p.html.replace(/<a [^>]*href="\/learn\/probabilistic-bits\/"[^>]*>[\s\S]*?<\/a>/g, '')));
  assert.deepEqual(startHere.map(p => p.file), [], 'Start here outside a link to Bits and coins');
  const endsEarly = [...hasNext].filter(id => existsSync(resolve('dist/learn', id, 'index.html')) && /The end of this path/.test(readFileSync(resolve('dist/learn', id, 'index.html'), 'utf8')));
  assert.deepEqual(endsEarly, [], 'End of path shown before the next stop on a line');
  assert(/No prerequisites\./.test(readFileSync(resolve('dist/map/index.html'), 'utf8')), 'Map tile says No prerequisites.');
  assert(/No prerequisites\./.test(readFileSync(resolve('dist/learn/qubit/index.html'), 'utf8')), 'Qubit page says No prerequisites.');
});

// Next step (#578). The block after the lesson text: one big Next button on the first line that goes on, smaller links for the other lines,
// a note for each line the stop ends. Expectations below are counted by hand from the Lines table in docs/curriculum.md, not taken from the site code.
const nextCases = {
  qubit: { button: 'Next on First steps: Superposition →', href: '/learn/superposition/', label: 'Step 2 of 11 done.', also: [], finished: null },
  'no-cloning': { button: 'Next on Secret keys: BB84 →', href: '/learn/bb84/', label: 'You are on step 2 of 11 on Secret keys.', also: [], finished: 'You finished the Spooky action path.' },
  oracles: { button: 'Next on Classical inside quantum: Quantum arithmetic →', href: '/learn/quantum-arithmetic/', label: 'You are on step 7 of 8 on Classical inside quantum.',
    also: ['Also on Oracle problems (step 1 of 7): next Phase kickback', 'Also on Search (step 1 of 10): next Phase kickback'], finished: null },
  universal: { button: null, also: [], finished: 'You finished the Circuit builder path.' },
  'stochastic-matrices': { button: null, none: true },
};
for (const width of widths) for (const [id, want] of Object.entries(nextCases)) test(`${width}px /learn/${id}/ end of the lesson: Next step`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const block = page.locator('main section.next-step');
  if (want.none) {
    assert.equal(await block.count(), 0, 'A stop on no line has no Next block');
    assert.doesNotMatch(await page.locator('main').innerText(), /You finished|Next on /);
  } else {
    assert.equal(await block.count(), 1);
    const text = await block.innerText();
    const buttons = block.locator('.btn');
    assert.equal(await buttons.count(), want.button ? 1 : 0, 'Exactly one big Next button, or none when every line ends here');
    if (want.button) {
      assert.equal((await buttons.innerText()).replace(/\s+/g, ' ').trim(), want.button);
      assert.equal(await buttons.getAttribute('href'), want.href);
      assert(text.includes(want.label), `${text} shows "${want.label}"`);
    }
    const whole = (await block.textContent()).replace(/\s+/g, ' '); // textContent: a folded list is still there
    for (const line of want.also) assert(whole.includes(line), `${whole} has "${line}"`);
    assert.equal(await block.locator('ul.also li').count(), want.also?.length ?? 0);
    if (want.finished) {
      assert(text.replace(/\s+/g, ' ').includes(want.finished), `${text} says "${want.finished}"`);
      assert.equal(await block.getByRole('link', { name: 'See all paths in All lessons' }).getAttribute('href'), '/map/');
    } else assert.doesNotMatch(text, /You finished/);
    // The block sits right after the lesson text and before "Where this lesson sits".
    assert(await page.evaluate(() => {
      const next = document.querySelector('main section.next-step'), body = document.querySelector('main .body'), near = document.querySelector('main .near');
      return !!(body.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING) && !!(next.compareDocumentPosition(near) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), 'Order: lesson text, Next step, Where this lesson sits');
  }
  await checkLayout(page);
  await checkAxe(page, `${width}px ${id} next step`);
  if (want.button) {
    // Keyboard: Tab onto the button shows a focus ring, Enter follows it (a planned stop goes to its Map tile).
    const button = page.locator('main section.next-step .btn');
    await button.focus();
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Tab');
    assert(await button.evaluate(el => el === document.activeElement), 'Tab reaches the Next button');
    assert.deepEqual(await button.evaluate(el => { const s = getComputedStyle(el); return [s.outlineStyle, parseFloat(s.outlineWidth)]; }), ['solid', 3], 'Focus ring is visible');
    const box = await button.boundingBox();
    assert(box.height >= 44 && box.width >= 44, `Target is big enough: ${box.width}x${box.height}`);
    await page.keyboard.press('Enter');
    await page.waitForURL(url => new URL(url).pathname + new URL(url).hash === want.href, { timeout: 5000 });
  }
}));

// Same issue, every built lesson, read from the built HTML: the lines come from docs/curriculum.md, not from the site code.
test('built pages: every lesson on a line ends with the right Next block, and a stop on no line has none', () => {
  const rows = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
    .filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => { const [name, seq] = r.split('|').map(c => c.trim()).filter(Boolean); return { name, ids: seq.split(',').map(x => x.trim()) }; });
  assert(rows.length > 50);
  const built = readdirSync(resolve('dist/learn'), { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(resolve('dist/learn', d.name, 'index.html'))).map(d => d.name);
  assert(built.length > 300);
  const wrong = [];
  for (const id of built) {
    const html = readFileSync(resolve('dist/learn', id, 'index.html'), 'utf8');
    const on = rows.filter(r => r.ids.includes(id)), goesOn = on.filter(r => r.ids.at(-1) !== id);
    const count = re => (html.match(re) ?? []).length;
    const got = { block: count(/<section class="next-step\b/g), buttons: count(/class="btn next-btn\b/g), also: count(/Also on /g), finished: count(/You finished the /g) };
    const want = { block: on.length ? 1 : 0, buttons: goesOn.length ? 1 : 0, also: Math.max(goesOn.length - 1, 0), finished: goesOn.length < on.length ? 1 : 0 };
    if (JSON.stringify(got) !== JSON.stringify(want)) wrong.push(`${id}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);
    if (goesOn.length) {
      const k = goesOn[0].ids.indexOf(id);
      // #590: a stop on First steps says "Step N of 11 done." for that line (also at its end, Entanglement) instead of "You are on step".
      const fs = on.find(r => r.name === 'First steps');
      const say = fs ? `Step ${fs.ids.indexOf(id) + 1} of ${fs.ids.length} done.` : `You are on step ${k + 1} of ${goesOn[0].ids.length} on ${goesOn[0].name}.`;
      if (fs && html.includes('You are on step')) wrong.push(`${id}: a First steps page keeps the "You are on step" line`);
      if (!html.includes(say)) wrong.push(`${id}: step count text missing`);
      if (!html.includes(`Next on ${goesOn[0].name}: `)) wrong.push(`${id}: Next on ${goesOn[0].name} missing`);
      const next = goesOn[0].ids[k + 1], to = built.includes(next) ? `/learn/${next}/` : `/map/#${next}`;
      if (!html.includes(`class="btn next-btn" href="${to}"`)) wrong.push(`${id}: Next button should go to ${to}`);
      if (!built.includes(next) !== html.includes(' (Planned) ')) wrong.push(`${id}: Planned label does not match whether ${next} is built`);
    }
  }
  assert.deepEqual(wrong, []);
});

// Beginner start (#590). The First steps line is the beginner path. Expectations are written out by hand from the issue and the First steps row
// of docs/curriculum.md (names in the Name column), not taken from the site code.
const beginnerPath = ['probabilistic-bits', 'qubit', 'superposition', 'measurement', 'quantum-random', 'bloch', 'phase', 'interference', 'bases', 'multi-qubit', 'entanglement'];
test('the First steps row of docs/curriculum.md is the 11 steps this suite expects (#590)', () => assert.deepEqual(firstSteps, beginnerPath));
const stepNames = ['Bits and coins', 'Qubit', 'Superposition', 'Measurement', 'Quantum coin flips', 'Bloch sphere', 'Phase', 'Interference', 'Measuring in other bases', 'Many qubits', 'Entanglement'];
const tidy = text => text.replace(/\s+/g, ' ').trim();

test('home at 390px: the first screen has the beginner promise and the button, and no counts (#590)', { timeout: 180_000 }, () => visit(390, '/', async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  const text = tidy(await page.locator('.hero .hero-in').innerText());
  assert(text.toLowerCase().includes('free. no account. no math to start.'), text); // the label style shows it in capitals
  assert.doesNotMatch(text, /\d|planned|regions?|lines?|stops?|built/i, 'No counts in the hero');
  const button = page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true });
  assert.equal(await button.getAttribute('href'), '/learn/probabilistic-bits/');
  const box = await button.boundingBox();
  assert(box.y + box.height <= 844, `The button is on the first screen: bottom ${box.y + box.height}`);
  assert(box.height >= 44, `Target is big enough: ${box.height}`);
  await checkLayout(page);
}));

// The button saves Kid only when nothing is stored. Key and values are the level switch's own (qce-depth: kid, student, engineer).
for (const [saved, want] of [[null, 'kid'], ['engineer', 'engineer'], ['student', 'student'], ['kid', 'kid']]) for (const keyboard of [false, true]) {
  test(`home button with ${saved ? `saved ${saved}` : 'no saved level'} opens Bits and coins at ${want}, by ${keyboard ? 'keyboard' : 'click'} (#590)`, { timeout: 180_000 }, () => visit(390, '/', async page => {
    if (saved) await page.evaluate(v => localStorage.setItem('qce-depth', v), saved);
    const button = page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true });
    if (keyboard) { await button.focus(); await page.keyboard.press('Enter'); } else await button.click();
    await page.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
    assert(await page.locator(`input[name="depth"][value="${want}"]`).isChecked(), `Level switch shows ${want}`);
    for (const level of levels) assert.equal(await page.locator(`.body [data-depth="${level}"]`).first().isVisible(), level === want, `Only ${want} text shows`);
    assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), want);
  }));
}

// The header "Start learning" link is the same start, so it saves Kid too (review of #590), on every page, by click, keyboard and middle click (a new tab).
for (const [saved, want] of [[null, 'kid'], ['engineer', 'engineer']]) for (const route of ['/', '/learn/qubit/']) for (const how of ['click', 'keyboard', 'middle']) {
  test(`header Start learning on ${route} with ${saved ? `saved ${saved}` : 'no saved level'} gives ${want}, by ${how} (#590)`, { timeout: 180_000 }, () => visit(390, route, async page => {
    if (saved) await page.evaluate(v => localStorage.setItem('qce-depth', v), saved);
    const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Start learning', exact: true });
    if (how === 'middle') {
      await link.click({ button: 'middle' });
      assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), want, 'Saved before the new tab opens');
      for (const other of page.context().pages()) if (other !== page) await other.close();
      return;
    }
    if (how === 'keyboard') { await link.focus(); await page.keyboard.press('Enter'); } else await link.click();
    await page.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
    assert(await page.locator(`input[name="depth"][value="${want}"]`).isChecked(), `Level switch shows ${want}`);
    assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), want);
  }));
}

test('home button saves Kid on a middle click too (#590)', { timeout: 180_000 }, () => visit(390, '/', async page => {
  await page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true }).click({ button: 'middle' });
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'kid');
  for (const other of page.context().pages()) if (other !== page) await other.close();
}));

test('home button without JavaScript still opens step 1, and storage that throws does not break it (#590)', { timeout: 180_000 }, async () => {
  const plain = await browser.newPage({ javaScriptEnabled: false });
  try {
    await plain.goto(origin + '/', { waitUntil: 'load' });
    await plain.locator('.hero').getByRole('link', { name: 'Start learning', exact: true }).click();
    await plain.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
    assert.match(await plain.locator('h1').innerText(), /Bits and coins/i);
  } finally { await plain.close(); }
  await visit(390, '/', async page => {
    await page.evaluate(() => { Storage.prototype.getItem = () => { throw new Error('blocked'); }; Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
    await page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true }).click();
    await page.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
  });
});

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} /learn/superposition/ top line and end of lesson on the beginner path (#590)`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  const top = page.locator('main p.first-steps');
  assert.equal(await top.count(), 1);
  assert.equal(await top.locator('span').innerText(), 'First steps · Step 3 of 11');
  const back = top.getByRole('link', { name: 'Back to step 1' });
  assert.equal(await back.getAttribute('href'), '/learn/probabilistic-bits/');
  assert((await back.boundingBox()).height >= 24, 'Link target is at least 24px');
  assert.equal(await top.locator('h1, h2, h3, [role="heading"]').count(), 0, 'The top line is not a heading');
  assert(await page.evaluate(() => !!(document.querySelector('main p.first-steps').compareDocumentPosition(document.querySelector('main h1')) & Node.DOCUMENT_POSITION_FOLLOWING)), 'The top line comes before the title');
  const block = page.locator('main section.next-step');
  assert((await block.innerText()).includes('Step 3 of 11 done.'));
  assert.equal(await block.locator('.btn').count(), 1, 'Exactly one Next button');
  assert.equal(tidy(await block.locator('.btn').innerText()), 'Next on First steps: Measurement →');
  assert.equal(await block.locator('details').count(), 0, 'Nothing to fold on this page');
  assert.doesNotMatch(await block.innerText(), /You are on step/);
  assert(await page.evaluate(() => {
    const done = [...document.querySelectorAll('main section.next-step p')].find(p => /done\./.test(p.textContent));
    return !!(done.compareDocumentPosition(document.querySelector('main .next-btn')) & Node.DOCUMENT_POSITION_FOLLOWING);
  }), 'Step done comes before the Next button');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} superposition beginner path`);
}, { colorScheme }));

// Every step of the path, at 390px: the right top line, the right end, and the other lines folded.
for (const [i, id] of beginnerPath.entries()) test(`/learn/${id}/ is step ${i + 1} of 11 at the top and at the end (#590)`, { timeout: 180_000 }, () => visit(390, `/learn/${id}/`, async page => {
  const top = page.locator('main p.first-steps');
  assert.equal(await top.locator('span').innerText(), `First steps · Step ${i + 1} of 11`);
  assert.equal(await top.getByRole('link', { name: 'Back to step 1' }).count(), i ? 1 : 0, 'Back link on every step but the first');
  const block = page.locator('main section.next-step');
  const text = tidy(await block.textContent());
  assert(text.includes(`Step ${i + 1} of 11 done.`), text);
  const button = tidy(await block.locator('.btn').innerText());
  assert.equal(await block.locator('.btn').count(), 1, 'Exactly one Next button');
  if (id === 'entanglement') {
    assert(text.includes('The beginner path is done.'));
    assert.equal(await block.getByRole('link', { name: 'See all paths in All lessons' }).getAttribute('href'), '/map/');
    assert.equal(button, 'Next on Spooky action: EPR paradox →');
    assert(text.includes('Also on Quantum communication'));
  } else {
    assert(!text.includes('beginner path is done'));
    assert.equal(button, `Next on First steps: ${stepNames[i + 1]} →`);
  }
  const fold = block.locator('details');
  const folded = ['quantum-random', 'entanglement'].includes(id);
  assert.equal(await fold.count(), folded ? 1 : 0);
  if (folded) {
    assert.equal(await fold.evaluate(el => el.open), false, 'Folded at first');
    assert(await fold.locator('summary').isVisible());
    assert(!(await fold.locator('summary').textContent()).includes('Also on'), 'The summary is not an "Also on" line');
    assert.equal(await fold.locator('li').first().isVisible(), false, 'The other lines are hidden');
    assert((await fold.locator('summary').boundingBox()).height >= 24, 'Summary target is at least 24px');
    await fold.locator('summary').click();
    assert(await fold.locator('li').first().isVisible(), 'Opening shows them');
    assert((await fold.locator('li').first().innerText()).startsWith('Also on '), 'Opened list keeps the Also on lines');
  }
  await checkLayout(page);
  await checkAxe(page, `390px ${id} beginner step`);
}));

test('a stop not on First steps has no top line, no step done and its other lines in the open (#590)', { timeout: 180_000 }, async () => {
  await visit(390, '/learn/grover/', async page => {
    assert.equal(await page.locator('main .first-steps').count(), 0);
    assert.doesNotMatch(await page.locator('main section.next-step').innerText(), /Step \d+ of \d+ done/);
  });
  await visit(390, '/learn/oracles/', async page => {
    assert.equal(await page.locator('main .first-steps').count(), 0);
    assert.equal(await page.locator('main section.next-step details').count(), 0, 'No fold off the beginner path');
    assert(await page.locator('main section.next-step ul.also li').first().isVisible(), 'Other lines show');
    assert((await page.locator('main section.next-step .pos').innerText()).startsWith('You are on step 7 of 8 on Classical inside quantum.'));
  });
});

// Level switch first (#579). Lesson order: head, level switch, lesson text, Myth box, Next step, Where this lesson sits.
// Checked on a plain lesson, the first stop and one with a lab: document order, keyboard Tab order, and the level choice kept on the next lesson.
for (const width of widths) for (const id of ['qubit', 'probabilistic-bits', 'hadamard']) test(`${width}px /learn/${id}/ level switch comes before the Myth box`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const order = ['.level', 'fieldset.dial', '#what', '.body', '.myth', 'section.next-step', '.near'];
  for (const sel of order) assert.equal(await page.locator(`main ${sel}`).count(), 1, `${sel} is on the page once`);
  const wrong = await page.evaluate(order => order.slice(1).map((sel, i) => [order[i], sel])
    .filter(([a, b]) => !(document.querySelector(`main ${a}`).compareDocumentPosition(document.querySelector(`main ${b}`)) & Node.DOCUMENT_POSITION_FOLLOWING)).map(p => p.join(' before ')), order);
  assert.deepEqual(wrong, [], 'Order: head, level switch, lesson text, Myth, Next step, Where this lesson sits');
  // The level switch is the first control after the title block, and the Myth box is on screen below the lesson text.
  const y = sel => page.locator(`main ${sel}`).first().evaluate(el => el.getBoundingClientRect().top + scrollY);
  assert(await y('fieldset.dial') < await y('.body'), 'Level switch is above the lesson text');
  assert(await y('.body') < await y('.myth'), 'Myth box is below the lesson text');
  assert(await page.locator('main .myth').isVisible(), 'Myth box still shows');
  // Keyboard: Tab from the end of the title block lands on the level switch, then moves on into the lesson text (or past it when it has no control).
  await page.locator('main .level').evaluate(el => { el.tabIndex = -1; el.focus(); });
  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.matches('fieldset.dial input[name="depth"]')), 'First Tab after the title block reaches the level switch');
  assert(await page.evaluate(() => document.activeElement.checked), 'Tab enters the group at the chosen level');
  await page.keyboard.press('Tab');
  const next = await page.evaluate(() => document.activeElement.closest('.body') ? 'body' : document.activeElement.closest('section.next-step') ? 'next' : 'other');
  assert.equal(next, id === 'hadamard' ? 'body' : await page.locator('main .body a, main .body button, main .body input').count() ? 'body' : 'next', 'Second Tab goes into the lesson text, not back up');
  await checkLayout(page);
  await checkAxe(page, `${width}px ${id} level switch first`);
  if (id === 'qubit') {
    // The chosen level stays chosen on the next lesson, as before.
    await pickLevel(page, 'kid');
    await page.goto(`${origin}/learn/probabilistic-bits/`, { waitUntil: 'load' });
    assert(await page.locator('input[name="depth"][value="kid"]').isChecked(), 'Kid stays chosen on the next lesson');
  }
}));

// Phone header (#582). Below 64rem the header sticks, hides while the reader scrolls down and shows on a scroll up.
// The numbers here come from the issue (64rem = 1024px, a few px up, 24px Rail offset), not from the page script. The scroll rule itself, with
// bounce past the top and bottom, is in src/lib/header-scroll.test.ts: a desktop browser cannot bounce.
const phoneWidths = [320, 390, 768];
const labRoute = '/learn/qubit/#lab-half-flip-a-bit-and-a-qubit';
const headerBox = page => page.evaluate(() => { const r = document.querySelector('body > header').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, height: r.height }; });
const headerShown = async page => { const b = await headerBox(page); return Math.abs(b.top) < .5 && b.bottom > 0; };
const headerAway = async page => (await headerBox(page)).bottom <= .5;
const frames = page => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 60)))));
const jump = async (page, y) => { await page.evaluate(y => window.scrollTo(0, y), y); await frames(page); };
const scroll = async (page, dy) => { await page.evaluate(dy => window.scrollBy(0, dy), dy); await frames(page); };
const headerStyle = page => page.evaluate(() => {
  const h = document.querySelector('body > header'), s = getComputedStyle(h), r = h.getBoundingClientRect();
  return { position: s.position, top: s.top, transform: s.transform, background: s.backgroundColor, glass: getComputedStyle(h, '::before').backgroundColor, blur: getComputedStyle(h, '::before').backdropFilter, page: getComputedStyle(document.body).backgroundColor, height: r.height, padding: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, vh: innerHeight, duration: s.transitionDuration };
});

for (const width of phoneWidths) test(`${width}px header sticks, hides on scroll down and shows on scroll up (#582)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const s = await headerStyle(page);
  assert.deepEqual([s.position, s.top], ['sticky', '0px'], 'Sticky at the top');
  // #589: the bar is glass, a layer behind its content: the page paper at 72% alpha with a blur. It is square with its 1px bottom border.
  assert.equal(s.background, 'rgba(0, 0, 0, 0)', 'The bar itself is clear');
  assert(/ \/ 0\.72\)$/.test(s.glass) && s.blur.includes('blur(14px)'), `Glass: translucent paper with a blur, got ${s.glass} ${s.blur}`);
  assert(await headerShown(page), 'Shown at the top');
  // Inside its own height the header stays (scenario 2); past it, a scroll down hides it.
  await scroll(page, 20);
  assert(await headerShown(page), 'Still shown 20px down');
  await scroll(page, 600);
  assert(await headerAway(page), 'Hidden after a scroll down past it');
  await scroll(page, 300);
  assert(await headerAway(page), 'Stays hidden while reading down');
  // A scroll up of 10px shows it at the top of the window, opaque.
  await scroll(page, -10);
  assert(await headerShown(page), 'Shown again after a scroll up of 10px');
  assert.equal((await headerStyle(page)).glass, s.glass);
  // No flicker: moves of 3px are ignored in both states.
  await scroll(page, 3);
  assert(await headerShown(page), 'A 3px move down does not hide it');
  await scroll(page, 400);
  assert(await headerAway(page));
  await scroll(page, -3);
  await scroll(page, 3);
  assert(await headerAway(page), 'A 3px move up does not show it');
  await scroll(page, -10);
  assert(await headerShown(page));
  // Back at the top it shows, and it was never taken out of the accessibility tree.
  await scroll(page, 800);
  assert(await headerAway(page));
  const tree = await page.evaluate(() => {
    const h = document.querySelector('body > header'), s = getComputedStyle(h);
    return { visibility: s.visibility, display: s.display, hiddenAround: !!h.closest('[aria-hidden="true"], [inert], [hidden]'), hiddenLinks: [...h.querySelectorAll('a')].filter(a => a.closest('[aria-hidden="true"], [inert], [hidden]')).length, toggles: h.querySelectorAll('button, [aria-expanded], [role="dialog"]').length };
  });
  assert.deepEqual(tree, { visibility: 'visible', display: 'flex', hiddenAround: false, hiddenLinks: 0, toggles: 0 }, 'No script-made toggle (the Menu is a native details), no aria-hidden or inert');
  // Only the header: its hidden state is the point. The page under it sits at an arbitrary offset here, and a lab button at the window edge is not a header defect. The full page is checked at the top below.
  await checkAxe(page, `${width}px header hidden`, 'body > header');
  await jump(page, 0);
  assert(await headerShown(page), 'Always shown at the top');
  await checkLayout(page);
  await checkAxe(page, `${width}px header at the top`);
}));

// Scenario 3: focus into a hidden header shows it, in the DOM order the links always had, and the focused link is on screen.
for (const width of phoneWidths) test(`${width}px keyboard focus shows a hidden header (#582)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await scroll(page, 900);
  assert(await headerAway(page));
  // One row (#583): the controls a keyboard reaches are the logo, Start learning and the Menu button.
  const links = page.locator('body > header :is(a, summary)').filter({ visible: true });
  assert.equal(await links.count(), 3);
  // Focus moves in with no scroll at all: only :focus-within can show it, and it hides again when focus leaves.
  await links.first().evaluate(el => el.focus({ preventScroll: true }));
  assert(await headerShown(page), 'Focus inside shows it');
  await page.evaluate(() => document.activeElement.blur());
  await frames(page);
  assert(await headerAway(page), 'It hides again when focus is gone');
  // Real keys: Shift+Tab from the first control in the lesson walks back through the header, last link first.
  await page.evaluate(() => document.querySelector('main').querySelector('a, button, input, summary, [tabindex="0"]').focus({ preventScroll: true }));
  assert(await headerAway(page), 'Focus in the lesson does not show it');
  const seen = [];
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('Shift+Tab');
    await frames(page);
    const f = await page.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return { inHeader: document.querySelector('body > header').contains(a), href: a.getAttribute('href'), top: r.top, bottom: r.bottom, vh: innerHeight }; });
    assert(f.inHeader, `Shift+Tab ${i + 1} is in the header`);
    assert(f.top >= 0 && f.bottom <= f.vh, `Focused link ${f.href} is on screen: ${f.top}..${f.bottom}`);
    assert(await headerShown(page), 'Shown while focus is in it');
    seen.push(f.href);
  }
  assert.deepEqual(seen, [null, '/learn/probabilistic-bits/', '/'], 'Menu button (no href), Start learning, logo');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '/learn/probabilistic-bits/', 'Tab goes forward in the same order');
  await checkAxe(page, `${width}px header with focus`);
}));

// Review finding on #582: scroll-padding-top keeps content clear of the header, and must not push the page when focus goes to the header itself
// (it once scrolled the page up about 416px). Focus in the header never moves the reader's place, shown or away, with or without motion.
for (const width of phoneWidths) for (const reducedMotion of ['reduce', 'no-preference']) test(`${width}px focus in the header does not move the page, ${reducedMotion} motion (#582)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const y = () => page.evaluate(() => scrollY);
  const settle = state => page.waitForFunction(state => { const b = document.querySelector('body > header').getBoundingClientRect(); return state === 'shown' ? Math.abs(b.top) < .5 && b.bottom > 0 : b.bottom <= .5; }, state);
  const links = page.locator('body > header :is(a, summary)').filter({ visible: true });
  assert.equal(await links.count(), 3);
  const firstInLesson = () => page.evaluate(() => document.querySelector('main').querySelector('a, button, input, summary, [tabindex="0"]').focus({ preventScroll: true }));
  await jump(page, 2500);
  await scroll(page, -10);
  await settle('shown');
  const deep = await y();
  assert(deep > 2000, `Setup: deep in the lesson, y ${deep}`);
  // The header is shown: focus() on every link, then real keys from the lesson (Shift+Tab walks back through the header), keep the page where it is.
  for (let i = 0; i < 3; i++) {
    await links.nth(i).evaluate(el => el.focus());
    await frames(page);
    assert.equal(await y(), deep, `focus() on header link ${i} moved the page`);
  }
  await firstInLesson();
  for (let i = 0; i < 3; i++) {
    await page.keyboard.press('Shift+Tab');
    await frames(page);
    assert(await page.evaluate(() => !!document.activeElement.closest('body > header')), `Shift+Tab ${i + 1} is in the header`);
    assert.equal(await y(), deep, `Shift+Tab ${i + 1} into the header moved the page`);
  }
  // The header is away: focus brings it back, and the page stays put.
  await page.evaluate(() => document.activeElement.blur());
  await scroll(page, 300);
  await settle('away');
  const away = await y();
  await links.nth(1).evaluate(el => el.focus());
  await frames(page);
  assert.equal(await y(), away, 'focus() on a link of the away header moved the page');
  await settle('shown');
  await page.evaluate(() => document.activeElement.blur());
  await settle('away');
  await firstInLesson();
  await page.keyboard.press('Shift+Tab');
  await frames(page);
  assert.equal(await y(), away, 'Shift+Tab into the away header moved the page');
  await settle('shown');
  // And focus going back out to the lesson (Tab from the last header link) still lands clear of the header.
  await page.keyboard.press('Tab');
  await frames(page);
  const out = await page.evaluate(() => { const h = document.querySelector('body > header').getBoundingClientRect(); return { inHeader: !!document.activeElement.closest('body > header'), top: document.activeElement.getBoundingClientRect().top, covered: Math.max(h.bottom, 0) }; });
  assert.equal(out.inHeader, false, 'Tab from the last header link goes back into the lesson');
  assert(out.top >= out.covered, `The control (top ${out.top}) is below the header (bottom ${out.covered})`);
  await checkAxe(page, `${width}px focus in the header ${reducedMotion}`);
}, { reducedMotion }));

// Scenario 4: a jump or focus never lands under the header (WCAG 2.4.11). scroll-padding-top is at least the header, which wraps to 2 or 3 rows.
for (const width of phoneWidths) test(`${width}px jumps and focus land below the header (#582)`, { timeout: 180_000 }, async () => {
  const clear = page => page.evaluate(() => { const h = document.querySelector('body > header').getBoundingClientRect().height, p = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop); return p >= h && p < h + 1; });
  await visit(width, '/map/#qubit', async page => {
    await frames(page);
    assert(await clear(page), 'scroll-padding-top equals the measured header height');
    const h = (await headerBox(page)).height;
    assert((await page.locator('#qubit').evaluate(el => el.getBoundingClientRect().top)) >= h, 'The Map tile is below the header');
    await scroll(page, -10);
    assert(await headerShown(page));
    assert((await page.locator('#qubit').evaluate(el => el.getBoundingClientRect().top)) >= (await headerBox(page)).bottom, 'And still, with the header shown');
  });
  await visit(width, labRoute, async page => {
    await frames(page);
    assert(await clear(page));
    const top = await page.locator('#lab-half-flip-a-bit-and-a-qubit').evaluate(el => el.getBoundingClientRect().top);
    assert(top >= (await headerBox(page)).height, `The lab heading is below the header, top ${top}`);
  });
  await visit(width, '/learn/qubit/', async page => {
    // A control sits 20px from the top of the window, under the header (57px, one row) once it shows. Focusing it must scroll it clear (or leave the header hidden).
    const button = page.locator('main section.next-step .btn');
    await page.evaluate(() => scrollTo(0, document.querySelector('main section.next-step .btn').getBoundingClientRect().top + scrollY - 20));
    await frames(page);
    await scroll(page, -10);
    const setup = await headerBox(page), before = await button.evaluate(el => el.getBoundingClientRect().top);
    assert(setup.top === 0 && before < setup.bottom, `Setup: the control (top ${before}) is under the shown header (bottom ${setup.bottom})`);
    await button.focus();
    await frames(page);
    const top = await button.evaluate(el => el.getBoundingClientRect().top), bar = await headerBox(page);
    // 1px of slack: the browser snaps the scroll offset to a whole pixel, so a control can land 0.2px short of the padding line.
    assert(top >= Math.max(bar.bottom, 0) - 1, `Focused control top ${top} is not under the header (bottom ${bar.bottom})`);
  });
  await visit(width, '/', async page => {
    // The skip link lands on main below the header (without the padding the page would scroll main under it), and shows over the header while focused.
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    assert(await skip.evaluate(el => el === document.activeElement && el.getBoundingClientRect().top >= 0 && el.getBoundingClientRect().bottom <= innerHeight), 'The skip link is on screen when focused');
    await page.keyboard.press('Enter');
    await page.waitForURL(url => new URL(url).hash === '#main', { timeout: 5000 });
    await frames(page);
    const top = await page.locator('main').evaluate(el => el.getBoundingClientRect().top), bar = await headerBox(page);
    assert(top >= Math.max(bar.bottom, 0), `main (top ${top}) is not under the header (bottom ${bar.bottom})`);
  });
});

// Scenario 5: no script-made toggle (#583 adds one native details, the Menu). Same links in the same order, then the same links in the Menu, with the skip link first.
test('header has one native Menu and no custom toggle, and its links keep their order (#582, #583)', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const h = await page.evaluate(() => { const hd = document.querySelector('body > header'); return { links: [...hd.querySelectorAll('a')].map(a => a.getAttribute('href')), others: hd.querySelectorAll('button, input, select, [aria-expanded], [aria-controls], [popover], details').length, nav: hd.querySelectorAll('nav[aria-label="Main"]').length, before: [...document.body.children].map(e => e.tagName).filter(t => t !== 'SCRIPT').slice(0, 3) }; });
  assert.deepEqual(h.links, ['/', '/map/', '/mindmap/', '/words/', '/timeline/', '/blog/', '/search/', '/learn/probabilistic-bits/', '/map/', '/mindmap/', '/words/', '/timeline/', '/blog/', '/search/']);
  assert.deepEqual([h.others, h.nav], [1, 1], 'Only the one details; no button, input, aria-expanded, aria-controls or popover');
  assert.deepEqual(h.before, ['A', 'HEADER', 'MAIN'], 'Skip link, header, main');
}));

// Scenario 6: with reduced motion there is no slide, otherwise it slides.
test('header slides only when motion is allowed (#582)', { timeout: 180_000 }, async () => {
  await visit(390, '/learn/qubit/', async page => {
    assert.equal((await headerStyle(page)).duration, '0s');
    await scroll(page, 800);
    assert(await headerAway(page), 'Reduced motion: gone at once, no slide to wait for');
  }, { reducedMotion: 'reduce' });
  await visit(390, '/learn/qubit/', async page => {
    assert(parseFloat((await headerStyle(page)).duration) > 0, 'Motion allowed: it slides');
    await page.evaluate(() => scrollBy(0, 800));
    await page.waitForFunction(() => document.querySelector('body > header').getBoundingClientRect().bottom <= .5);
    await page.evaluate(() => scrollBy(0, -10));
    await page.waitForFunction(() => document.querySelector('body > header').getBoundingClientRect().top >= -.5);
  }, { reducedMotion: 'no-preference' });
});

// Scenario 7: no script, so it just sticks and shows, and a jump still clears it (the 12rem guess covers the tallest wrap, 184px at 320px).
for (const width of phoneWidths) test(`${width}px header without JavaScript stays sticky and shown (#582)`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(origin + labRoute, { waitUntil: 'load' });
    const header = page.locator('body > header');
    const box = async () => header.boundingBox();
    assert.equal((await box()).y, 0, 'Shown at the top of the window, far down the page');
    const heading = await page.locator('#lab-half-flip-a-bit-and-a-qubit').boundingBox();
    assert(heading.y >= (await box()).height, `Jump target ${heading.y} is below the header ${(await box()).height}`);
    for (const dy of [900, -300, 600]) {
      await page.mouse.wheel(0, dy);
      await delay(300);
      assert.deepEqual([(await box()).y, (await box()).height > 40], [0, true], `Header stays after scrolling by ${dy}`);
    }
  } finally { await page.close(); }
});

// Scenarios 8 and 9: at 64rem (1024px) and above nothing changes; the Rail sticks as before. Resizing across the line leaves no stale state.
for (const [width, sticky] of [[1023, true], [1024, false], [1280, false]]) test(`${width}px header is ${sticky ? 'sticky' : 'static'} (#582)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const s = await headerStyle(page);
  assert.equal(s.position, sticky ? 'sticky' : 'static');
  if (sticky) assert(s.padding >= s.height, `Scroll padding ${s.padding} covers the header ${s.height}`);
  else assert.equal(s.padding, 0, 'No scroll padding when the header is static');
  await scroll(page, 900);
  await scroll(page, -10);
  assert.equal(await headerShown(page), sticky, sticky ? 'A scroll up shows it' : 'Static: it stays where the page left it');
  if (!sticky) {
    assert.equal((await headerStyle(page)).transform, 'none');
    const rail = page.locator('.rail');
    assert.equal(await rail.evaluate(el => getComputedStyle(el).position), 'sticky', 'The lesson Rail still sticks');
    const top = await rail.evaluate(el => el.getBoundingClientRect().top);
    assert(Math.abs(top - 24) < 1, `Rail stays 24px (1.5rem) from the top, top ${top}`);
  }
  await checkLayout(page);
}));

test('header resets when the window crosses 64rem (#582)', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  await scroll(page, 900);
  assert(await headerAway(page));
  await page.setViewportSize({ width: 1280, height: 900 });
  await frames(page);
  const wide = await headerStyle(page);
  assert.deepEqual([wide.position, wide.transform], ['static', 'none'], 'Wide: static, not slid away');
  await page.setViewportSize({ width: 390, height: 900 });
  await frames(page);
  assert(await headerShown(page), 'Narrow again: shown, not stuck hidden');
  await scroll(page, 500);
  assert(await headerAway(page), 'And it works again');
  await checkLayout(page);
}));

// Scenario 10, with larger text: a header taller than 40% of the window would leave too little room to read and to land a focus,
// so it stops sticking (one row is 57px; it wraps to 229px at 320px wide with root text at 150%, 457px at 300%). At every size the rule holds: sticky only if it leaves room, and padding matches.
for (const width of phoneWidths) for (const size of ['100%', '150%', '200%', '300%']) test(`${width}px header with text at ${size} leaves room to read (#582)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
  await frames(page);
  const s = await headerStyle(page);
  if (s.position === 'sticky') {
    assert(s.height <= s.vh * .4 + 1, `Sticky header ${s.height}px in a ${s.vh}px window`);
    assert(s.padding >= s.height, `Padding ${s.padding} covers the header ${s.height}`);
  } else {
    assert(s.height > s.vh * .4, `A short header ${s.height}px should stick in a ${s.vh}px window`);
    assert.equal(s.padding, 0);
    await scroll(page, 900);
    await scroll(page, -10);
    assert.equal(await headerShown(page), false, 'A header that is too tall scrolls away like before');
  }
  if (width === 320 && size === '300%') assert.equal(s.position, 'relative', 'At 320px with 300% text the header is taller than 40% of the window (relative, not static: it still anchors the open Menu)');
  await checkLayout(page);
  await checkAxe(page, `${width}px header text ${size}`);
}));

// A very short window (400% browser zoom on a 1280x1024 screen is 320x256 CSS px). The one row (57px) is 22% of it, so it sticks (#583);
// it did not when it was 185px. The open Menu then scrolls inside what is left.
test('header sticks in a 320x256 window and its open Menu fits (#582, #583)', { timeout: 180_000 }, () => visit(320, '/learn/qubit/', async page => {
  await page.setViewportSize({ width: 320, height: 256 });
  await frames(page);
  const s = await headerStyle(page);
  assert.equal(s.position, 'sticky');
  assert(s.height <= s.vh * .4 && s.padding >= s.height, `Header ${s.height}px, padding ${s.padding}px, window ${s.vh}px`);
  await page.locator('body > header summary').click();
  const panel = await page.locator('body > header .panel').evaluate(el => { const r = el.getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; });
  assert(panel.bottom <= s.vh + .5, `The panel (bottom ${panel.bottom}) fits the ${s.vh}px window`);
  await checkLayout(page);
}));

// Phone menu (#583). Below 64rem the header is one row (logo, Start learning, Menu) and the links sit in a native <details> panel under it.
// Expectations come from the issue (60px, 44px targets, the five links of src/components/site/nav.ts), not from the page script.
const menuHrefs = ['/map/', '/mindmap/', '/words/', '/timeline/', '/blog/', '/search/'];
const startHref = '/learn/probabilistic-bits/';
const menuOpen = page => page.evaluate(() => document.querySelector('body > header details').open);
const headerStops = page => page.evaluate(() => [...document.querySelectorAll('body > header a, body > header summary')].filter(e => e.checkVisibility()).map(e => e.tagName === 'SUMMARY' ? 'summary' : e.getAttribute('href')));
const focusAt = page => page.evaluate(() => {
  const a = document.activeElement;
  return a === document.body ? 'body' : a.tagName === 'SUMMARY' ? 'summary' : a.closest('body > header') ? `header ${a.getAttribute('href')}` : a.closest('main') ? 'main' : a.tagName;
});
// What a screen reader is told: the role and the expanded state of the Menu control, from Chromium's accessibility tree.
async function menuAccessibility(page) {
  const cdp = await page.context().newCDPSession(page);
  try {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const node = nodes.find(n => !n.ignored && n.name?.value === 'Menu' && n.properties?.some(p => p.name === 'expanded'));
    return node && { role: node.role.value, expanded: node.properties.find(p => p.name === 'expanded')?.value.value };
  } finally { await cdp.detach(); }
}

// Scenario 1: one row of 60px or less at 320, 390 and 768px, Start learning and Menu both on it.
for (const width of phoneWidths) test(`${width}px header is one row of 60px or less with a Menu button (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const row = await page.evaluate(() => {
    const h = document.querySelector('body > header'), box = e => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height, width: r.width }; };
    return { header: box(h), brand: box(h.querySelector('.brand')), start: box([...h.querySelectorAll('a.btn')].find(e => e.checkVisibility())), menu: box(h.querySelector('summary')), menuText: h.querySelector('summary').textContent.trim(), vw: innerWidth };
  });
  assert(row.header.height <= 60, `Header is ${row.header.height}px tall`);
  const mid = b => (b.top + b.bottom) / 2;
  assert(Math.abs(mid(row.brand) - mid(row.start)) < 2 && Math.abs(mid(row.start) - mid(row.menu)) < 2, 'Logo, Start learning and Menu share one row');
  assert(row.brand.right <= row.start.left && row.start.right <= row.menu.left, 'In order: logo, Start learning, Menu');
  assert(row.brand.left >= 0 && row.menu.right <= row.vw, 'Inside the window');
  assert.equal(row.menuText, 'Menu');
  // The logo keeps its name even where only the picture shows.
  assert.equal(await page.getByRole('banner').getByRole('link', { name: 'Quantum Computing Central', exact: true }).count(), 1);
  assert.equal(await page.getByRole('banner').getByRole('link', { name: 'Start learning', exact: true }).count(), 1);
  await checkLayout(page);
  await checkAxe(page, `${width}px one-row header`);
}));

// Scenario 1, text enlarged: it may wrap, never overflow.
for (const width of phoneWidths) test(`${width}px header with text at 200% does not overflow (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await frames(page);
  const edges = await page.evaluate(() => [...document.querySelectorAll('body > header a, body > header summary')].filter(e => e.checkVisibility()).map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), innerWidth]; }));
  assert.equal(edges.length, 3);
  for (const [left, right, vw] of edges) assert(left >= 0 && right <= vw, `Control at ${left}..${right} runs off a ${vw}px window`);
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  await checkLayout(page);
  await checkAxe(page, `${width}px menu open, text 200%`);
}));

// Scenario 2: closed, the links are not shown and Tab skips them. The button is named Menu and reads collapsed.
for (const width of phoneWidths) test(`${width}px closed menu hides its links from sight and Tab (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  for (const href of menuHrefs) assert.equal(await page.locator(`body > header a[href="${href}"]`).filter({ visible: true }).count(), 0, `${href} is hidden while closed`);
  assert.deepEqual(await headerStops(page), ['/', startHref, 'summary']);
  await page.keyboard.press('Tab'); // the skip link
  const seen = [];
  for (let i = 0; i < 4; i++) { await page.keyboard.press('Tab'); seen.push(await focusAt(page)); }
  assert.deepEqual(seen, ['header /', `header ${startHref}`, 'summary', 'main'], 'Tab order: logo, Start learning, Menu, then the lesson');
  const state = await menuAccessibility(page);
  assert.equal(state?.expanded, false, `Menu reads collapsed: ${JSON.stringify(state)}`);
  assert.equal(await page.locator('body > header summary').getAttribute('aria-expanded'), null, 'The native state is enough, no hand-set aria-expanded to disagree with it');
  assert.equal(await page.locator('body > header summary').getAttribute('role'), null);
}));

// Scenario 3: click, tap, Enter and Space open it; every link shows, in order, and the state reads expanded; Tab goes from the button into the links.
for (const width of phoneWidths) test(`${width}px Menu opens with click, tap, Enter and Space (#583)`, { timeout: 180_000 }, async () => {
  await visit(width, '/learn/qubit/', async page => {
    const button = page.locator('body > header summary');
    await button.click();
    assert(await menuOpen(page), 'Click opens');
    const links = await page.locator('body > header details a').filter({ visible: true }).evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(links, menuHrefs, 'Every nav link shows, in order');
    const state = await menuAccessibility(page);
    assert.equal(state?.expanded, true, `Menu reads expanded: ${JSON.stringify(state)}`);
    await checkLayout(page);
    await checkAxe(page, `${width}px menu open`);
    await button.click();
    assert.equal(await menuOpen(page), false, 'Click closes');
    assert.equal((await menuAccessibility(page))?.expanded, false);
    await button.focus();
    await page.keyboard.press('Enter');
    assert(await menuOpen(page), 'Enter opens');
    await page.keyboard.press('Enter');
    assert.equal(await menuOpen(page), false, 'Enter closes');
    await page.keyboard.press('Space');
    assert(await menuOpen(page), 'Space opens');
    assert.equal(await focusAt(page), 'summary', 'Focus stays on the button');
    const order = [];
    for (let i = 0; i < menuHrefs.length; i++) { await page.keyboard.press('Tab'); order.push(await focusAt(page)); }
    assert.deepEqual(order, menuHrefs.map(h => `header ${h}`), 'Tab goes from the button into the links in order');
    assert(await menuOpen(page), 'Tabbing through the links keeps it open');
  });
  await visit(width, '/learn/qubit/', async page => {
    await page.touchscreen.tap(...await page.locator('body > header summary').evaluate(el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    assert(await menuOpen(page), 'A tap opens it');
  }, { hasTouch: true });
});

// Scenario 4: Escape closes it and puts focus back on the button, from a link or from the button.
for (const width of phoneWidths) test(`${width}px Escape closes the menu and returns focus to Menu (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const button = page.locator('body > header summary');
  await button.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  assert.equal(await focusAt(page), `header ${menuHrefs[1]}`);
  await page.keyboard.press('Escape');
  assert.equal(await menuOpen(page), false, 'Escape from a link closes');
  assert.equal(await focusAt(page), 'summary', 'and focus goes back to the button');
  await page.keyboard.press('Enter');
  assert(await menuOpen(page));
  await page.keyboard.press('Escape');
  assert.equal(await menuOpen(page), false, 'Escape from the button closes');
  assert.equal(await focusAt(page), 'summary');
  await page.keyboard.press('Escape');
  assert.equal(await focusAt(page), 'summary', 'Escape on a closed menu changes nothing');
  await checkAxe(page, `${width}px menu after Escape`);
}));

// Scenario 5: a link tap, a tap or click outside, or Tab leaving closes it, and focus is not stolen.
for (const width of phoneWidths) test(`${width}px the menu closes on a link tap, an outside tap or Tab leaving (#583)`, { timeout: 180_000 }, async () => {
  const open = async page => { await page.locator('body > header summary').click(); assert(await menuOpen(page), 'Setup: open'); };
  await visit(width, '/learn/qubit/', async page => {
    // A link: the click closes it (the page then goes to the link; here the move is stopped so the closed state can be read).
    await open(page);
    await page.evaluate(() => document.querySelector('body > header details a').addEventListener('click', e => e.preventDefault()));
    await page.locator('body > header details a').first().click();
    assert.equal(await menuOpen(page), false, 'A link click closes it');
    // Outside, on the page margin (nothing there takes focus): closes.
    await open(page);
    await page.mouse.click(6, 700);
    assert.equal(await menuOpen(page), false, 'A click on the page closes it');
    // Outside, on a control: closes, and that control keeps the focus.
    await open(page);
    const control = page.locator('main section.next-step a.next-btn');
    await control.evaluate(el => el.addEventListener('click', e => e.preventDefault()));
    await control.scrollIntoViewIfNeeded();
    await control.click();
    assert.equal(await menuOpen(page), false, 'A click on a control closes it');
    assert(await control.evaluate(el => el === document.activeElement), 'The control keeps focus: the menu does not steal it');
    // Tab leaving, forward from the last link and back from the button.
    await page.evaluate(() => scrollTo(0, 0));
    await open(page);
    await page.locator('body > header summary').focus();
    for (let i = 0; i <= menuHrefs.length; i++) await page.keyboard.press('Tab');
    assert.equal(await menuOpen(page), false, 'Tab past the last link closes it');
    assert.equal(await focusAt(page), 'main', 'and focus is where Tab put it');
    await page.locator('body > header summary').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await menuOpen(page), false, 'Shift+Tab off the button closes it');
    assert.equal(await focusAt(page), `header ${startHref}`);
  });
  await visit(width, '/learn/qubit/', async page => {
    await page.touchscreen.tap(...await page.locator('body > header summary').evaluate(el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    assert(await menuOpen(page));
    await page.touchscreen.tap(6, 700);
    assert.equal(await menuOpen(page), false, 'A tap outside closes it');
  }, { hasTouch: true });
});

// Scenario 6: at 64rem and up it closes, and the inline links show as before.
test('menu closes when the window reaches 64rem and the inline links show (#583)', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  await page.setViewportSize({ width: 1280, height: 900 });
  await frames(page);
  assert.equal(await menuOpen(page), false, 'Closed on reaching 64rem');
  assert.deepEqual(await headerStops(page), ['/', ...menuHrefs, startHref], 'Wide: the inline links, then Start learning, as before');
  assert.equal(await page.locator('body > header summary').isVisible(), false, 'No Menu button when wide');
  assert.equal(await page.locator('body > header details').filter({ visible: true }).count(), 0);
  await page.setViewportSize({ width: 390, height: 900 });
  await frames(page);
  assert.equal(await menuOpen(page), false, 'Still closed when narrow again');
  assert.deepEqual(await headerStops(page), ['/', startHref, 'summary']);
  await checkLayout(page);
}));
test('at 1023px the Menu shows, at 1024px the inline links (#583)', { timeout: 180_000 }, async () => {
  await visit(1023, '/', async page => assert.deepEqual(await headerStops(page), ['/', startHref, 'summary']));
  await visit(1024, '/', async page => assert.deepEqual(await headerStops(page), ['/', ...menuHrefs, startHref]));
});

// Scenario 7: the header never hides while the menu is open; closed, it hides again on a scroll down.
for (const width of phoneWidths) test(`${width}px the header stays while the menu is open (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await jump(page, 1500);
  await scroll(page, -10);
  assert(await headerShown(page));
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  // Focus in the header would keep it shown by itself (#582), and Safari does not focus a button on a tap: so take focus away, and only the open menu is left to hold it.
  await page.evaluate(() => document.activeElement.blur());
  await scroll(page, 800);
  await scroll(page, 400);
  assert(await headerShown(page), 'Still shown after a scroll down with the menu open and no focus in the header');
  const links = page.locator('body > header details a').filter({ visible: true });
  assert.equal(await links.count(), menuHrefs.length);
  const reachable = await links.evaluateAll(as => as.map(a => { const r = a.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }));
  assert.deepEqual(reachable, menuHrefs.map(() => true), 'Every link is on screen and usable');
  await page.locator('body > header summary').focus();
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.activeElement.blur()); // focus in the header would keep it shown (#582)
  await scroll(page, 200);
  assert(await headerAway(page), 'Closed and with focus gone, it hides again on a scroll down');
}));

// Scenario 8: with JavaScript off the button still opens and closes the menu (native details), with the pointer or the keyboard.
for (const width of phoneWidths) test(`${width}px Menu works without JavaScript (#583)`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(origin + '/learn/qubit/', { waitUntil: 'load' });
    const button = page.locator('body > header summary'), link = page.locator('body > header details a[href="/map/"]');
    assert.equal(await link.isVisible(), false, 'Closed to start with');
    await button.click();
    assert.equal(await link.isVisible(), true, 'A click opens it');
    assert.equal(await page.locator('body > header details a').filter({ visible: true }).count(), menuHrefs.length);
    await button.click();
    assert.equal(await link.isVisible(), false, 'A second click closes it');
    await button.focus();
    await page.keyboard.press('Enter');
    assert.equal(await link.isVisible(), true, 'Enter opens it');
    await page.keyboard.press('Tab');
    assert(await link.evaluate(el => el === document.activeElement), 'Tab reaches the first link');
    await link.click();
    await page.waitForURL(url => new URL(url).pathname === '/map/', { timeout: 5000 });
    assert.equal(await page.locator('body > header details a[href="/words/"]').isVisible(), false, 'The next page starts closed');
  } finally { await page.close(); }
});

// Scenario 9: the current page keeps aria-current="page"; the footer nav is unchanged.
test('Menu keeps aria-current and the footer is unchanged (#583)', { timeout: 180_000 }, async () => {
  await visit(390, '/map/', async page => {
    await page.locator('body > header summary').click();
    const current = await page.locator('body > header details a').evaluateAll(as => as.map(a => [a.getAttribute('href'), a.getAttribute('aria-current')]));
    assert.deepEqual(current, [['/map/', 'page'], ['/mindmap/', null], ['/words/', null], ['/timeline/', null], ['/blog/', null], ['/search/', null]]);
    const lines = await page.locator('body > header .panel a').evaluateAll(as => as.map(a => getComputedStyle(a).textDecorationLine));
    assert.deepEqual(lines, ['underline', 'none', 'none', 'none', 'none', 'none'], 'The current page is marked, not only announced');
    assert.equal(await page.locator('body > header a[aria-current]').filter({ visible: true }).count(), 1);
    const footer = await page.locator('footer nav a').evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(footer, [...menuHrefs.filter(h => h !== '/search/'), '/tools/', '/evidence/', '/faq/']); // Search is in the header only; Tools and Evidence are in the footer only
    assert.equal(await page.locator('footer details, footer summary').count(), 0);
  });
  await visit(1280, '/blog/why-learn-quantum-now/', async page => {
    const current = await page.locator('body > header a[aria-current]').filter({ visible: true }).evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(current, ['/blog/'], 'Wide: the inline link keeps it too');
  });
});

// Scenario 10: no animation with reduced motion, targets of 44px, visible focus, contrast (light and dark).
for (const colorScheme of ['light', 'dark']) for (const width of phoneWidths) test(`${width}px Menu targets, focus, motion and contrast ${colorScheme} (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.emulateMedia({ colorScheme });
  const button = page.locator('body > header summary');
  await button.click();
  const m = await page.evaluate(() => {
    // #589: the bar and the panel are glass (translucent paper). Text is checked against the paper laid over the worst page behind it: the page ink.
    const parse = c => { const n = c.match(/[\d.]+/g).map(Number), k = c.startsWith('color(') ? 255 : 1; return { rgb: n.slice(0, 3).map(x => x * k), a: n.length > 3 ? n[3] : 1 }; };
    const luminance = rgb => { const v = rgb.map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
    const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
    const worst = parse(getComputedStyle(document.body).color).rgb, over = c => { const f = parse(c); return f.rgb.map((x, i) => x * f.a + worst[i] * (1 - f.a)); };
    const header = document.querySelector('body > header'), summary = header.querySelector('summary'), panel = header.querySelector('details > :not(summary)'), link = panel.querySelector('a');
    const bgCss = getComputedStyle(header, '::before').backgroundColor, panelCss = getComputedStyle(panel).backgroundColor, bg = over(bgCss), panelBg = over(panelCss);
    const size = e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
    const motion = e => [getComputedStyle(e).transitionDuration, getComputedStyle(e).animationName, getComputedStyle(e, '::after').transitionDuration, getComputedStyle(e, '::after').animationName];
    return {
      sizes: { summary: size(summary), start: size([...header.querySelectorAll('a.btn')].find(e => e.checkVisibility())), brand: size(header.querySelector('.brand')), links: [...panel.querySelectorAll('a')].map(size) },
      motion: [motion(summary), motion(panel), motion(link)],
      contrast: { text: ratio(parse(getComputedStyle(summary).color).rgb, bg), border: ratio(parse(getComputedStyle(summary).borderTopColor).rgb, bg), link: ratio(parse(getComputedStyle(link).color).rgb, panelBg), alpha: [parse(bgCss).a, parse(panelCss).a], bgCss, panelCss },
    };
  });
  for (const [name, [w, h]] of Object.entries({ summary: m.sizes.summary, start: m.sizes.start, brand: m.sizes.brand })) assert(w >= 44 && h >= 44, `${name} target is ${w}x${h}`);
  for (const [w, h] of m.sizes.links) assert(w >= 44 && h >= 44, `Menu link target is ${w}x${h}`);
  for (const motion of m.motion) assert.deepEqual(motion, ['0s', 'none', '0s', 'none'], 'No transition or animation with reduced motion');
  assert(m.contrast.text >= 4.5 && m.contrast.link >= 4.5, `Text contrast ${JSON.stringify(m.contrast)}`);
  assert(m.contrast.border >= 3, `Button boundary contrast ${JSON.stringify(m.contrast)}`);
  assert(m.contrast.alpha[1] >= m.contrast.alpha[0], `The panel is at least as opaque as the bar ${JSON.stringify(m.contrast)}`);
  // Visible keyboard focus on the button and on a link: Escape returns to the button, Enter opens again, Tab moves into the links.
  await page.keyboard.press('Escape');
  await page.keyboard.press('Enter');
  assert.equal(await focusAt(page), 'summary');
  const ring = el => el.evaluate(e => { const s = getComputedStyle(e); return [s.outlineStyle, parseFloat(s.outlineWidth)]; });
  assert.deepEqual(await ring(button), ['solid', 3], 'The button shows a focus ring');
  await page.keyboard.press('Tab');
  assert.deepEqual(await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return [s.outlineStyle, parseFloat(s.outlineWidth)]; }), ['solid', 3], 'A link shows a focus ring');
  await checkAxe(page, `${width}px menu ${colorScheme}`);
}, { colorScheme }));
test('the menu itself has no animation, with or without reduced motion (#583)', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  // The panel and the button open and close at once; only the bar's own slide (#582) is animated, and not the menu inside it.
  await page.locator('body > header summary').click();
  const motion = await page.evaluate(() => [...document.querySelectorAll('body > header details, body > header details *')].map(e => [getComputedStyle(e).animationName, getComputedStyle(e).transitionDuration, getComputedStyle(e, '::after').transitionDuration]));
  assert(motion.length >= 6);
  for (const m of motion) assert.deepEqual(m, ['none', '0s', '0s']);
}, { reducedMotion: 'no-preference' }));

// Scenario 11: a long panel (12 links; a landscape phone is 844x390) scrolls inside the window and never runs off it, and focusing its links does not move the page.
for (const [width, height] of [[320, 568], [844, 390], [768, 400]]) test(`${width}x${height} a long menu scrolls inside the window (#583)`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => {
    const panel = document.querySelector('body > header details > :not(summary)');
    for (let i = 7; i <= 12; i++) { const a = panel.querySelector('a').cloneNode(true); a.href = `/extra-${i}/`; a.textContent = `Extra link ${i}`; a.removeAttribute('aria-current'); panel.append(a); }
  });
  await jump(page, 900);
  await scroll(page, -10);
  await page.locator('body > header summary').click();
  const y = await page.evaluate(() => scrollY);
  const panelStyle = () => page.evaluate(() => { const p = document.querySelector('body > header details > :not(summary)'), r = p.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, overflowY: getComputedStyle(p).overflowY, scroll: p.scrollHeight, client: p.clientHeight, scrollTop: p.scrollTop, vh: innerHeight }; });
  const before = await panelStyle();
  assert(before.bottom <= before.vh + .5, `The panel (bottom ${before.bottom}) fits the ${before.vh}px window`);
  assert.equal(before.overflowY, 'auto');
  assert(before.scroll > before.client, `12 links need scrolling: ${before.scroll} > ${before.client}`);
  // Wheel over the panel scrolls the panel, not the page.
  await page.mouse.move(width / 2, before.top + 40);
  await page.mouse.wheel(0, 300);
  await page.waitForFunction(() => document.querySelector('body > header details > :not(summary)').scrollTop > 0);
  assert.equal(await page.evaluate(() => scrollY), y, 'The page did not scroll');
  // Tab to the last link: it scrolls into view inside the panel, and the page stays put.
  await page.locator('body > header summary').focus();
  for (let i = 0; i < 12; i++) await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Extra link 12');
  const last = await page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), p = document.querySelector('body > header details > :not(summary)').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, panelTop: p.top, panelBottom: p.bottom, vh: innerHeight }; });
  assert(last.top >= last.panelTop - .5 && last.bottom <= last.panelBottom + .5 && last.bottom <= last.vh, `The last link is inside the panel: ${JSON.stringify(last)}`);
  assert.equal(await page.evaluate(() => scrollY), y, 'Tabbing the links did not move the page');
  assert(await headerShown(page));
  await checkLayout(page);
  await checkAxe(page, `${width}x${height} long menu`);
}));

// Scenario 11, large text: a header taller than 40% of the window stops sticking (#582) but still anchors the open panel right under it.
test('320px at 300% text: the tall header does not stick and its open Menu hangs right under it (#583)', { timeout: 180_000 }, () => visit(320, '/learn/qubit/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '300%'; return document.fonts.ready; });
  await frames(page);
  assert.equal((await headerStyle(page)).position, 'relative');
  await page.locator('body > header summary').click();
  const m = await page.evaluate(() => { const h = document.querySelector('body > header').getBoundingClientRect(), p = document.querySelector('body > header .panel').getBoundingClientRect(); return { headerBottom: h.bottom, panelTop: p.top, panelHeight: p.height, links: document.querySelectorAll('body > header .panel a').length }; });
  assert(Math.abs(m.panelTop - m.headerBottom) <= 2, `Panel top ${m.panelTop} is under the header bottom ${m.headerBottom}`);
  assert(m.panelHeight > 100 && m.links === menuHrefs.length);
  await scroll(page, 900);
  assert(await headerAway(page), 'Tall: it scrolls away like any block, menu open or not');
  await checkLayout(page);
}));

// Logo (#584): the gold sphere with three orbits is the header mark and the tab icon. Expectations come from the issue (32 to 36px, a 60px phone header,
// no black square, one accessible name), not from the markup. Pixels are read back from the image the browser actually drew.
const drawn = (page, src, size, height = size) => page.evaluate(async ([src, w, h]) => {
  const img = new Image(); img.src = src; await img.decode();
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, w, h);
  const at = (x, y) => [...g.getImageData(x, y, 1, 1).data];
  const all = g.getImageData(0, 0, w, h).data; let warm = 0;
  for (let i = 0; i < all.length; i += 4) if (all[i + 3] > 200 && all[i] - all[i + 2] >= 40) warm++; // gold, brown or cream, and opaque
  return { natural: [img.naturalWidth, img.naturalHeight], corners: [at(0, 0), at(w - 1, 0), at(0, h - 1), at(w - 1, h - 1)], warm, pixels: w * h };
}, [src, size, height]);

// Scenario 1: the new mark in the header, not the old dots, at every width in both themes.
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px header shows the new logo ${colorScheme} (#584)`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  await page.emulateMedia({ colorScheme });
  const brand = page.locator('body > header .brand');
  assert.equal(await brand.locator('svg').count(), 0, 'The old inline dots mark is gone');
  const logo = brand.locator('img');
  assert.equal(await logo.count(), 1, 'One logo image in the brand link');
  const box = await logo.boundingBox();
  assert(box.width >= 32 && box.width <= 36 && Math.abs(box.width - box.height) < .5, `Logo is ${box.width}x${box.height}px`);
  const art = await drawn(page, await logo.getAttribute('src'), 64);
  assert(art.natural[0] > 0 && art.natural[0] === art.natural[1], 'The logo loads and is square');
  assert(art.corners.every(c => c[3] === 0), `No black square behind it: corners ${JSON.stringify(art.corners)}`);
  assert(art.warm > art.pixels * .05, `It is the gold art (${art.warm} of ${art.pixels} pixels are warm)`);
  const h = (await page.locator('body > header').boundingBox()).height;
  if (width < 1024) assert(h <= 60, `Header is ${h}px tall`);
  await checkLayout(page);
  await checkAxe(page, `${width}px logo ${colorScheme}`);
}, { colorScheme }));

// Scenario 2: a screen reader hears the link name once, and no picture text.
for (const width of widths) test(`${width}px brand link is named once and its picture is silent (#584)`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const brand = page.getByRole('banner').getByRole('link', { name: 'Quantum Computing Central', exact: true });
  assert.equal(await brand.count(), 1, 'One link named Quantum Computing Central');
  assert.equal(await page.locator('body > header .brand img').getAttribute('alt'), '', 'Empty alt: decorative');
  const cdp = await page.context().newCDPSession(page);
  try {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const heard = nodes.filter(n => !n.ignored);
    assert.deepEqual(heard.filter(n => n.role?.value === 'link' && /Quantum Computing Central/i.test(n.name?.value ?? '')).map(n => n.name.value), ['Quantum Computing Central'], 'The link name is exactly the site name');
    assert.deepEqual(heard.filter(n => ['image', 'img'].includes(n.role?.value) || /emblem|sphere|orbit/i.test(n.name?.value ?? '')).map(n => n.name?.value), [], 'No picture is announced');
  } finally { await cdp.detach(); }
}));

// Scenario 3: the tab icon is the new logo, with PNG fallbacks that every page links.
test('favicon.svg is the new logo with no background and scales (#584)', async () => {
  const response = await fetch(`${origin}/favicon.svg`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^image\/svg\+xml/);
  const svg = await response.text();
  assert(!/id="background"/.test(svg) && !/fill="url\(#back\)"/.test(svg), 'No background path');
  assert(svg.includes('viewBox="0 0 400 400"'), 'Keeps its viewBox');
  assert(!/<svg[^>]*\s(width|height)=/.test(svg), 'No fixed width or height');
  for (const id of ['outer-ring', 'orbits', 'core', 'orbiting-spheres']) assert(svg.includes(`id="${id}"`), `Keeps ${id}`);
  assert.equal((svg.match(/<use [^>]*href="#bead"/g) ?? []).length, 4, 'Four beads');
  assert(!svg.includes('—'), 'No em dash in the icon file');
});
test('every page links the SVG icon, a 32px PNG and a 180px apple-touch-icon (#584)', () => {
  const links = ['<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any"', '<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"', '<link rel="apple-touch-icon" href="/apple-touch-icon.png"'];
  for (const file of [...builtPages(), 'dist/404.html']) {
    const html = readFileSync(resolve(file), 'utf8');
    for (const link of links) assert(html.includes(link), `${file} has ${link}`);
  }
});
test('the PNG icons draw the logo at the right size (#584)', { timeout: 180_000 }, () => visit(390, '/', async page => {
  for (const [src, size, clear] of [['/favicon-32.png', 32, true], ['/apple-touch-icon.png', 180, false]]) {
    const art = await drawn(page, src, size);
    assert.deepEqual(art.natural, [size, size], `${src} is ${size}x${size}`);
    // The tab icon keeps the clear corners of the SVG; the home-screen icon is opaque (iOS fills a clear one with black anyway).
    assert(art.corners.every(c => clear ? c[3] === 0 : c[3] === 255), `${src} corners ${JSON.stringify(art.corners)}`);
    assert(art.warm > art.pixels * .05, `${src} is the gold art (${art.warm} of ${art.pixels} pixels are warm)`);
  }
}));
// The share image and the Organization logo (meta tags and JSON-LD in Layout.astro) keep their pixel size and carry the new mark; the old files had no warm pixels.
test('og.png and logo.png keep their size and show the new logo (#584)', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const og = await drawn(page, '/og.png', 1200, 630), logo = await drawn(page, '/logo.png', 512);
  assert.deepEqual(og.natural, [1200, 630], 'og.png is 1200x630');
  assert.deepEqual(logo.natural, [512, 512], 'logo.png is 512x512');
  assert(og.warm > 1000, `og.png shows the gold logo (${og.warm} warm pixels)`);
  assert(logo.warm > logo.pixels * .05, `logo.png is the gold art (${logo.warm} of ${logo.pixels} pixels are warm)`);
}));

// Map track (#582): one solid 1px line through the centres of smaller dots. Colours are the tokens in src/styles/tokens.css.
const trackColours = {
  light: { ink2: 'rgb(75, 80, 88)', ink: 'rgb(17, 19, 22)', beadRim: 'rgb(107, 66, 8)', paper: 'rgb(242, 242, 239)' },
  dark: { ink2: 'rgb(162, 167, 174)', ink: 'rgb(236, 237, 232)', beadRim: 'rgb(210, 154, 41)', paper: 'rgb(12, 13, 15)' },
};
for (const width of [390, 1280]) for (const colorScheme of ['light', 'dark']) test(`map track is a solid 1px line through small dots ${width}px ${colorScheme} (#582)`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const c = trackColours[colorScheme];
  await page.locator('[name="view"][value="region"]').focus();
  await page.keyboard.press('ArrowRight');
  await page.locator('#show-planned').focus();
  await page.keyboard.press('Space');
  // Lessons keep being built, so a kind of stop can run out. Then one is made in the page from another kind, and its style is still checked.
  const probe = async (selector, from, [name, on] = []) => {
    const li = page.locator(`.track:visible ${selector}:visible`).first();
    if (from && !await li.count()) await page.locator(`.track:visible ${from}:visible`).first().evaluate((el, a) => el.classList.toggle(...a), [name, on]);
    assert(await li.count() > 0, `The Map has a visible ${selector}`);
    return li.evaluate(el => {
      const dot = getComputedStyle(el, '::before'), line = getComputedStyle(el, '::after'), a = el.querySelector('a');
      const lh = parseFloat(getComputedStyle(a).lineHeight);
      return {
        size: [parseFloat(dot.width), parseFloat(dot.height)], border: [parseFloat(dot.borderTopWidth), dot.borderTopColor], bg: dot.backgroundColor, image: dot.backgroundImage,
        line: { width: line.width, image: line.backgroundImage, bg: line.backgroundColor, position: line.position },
        // Horizontal centres, measured from the item's left edge: the dot and the line segment both sit in the item.
        dotX: parseFloat(dot.left) + parseFloat(dot.width) / 2, lineX: parseFloat(line.left) + parseFloat(line.width) / 2,
        // The dot centre against the middle of the first line of text.
        dotY: parseFloat(dot.top) + parseFloat(dot.height) / 2, textY: a.getBoundingClientRect().top - el.getBoundingClientRect().top + lh / 2,
      };
    });
  };
  const open = await probe('li.open:not(.x)'), openShared = await probe('li.open.x'), planned = await probe('li:not(.open):not(.x)', 'li.open:not(.x)', ['open', false]), plannedShared = await probe('li.x:not(.open)', 'li:not(.open):not(.x)', ['x', true]);
  for (const d of [open, openShared, planned, plannedShared]) {
    assert.deepEqual(d.size, [12, 12], 'Dots are 0.75rem');
    assert.deepEqual(d.line, { width: '1px', image: 'none', bg: c.ink2, position: 'absolute' }, 'One solid 1px line in the muted ink, no dots in it');
    assert(Math.abs(d.dotX - d.lineX) <= .01, `Line is centred on the dots: dot ${d.dotX}, line ${d.lineX}`);
    assert(Math.abs(d.dotY - d.textY) <= 2, `Dot is on the first line of text: dot ${d.dotY}, text ${d.textY}`);
  }
  assert.deepEqual([open.border[0], planned.border[0], openShared.border[0], plannedShared.border[0]], [1, 2, 1, 3], 'Borders: an open stop is a 1px-rimmed bead, a planned one 2px, shared planned 3px');
  assert.equal(plannedShared.border[1], c.ink, 'A shared planned stop has an ink ring');
  for (const d of [open, openShared]) { assert.match(d.image, /^radial-gradient/, 'An open stop is a gold bead (radial gradient)'); assert.equal(d.border[1], c.beadRim, 'An open stop has the gold rim'); }
  assert.equal(planned.bg, c.paper, 'A planned stop is hollow');
  assert.notEqual(planned.border[1], c.ink, 'A planned stop keeps its region colour');
  await checkLayout(page);
}));

// #586: a Map track draws no line below its last visible dot, with planned stops hidden or shown.
for (const planned of [false, true]) test(`map track line ends at the last visible dot, planned ${planned ? 'shown' : 'hidden'} (#586)`, { timeout: 180_000 }, () => visit(1280, '/map/', async page => {
  await page.locator('[name="view"][value="region"]').focus();
  await page.keyboard.press('ArrowRight');
  if (planned) { await page.locator('#show-planned').focus(); await page.keyboard.press('Space'); }
  const r = await page.locator('.track:visible').evaluateAll(trs => trs.map(tr => {
    const lis = [...tr.querySelectorAll('li')].filter(li => li.getClientRects().length > 0);
    return lis.map((li, i) => [i === lis.length - 1, getComputedStyle(li, '::after').content]);
  }));
  assert(r.length > 1, 'Several tracks are shown');
  for (const lis of r) for (const [last, content] of lis) assert.equal(content === 'none' || content === 'normal', last, 'Only the last visible stop has no line segment');
}));

// 404 page (#569): an unknown path shows the site 404 page with status 404, and the page is noindex.
for (const width of widths) test(`${width}px unknown path shows the 404 page`, { timeout: 180_000 }, () => visit(width, '/no-such-page-xyz/', async page => {
  assert.equal(await page.locator('h1').innerText(), 'Page not found');
  assert.equal(await page.locator('main a[href="/"]').count(), 1);
  assert.equal(await page.locator('main a[href="/map/"]').count(), 1);
  await checkLayout(page);
  await checkAxe(page, `${width}px 404`);
}, { status: 404 }));

test('headers: dist/_headers exists and has every security header', () => {
  assert(existsSync(resolve('dist/_headers')), 'dist/_headers is built from public/_headers');
  const h = builtHeaders();
  assert.equal(h['x-content-type-options'], 'nosniff');
  assert.equal(h['x-frame-options'], 'DENY');
  assert.equal(h['referrer-policy'], 'strict-origin-when-cross-origin');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment']) assert(h['permissions-policy'].includes(`${feature}=()`), `Permissions-Policy denies ${feature}`);
  assert(h['content-security-policy'].includes("frame-ancestors 'none'"), 'CSP frame-ancestors');
  assert(!/script-src|style-src|default-src/.test(h['content-security-policy']), 'header CSP must not narrow the hashed meta policy');
  assert.equal(h['strict-transport-security'], 'max-age=31536000', 'HSTS: one year, this host only, no preload (#575)');
});

test('headers: every page carries an Astro CSP meta with hashes and no unsafe-inline for scripts', () => {
  for (const file of builtPages()) {
    const meta = readFileSync(resolve(file), 'utf8').match(/<meta http-equiv="content-security-policy" content="([^"]*)"/);
    assert(meta, `${file} has a CSP meta`);
    const script = meta[1].match(/script-src ([^;]*)/)?.[1] ?? '';
    assert(script.startsWith("'self'") && !script.includes('unsafe-inline') && !script.includes('unsafe-eval'), `${file} script-src`);
    // Only 'self', Astro's hashes and the Cloudflare Web Analytics beacon origin (#576).
    const extra = script.split(' ').filter(t => t && t !== "'self'" && !/^'sha(256|384|512)-/.test(t));
    assert.deepEqual(extra, ['https://static.cloudflareinsights.com'], `${file} script-src extra sources`);
    // Automatic injection reports to the page's own origin (Cloudflare Web Analytics CSP FAQ), so connect-src stays 'self'.
    assert.equal(meta[1].match(/connect-src ([^;]*)/)?.[1], "'self'", `${file} connect-src`);
    assert(/style-src 'self'/.test(meta[1]) && !/style-src [^;]*unsafe-inline/.test(meta[1].replace(/style-src-attr[^;]*/, '')), `${file} style-src`);
  }
});

test('CSP is enforced in the browser: an injected inline script is blocked', async () => {
  const page = await browser.newPage();
  await applyHeaders(page);
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/.test(m.text())) violations.push(m.text()); });
  try {
    await page.goto(origin + '/', { waitUntil: 'load' });
    await page.addScriptTag({ content: 'window.__injected = 1' }).catch(() => {});
    assert.equal(await page.evaluate(() => window.__injected), undefined, 'inline script ran despite CSP');
    assert(violations.length > 0, 'CSP violation was reported');
  } finally { await page.close(); }
});

test('CSP allows the Cloudflare Web Analytics beacon script and nothing else foreign (#576)', async () => {
  const page = await browser.newPage();
  await applyHeaders(page);
  const violations = [];
  page.on('console', m => { if (/Content Security Policy/.test(m.text())) violations.push(m.text()); });
  // No real network: the beacon host is stubbed with a script that sets a flag.
  await page.route('https://static.cloudflareinsights.com/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.__beacon = 1;' }));
  await page.route('https://example.invalid/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: 'window.__other = 1;' }));
  const load = (src) => page.evaluate(src => new Promise(done => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => done('load'); s.onerror = () => done('error');
    document.head.append(s);
  }), src);
  try {
    await page.goto(origin + '/', { waitUntil: 'load' });
    assert.equal(await load('https://static.cloudflareinsights.com/beacon.min.js'), 'load');
    assert.equal(await page.evaluate(() => window.__beacon), 1, 'beacon script ran');
    assert.deepEqual(violations, [], 'no CSP violation for the beacon');
    assert.equal(await load('https://example.invalid/x.js'), 'error');
    assert.equal(await page.evaluate(() => window.__other), undefined, 'other origin must stay blocked');
    assert(violations.length > 0, 'other origin violation was reported');
  } finally { await page.close(); }
});

test('404: dist/404.html exists, is noindex, and is not in the sitemap', () => {
  const html = readFileSync(resolve('dist/404.html'), 'utf8');
  assert(html.includes('<meta name="robots" content="noindex"'), 'noindex');
  assert(!readFileSync(resolve('dist/sitemap.xml'), 'utf8').includes('/404'), 'sitemap lists 404');
});

// SEO basics (#558): every built page has a canonical, is in the sitemap, and has valid JSON-LD.
const origin0 = 'https://quantumcomputingcentral.com';
function builtPages(dir = 'dist') {
  const out = [];
  for (const d of readdirSync(resolve(dir), { withFileTypes: true })) {
    const p = `${dir}/${d.name}`;
    if (d.isDirectory()) out.push(...builtPages(p));
    else if (d.name === 'index.html') out.push(p);
  }
  return out;
}
const seoPages = builtPages();
const seoUrl = file => origin0 + file.replace(/^dist/, '').replace(/index\.html$/, '');
const seoHtml = file => readFileSync(resolve(file), 'utf8');

test('SEO: every page has its own canonical and og:url', () => {
  for (const file of seoPages) {
    const url = seoUrl(file), html = seoHtml(file);
    assert(html.includes(`<link rel="canonical" href="${url}"`), `canonical ${url}`);
    assert(html.includes(`<meta property="og:url" content="${url}"`), `og:url ${url}`);
  }
});

test('SEO: sitemap lists every built page, robots.txt points to it', () => {
  const xml = readFileSync(resolve('dist/sitemap.xml'), 'utf8');
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const built = seoPages.filter(f => f !== 'dist/search/index.html').map(seoUrl); // the search page is noindex (#379)
  assert.deepEqual(built.filter(u => !listed.includes(u)), [], 'built pages missing from sitemap');
  assert.deepEqual(listed.filter(u => !built.includes(u)), [], 'sitemap lists pages that are not built');
  assert(readFileSync(resolve('dist/robots.txt'), 'utf8').includes(`Sitemap: ${origin0}/sitemap.xml`));
});

test('SEO: every JSON-LD block is valid JSON with a type', () => {
  for (const file of seoPages) {
    const blocks = [...seoHtml(file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert(blocks.length >= 1, `JSON-LD on ${file}`);
    for (const [, json] of blocks) {
      const data = JSON.parse(json);
      assert.equal(data['@context'], 'https://schema.org');
      assert(data['@type'], `@type in ${file}`);
    }
  }
});

// Beginner labs (#591): a "Try this" list on 8 labs, and a closed "More controls" fold on 3 of them.
// `before` is each tool's control list (role and name, in page order) at a8124481, main before #591, read from the accessibility tree.
// `fold` lists the controls that moved into the fold; `first` is the first of them. `labels` are the quoted names in the steps:
// 'control' must be a visible button, slider or radio of the tool, 'text' must be visible text in it.
const labs591 = {}, drive591 = {};
const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const tryList = page => page.getByRole('list', { name: 'Try this' });
// Role and name of every control the tool shows, in page order. A closed fold hides its controls from the accessibility tree.
const controlList = async tool => (await tool.ariaSnapshot()).split('\n')
  .map(line => line.match(/^\s*- '?(button|slider|radio|checkbox|link|combobox|textbox|switch|spinbutton) "([^"]*)"/))
  .filter(m => m && m[2] !== 'More controls').map(m => `${m[1]} ${m[2]}`);
const foldOf = tool => tool.locator('details', { has: tool.page().locator('summary', { hasText: 'More controls' }) });
const readyLab = async (page, lab) => {
  const tool = page.locator(lab.tag);
  await page.waitForFunction(tag => customElements.get(tag), lab.tag);
  await tool.scrollIntoViewIfNeeded();
  return tool;
};

// What each lab's steps promise, driven by keyboard with every fold closed. Only exact results: a sure chance (0 or 1), an ideal figure, or a count that cannot change.

// probabilistic-bits
labs591['probabilistic-bits'] = {
  tag: 'qce-random-bit', fold: ['button Always 0', 'button ¾ zeros', 'button Fair coin', 'button Always 1'], first: /^Always 0/,
  labels: { 'Flip once': 'control', 'Last flip, after you look': 'text', 'Flip 100': 'control' },
  before: ['slider Chance of 1', 'button Always 0', 'button ¾ zeros', 'button Fair coin', 'button Always 1', 'button Flip once', 'button Flip 100', 'button Clear'],
};
drive591['probabilistic-bits'] = async (page, tool) => {
  await tool.getByRole('button', { name: 'Flip once' }).press('Enter');
  assert.deepEqual([await tool.locator('[data-a0]').innerText(), await tool.locator('[data-a1]').innerText()].sort(), ['0', '1'], 'After a look one chance is 1 and the other is 0');
  const hundred = tool.getByRole('button', { name: 'Flip 100' });
  await hundred.press('Enter');
  await hundred.press('Enter');
  assert.equal(Number(await tool.locator('[data-n0]').innerText()) + Number(await tool.locator('[data-n1]').innerText()), 201, '1 + 100 + 100 flips');
};

// qubit
labs591['qubit'] = {
  tag: 'qce-qubit-vs-bit', fold: [],
  labels: { 'Half flip': 'control', Odds: 'text' },
  before: ['button Half flip', 'button Flip', 'button Read 100 new copies', 'button Start over'],
};
drive591['qubit'] = async (page, tool) => {
  const half = tool.getByRole('button', { name: 'Half flip', exact: true });
  const odds = lane => tool.locator(`[data-lane="${lane}"] [data-odds]`).innerText();
  await half.press('Enter');
  assert.equal(await odds('bit'), '50% for 0, 50% for 1');
  assert.equal(await odds('qubit'), '50% for 0, 50% for 1');
  await half.press('Enter');
  assert.equal(await odds('bit'), '50% for 0, 50% for 1', 'Two coin tosses are still a coin');
  assert.match(await tool.locator('.tool-readout').innerText(), /Qubit: all 100 read 1, odds of 1 are 100%\./, 'Two half flips make a full flip');
  assert.deepEqual(await tool.locator('[data-lane="qubit"] [data-n]').allInnerTexts(), ['0', '100']);
};

// superposition
labs591['superposition'] = {
  tag: 'qce-four-ways', fold: ['button |0⟩ , 0 degrees', 'button |+⟩ , 90 degrees', 'button |1⟩ , 180 degrees'], first: /^\|0⟩/,
  labels: { 'Rotate the qubit': 'control', Words: 'text', Ket: 'text', Vector: 'text', Circuit: 'text' },
  before: ['slider Rotate the qubit', 'button |0⟩ , 0 degrees', 'button |+⟩ , 90 degrees', 'button |1⟩ , 180 degrees'],
};
drive591['superposition'] = async (page, tool) => {
  const slider = tool.getByRole('slider', { name: 'Rotate the qubit' });
  const say = async () => [await tool.locator('[data-words]').innerText(), await tool.locator('[data-z]').innerText(), await tool.locator('[data-o]').innerText(), await tool.locator('output').innerText()];
  await slider.press('End');
  assert.deepEqual(await say(), ['Always 1.', '0', '100', '180°']);
  await slider.press('Home');
  assert.deepEqual(await say(), ['Always 0.', '100', '0', '0°']);
  for (let i = 0; i < 90; i++) await page.keyboard.press('ArrowRight');
  const middle = await say();
  assert.deepEqual([middle[0], middle[3]], ['50% chance of 0, 50% chance of 1.', '90°']);
  assert.equal(await tool.locator('[data-ket]').innerText(), '|ψ⟩ ≈ 0.71|0⟩ + 0.71|1⟩');
  assert.deepEqual([await tool.locator('[data-a]').innerText(), await tool.locator('[data-b]').innerText()], ['0.71', '0.71'], 'The Vector view agrees');
  assert.equal(await tool.locator('[data-gate]').textContent(), 'RY 90°');
};

test('Superposition: only the Four ways lab has steps, not Guess, then run (#591)', { timeout: 180_000 }, () => visit(390, '/learn/superposition/', async page => {
  assert.equal(await tryList(page).count(), 1);
  const run = page.locator('section.lab', { has: page.locator('qce-guess-run') });
  assert.equal(await run.count(), 1);
  assert.equal(await run.getByText('Try this').count(), 0);
}));

// measurement
labs591['measurement'] = {
  tag: 'qce-measure-again', fold: [],
  labels: { '|+⟩': 'control', 'the same qubit twice more': 'control', 'Run 10 times': 'control', 'Repeats that matched': 'text', 'two fresh copies': 'control' },
  before: ['slider Amplitude of 1', 'button |0⟩ , amplitude of 1 is 0', 'button |+⟩ , amplitude of 1 is 0.707', 'button |−⟩ , amplitude of 1 is minus 0.707', 'button |1⟩ , amplitude of 1 is 1',
    'radio the same qubit twice more', 'radio two fresh copies', 'button Run once', 'button Run 10 times', 'button Clear'],
};
drive591['measurement'] = async (page, tool) => {
  await tool.getByRole('button', { name: /^\|\+⟩/ }).press('Enter');
  assert.equal(await tool.locator('[data-odds]').innerText(), 'Chance of 0: |0.707|² ≈ 50%. Chance of 1: |0.707|² ≈ 50%.');
  const run = tool.getByRole('button', { name: 'Run 10 times' });
  await run.press('Enter');
  assert.equal(await tool.locator('[data-m]').innerText(), '20 of 20', 'The same qubit repeats its result');
  await tool.getByRole('radio', { name: 'two fresh copies' }).press('Space');
  await run.press('Enter');
  assert.match(await tool.locator('[data-m]').innerText(), /^\d+ of 20$/);
  assert.equal(await tool.locator('[data-em]').innerText(), 'expected about 50%');
};

// quantum-random
labs591['quantum-random'] = {
  tag: 'qce-quantum-coins', fold: [],
  labels: { 'Generate 32 more bits': 'control', 'Generate again': 'control' },
  before: ['button Generate 32 more bits', 'button Generate again', 'slider Exposed LCG seed'],
};
drive591['quantum-random'] = async (page, tool) => {
  await tool.getByRole('button', { name: 'Generate 32 more bits' }).press('Enter');
  await tool.getByRole('button', { name: 'Generate again' }).press('Enter');
  assert.match(await tool.locator('.tool-readout').innerText(), /^Generate again, 64 bits\. Weak LCG, seed 42: all 64 bits are the same as last time/);
};

// bloch
labs591['bloch'] = {
  tag: 'qce-bloch-sphere', fold: ['slider Tilt'], first: /^Tilt/,
  labels: { '|+⟩': 'control', 'Named states': 'text', 'φ, around from |+⟩ toward |+i⟩': 'control', 'θ, down from |0⟩': 'control' },
  before: ['slider θ, down from |0⟩', 'slider φ, around from |+⟩ toward |+i⟩', 'button |0⟩ : θ 0°, φ 0°', 'button |1⟩ : θ 180°, φ 0°', 'button |+⟩ : θ 90°, φ 0°', 'button |−⟩ : θ 90°, φ 180°',
    'button |+i⟩ : θ 90°, φ 90°', 'button |−i⟩ : θ 90°, φ 270°', 'slider Turn', 'slider Tilt', 'button Measure 100 new copies'],
};
drive591['bloch'] = async (page, tool) => {
  const readout = () => tool.locator('.tool-readout').innerText();
  const batch = async () => (await readout()).match(/Of 100 fresh copies, each measured once, [^.]*\./)?.[0];
  await tool.getByRole('button', { name: /^\|\+⟩ :/ }).press('Enter');
  assert.match(await readout(), /the state \|\+⟩\./);
  const first = await batch();
  assert(first, 'The readout counts the copies');
  await tool.getByRole('slider', { name: /^φ, around from/ }).press('End');
  assert.equal(await tool.locator('[data-out="phi"]').innerText(), '359°');
  assert.equal(await batch(), first, 'Turning φ on the equator moves no dot');
  const theta = tool.getByRole('slider', { name: /^θ, down from/ });
  await theta.press('Home');
  assert.match(await readout(), /all 100 gave 0\./);
  await theta.press('End');
  assert.match(await readout(), /all 100 gave 1\./);
};

// phase
labs591['phase'] = {
  tag: 'qce-phase-dials', fold: [],
  labels: { 'Global phase: turn both amplitudes': 'control', '180°': 'control', 'Relative phase: turn only the amplitude of 1': 'control', 'Measure now': 'text', 'Hadamard gate, then measure': 'text' },
  before: ['slider Global phase: turn both amplitudes', 'button 0°', 'button 90°', 'button 180°', 'button 270°', 'slider Relative phase: turn only the amplitude of 1', 'button 0°', 'button 90°', 'button 180°', 'button 270°', 'button New batch of shots'],
};
drive591['phase'] = async (page, tool) => {
  const n = async (key, kind) => tool.locator(`[data-${kind}="${key}"]`).innerText();
  const piles = async () => [await n('now', 'z'), await n('h', 'z'), await n('h', 'o')];
  const [now0, h0, h1] = await piles();
  assert.deepEqual([h0, h1], ['100', '0'], 'Relative phase 0: a Hadamard gate then reads 0 every time');
  await tool.getByRole('group', { name: 'Set the global phase to' }).getByRole('button', { name: '180°' }).press('Enter');
  assert.deepEqual(await piles(), [now0, h0, h1], 'A global phase moves no dot');
  await tool.getByRole('group', { name: 'Set the relative phase to' }).getByRole('button', { name: '180°' }).press('Enter');
  assert.deepEqual(await piles(), [now0, '0', '100'], 'Relative phase 180° flips only the Hadamard batch');
};

// interference
labs591['interference'] = {
  tag: 'qce-two-ways', fold: [],
  labels: { '90°': 'control', '180°': 'control' },
  before: ['slider Phase φ on the way through 1', 'button 0°', 'button 90°', 'button 180°', 'button Run 200 new shots'],
};
drive591['interference'] = async (page, tool) => {
  const chances = () => tool.locator('[data-p]').allInnerTexts();
  const shots = () => tool.locator('[data-n]').allInnerTexts();
  await tool.getByRole('button', { name: '90°', exact: true }).press('Enter');
  assert.deepEqual(await chances(), ['50%', '50%']);
  await tool.getByRole('button', { name: '180°', exact: true }).press('Enter');
  assert.deepEqual(await chances(), ['0%', '100%']);
  await page.waitForFunction(() => [...document.querySelectorAll('qce-two-ways [data-n]')].reduce((t, e) => t + Number(e.textContent), 0) === 200);
  assert.deepEqual(await shots(), ['0', '200']);
};

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const [id, lab] of Object.entries(labs591)) test(`${width}px ${colorScheme} /learn/${id}/ Try this: place, wording, labels and exact results by keyboard (#591)`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const tool = await readyLab(page, lab);
  const list = tryList(page);
  assert.equal(await list.count(), 1, 'One Try this list');
  const steps = await list.locator('li').allInnerTexts();
  assert(steps.length >= 2 && steps.length <= 3, `2 or 3 steps, got ${steps.length}`);
  // After the Guess, before the tool, in the same lab; a label, not a heading.
  const placed = await list.evaluate((ol, tag) => {
    const lab = ol.closest('section.lab'), after = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    return [lab?.contains(document.querySelector(tag)), after(lab.querySelector('qce-guess'), ol), after(ol, document.querySelector(tag)), ol.parentElement.querySelectorAll('h1,h2,h3,h4,h5,h6').length, ol.parentElement.firstElementChild.textContent];
  }, lab.tag);
  assert.deepEqual(placed, [true, true, true, 0, 'Try this']);
  // Plain, short words for Kid level: no dashes, and shots are never called measured or sampled in a step.
  for (const step of steps) {
    assert.doesNotMatch(step, /[—–]/, step);
    assert.doesNotMatch(step, /\b(measured|observed|sampled)\b/i, step);
    assert(step.length <= 130, `Short step: ${step}`);
  }
  // Every quoted name is a visible control or visible text of this tool.
  const quoted = [...new Set(steps.join(' ').match(/"[^"]+"/g).map(q => q.slice(1, -1)))];
  assert.deepEqual(quoted.sort(), Object.keys(lab.labels).sort(), 'The quoted names are the ones this test expects');
  for (const label of quoted) {
    let found;
    if (lab.labels[label] === 'control') {
      const name = new RegExp(`^${rx(label)}(?: ?[,:]|$)`);
      for (const role of ['button', 'slider', 'radio']) if (!found || !(await found.count())) found = tool.getByRole(role, { name });
    } else found = tool.getByText(label);
    assert(await found.count() > 0 && await found.first().isVisible(), `"${label}" is visible in the lab`);
  }
  await drive591[id](page, tool);
  await checkLayout(page);
}, { colorScheme }));

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const [id, lab] of Object.entries(labs591)) test(`${width}px ${colorScheme} /learn/${id}/ controls: same list with the fold open, axe and no overflow (#591)`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const tool = await readyLab(page, lab);
  const folds = foldOf(tool);
  assert.equal(await folds.count(), lab.fold.length ? 1 : 0, 'A fold only where the issue says');
  assert.deepEqual(await controlList(tool), lab.before.filter(c => !lab.fold.includes(c)), 'Closed: every control but the folded ones');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} ${id} fold closed`);
  if (lab.fold.length) {
    assert.equal(await folds.evaluate(el => el.open), false, 'Closed by default');
    await folds.locator('summary').click();
    assert.equal(await folds.evaluate(el => el.open), true);
  }
  assert.deepEqual(await controlList(tool), lab.before, 'Open: the same role and name list as before #591');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} ${id} fold open`);
}, { colorScheme }));

for (const [id, lab] of Object.entries(labs591)) if (lab.fold.length) test(`/learn/${id}/ More controls: out of the Tab order until opened, 24px summary, visible focus, no motion (#591)`, { timeout: 180_000 }, () => visit(390, `/learn/${id}/`, async page => {
  const tool = await readyLab(page, lab);
  const fold = foldOf(tool), summary = fold.locator('summary');
  assert.equal(await summary.innerText(), 'More controls');
  const box = await summary.boundingBox();
  assert(box.height >= 24 && box.width >= 24, `Summary is at least 24px: ${box.width} x ${box.height}`);
  const inFold = () => page.evaluate(() => !!document.activeElement.closest('details'));
  const name = () => page.evaluate(() => { const el = document.activeElement; return el.labels?.[0]?.textContent ?? el.textContent; });
  await page.keyboard.press('Tab'); // keyboard use first, so :focus-visible applies
  await summary.focus();
  const style = await summary.evaluate(el => ({ visible: el.matches(':focus-visible'), outline: getComputedStyle(el).outlineStyle, width: parseFloat(getComputedStyle(el).outlineWidth), transition: getComputedStyle(el).transitionDuration, animation: getComputedStyle(el).animationName }));
  assert(style.visible && style.outline !== 'none' && style.width > 0, 'Summary has a visible keyboard focus');
  assert.deepEqual([style.transition, style.animation], ['0s', 'none'], 'No motion in the fold');
  await page.keyboard.press('Tab');
  assert.equal(await inFold(), false, 'Closed: Tab skips the folded controls');
  await summary.focus();
  await page.keyboard.press('Enter');
  assert.equal(await fold.evaluate(el => el.open), true, 'Enter opens it');
  await page.keyboard.press('Tab');
  assert(await inFold(), 'Open: Tab reaches the folded controls');
  assert.match(await name(), lab.first);
  await summary.focus();
  await page.keyboard.press('Space');
  assert.equal(await fold.evaluate(el => el.open), false, 'Space closes it');
}));

// First physics labs (#649): the parts of one readout must agree with each other and with the setting, so a swapped or unwired lab fails.
const setRange = (tool, value) => tool.locator('input[type="range"]').evaluate((el, v) => {
  el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
}, String(value));
const texts = (tool, ...parts) => Promise.all(parts.map(p => tool.locator(p).innerText()));

test('Bits and coins: vector, last flip, piles and words agree (#649)', { timeout: 180_000 }, () => visit(390, '/learn/probabilistic-bits/', async page => {
  const tool = await readyLab(page, { tag: 'qce-random-bit' });
  const once = tool.getByRole('button', { name: 'Flip once' }), hundred = tool.getByRole('button', { name: 'Flip 100' }), clear = tool.getByRole('button', { name: 'Clear' });
  for (const [k, sure] of [[0, 0], [100, 1]]) {
    await setRange(tool, k);
    await once.press('Enter');
    assert.deepEqual(await texts(tool, '[data-b0]', '[data-b1]', '[data-a0]', '[data-a1]', '[data-aket]', '[data-n0]', '[data-n1]'),
      sure ? ['0', '1', '0', '1', '|1⟩: it gave 1', '0', '1'] : ['1', '0', '1', '0', '|0⟩: it gave 0', '1', '0']);
  }
  await setRange(tool, 1);
  assert.deepEqual(await texts(tool, '[data-b0]', '[data-b1]', '[data-bket]'), ['0.99', '0.01', '0.99|0⟩ + 0.01|1⟩']);
  await hundred.press('Enter');
  assert.match(await tool.locator('.tool-readout').innerText(), /predicts about 99 zeros and 1 one, give or take 1 each\.$/);
  await clear.press('Enter');
  for (let i = 0; i < 10; i++) await hundred.press('Enter');
  const [n0, n1, words] = await texts(tool, '[data-n0]', '[data-n1]', '.tool-readout');
  assert(words.includes(`1,000 flips so far: ${n0} zero`) && words.includes(` and ${n1} one`), words);
  assert(Number(n1) < 60, 'At a 1% chance of 1, about 10 of 1,000 flips give 1 (60 is over 15 standard deviations away)');
}));

test('Double slit: the marker and the spacing change the detections, not only the words (#649)', { timeout: 180_000 }, () => visit(1280, '/learn/double-slit/', async page => {
  const tool = await readyLab(page, { tag: 'qce-double-slit' });
  await tool.locator('canvas').scrollIntoViewIfNeeded();
  // Share of painted pixels in a thin column of the dot plate, y mm from the center.
  const ink = y => tool.locator('canvas').evaluate((el, mm) => {
    const x = Math.round(((mm + 50) / 100) * el.width), h = Math.round(el.height * 0.6), w = Math.max(3, Math.round(el.width * 0.004));
    const d = el.getContext('2d').getImageData(x - (w >> 1), 0, w, h).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++;
    return n / (w * h);
  }, y);
  const landed = () => page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '5,000');
  await landed();
  assert(await ink(2.5) < 0.2 * await ink(0), 'No mark, 0.10 mm: dark at 2.5 mm');
  await setRange(tool, 200);
  await landed();
  assert(await ink(2.5) > 0.5 * await ink(0), 'No mark, 0.20 mm: bright at 2.5 mm');
  await setRange(tool, 100);
  await tool.getByRole('switch', { name: 'Mark which slit' }).press('Space');
  await landed();
  assert(await ink(2.5) > 0.5 * await ink(0), 'Marked: no dark stripe at 2.5 mm');
  assert.match(await tool.locator('.tool-readout').innerText(), /a marker records which slit .* the stripes vanish\./);
}));

test('Qubit: amplitudes, odds, counts and words agree (#649)', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  const tool = await readyLab(page, { tag: 'qce-qubit-vs-bit' });
  const half = tool.getByRole('button', { name: 'Half flip', exact: true }), flip = tool.getByRole('button', { name: 'Flip', exact: true });
  await flip.press('Enter');
  assert.deepEqual(await texts(tool, '[data-amps]', '[data-lane="bit"] [data-odds]', '[data-lane="qubit"] [data-odds]'), ['0 for 0, 1 for 1', '0% for 0, 100% for 1', '0% for 0, 100% for 1']);
  assert.deepEqual(await tool.locator('[data-n]').allInnerTexts(), ['0', '100', '0', '100']);
  await half.press('Enter');
  assert.equal(await tool.locator('[data-amps]').innerText(), '0.5−0.5i for 0, 0.5+0.5i for 1');
  const [bit0, bit1, qubit0, qubit1] = await tool.locator('[data-n]').allInnerTexts();
  assert.deepEqual([Number(bit0) + Number(bit1), Number(qubit0) + Number(qubit1)], [100, 100]);
  assert((await tool.locator('.tool-readout').innerText()).startsWith(`Steps: flip, half flip. Bit: ${bit1} of 100 read 1, odds of 1 are 50%. Qubit: ${qubit1} of 100 read 1, odds of 1 are 50%.`));
}));

test('Superposition: the four views agree away from the middle, and the run counts match the words (#649)', { timeout: 180_000 }, () => visit(390, '/learn/superposition/', async page => {
  const tool = await readyLab(page, { tag: 'qce-four-ways' });
  await setRange(tool, 120);
  assert.deepEqual(await texts(tool, '[data-words]', '[data-ket]', '[data-a]', '[data-b]'), ['25% chance of 0, 75% chance of 1.', '|ψ⟩ ≈ 0.50|0⟩ + 0.87|1⟩', '0.50', '0.87']);
  assert.equal(await tool.locator('[data-gate]').textContent(), 'RY 120°');
  assert.equal(await tool.locator('.dots i.z').count(), Number(await tool.locator('[data-z]').innerText()));
  const run = await readyLab(page, { tag: 'qce-guess-run' });
  await run.getByRole('radio', { name: 'About 500' }).press('Space');
  await run.getByRole('button', { name: 'Run 1,000 shots' }).press('Enter');
  const [zeros, ones, words] = await texts(run, '[data-n="0"]', '[data-n="1"]', '.tool-readout');
  assert.equal(Number(zeros) + Number(ones), 1000);
  assert(words.startsWith('Right.') && words.includes(`${zeros} zeros and ${ones} ones`), words);
}));

test('a stop not in the beginner labs has no Try this and no fold (#591)', { timeout: 180_000 }, () => visit(390, '/learn/bases/', async page => {
  assert.equal(await tryList(page).count(), 0);
  assert.equal(await page.locator('summary', { hasText: 'More controls' }).count(), 0);
  assert.equal(await page.locator('.try').count(), 0);
}));

test('bases: a rounded angle in the picture has "≈", a whole one has not (#655)', { timeout: 180_000 }, () => visit(390, '/learn/bases/', async page => {
  await page.evaluate(() => {
    window.drawn = [];
    const fill = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) { window.drawn.push(text); return fill.call(this, text, ...rest); };
  });
  const tool = await readyLab(page, { tag: 'qce-basis-meter' });
  const slide = (axis, value) => tool.locator(`[data-axis="${axis}"]`).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, String(value));
  const drawn = async text => page.waitForFunction(t => window.drawn.includes(t), text);
  await slide('tilt', 37);
  await drawn('37°');
  // cos⁻¹(sin 37° cos 211°) = 121.05…°
  await tool.locator('input[type="radio"][value="+"]').check();
  await slide('turn', 211);
  await drawn('≈ 121°');
  assert.equal(await page.evaluate(() => window.drawn.includes('121°')), false);
}));

// Guess why names the lab setting that shows the answer (#595), on the seven First steps stops that named none.
// `guess` is the sim's own Guess. `labels` are the quoted names in its why: 'control' is a visible button, slider or radio of the tool, 'text' is visible text in it.
// `shows` does what the why says with every fold closed and checks the answer on the page. Only exact results: no sampled count is asserted.
const why595 = {
  'probabilistic-bits': {
    guess: bitsGuess, labels: { 'Chance of 1': 'control', 'Flip 100': 'control', 'Gave 1': 'text' },
    shows: async (page, tool) => {
      assert.equal(await tool.locator('output').innerText(), '25%', 'The chance of 1 starts at 25%');
      await tool.getByRole('button', { name: 'Flip 100' }).press('Enter');
      assert.match(await tool.locator('.tool-readout').innerText(), /^Flipped 100 more\. 100 flips so far: .* The vector predicts about 75 zeros and 25 ones, give or take 4\.3 each\.$/);
      assert.equal(Number(await tool.locator('[data-n0]').innerText()) + Number(await tool.locator('[data-n1]').innerText()), 100, 'The two piles hold the 100 flips');
    },
  },
  'qubit': {
    guess: qubitGuess, labels: { 'Half flip': 'control', Odds: 'text' },
    shows: async (page, tool) => {
      const half = tool.getByRole('button', { name: 'Half flip', exact: true });
      const odds = lane => tool.locator(`[data-lane="${lane}"] [data-odds]`).innerText();
      await half.press('Enter');
      await half.press('Enter');
      assert.equal(await odds('qubit'), '0% for 0, 100% for 1');
      assert.equal(await odds('bit'), '50% for 0, 50% for 1');
    },
  },
  'superposition': {
    guess: superpositionGuess, labels: { 'Rotate the qubit': 'control', Words: 'text', Ket: 'text' },
    shows: async (page, tool) => {
      const slider = tool.getByRole('slider', { name: 'Rotate the qubit' });
      await slider.press('Home');
      for (let i = 0; i < 90; i++) await page.keyboard.press('ArrowRight');
      assert.equal(await tool.locator('output').innerText(), '90°');
      assert.equal(await tool.locator('[data-words]').innerText(), '50% chance of 0, 50% chance of 1.');
      assert.equal(await tool.locator('[data-ket]').innerText(), '|ψ⟩ ≈ 0.71|0⟩ + 0.71|1⟩');
    },
  },
  'quantum-random': {
    guess: randomGuess, labels: { 'Generate again': 'control', 'Exposed LCG seed': 'control' },
    shows: async (page, tool) => {
      assert.equal(await tool.getByRole('slider', { name: 'Exposed LCG seed' }).inputValue(), '42', 'The seed starts at 42');
      await tool.getByRole('button', { name: 'Generate again' }).press('Enter');
      assert.match(await tool.locator('.tool-readout').innerText(), /^Generate again, 32 bits\. Weak LCG, seed 42: all 32 bits are the same as last time, because the seed fixes them\. Browser crypto: \d+ of 32 match last time\./);
    },
  },
  'bloch': {
    guess: blochGuess, labels: { '|+⟩': 'control', 'Named states': 'text', 'φ, around from |+⟩ toward |+i⟩': 'control' },
    shows: async (page, tool) => {
      const readout = () => tool.locator('.tool-readout').innerText();
      const equator = /on the equator[^.]*\. Its height is z = 0\.00, so the odds are 50% for 0 and 50% for 1\./;
      await tool.getByRole('group', { name: 'Named states' }).getByRole('button', { name: /^\|\+⟩ :/ }).press('Enter');
      assert.match(await readout(), equator);
      await tool.getByRole('slider', { name: /^φ, around from/ }).press('End');
      assert.equal(await tool.locator('[data-out="phi"]').innerText(), '359°');
      assert.match(await readout(), equator, 'Turning φ leaves the odds at 50%');
    },
  },
  'phase': {
    guess: phaseGuess, labels: { 'Relative phase: turn only the amplitude of 1': 'control', '180°': 'control', 'Hadamard gate, then measure': 'text' },
    shows: async (page, tool) => {
      await tool.getByRole('group', { name: 'Set the relative phase to' }).getByRole('button', { name: '180°' }).press('Enter');
      // The readout speaks a moment after the sliders settle.
      await page.waitForFunction(() => /Hadamard gate, then measure: always 1\./.test(document.querySelector('qce-phase-dials .tool-readout').textContent));
      assert.deepEqual([await tool.locator('[data-z="h"]').innerText(), await tool.locator('[data-o="h"]').innerText()], ['0', '100'], 'The Hadamard batch is all 1');
    },
  },
  'interference': {
    guess: interferenceGuess, labels: { 'Phase φ on the way through 1': 'control', '180°': 'control' },
    shows: async (page, tool) => {
      await tool.getByRole('group', { name: 'Set the phase to' }).getByRole('button', { name: '180°' }).press('Enter');
      const readout = await tool.locator('.tool-readout').innerText();
      assert.match(readout, /Result 0: the arrows at 0° and 180° point opposite ways and cancel, to length 0\.00, chance 0%\./);
      assert.match(readout, /Result 1: both arrows point the same way, at \d+°, and add, to length 1\.00, chance 100%\./);
    },
  },
};

// A quoted name of a why: a visible control by its accessible name, or visible text that starts with it.
const named595 = async (tool, label, kind) => {
  if (kind !== 'control') return tool.getByText(new RegExp(`^${rx(label)}`)).first().isVisible();
  const name = new RegExp(`^${rx(label)}(?: ?[,:]|$)`);
  for (const role of ['button', 'slider', 'radio']) {
    const found = tool.getByRole(role, { name });
    if (await found.count()) return found.first().isVisible();
  }
  return false;
};

for (const width of widths) for (const [id, w] of Object.entries(why595)) test(`${width}px /learn/${id}/ Guess why: the sim's text is shown, its quoted names are on the page, and doing it shows the answer (#595)`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const why = w.guess.why;
  assert.doesNotMatch(why, /[—–]/, 'No dashes');
  assert(why.split(/(?<=[.!?])\s+/).length <= 2, 'One or two sentences');
  const quoted = [...new Set((why.match(/"[^"]+"/g) ?? []).map(q => q.slice(1, -1)))];
  assert.deepEqual(quoted.sort(), Object.keys(w.labels).sort(), 'The quoted names are the ones this test expects');
  const guess = page.locator('qce-guess');
  assert.equal(await guess.count(), 1, 'One Guess');
  await guess.locator('summary').click();
  assert.equal(await guess.locator('details p').last().innerText(), why, 'The Guess shows the why of the sim');
  const tool = await readyLab(page, labs591[id]);
  for (const [label, kind] of Object.entries(w.labels)) assert(await named595(tool, label, kind), `"${label}" is visible in the lab`);
  await w.shows(page, tool);
  await checkLayout(page);
}));

// SEO tags and structured data over dist/ (#566): importing registers its tests in this run.
import './seo.test.mjs';

// Site search (#379).
const titles = page => page.locator('#results li').evaluateAll(lis => lis.map(li => [li.querySelector('a').textContent, li.querySelector('a').getAttribute('href'), li.querySelector('span').textContent]));
const status = page => page.locator('#status');
const found = page => page.waitForFunction(() => /result|No page matches|did not load/.test(document.querySelector('#status').textContent));

test('search: the built page is noindex, not in the sitemap, and its index lists only built pages', () => {
  const html = readFileSync(resolve('dist/search/index.html'), 'utf8');
  assert(html.includes('<meta name="robots" content="noindex"'), 'noindex');
  assert(html.includes('<link rel="canonical" href="https://quantumcomputingcentral.com/search/"'), 'canonical without a query');
  assert(!/\/search(\/|-index)/.test(readFileSync(resolve('dist/sitemap.xml'), 'utf8')), 'sitemap lists search');
  const { pages } = JSON.parse(readFileSync(resolve('dist/search-index.json'), 'utf8'));
  const map = readFileSync(resolve('dist/map/index.html'), 'utf8'), words = readFileSync(resolve('dist/words/index.html'), 'utf8');
  for (const { url, kind } of pages) {
    const [path, hash] = url.split('#');
    assert(existsSync(resolve(`dist${path}index.html`)), `${url} is built`);
    if (hash) assert((kind === 'planned' ? map : words).includes(`id="${hash}"`), `${url} has its target`);
  }
  const lessons = pages.filter(p => p.kind === 'lesson').map(p => p.url).sort();
  assert.deepEqual(lessons, readdirSync(resolve('dist/learn')).map(id => `/learn/${id}/`).sort(), 'every built lesson');
});

for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px search by keyboard ${colorScheme} (#379)`, { timeout: 180_000 }, () => visit(width, '/search/', async page => {
  const loaded = [];
  page.on('request', r => { if (r.url().endsWith('/search-index.json')) loaded.push(r.url()); });
  assert.match(await status(page).textContent(), /^Type a word/);
  assert.equal(await page.locator('#results li').count(), 0);
  assert.equal(loaded.length, 0, 'the index waits for the first focus');
  const box = page.getByRole('searchbox', { name: 'Search the site' });
  for (let i = 0; i < 20 && !(await box.evaluate(el => el === document.activeElement)); i++) await page.keyboard.press('Tab');
  await page.keyboard.type('qft');
  await found(page);
  assert.equal(loaded.length, 1, 'loaded once');
  const results = await titles(page);
  assert.deepEqual(results[0], ['Quantum Fourier transform', '/learn/qft/', 'Lesson']);
  assert.equal(await status(page).textContent(), `${results.length} results`);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} search results`);

  await box.fill('BB84');
  assert.deepEqual((await titles(page))[0], ['BB84', '/learn/bb84/', 'Lesson']);
  await box.fill('T1');
  assert.equal((await titles(page))[0][1], '/learn/t1-t2/');
  await box.fill('SCHRODINGER');
  assert.equal((await titles(page))[0][0], 'Schrödinger and Heisenberg pictures');

  await box.fill('<img src=x onerror=alert(1)> zzz');
  assert.equal(await status(page).textContent(), 'No page matches.');
  assert.equal(await page.locator('main img').count(), 0, 'typed text is never HTML');
  assert(await page.getByRole('link', { name: 'All lessons on the map' }).isVisible());
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} search no result`);

  await box.fill('');
  assert.match(await status(page).textContent(), /^Type a word/);
  assert(await page.locator('#elsewhere').isHidden());

  // Tab goes from the box into the first result, and Enter opens it.
  await box.fill('qft');
  await box.focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), '/learn/qft/');
  await page.keyboard.press('Enter');
  await page.waitForURL(url => new URL(url).pathname === '/learn/qft/', { timeout: 5000 });
}, { colorScheme }));

test('search: an address with ?q= searches at once, and a planned result opens its map tile (#379)', { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  // Any stop that is still planned: lessons keep being built, so none is named here. With none left, the index is served with one.
  const index = JSON.parse(readFileSync(resolve('dist/search-index.json'), 'utf8'));
  let planned = index.pages.find(p => p.kind === 'planned');
  if (!planned) {
    planned = index.pages.find(p => p.kind === 'lesson');
    Object.assign(planned, { kind: 'planned', url: `/map/#${planned.id}` });
    await page.route('**/search-index.json', route => route.fulfill({ json: index }));
  }
  const query = planned.title.toLowerCase();
  await page.goto(`${origin}/search/?q=${encodeURIComponent(query)}`);
  await found(page);
  assert.equal(await page.getByRole('searchbox').inputValue(), query);
  assert.deepEqual((await titles(page)).find(t => t[1] === planned.url), [planned.title, planned.url, 'Planned']);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://quantumcomputingcentral.com/search/');
  await page.locator(`#results a[href="${planned.url}"]`).click();
  await page.locator(`#${planned.id}`).waitFor({ state: 'visible' });
}));

test('search: a failed load says so, links to the map and tries again (#379)', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  try {
    let fail = true;
    await page.route('**/search-index.json', route => fail ? route.abort() : route.continue());
    await page.goto(origin + '/search/');
    await page.getByRole('searchbox').fill('qft');
    await found(page);
    assert.match(await status(page).textContent(), /^Search did not load\./);
    assert(await page.getByRole('link', { name: 'All lessons on the map' }).isVisible());
    fail = false;
    await page.getByRole('searchbox').fill('qft ');
    await page.waitForFunction(() => /results/.test(document.querySelector('#status').textContent));
  } finally { await page.close(); }
});

for (const width of widths) test(`search: ${width}px without JavaScript shows a sentence and two links (#379)`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/search/');
    const main = page.locator('main');
    // Playwright's text and role finders skip <noscript>, so it is read by selector.
    const note = main.locator('noscript p');
    assert(await note.isVisible());
    assert.match(await note.innerText(), /^Search needs JavaScript\./);
    assert(await note.locator('a[href="/map/"]').isVisible());
    assert(await note.locator('a[href="/words/"]').isVisible());
    assert.equal(await page.locator('input:visible').count(), 0);
    assert(!(await main.innerText()).includes('Type a word'));
    await checkLayout(page);
  } finally { await page.close(); }
});

test('search: results at 320px with 200% text do not overflow (#379)', { timeout: 180_000 }, () => visit(320, '/search/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await page.getByRole('searchbox').fill('a');
  await page.getByRole('searchbox').fill('quantum');
  await found(page);
  await checkLayout(page);
  await checkAxeFromTop(page, '320px search results, text 200%');
}));

// #349, #352: the word pages. Four of them at every width and both themes, then all of them with large text.
const wordPages = readdirSync(resolve('src/content/words')).map(f => f.replace(/\.md$/, ''));
for (const colorScheme of ['light', 'dark']) for (const width of widths) for (const slug of ['born-rule', 'ket', 'coherence-time', 'quantum-register']) {
  test(`${width}px /words/${slug}/ ${colorScheme} (#349)`, { timeout: 180_000 }, () => visit(width, `/words/${slug}/`, async page => {
    assert.deepEqual(await page.locator('main h2').allInnerTexts(), ['Notation and assumptions', 'Example', 'Common mistake', 'Lessons', 'Sources']);
    assert.equal(await page.locator('.katex-error').count(), 0);
    assert(await page.locator('[aria-labelledby="lessons-h"] a').count() > 0, 'links a lesson');
    assert(await page.locator('[aria-labelledby="sources-h"] a[href^="https://"]').count() > 0, 'links a source');
    await checkLayout(page);
    await checkAxeFromTop(page, `${width}px ${colorScheme} ${slug}`);
    // Keyboard: Tab reaches the link back to the glossary, Enter follows it, and the glossary links here.
    const back = page.locator('main .page-head a');
    for (let i = 0; i < 20 && !(await back.evaluate(el => el === document.activeElement)); i++) await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForURL(url => new URL(url).pathname === '/words/');
    const link = page.locator(`.letters a[href="/words/${slug}/"]`);
    await link.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(url => new URL(url).pathname === `/words/${slug}/`);
  }, { colorScheme }));
}

for (const width of widths) test(`${width}px /words/ dark (#349)`, { timeout: 180_000 }, () => visit(width, '/words/', async page => {
  await checkAxe(page, `${width}px dark /words/`);
  await glossaryPage(page, width);
}, { colorScheme: 'dark' }));

for (const slug of wordPages) test(`320px /words/${slug}/ with 200% text does not overflow (#352)`, { timeout: 180_000 }, () => visit(320, `/words/${slug}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await checkLayout(page);
  await checkAxeFromTop(page, `320px ${slug}, text 200%`);
}));

test('search: a word with its own page opens that page (#349)', { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  await page.getByRole('searchbox', { name: 'Search the site' }).fill('born rule');
  await found(page);
  assert((await titles(page)).some(([title, url]) => title === 'Born rule' && url === '/words/born-rule/'));
}));

// The two tools on /tools/ (#376, #381): by keyboard at every width in both themes.
const viewsTool = page => page.locator('qce-state-views');
const golfTool = page => page.locator('qce-gate-golf');
const press = (tool, name) => tool.getByRole('button', { name, exact: true }).press('Enter');
async function playViews(page) {
  const tool = viewsTool(page), say = tool.getByRole('status');
  await press(tool, 'H');
  await press(tool, 'T');
  await press(tool, 'H');
  assert.equal(await tool.locator('[data-ket]').innerText(), 'cos(π/8)|0⟩ − i sin(π/8)|1⟩');
  assert.deepEqual(await tool.locator('[data-cell]').allInnerTexts(), ['(2+√2)/4', 'i√2/4', '−i√2/4', '(2−√2)/4']);
  assert.equal(await tool.locator('[data-words] li').first().innerText(), 'Chance of reading 0: (2+√2)/4 (about 85.36%).');
  assert.equal(await tool.getByRole('img').getAttribute('aria-label'), 'Circuit: start at 0, then H, then T, then H.');
  assert.match(await say.innerText(), /^Gates: H, T, H\./);
  await press(tool, 'S');
  await press(tool, 'X');
  assert.equal(await say.innerText(), 'At most 4 gates fit here. Use Undo or Reset first.');
  assert.equal(await tool.locator('svg text.gate').count(), 4);
  await press(tool, 'Undo');
  assert.equal(await tool.locator('svg text.gate').count(), 3);
  await press(tool, 'Reset');
  assert.equal(await tool.locator('[data-ket]').innerText(), '|0⟩');
}
async function playGolf(page) {
  const tool = golfTool(page), say = tool.getByRole('status'), pick = tool.getByRole('combobox', { name: 'Challenge' });
  const q = n => tool.getByRole('group', { name: `Gates on wire q${n}` });
  assert.equal(await tool.getByRole('group', { name: 'Gates on both wires' }).count(), 0, 'One wire: no CNOT to choose');
  assert.equal(await q(1).count(), 0);
  await press(q(0), 'H');
  await press(q(0), 'Z');
  await press(q(0), 'H');
  assert.equal(await say.innerText(), 'Reached. Gates used: 3. Fewest possible: 1. Try again with fewer.');
  await press(tool, 'Reset');
  await press(q(0), 'X');
  await press(q(0), 'Z'); // -|1>: a global phase still counts
  assert.equal(await say.innerText(), 'Reached. Gates used: 2. Fewest possible: 1. Try again with fewer.');
  await pick.selectOption('bell');
  assert.equal(await say.innerText(), 'Not reached yet. Gates used: 0. Fewest possible: 2.');
  await press(tool, 'Undo');
  assert.equal(await say.innerText(), 'There is nothing to undo.');
  await press(q(0), 'H');
  await press(tool, 'CNOT: control q0, target q1');
  assert.equal(await say.innerText(), 'Reached. Gates used: 2. Fewest possible: 2. You used the fewest.');
  assert.equal(await tool.locator('[data-state]').innerText(), '(1/√2)|00⟩ + (1/√2)|11⟩');
  await press(tool, 'Undo');
  assert.equal(await tool.locator('[data-state]').innerText(), '(1/√2)|00⟩ + (1/√2)|10⟩');
  for (let i = 0; i < 10; i++) await press(q(1), 'T');
  assert.equal(await say.innerText(), 'At most 10 gates fit here. Use Undo or Reset first.');
  assert.equal(await tool.locator('svg text.gate').count(), 10);
}
async function smallTargets(page) {
  return page.locator('main button:visible, main select:visible, main a:visible').evaluateAll(els => els.map(el => el.getBoundingClientRect()).filter(r => r.width < 24 || r.height < 24).length);
}
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px tools by keyboard ${colorScheme} (#376, #381)`, { timeout: 180_000 }, () => visit(width, '/tools/', async page => {
  await playViews(page);
  await playGolf(page);
  assert.equal(await smallTargets(page), 0, 'Every control is 24px or more');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} tools after play`);
}, { colorScheme }));

test('tools: 320px with 200% text, played to the longest circuit, does not overflow (#376, #381)', { timeout: 180_000 }, () => visit(320, '/tools/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await playViews(page);
  for (const g of ['H', 'T', 'H', 'T']) await press(viewsTool(page), g);
  await playGolf(page);
  await checkLayout(page);
  await checkAxeFromTop(page, '320px tools played, text 200%');
}));

for (const width of widths) test(`tools: ${width}px without JavaScript says so (#376, #381)`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/tools/');
    const notes = page.locator('main noscript p');
    assert.equal(await notes.count(), 2);
    for (const note of await notes.all()) assert.match(await note.innerText(), /^Turn on JavaScript/);
    assert.equal(await page.locator('main button:enabled').count(), 0);
    await checkLayout(page);
  } finally { await page.close(); }
});

// /evidence/ (#345, #344): search and filters by keyboard at every width in both themes, and links that land.
const shownRecords = page => page.locator('.record:visible').evaluateAll(els => els.map(el => el.id));
async function useEvidence(page) {
  const all = await page.locator('.record').count();
  assert(all >= 37);
  const found = page.locator('#found'), q = page.getByRole('searchbox', { name: 'Search the records' });
  const status = page.getByRole('combobox', { name: 'Status' }), kind = page.getByRole('combobox', { name: 'Kind' });
  await q.focus();
  await page.keyboard.type('qqqq');
  assert.deepEqual(await shownRecords(page), []);
  assert.equal(await found.innerText(), 'No record matches.');
  assert.equal(await page.locator('.part:visible').count(), 0, 'An empty part is hidden');
  await q.fill('grover');
  assert((await shownRecords(page)).includes('grover-optimal-fixed-queries'));
  assert.equal(await found.innerText(), `${(await shownRecords(page)).length} of ${all} records`);
  await q.fill('');
  await status.selectOption('FALSE');
  assert.deepEqual(await shownRecords(page), ['low-rank-unrestricted-normalized-sampling']);
  assert.match(await page.locator('#low-rank-unrestricted-normalized-sampling .warn').innerText(), /^This statement is false\. Replaced by/);
  // The replacement is filtered away: following the link must still show it.
  await page.locator('#low-rank-unrestricted-normalized-sampling .warn a').press('Enter');
  await page.locator('#low-rank-column-space-normalized-sampling').waitFor();
  assert.equal(await status.inputValue(), '');
  await status.selectOption('UNRESOLVED');
  assert.deepEqual(await shownRecords(page), ['np-in-bqp']);
  await status.selectOption('');
  await kind.selectOption('estimate');
  assert.deepEqual((await shownRecords(page)).sort(), ['rcs-sycamore-2019-classical-estimate', 'resource-gidney-2025-rsa2048']);
  await page.getByRole('button', { name: 'Clear' }).press('Enter');
  assert.equal((await shownRecords(page)).length, all);
  assert.equal(await found.innerText(), '');
  const missing = await page.locator('main a[href^="#"]').evaluateAll(as => as.map(a => a.getAttribute('href')).filter(h => !document.getElementById(h.slice(1))));
  assert.deepEqual(missing, [], 'Every link on the page has its target');
  // What we worked out and what the paper prints, side by side.
  assert.match(await page.locator('#surface-code-willow-2024-below-threshold').innerText(), /We get 2\.137; the paper prints 2\.14\./);
  assert.match(await page.locator('#rcs-sycamore-2019-xeb').innerText(), /We get 0\.206; the paper prints 0\.21\./);
  // A source is named by its title, which is the link; our registry key is not shown.
  const source = page.locator('#surface-code-willow-2024-below-threshold').getByRole('link', { name: 'Quantum error correction below the surface code threshold' });
  assert.match(await source.getAttribute('href'), /^https:\/\/arxiv\.org\/pdf\/2408\.13687v1/);
  assert.doesNotMatch(await page.locator('main').innerText(), /google-2024-threshold|watrous-tqi/);
  assert.match(await page.locator('#np-in-bqp .warn').innerText(), /^Nobody has proved or disproved this statement\.$/);
  const lessonLinks = await page.locator('main a[href^="/learn/"]').evaluateAll(as => as.map(a => a.getAttribute('href')));
  assert(lessonLinks.length >= all);
  for (const h of lessonLinks) assert(lessonRoutes.includes(h), `no lesson page ${h}`);
  const small = await page.locator('main input:visible, main select:visible, main button:visible, main h3 a:visible, main .jump a:visible').evaluateAll(els => els.map(el => el.getBoundingClientRect()).filter(r => r.width < 24 || r.height < 24).length);
  assert.equal(small, 0, 'Every control is 24px or more');
}
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px evidence by keyboard ${colorScheme} (#345, #344)`, { timeout: 180_000 }, () => visit(width, '/evidence/', async page => {
  await useEvidence(page);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} evidence after search`);
}, { colorScheme }));

test('evidence: 320px with 200% text does not overflow (#345, #344)', { timeout: 180_000 }, () => visit(320, '/evidence/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await useEvidence(page);
  await checkLayout(page);
  await checkAxeFromTop(page, '320px evidence, text 200%');
}));

for (const width of widths) test(`evidence: ${width}px without JavaScript shows every record and no dead controls (#345, #344)`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/evidence/#eastin-knill');
    assert.equal(await page.locator('.record:visible').count(), await page.locator('.record').count());
    assert.equal(await page.locator('main input:visible, main select:visible, main button:visible').count(), 0);
    assert(await page.locator('#eastin-knill').evaluate(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }), 'The anchor lands on its record');
    await checkLayout(page);
  } finally { await page.close(); }
});

for (const width of widths) test(`evidence: a lesson links to its records, ${width}px (#345, #344)`, { timeout: 180_000 }, () => visit(width, '/learn/bbbv/', async page => {
  const links = page.getByRole('region', { name: 'Proofs and results' }).getByRole('link');
  assert.deepEqual((await links.evaluateAll(as => as.map(a => a.getAttribute('href')))).sort(), ['/evidence/#grover-optimal-fixed-queries', '/evidence/#search-query-lower-bound']);
  await checkLayout(page);
  await links.first().press('Enter');
  await page.waitForURL(url => new URL(url).pathname === '/evidence/', { timeout: 5000 });
  assert(await page.locator('.record:target').isVisible());
}));

// /audits/ (#617): the printed numbers are worked out here from the data file on its own, and the filter works by keyboard.
const auditLog = JSON.parse(readFileSync(resolve('docs/audits/log.json'), 'utf8'));
test('audit log: every number in In short, Still open and the timeline is the one in log.json (#617)', { timeout: 180_000 }, () => visit(1280, '/audits/', async page => {
  const all = auditLog.lessons, count = pick => all.filter(pick).length;
  // A lesson added after the rounds has round null; waiting: those with no review on record.
  const rounds = Object.values(auditLog.rounds), upTo12 = count(l => l.round !== null && l.round <= 12);
  const readAgain = count(l => l.round !== null && (l.round <= 12 || l.full_read));
  const waiting = count(l => l.latest_kind === null), after12 = count(l => l.round > 12);
  const day = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const fact = key => page.locator(`[data-fact="${key}"]`).innerText();
  assert.equal(await fact('reports'), `${count(l => l.report)} of ${all.length}`);
  // An audit with no review yet has a date too.
  const dates = all.flatMap(l => [l.first_audit, l.latest_check]).filter(Boolean).sort();
  const first = day(dates[0]), latest = day(dates.at(-1));
  assert.equal(await fact('checks'), `${first.split(', ')[1] === latest.split(', ')[1] ? first.split(', ')[0] : first} to ${latest}`);
  assert((await fact('second')).startsWith(`${readAgain} lessons. The other ${all.length - readAgain - waiting} had a narrower review.`));
  assert.match(await fact('changed'), new RegExp(`^${count(l => l.changed_after_audit)} lessons\\.`));
  const unknown = count(l => l.changed_since_check === null);
  assert.equal(await fact('since'), `${count(l => l.changed_since_check === true)} lessons.${unknown ? ` For ${unknown} more, no checked version was recorded, so we cannot tell.` : ''}`);
  assert.match(await fact('sent'), new RegExp(`^At least ${rounds.filter(r => r.ticket_sent_back).length} of the ${rounds.length} rounds\\.`));
  const open = await page.locator('#open').innerText();
  const queued = count(l => l.round !== null && l.record === 'queued');
  if (queued) assert.match(open, new RegExp(`For ${queued} ${queued === 1 ? 'lesson' : 'lessons'} the review passed`));
  else assert.doesNotMatch(open, /still says .queued./);
  assert.match(open, new RegExp(`cannot open ${auditLog.access_limits} links`));
  const timeline = await page.locator('#timeline').innerText(), n = x => x.toLocaleString('en-GB');
  for (const want of [
    `First audit of ${upTo12} lessons`, `First audit of ${after12} more lessons`,
    `${upTo12} lessons (rounds 1 to 12) had a second read`,
    `${count(l => [13, 14, 15].includes(l.round))} lessons (rounds 13 to 15) passed review`,
    `checked on ${count(l => l.round > 12 && (l.follow_up || l.latest_kind === 'changed_parts'))} lessons of rounds 13 to 22`,
    `${count(l => [16, 17, 18, 20].includes(l.round))} lessons (rounds 16, 17, 18 and 20)`,
    `${count(l => l.dec22 === 'changed')} lessons had changed. ${count(l => l.dec22 === 'unchanged')} had not`,
    `${n(auditLog.reading_links.uses)} uses of ${n(auditLog.reading_links.pages)} files or pages`,
    `${count(l => [19, 21, 22].includes(l.round))} lessons (rounds 19, 21 and 22)`,
  ]) assert(timeline.includes(want), `Timeline says ${want}`);
  // One row for lessons read again in full, and none when there are none.
  const again = count(l => l.full_read);
  assert.equal(timeline.includes('read again in full.'), again > 0);
  if (again) assert.match(timeline, new RegExp(`${again} ${again === 1 ? 'lesson' : 'lessons'} of rounds? [\\d, and]+ (was|were) read again in full\\.`));
  assert.equal(await page.locator('#lessons tbody tr').count(), all.length);
  // The table is left out: its cells are lesson names, and one is "Certifying quantum devices".
  const prose = await page.locator('main').evaluate(main => { const copy = main.cloneNode(true); copy.querySelector('table').remove(); return copy.textContent; });
  assert.doesNotMatch(prose, /certif|guarantee|verified by experts|\u2014|Claude|Anthropic|GPT|OpenAI|Sonnet|Opus|Fable/i);
}));

async function useAuditLog(page) {
  const rows = page.locator('#lessons tbody tr'), shown = page.locator('#lessons tbody tr:visible'), found = page.locator('#found');
  const all = await rows.count(), changed = auditLog.lessons.filter(l => l.changed_since_check === true).length;
  const q = page.getByRole('searchbox', { name: 'Search the lessons' });
  const only = page.getByRole('checkbox', { name: 'Only changed since the latest check' });
  await q.focus();
  await page.keyboard.type('qqqq');
  assert.equal(await shown.count(), 0);
  assert.equal(await found.innerText(), 'No lesson matches.');
  await q.fill('grover');
  const hits = await shown.count();
  assert(hits > 0 && hits < all);
  assert.equal(await found.innerText(), `${hits} of ${all} lessons`);
  await q.fill('');
  await page.keyboard.press('Tab');
  assert(await only.evaluate(el => el === document.activeElement), 'Tab goes from search to the filter');
  await page.keyboard.press('Space');
  assert.equal(await shown.count(), changed);
  assert.deepEqual(await shown.locator('td:nth-of-type(4)').allInnerTexts(), Array(changed).fill('Yes'));
  await page.getByRole('button', { name: 'Clear' }).press('Enter');
  assert.equal(await shown.count(), all);
  assert.equal(await found.innerText(), '');
  assert.equal(await page.locator('#timeline summary').first().evaluate(el => getComputedStyle(el).display), 'list-item', 'The marker shows that it opens');
  const baselines = await page.locator('#lessons tbody tr').first().evaluate(row => [...row.children].map(cell => {
    const text = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT).nextNode(), range = document.createRange();
    range.selectNodeContents(text);
    return Math.round(range.getClientRects()[0].top);
  }));
  assert(Math.max(...baselines) - Math.min(...baselines) <= 2, `One text line, got tops ${baselines}`);
  await page.locator('#timeline summary').first().press('Enter');
  assert(await page.locator('#timeline details[open] a').first().isVisible());
  const small = await page.locator('main input:visible, main button:visible, main summary:visible, main .jump a:visible, main .links a:visible, main tbody a:visible').evaluateAll(els => els.map(el => el.getBoundingClientRect()).filter(r => r.width < 24 || r.height < 24).length);
  assert.equal(small, 0, 'Every control is 24px or more');
}
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px audit log by keyboard ${colorScheme} (#617)`, { timeout: 180_000 }, () => visit(width, '/audits/', async page => {
  await useAuditLog(page);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} audit log after filter`);
}, { colorScheme }));

test('audit log: without JavaScript every lesson shows and there are no dead controls (#617)', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/audits/');
    assert.equal(await page.locator('#lessons tbody tr:visible').count(), auditLog.lessons.length);
    assert.equal(await page.locator('main input:visible, main button:visible').count(), 0);
    await checkLayout(page);
  } finally { await page.close(); }
});

// The six practice tools (#629), one row each: by keyboard, a wrong answer, then the whole tool done right, then Reset.
// k.press focuses a control and presses a key, k.type replaces the text of a box, k.says reads the status.
const practice = [
  { lesson: 'uncomputation', tool: 'qce-order-steps', async run({ t, k }) {
    await k.press(t.getByRole('button', { name: 'Check my order' }));
    await k.says(/^Not yet\./);
    for (const at of [2, 1, 2]) await k.press(t.locator('.cards li').nth(at).locator('[data-move="up"]'));
    await k.press(t.getByRole('button', { name: 'Check my order' }));
    await k.says(/^Right\./);
  } },
  { lesson: 'phase-kickback', tool: 'qce-find-step', async run({ t, k }) {
    for (const [line, message] of [[0, /^This line is right/], [3, /^Yes,/]]) {
      await k.press(t.getByRole('radio').nth(line), 'Space');
      await k.press(t.getByRole('button', { name: 'Check this line' }));
      await k.says(message);
    }
  } },
  { lesson: 'shor', tool: 'qce-finish-example', async run({ t, k }) {
    const next = () => k.press(t.getByRole('button', { name: 'Next round' }));
    const answer = async (values) => {
      const boxes = t.locator('[data-round]:not([hidden]) input[type="text"]');
      for (const [i, value] of values.entries()) await k.type(boxes.nth(i), value);
      await k.press(boxes.last());
    };
    await next();
    await answer(['34', '5']);
    await k.says(/does not divide 35/);
    await answer(['5', '7']);
    await k.says(/^Right\./);
    for (const values of [['25', '3', '13'], ['4', '34', '11', '5']]) {
      await next();
      await answer(values);
      await k.says(/^Right\./);
    }
    await next();
    await k.press(t.locator('[data-round]:not([hidden]) input').first(), 'Space');
    await k.press(t.getByRole('button', { name: 'Check', exact: true }));
    await k.says(/^Right\./);
  } },
  { lesson: 'bell-test', tool: 'qce-name-reason', async run({ t, k }) {
    const pick = async (reason) => {
      await k.press(t.locator('[data-line]:not([hidden]) input').nth(reason), 'Space');
      await k.press(t.getByRole('button', { name: 'Check' }));
    };
    await pick(0);
    await k.says(/^Not the reason for line 1\./);
    for (const [line, reason] of [2, 4, 0, 3, 1].entries()) {
      if (line) await k.press(t.getByRole('button', { name: 'Next line' }));
      await pick(reason);
      await k.says(/^Right\./);
    }
  } },
  { lesson: 'gottesman-knill', tool: 'qce-sort-cases', async run({ t, k }) {
    const pick = (card, bin) => k.press(t.locator('fieldset').nth(card).getByRole('radio').nth(bin), 'Space');
    const check = () => k.press(t.getByRole('button', { name: 'Check my sorting' }));
    const why = (card) => t.locator('fieldset').nth(card).locator('.why').textContent();
    await pick(1, 0);
    await check();
    await k.says(/^0 of 1 right\. 5 not picked\./);
    assert.match(await why(1), /^Not so\. It is not covered:/);
    for (const [card, bin] of [0, 1, 0, 1, 1, 1].entries()) await pick(card, bin);
    assert.equal(await why(1), '', 'a new pick removes the old verdicts');
    await check();
    await k.says(/^6 of 6 right\./);
    assert.match(await why(2), /^Right\. It is covered: the theorem/);
  } },
  { lesson: 'hermitian-matrices', tool: 'qce-break-claim', async run({ t, k }) {
    const select = (i) => t.locator('[data-claim]:not([hidden]) select').nth(i);
    const check = () => k.press(t.locator('[data-claim]:not([hidden]) [type="submit"]'));
    const next = () => k.press(t.getByRole('button', { name: 'Next claim' }));
    const none = () => k.press(t.locator('[data-claim]:not([hidden]) [data-do="none"]'));
    await none();
    await k.says(/Try X and Z/);
    await k.type(select(0), 'X');
    await k.type(select(1), 'Z');
    await check();
    await k.says(/^Yes, this breaks it/);
    await next();
    await k.type(select(0), 'T');
    await check();
    await k.says(/^Yes, this breaks it/);
    await next();
    await none();
    await k.says(/^Yes:/);
  } },
];
for (const { lesson, tool, run } of practice) test(`practice tool by keyboard at 320px: ${lesson} (#629)`, { timeout: 180_000 }, () => visit(320, `/learn/${lesson}/`, async page => {
  const t = page.locator(tool), status = t.locator('[role="status"]');
  const k = {
    press: async (control, key = 'Enter') => { await control.focus(); await page.keyboard.press(key); },
    type: async (control, text) => {
      await control.focus();
      if (await control.evaluate(e => e.tagName !== 'SELECT')) await page.keyboard.press('ControlOrMeta+a');
      await page.keyboard.type(text);
    },
    says: async (message) => assert.match((await status.textContent()).trim(), message),
  };
  // What a reader can change: the card order, the boxes, the picks and the step shown.
  const state = () => t.evaluate(el => [...el.querySelectorAll('li[data-key], input, select, h3, .why')]
    .filter(e => e.matches('li') || e.offsetParent)
    .map(e => e.matches('li') ? e.dataset.key : e.matches('h3, .why') ? e.textContent : e.type === 'radio' ? e.checked : e.value).join());
  const start = await state();
  assert.equal(await status.count(), 1);
  await run({ t, k });
  await checkLayout(page);
  await k.press(t.getByRole('button', { name: 'Reset' }));
  assert.equal(await state(), start, 'Reset gives the start state');
  await k.says(/^$/);
  await t.locator('summary').press('Enter');
  assert.equal(await t.locator('summary').evaluate(e => getComputedStyle(e).display), 'list-item', 'The marker shows that it opens');
  await checkLayout(page);
  await checkAxeFromTop(page, `practice tool ${lesson}`);
  // As the all-lessons sweep does: root 200% must not make the page scroll sideways.
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await checkLayout(page);
  assert.deepEqual(await page.evaluate(() => [Object.keys(localStorage).filter(key => key !== 'qce-depth'), Object.keys(sessionStorage), document.cookie, location.search + location.hash]), [[], [], '', '']);
}));
