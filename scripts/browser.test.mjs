// Browser regression gate for the built Astro site. Runs with Node's existing test runner.
import { availableParallelism } from 'node:os';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { createRequire } from 'node:module';
import { before, after, test } from 'node:test';
import { chromium, webkit } from 'playwright';
import axe from 'axe-core';
// The Guess of seven First steps sims, for the why test.
import { guess as bitsGuess } from '../src/lib/sims/probabilistic-bits.ts';
import { guess as qubitGuess } from '../src/lib/sims/qubit.ts';
import { guess as superpositionGuess } from '../src/lib/sims/superposition.ts';
import { guess as randomGuess } from '../src/lib/sims/quantum-random.ts';
import { guess as blochGuess, pointOf, camera, project } from '../src/lib/sims/bloch.ts';
import { guess as phaseGuess } from '../src/lib/sims/phase.ts';
import { guess as interferenceGuess } from '../src/lib/sims/interference.ts';
// The timeline's own list, for its filter test.
import { events, kindLabel } from '../src/lib/timeline.ts';

const widths = [320, 390, 768, 1280];
const levels = ['kid', 'student', 'engineer'];
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const routes = ['/', '/map/', '/mindmap/', '/words/', '/timeline/', '/faq/', '/search/', '/tools/', '/privacy/', '/blog/', '/blog/why-learn-quantum-now/', '/blog/what-the-nist-post-quantum-standards-change/'];
const lessons = ['binary', 'cnot', 'hadamard', 'measurement', 'private-capacity'];
// A coming lesson may not be named in the curriculum, so an unknown name has no id and is not out.
const isOut = id => !!id && existsSync(resolve('dist/learn', id, 'index.html'));
// A test of one lesson's page is skipped, and only it, when that lesson is not out.
const notOut = path => path.startsWith('/learn/') && !isOut(path.split('/')[2]) && `not out: ${path}`;
// Lesson ids by name, to know which Glossary terms are out.
const titleIds = new Map([...readFileSync(resolve('docs/curriculum.md'), 'utf8').matchAll(/^\| ([\w-]+) \| ([^|]+?) \|/gm)].map(m => [m[2], m[1]]));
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
function builtHeaders(path = '/*') {
  const text = readFileSync(resolve('dist/_headers'), 'utf8');
  const lines = text.split('\n').filter(l => l.trim() && !l.startsWith('#'));
  const start = lines.indexOf(path);
  assert(start >= 0, `dist/_headers has a ${path} rule`);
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
    const isPage = route.request().resourceType() === 'document';
    try {
      // The preview server drops an idle kept-alive connection now and then: a page, a lab's script or a font is asked for again.
      const response = await route.fetch({ maxRetries: 3 });
      await route.fulfill({ response, ...(isPage && { headers: { ...response.headers(), ...headers } }) });
    } catch (e) {
      // A test may close its page while a file is still on its way. Such a request can also hang until its time is up.
      if (isPage || !page.isClosed() && !/disposed|closed/.test(e.message)) throw e;
    }
  });
}

async function visit(width, route, body, { status = 200, before, ...options } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce', ...options });
  page.setDefaultTimeout(10_000);
  await applyHeaders(page);
  await before?.(page);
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
    // One clear start, the same on every page. The bar and the phone Menu each have one copy of the link.
    const start = await page.locator('body > header nav[aria-label="Main"] a[data-start]').evaluateAll(as => as.map(a => [a.textContent.trim(), a.getAttribute('href')]));
    assert.deepEqual(start, [['Start here', '/learn/probabilistic-bits/'], ['Start here', '/learn/probabilistic-bits/']], 'Header start link says Start here');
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
        .every(el => el.scrollWidth <= el.clientWidth || (el.tabIndex === 0 && /^Scrollable equation( \d+)?$/.test(el.getAttribute('aria-label')))));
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
  assert.equal(await tool.locator('[data-result]').evaluate(e => getComputedStyle(e).visibility), 'hidden', 'held at the start');
  await passGuess(page);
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
  // a pulse can carry several independent optical modes, each a use.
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
// Below 77rem the main links wait in the Menu: open it, then they are the visible copy.
const openMenuIfNarrow = async page => { const button = page.locator('body > header summary'); if (await button.isVisible() && !(await button.evaluate(s => s.parentElement.open))) await button.click(); };
const labChecks = { binary: mathLab, cnot: gateLab, hadamard: hadamardLab, measurement: measurementLab, 'private-capacity': privateCapacityLab };
async function glossaryPage(page, width) {
  // menu name, search with a live count and a clear button, one entry per term.
  assert.match(await page.title(), /^Glossary /);
  assert.equal(await page.locator('h1').innerText(), 'Glossary');
  await openMenuIfNarrow(page);
  const main = page.getByRole('navigation', { name: 'Main' });
  assert.equal(await main.getByRole('link', { name: 'Glossary' }).getAttribute('href'), '/words/');
  assert.equal(await main.getByRole('link', { name: 'Words' }).count(), 0);
  const terms = () => page.$$eval('.letters li', els => els.filter(el => !el.hidden).map(el => el.querySelector('.name').textContent.trim()));
  const letters = () => page.locator('.jump a:visible').allInnerTexts();
  const all = await terms();
  const total = all.length;
  const search = page.getByRole('searchbox', { name: 'Search the glossary' });
  const live = page.locator('#found');
  const clear = page.getByRole('button', { name: 'Clear the search query' });
  assert(await search.isVisible(), 'Search shows once the script runs');
  assert(!(await clear.isVisible()), 'No clear button while the box is empty');
  // One entry per term: the seven extra words that name a stop show once, as the stop (hand-checked list).
  for (const name of ['Clifford gates', 'Controlled gates', 'Density matrices', 'Expectation values', 'Observables', 'Tensor product', 'Threshold']) {
    const once = isOut(titleIds.get(name)) ? 1 : 0;
    assert.equal(all.filter(t => t === name).length, once, `${name} shows once, when its lesson is out`);
    assert.equal(await page.locator('.letters li:not(.plain)').filter({ has: page.getByRole('link', { name, exact: true }) }).count(), once, `${name} links to its stop`);
  }
  for (const name of ['Controlled gate', 'Density matrix', 'Expectation value', 'Observable']) assert(!all.includes(name), `${name} is not listed beside its plural`);
  assert.equal(await page.getByText('Word page coming').count(), 0);
  // Every extra word has its own page.
  assert.equal(await page.locator('.letters li').filter({ has: page.getByText('Definition', { exact: true }) }).count(), 19);
  assert.equal(await page.getByText('No page yet').count(), 0);
  // Search "dens": only matching terms, the count, only the letters that still have terms.
  const outTerms = titles => titles.filter(t => isOut(titleIds.get(t)));
  const dens = outTerms(['Density matrices', 'Superdense coding']), initials = dens.map(t => t[0]);
  await search.fill('dens');
  assert.deepEqual(await terms(), dens);
  assert.equal(await live.innerText(), dens.length ? `${dens.length} of ${total} terms` : 'No term matches.');
  assert.deepEqual(await letters(), initials);
  assert.equal(await page.locator('.letters section:visible').count(), initials.length);
  await checkLayout(page);
  // Accents do not matter.
  await search.fill('schrodinger');
  assert.deepEqual(await terms(), outTerms(['Schrödinger and Heisenberg pictures']));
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
  assert.deepEqual(await terms(), outTerms(['Bell measurement with photons', 'Bell states', 'Bell test (CHSH)']));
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
      // the menu says Glossary and opens /words/.
      await openMenuIfNarrow(page);
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Glossary' }).click();
      await page.waitForURL(url => new URL(url).pathname === '/words/', { timeout: 5000 });
    }
    if (route === '/words/') await glossaryPage(page, width);
    if (route === '/mindmap/') {
      // The description, built from the curriculum, says how many topics there are: the map must draw them all.
      const topics = Number((await page.locator('meta[name="description"]').getAttribute('content')).match(/(\d+) topics/)?.[1]);
      assert(topics > 0, 'The description names the number of topics');
      // a phone shows the topic list first; the zoom map is built when asked for.
      if (width < 640) await page.getByRole('button', { name: 'Open the zoom map' }).press('Enter');
      await page.locator('#mindmap g.markmap-node').first().waitFor();
      assert.equal(await page.locator('#mindmap g.markmap-node[data-depth="2"]').count(), topics, 'The mind map draws every topic');
    }
    if (route === '/map/') {
      const search = page.getByRole('searchbox', { name: 'Search lessons' });
      await search.fill('definitely-not-a-quantum-stop-63');
      assert.equal(await page.locator('.trail li:visible').count(), 0);
      await search.fill('hadamard');
      assert(await page.locator('.trail li:visible').count() > 0);
      await checkLayout(page);
    }
  }));
  for (const lesson of lessons) test(`${width}px /learn/${lesson}/`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
    await checkLevels(page, width, lesson);
    await labChecks[lesson](page);
    await checkLayout(page);
    await checkAxeFromTop(page, `${width}px ${lesson} after lab interaction`);
  }));
}

// Safari's engine has no baseline-source, so there an inline formula has no scroll box of its own unless a script
// marks it. These lessons had formulas wider than a phone.
// A tester without WebKit may skip these. CI may not: there the launch must fail.
const noWebkit = !process.env.CI && !existsSync(webkit.executablePath()) && 'WebKit is not installed: npx playwright install webkit';
for (const lesson of ['circuit-identities', 'controlled-gates', 'info-reconciliation', 'privacy-amplification', 'qkd']) test(`WebKit: ${lesson} Deep dive does not slide sideways, and wide formulas scroll by keyboard`, { timeout: 180_000, skip: noWebkit || notOut(`/learn/${lesson}/`) }, async () => {
  const engine = await webkit.launch();
  try {
    const page = await engine.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(10_000);
    const open = async width => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`${origin}/learn/${lesson}/`);
      await page.locator('input[name="depth"][value="engineer"]').check({ force: true });
      await page.evaluate(() => document.fonts.ready);
    };
    // No formula past the screen, and every box that scrolls can be read to its end by keyboard.
    const formulas = async at => {
      // The script looks again on the frame after a size change.
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 150)))));
      await page.waitForFunction(() => [...document.querySelectorAll('[data-depth="engineer"] .katex')]
        .every(el => el.closest('.lesson-table-scroll') || el.getBoundingClientRect().right <= innerWidth + .5), undefined, { timeout: 5000 })
        .catch(() => assert.fail(`${at}: a formula goes past the screen`));
      const stops = await page.locator('[data-depth="engineer"] .katex').evaluateAll(es => es.filter(el => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && el.getAttribute('role') !== 'region').length);
      assert.equal(stops, 0, `${at}: a box that scrolls has no keyboard stop`);
      for (const box of await page.locator('[data-depth="engineer"] .katex[role="region"]').all()) {
        assert.equal(await box.getAttribute('tabindex'), '0');
        assert.match(await box.getAttribute('aria-label'), /^Scrollable equation( \d+)?$/);
        await box.evaluate(el => { el.scrollLeft = 0; });
        await box.focus();
        assert(await box.evaluate(el => el === document.activeElement), `${at}: the box takes focus`);
        const left = () => box.evaluate(el => el.scrollWidth - el.clientWidth - el.scrollLeft);
        for (let i = 0; i < 200 && await left() > 1; i++) {
          await page.keyboard.press('ArrowRight');
          await delay(30);
        }
        assert(await left() <= 1, `${at}: the end of a formula is reached by keyboard, ${await left()}px short, ${await box.evaluate(el => `${el.scrollLeft} of ${el.scrollWidth - el.clientWidth}, focus ${el === document.activeElement}`)}`);
      }
    };
    for (const width of [320, 375, 390]) {
      await open(width);
      // A still page, as formulas() waits for one: a slide that stays still fails.
      await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, undefined, { timeout: 5000 })
        .catch(async () => assert.fail(`${width}px: the page slides by ${await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)}px`));
      await formulas(`${width}px`);
    }
    // A formula that fits a wide window must be found when the window narrows or the text grows.
    await open(1280);
    for (const [width, size] of [[390, '100%'], [320, '100%'], [1280, '100%'], [320, '200%']]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate(size => { document.documentElement.style.fontSize = size; }, size);
      await formulas(`resized to ${width}px, text ${size}`);
    }
  } finally { await engine.close(); }
});

// Given a level with a formula wider than a phone, when the reader opens it, then it is boxed in that same step, before
// anything is painted: nothing sticks out for a frame.
test('WebKit: circuit-identities Deep dive never sticks out, also at the moment it opens', { timeout: 180_000, skip: noWebkit || notOut('/learn/circuit-identities/') }, async () => {
  const engine = await webkit.launch();
  try {
    const page = await engine.newPage({ viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' });
    await page.goto(`${origin}/learn/circuit-identities/`);
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => {
      document.querySelector('input[name="depth"][value="engineer"]').click();
      return document.documentElement.scrollWidth - innerWidth;
    });
    assert(over <= 0, `the page slides by ${over}px as the level opens`);
  } finally { await engine.close(); }
});
for (const width of widths) for (const colorScheme of ['light','dark']) for (const lesson of ['concatenated-codes','error-suppression','mitigation-zoo','qldpc','transversal-gates']) test(`math scroll ${width}px ${colorScheme} ${lesson}`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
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
    assert.match(await box.getAttribute('aria-label'), /^Scrollable (equation( \d+)?|table)$/);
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
    await tool.getByRole('button', { name: 'Pause' }).press('Enter');
    const paused = await count();
    assert(paused > 0 && paused < 9000);
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await delay(5200);
    assert.equal(await count(), paused, 'No sampling while paused, even on screen');
    await tool.getByRole('button', { name: 'Go on' }).press('Enter');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, paused);
    await checkLayout(page);
    await checkAxe(page, `double slit pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, '/', async page => {
    const tool = page.locator('qce-double-slit');
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('qce-double-slit [data-n]').textContent === '9,000');
    await tool.getByRole('button', { name: 'Add 1,000 dots' }).press('Enter');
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
    await page.locator('qce-guess summary').press('Enter'); // the lesson's slit samples after a guess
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
    await mark.press('Space'); // the marker ends the pause
    assert(await mark.isChecked());
    assert.equal(await pause.innerText(), 'Pause sampling');
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
    await checkLayout(page);
    await checkAxeFromTop(page, `double slit lesson pause ${width} ${colorScheme}`);
  }, { reducedMotion: 'no-preference', colorScheme });
  await visit(width, route, async page => {
    const tool = page.locator('qce-double-slit');
    await page.locator('qce-guess summary').press('Enter');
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
    await page.locator('.topic-tab', { has: page.locator('input[value="math"]') }).click();
    await checkLayout(page);
    await page.locator('.track:visible .row').nth(1).click();
    await checkLayout(page);
    await page.getByRole('searchbox', { name: 'Search lessons' }).fill('gate');
    await checkLayout(page);
    await page.getByRole('searchbox', { name: 'Search lessons' }).fill('');
    await page.evaluate(() => { location.hash = 'no-path'; });
    await checkLayout(page);
    await page.evaluate(() => scrollTo(0, 0));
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
// ONLY=bloch,phase: the tests that walk over all lessons open those alone. A name that is no lesson stops the run.
const only = process.env.ONLY?.split(',');
for (const id of only ?? []) assert(lessonRoutes.includes(`/learn/${id}/`), `ONLY names no built lesson: "${id}"`);
const wanted = route => !only || only.includes(route.split('/')[2]);
const lessonFiles = readdirSync(resolve('src/content/stops')).filter(f => f.endsWith('.mdx')).length;
// A CI push sweeps light only; a local run sweeps both.
const sweepColors = event => event === 'push' ? ['light'] : ['light', 'dark'];
test('all-lessons sweep: light only on a push to main, both colors otherwise', () => {
  assert.deepEqual(sweepColors('push'), ['light']);
  assert.deepEqual(sweepColors('schedule'), ['light', 'dark']);
  assert.deepEqual(sweepColors(undefined), ['light', 'dark']); // a local run
});
for (const width of widths) for (const colorScheme of sweepColors(process.env.GITHUB_EVENT_NAME)) test(`enlarged text, all lessons ${width}px ${colorScheme}`, { timeout: 900_000 }, async () => {
  assert.equal(lessonRoutes.length, lessonFiles, 'Lesson routes come from dist/learn, one per lesson file');
  const failures = [], queue = lessonRoutes.filter(wanted);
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

// Pages that once overflowed at root 200%, with the level that showed it: layout and axe (scroll regions need a keyboard stop).
const enlargedLessons = [
  ['/learn/measurement/', 'student'], ['/learn/partial-measurement/', 'student'], ['/learn/contextuality/', 'student'], ['/learn/schmidt/', 'student'],
  ['/learn/multi-qubit/', 'student'], ['/learn/purification/', 'student'], ['/learn/superposition/', 'student'],
  ['/learn/steering/', 'engineer'], ['/learn/transversal-gates/', 'engineer'], ['/learn/amplitude-amplification/', 'engineer'],
];
for (const colorScheme of ['light', 'dark']) for (const [route, level] of enlargedLessons) test(`enlarged text axe 320px ${colorScheme} ${level} ${route}`, { timeout: 180_000, skip: notOut(route) }, () => visit(320, route, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await pickLevel(page, level);
  // Keyboard stops on scrolling boxes are set by a ResizeObserver after layout: let it run first.
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  await checkLayout(page);
  await checkAxe(page, `enlarged text 320 ${colorScheme} ${level} ${route}`);
}, { colorScheme }));

// At default text the magic-square sheets fit their scroll boxes: no scrolling, no keyboard stop.
for (const width of [320, 390, 1280]) test(`default text magic-square sheets do not scroll ${width}px`, { timeout: 180_000, skip: notOut('/learn/contextuality/') }, () => visit(width, '/learn/contextuality/', async page => {
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  const boxes = await page.locator('qce-magic-square .sheets .lesson-table-scroll').evaluateAll(list => list.map(el => ({ scroll: el.scrollWidth, client: el.clientWidth, table: el.querySelector('table').getBoundingClientRect().width, tab: el.hasAttribute('tabindex') })));
  assert.equal(boxes.length, 2, 'Two answer sheets');
  for (const box of boxes) {
    assert(box.scroll <= box.client && box.table <= box.client + 0.5 && !box.tab, `Sheet scrolls at default text: ${JSON.stringify(box)}`);
  }
  assert.equal(await page.locator('main .lesson-table-scroll[tabindex]').count(), 0, 'No table scroll stops at default text');
  await checkLayout(page);
}));

// At default text inline math in a table must not make a scroll box scroll (either axis), or the browser adds a Tab stop.
// Only at 320px the weights table is wider than the screen: it scrolls sideways with its own labeled stop.
for (const width of [320, 390, 1280]) test(`default text transversal-gates scroll boxes ${width}px`, { timeout: 180_000, skip: notOut('/learn/transversal-gates/') }, () => visit(width, '/learn/transversal-gates/', async page => {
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
for (const [route, width] of atomicCases) test(`default text keeps short values whole ${width}px ${route}`, { timeout: 180_000, skip: notOut(route) }, () => visit(width, route, async page => {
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

// All lessons. Built lessons are the pages in dist/learn; expected values come from there
// and from docs/curriculum.md, not from the page's own attributes.
const builtIds = new Set(lessonRoutes.map(r => r.split('/')[2]));
const firstSteps = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
  .find(r => r.startsWith('| First steps |')).split('|')[2].split(',').map(x => x.trim());

// Flat buttons and the new type: sizes and colors are written out by hand, not read from the stylesheet.
const channels = rgb => rgb.match(/[\d.]+/g).slice(0, 3).map(Number);
const contrast = (a, b) => {
  const light = rgb => { const v = channels(rgb).map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + .05) / (lo + .05);
};
const buttonColours = {
  light: { rest: 'rgb(255, 173, 114)', hover: 'rgb(255, 195, 151)' },
  dark: { rest: 'rgb(255, 173, 114)', hover: 'rgb(255, 195, 151)' },
};
for (const colorScheme of ['light', 'dark']) test(`buttons are flat, 48px high and readable ${colorScheme}`, { timeout: 180_000 }, () => visit(1280, '/map/', async page => {
  await page.emulateMedia({ colorScheme });
  const look = el => el.evaluate(b => { const s = getComputedStyle(b); return { height: b.getBoundingClientRect().height, bg: s.backgroundColor, color: s.color, image: s.backgroundImage, shadow: s.textShadow, box: s.boxShadow }; });
  for (const [name, button] of [['main', page.locator('.start a.btn')], ['small', page.locator('qce-quantum-coins button.btn-sm:not(.btn-line)')]]) {
    // The small one is in a lesson's lab.
    if (name === 'small') await page.goto(`${origin}/learn/quantum-random/`);
    for (const state of ['rest', 'hover']) {
      if (state === 'hover') await button.hover(); else await page.mouse.move(0, 0);
      const b = await look(button);
      assert.deepEqual([b.bg, b.color, b.image, b.shadow, b.box], [buttonColours[colorScheme][state], 'rgb(8, 24, 37)', 'none', 'none', 'none'], `${name} button, ${state}`);
      assert(contrast(b.color, b.bg) >= 4.5, `${name} ${state} contrast ${contrast(b.color, b.bg)}`);
      assert(b.height >= 48, `${name} button is ${b.height}px high`);
    }
  }
}));

test('type: one sans font, body and lesson sizes, bold headings, labels in normal case', { timeout: 180_000 }, () => visit(1280, '/learn/superposition/', async page => {
  const type = selector => page.locator(selector).filter({ visible: true }).first().evaluate(el => { const s = getComputedStyle(el); return [s.fontFamily.split(',')[0].replaceAll('"', ''), s.fontSize, s.fontWeight, s.textTransform, s.letterSpacing, parseFloat(s.lineHeight) / parseFloat(s.fontSize)]; });
  const [, size, , , , leading] = await type('body');
  assert.equal(size, '17px');
  assert(Math.abs(leading - 1.55) < .01, `body line height ${leading}`);
  const lesson = await type('.depth');
  assert.equal(lesson[1], '18px');
  assert(Math.abs(lesson[5] - 1.6) < .01, `lesson line height ${lesson[5]}`);
  assert.equal((await type('h1'))[2], '700');
  assert.deepEqual((await type('.label')).slice(0, 5), ['Hanken Grotesk', '15px', '600', 'none', 'normal']);
  // A counting number keeps its width: every digit is as wide as every other.
  const widths = await page.locator('.doto').first().evaluate(el => ['111111', '000000'].map(digits => { const probe = el.appendChild(document.createElement('span')); probe.textContent = digits; const w = probe.getBoundingClientRect().width; probe.remove(); return w; }));
  assert(Math.abs(widths[0] - widths[1]) < .1, `Tabular numerals: ${widths.join(' != ')}`);
}));

// All lessons: the start block.
for (const width of widths) test(`map new-here block, and its link shows the First steps line ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const block = page.locator('.start');
  assert.equal(await block.count(), 1);
  assert.match(await block.innerText(), /^New here\?/);
  assert.match(await block.innerText(), /First steps/);
  assert.equal(await block.locator('a.btn').getAttribute('href'), `/learn/${firstSteps[0]}/`);
  const index = paths.find(p => p.name === 'First steps').index;
  const check = async () => {
    assert(await page.locator(`input[name="path-${firstTopic}"][value="${index}"]`).isChecked());
    assert.deepEqual(await page.locator(`.track[data-line="${index}"] .trail li:visible`).evaluateAll(es => es.map(e => e.dataset.stop)), firstSteps);
    assert.equal(await page.evaluate(() => (document.activeElement.closest('.row') ?? document.activeElement).querySelector('label').textContent.trim()), 'First steps', 'focus moves to the path');
  };
  await pickTopic(page, topics.at(-1).id);
  await page.locator('.start a[data-show-line]').click();
  await check();
  await page.goto(`${origin}/map/?line=First+steps`); // the same link on a fresh load
  await check();
  await page.evaluate(axe.source);
  await checkLayout(page);
  await checkAxeFromTop(page, `map default ${width}`);
}));

// The answer line and the meta description say how many lessons are out, never how many are to come.
for (const width of widths) test(`map heading says how many lessons are out ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const all = builtIds.size === topicOfLesson.size;
  const answer = await page.locator('.page-head .answer').innerText();
  assert.equal(answer, all ? `${builtIds.size} lessons in ${topics.length} topics, joined by ${paths.length} paths.` : `${builtIds.size} lessons.`);
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  assert(description.includes(`${builtIds.size} lessons`), description);
  if (!all) assert(!description.includes(String(topicOfLesson.size)), description);
  await checkLayout(page);
}));

// One clear start. Bits and coins opens First steps with Qubit next and never says its path ends.
for (const width of widths) test(`${width}px /learn/probabilistic-bits/ is the start of First steps`, { timeout: 180_000 }, () => visit(width, '/learn/probabilistic-bits/', async page => {
  assert.equal(await page.locator('main .paths').count(), 0, 'One path and no previous lesson: only the Next button');
  const button = page.locator('main section.next-step a.next-btn');
  assert.match(await button.innerText(), /^Next on First steps: Qubit/);
  assert.equal(await button.getAttribute('href'), '/learn/qubit/');
  const text = await page.locator('main').innerText();
  assert.doesNotMatch(text, /The end of this path/);
  assert.doesNotMatch(text, /Start here/);
  await checkLayout(page);
  await checkAxe(page, `${width}px probabilistic-bits start`);
}));

// Every built page: no "Start here" (only a link to Bits and coins may say it; the FAQ's copy of its text for search engines does not count), "No prerequisites." for a stop with no Needs,
// and no "The end of this path" on a stop that has a next stop on a line. The lines are read here from docs/curriculum.md, not from the site code.
test('built pages: Start here only points at Bits and coins, and no path ends before its next stop', () => {
  const files = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(resolve(dir, e.name)) : e.name.endsWith('.html') ? [resolve(dir, e.name)] : []);
  const lineRows = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
    .filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => r.split('|').map(c => c.trim()).filter(Boolean)[1].split(',').map(x => x.trim()));
  const hasNext = new Set(lineRows.flatMap(seq => seq.slice(0, -1)));
  assert(hasNext.has('probabilistic-bits') && hasNext.size > 100, 'The lines were read');
  const pages = files(resolve('dist')).map(file => ({ file, html: readFileSync(file, 'utf8') }));
  assert(pages.length > lessonFiles);
  const startHere = pages.filter(p => /Start here/.test(p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<a [^>]*href="\/learn\/probabilistic-bits\/"[^>]*>[\s\S]*?<\/a>/g, '')));
  assert.deepEqual(startHere.map(p => p.file), [], 'Start here outside a link to Bits and coins');
  const endsEarly = [...hasNext].filter(id => existsSync(resolve('dist/learn', id, 'index.html')) && /The end of this path/.test(readFileSync(resolve('dist/learn', id, 'index.html'), 'utf8')));
  assert.deepEqual(endsEarly, [], 'End of path shown before the next stop on a line');
  assert(/No prerequisites\./.test(readFileSync(resolve('dist/learn/qubit/index.html'), 'utf8')), 'Qubit page says No prerequisites.');
});

// Next step. The block after the lesson text: one big Next button on the first line that goes on, smaller links for the other lines,
// a note for each line the stop ends. Expectations below are counted by hand from the Lines table in docs/curriculum.md, not taken from the site code.
const nextCases = {
  qubit: { button: 'Next on First steps: Superposition →', href: '/learn/superposition/', label: 'Step 2 of 11 done.', prev: '/learn/probabilistic-bits/', finished: null },
  'no-cloning': { button: 'Next on Secret keys: BB84 →', href: '/learn/bb84/', label: 'You are on step 2 of 11 on Secret keys.',
    paths: ['Spooky action path (step 8 of 8) ← No faster-than-light messages No-cloning', 'Secret keys path (step 2 of 11) ← Crypto basics: keys, one-time pad, public keys No-cloning BB84 →'], finished: 'You finished the Spooky action path.', ends: 'Spooky action' },
  oracles: { button: 'Next on Classical inside quantum: Quantum arithmetic →', href: '/learn/quantum-arithmetic/', label: 'You are on step 7 of 8 on Classical inside quantum.',
    paths: ['Classical inside quantum path (step 7 of 8) ← Uncomputation Oracles Quantum arithmetic →', 'Oracle problems path (step 1 of 7) Oracles Phase kickback →', 'Search path (step 1 of 10) Oracles Phase kickback →'], finished: null },
  universal: { button: 'Practice with gates →', href: '/tools/', label: 'You finished the Circuit builder path.', prev: '/learn/circuit-identities/', finished: 'You finished the Circuit builder path.', ends: 'Circuit builder' },
  'stochastic-matrices': { button: null, none: true },
};
for (const width of widths) for (const [id, expected] of Object.entries(nextCases)) test(`${width}px /learn/${id}/ end of the lesson: Next step`, { timeout: 180_000, skip: !builtIds.has(id) && 'the lesson is not out' }, () => visit(width, `/learn/${id}/`, async page => {
  // "You finished" is said only when the whole path is out.
  const want = { ...expected, finished: expected.finished && lineRows.get(expected.ends).every(x => builtIds.has(x)) ? expected.finished : null };
  const block = page.locator('main section.next-step');
  if (want.none) {
    assert.equal(await block.count(), 0, 'A stop on no line has no Next block');
    assert.doesNotMatch(await page.locator('main').innerText(), /You finished|Next on /);
  } else {
    assert.equal(await block.count(), 1);
    const text = await block.innerText();
    const buttons = block.locator('.btn');
    assert.equal(await buttons.count(), want.button ? 1 : 0, 'Exactly one big button, or none when every line ends here; Circuit builder ends with the gate exercises');
    if (want.button) {
      assert.equal((await buttons.innerText()).replace(/\s+/g, ' ').trim(), want.button);
      assert.equal(await buttons.getAttribute('href'), want.href);
      assert(text.includes(want.label), `${text} shows "${want.label}"`);
    }
    // One path: a link back. More paths: one fold, closed at first, with each path once.
    const back = page.locator('main p.prev a'), fold = page.locator('main details.paths');
    assert.deepEqual(await back.evaluateAll(all => all.map(a => a.getAttribute('href'))), want.prev ? [want.prev] : []);
    assert.equal(await fold.count(), want.paths ? 1 : 0);
    if (want.paths) {
      const summary = fold.locator('summary'), rows = fold.locator('.lines-here');
      assert.equal(await summary.innerText(), `All ${want.paths.length} paths with this lesson`);
      assert((await summary.boundingBox()).height >= 24, 'Summary target is at least 24px');
      assert.equal(await rows.first().isVisible(), false, 'Closed at first');
      await summary.press('Enter');
      // A length is said, and a lesson linked, only when it is out.
      for (const [i, text] of (await rows.allInnerTexts()).entries()) if (lineRows.get(want.paths[i].split(' path ')[0]).every(x => builtIds.has(x))) assert.equal(text.replace(/\s+/g, ' ').trim(), want.paths[i]);
      assert.equal(await rows.count(), want.paths.length);
      assert(await rows.last().isVisible());
    }
    if (want.finished) {
      assert(text.replace(/\s+/g, ' ').includes(want.finished), `${text} says "${want.finished}"`);
      assert.equal(await block.getByRole('link', { name: 'See all paths in All lessons' }).getAttribute('href'), '/map/');
    } else assert.doesNotMatch(text, /You finished/);
    // The block sits right after the lesson text and before "Before and after this lesson".
    assert(await page.evaluate(() => {
      const next = document.querySelector('main section.next-step'), body = document.querySelector('main .body'), near = document.querySelector('main .near');
      return !!(body.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING) && !!(next.compareDocumentPosition(near) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), 'Order: lesson text, Next step, Before and after this lesson');
  }
  await checkLayout(page);
  await checkAxe(page, `${width}px ${id} next step`);
  if (want.button) {
    // Keyboard: Tab onto the button shows a focus ring, Enter follows it.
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

// Every built lesson, read from the built HTML: the lines come from docs/curriculum.md, not from the site code.
test('built pages: every lesson on a line ends with the right Next block, and a stop on no line has none', () => {
  const rows = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
    .filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => { const [name, seq] = r.split('|').map(c => c.trim()).filter(Boolean); return { name, ids: seq.split(',').map(x => x.trim()) }; });
  assert(rows.length > 50);
  const built = readdirSync(resolve('dist/learn'), { withFileTypes: true }).filter(d => d.isDirectory() && existsSync(resolve('dist/learn', d.name, 'index.html'))).map(d => d.name);
  assert.equal(built.length, lessonFiles);
  const whole = r => r.ids.every(id => built.includes(id));
  const wrong = [];
  for (const id of built) {
    const html = readFileSync(resolve('dist/learn', id, 'index.html'), 'utf8');
    // A line goes on when its next lesson is out; a line is finished when this is its end and all of it is out.
    const on = rows.filter(r => r.ids.includes(id)), goesOn = on.filter(r => built.includes(r.ids[r.ids.indexOf(id) + 1]));
    const ends = on.filter(r => r.ids.at(-1) === id && whole(r));
    const count = re => (html.match(re) ?? []).length;
    const got = { block: count(/<section class="next-step\b/g), buttons: count(/class="btn next-btn\b/g), rows: count(/<p class="lines-here\b/g), back: count(/<p class="paths prev\b/g), finished: count(/You finished the /g) };
    const want = { block: goesOn.length || ends.length ? 1 : 0, buttons: goesOn.length || ends.some(r => r.name === 'Circuit builder') ? 1 : 0, ...on.length === 1 && (goesOn.length || ends.length) ? { rows: 0, back: built.includes(on[0].ids[on[0].ids.indexOf(id) - 1]) ? 1 : 0 } : { rows: on.length, back: 0 }, finished: ends.length ? 1 : 0 };
    if (JSON.stringify(got) !== JSON.stringify(want)) wrong.push(`${id}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`);
    // Every lesson before and after it on any path is linked at the end of the page.
    const end = html.slice(html.indexOf('<section class="next-step'), html.indexOf('<section class="near'));
    for (const r of on) for (const step of [-1, 1]) {
      const by = r.ids[r.ids.indexOf(id) + step];
      if (built.includes(by) && !(want.block ? end : html).includes(`href="/learn/${by}/"`)) wrong.push(`${id}: no link to ${by} on ${r.name}`);
    }
    if (goesOn.length) {
      const k = goesOn[0].ids.indexOf(id);
      // a stop on First steps says "Step N of 11 done." for that line (also at its end, Entanglement) instead of "You are on step".
      const fs = on.find(r => r.name === 'First steps');
      const of = r => (whole(r) ? ` of ${r.ids.length}` : '');
      const say = fs ? `Step ${fs.ids.indexOf(id) + 1}${of(fs)} done.` : `You are on step ${k + 1}${of(goesOn[0])} on ${goesOn[0].name}.`;
      if (fs && html.includes('You are on step')) wrong.push(`${id}: a First steps page keeps the "You are on step" line`);
      if (!html.includes(say)) wrong.push(`${id}: step count text missing`);
      if (!html.includes(`Next on ${goesOn[0].name}: `)) wrong.push(`${id}: Next on ${goesOn[0].name} missing`);
      const to = `/learn/${goesOn[0].ids[k + 1]}/`;
      if (!html.includes(`class="btn next-btn" href="${to}"`)) wrong.push(`${id}: Next button should go to ${to}`);
    }
  }
  assert.deepEqual(wrong, []);
});

// Beginner start. The First steps line is the beginner path. Expectations are written out by hand from the First steps row
// of docs/curriculum.md (names in the Name column), not taken from the site code.
const beginnerPath = ['probabilistic-bits', 'qubit', 'superposition', 'measurement', 'quantum-random', 'bloch', 'phase', 'interference', 'bases', 'multi-qubit', 'entanglement'];
test('the First steps row of docs/curriculum.md is the 11 steps this suite expects', () => assert.deepEqual(firstSteps, beginnerPath));
const stepNames = ['Bits and coins', 'Qubit', 'Superposition', 'Measurement', 'Quantum coin flips', 'Bloch sphere', 'Phase', 'Interference', 'Measuring in other bases', 'Many qubits', 'Entanglement'];
const tidy = text => text.replace(/\s+/g, ' ').trim();

test('home at 390px: the first screen has the beginner promise and the button, and no counts', { timeout: 180_000 }, () => visit(390, '/', async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  const text = tidy(await page.locator('.hero .hero-in').innerText());
  assert.equal(text, 'Learn quantum computing one measurement at a time. Start learning → I know the basics, show all lessons');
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
  test(`home button with ${saved ? `saved ${saved}` : 'no saved level'} opens Bits and coins at ${want}, by ${keyboard ? 'keyboard' : 'click'}`, { timeout: 180_000 }, () => visit(390, '/', async page => {
    if (saved) await page.evaluate(v => localStorage.setItem('qce-depth', v), saved);
    const button = page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true });
    if (keyboard) { await button.focus(); await page.keyboard.press('Enter'); } else await button.click();
    await page.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
    assert(await page.locator(`input[name="depth"][value="${want}"]`).isChecked(), `Level switch shows ${want}`);
    for (const level of levels) assert.equal(await page.locator(`.body [data-depth="${level}"]`).first().isVisible(), level === want, `Only ${want} text shows`);
    assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), want);
  }));
}

// The header "Start here" link is the same start, so it saves Kid too, on every page, by click, keyboard and middle click (a new tab).
for (const [saved, want] of [[null, 'kid'], ['engineer', 'engineer']]) for (const route of ['/', '/learn/qubit/']) for (const how of ['click', 'keyboard', 'middle']) {
  test(`header Start here on ${route} with ${saved ? `saved ${saved}` : 'no saved level'} gives ${want}, by ${how}`, { timeout: 180_000 }, () => visit(390, route, async page => {
    if (saved) await page.evaluate(v => localStorage.setItem('qce-depth', v), saved);
    await openMenuIfNarrow(page);
    const link = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Start here', exact: true });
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

test('home button saves Kid on a middle click too', { timeout: 180_000 }, () => visit(390, '/', async page => {
  await page.locator('.hero').getByRole('link', { name: 'Start learning', exact: true }).click({ button: 'middle' });
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'kid');
  for (const other of page.context().pages()) if (other !== page) await other.close();
}));

// A new visitor starts at Kid; a saved level still wins. The lesson is opened directly, not by a Start learning link, so opening it saves nothing.
for (const [saved, want] of [[null, 'kid'], ['student', 'student']]) test(`a lesson with ${saved ? `saved ${saved}` : 'no saved level'} opens at ${want}`, { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  if (saved) {
    await page.evaluate(v => localStorage.setItem('qce-depth', v), saved);
    await page.reload({ waitUntil: 'load' });
  }
  assert(await page.locator(`input[name="depth"][value="${want}"]`).isChecked(), `Level switch shows ${want}`);
  for (const level of levels) assert.equal(await page.locator(`.body [data-depth="${level}"]`).first().isVisible(), level === want, `Only ${want} text shows`);
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), saved);
}));

test('a lesson without JavaScript opens at Kid', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/learn/qubit/`, { waitUntil: 'load' });
    assert(await page.locator('input[name="depth"][value="kid"]').isChecked(), 'Level switch shows kid');
    for (const level of levels) assert.equal(await page.locator(`.body [data-depth="${level}"]`).first().isVisible(), level === 'kid', 'Only kid text shows');
  } finally { await page.close(); }
});

test('home button without JavaScript still opens step 1, and storage that throws does not break it', { timeout: 180_000 }, async () => {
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

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} /learn/superposition/ path line and end of lesson on the beginner path`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  const top = page.locator('main p.first-steps');
  assert.equal(await top.count(), 1);
  assert.equal(await top.locator('span').innerText(), 'First steps, lesson 3 of 11');
  const back = top.getByRole('link', { name: 'Back to step 1' });
  assert.equal(await back.getAttribute('href'), '/learn/probabilistic-bits/');
  assert((await back.boundingBox()).height >= 24, 'Link target is at least 24px');
  assert.equal(await top.locator('h1, h2, h3, [role="heading"]').count(), 0, 'The top line is not a heading');
  assert.equal(await page.locator('main .page-head p.first-steps').count(), 1, 'The path line is in the page top');
  assert(await page.evaluate(() => !!(document.querySelector('main h1').compareDocumentPosition(document.querySelector('main p.first-steps')) & Node.DOCUMENT_POSITION_FOLLOWING)), 'It comes after the title');
  const block = page.locator('main section.next-step');
  assert((await block.innerText()).includes('Step 3 of 11 done.'));
  assert.equal(await block.locator('.btn').count(), 1, 'Exactly one Next button');
  assert.equal(tidy(await block.locator('.btn').innerText()), 'Next on First steps: Measurement →');
  assert.equal(await page.locator('main details.paths').count(), 0, 'Nothing to fold on this page');
  assert.doesNotMatch(await block.innerText(), /You are on step/);
  assert(await page.evaluate(() => {
    const done = [...document.querySelectorAll('main section.next-step p')].find(p => /done\./.test(p.textContent));
    return !!(done.compareDocumentPosition(document.querySelector('main .next-btn')) & Node.DOCUMENT_POSITION_FOLLOWING);
  }), 'Step done comes before the Next button');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} superposition beginner path`);
}, { colorScheme }));

// Every step of the path, at 390px: the right top line, the right end, and the other lines folded.
for (const [i, id] of beginnerPath.entries()) test(`/learn/${id}/ is step ${i + 1} of 11 at the top and at the end`, { timeout: 180_000 }, () => visit(390, `/learn/${id}/`, async page => {
  const top = page.locator('main p.first-steps');
  assert.equal(await top.locator('span').innerText(), `First steps, lesson ${i + 1} of 11`);
  assert.equal(await top.getByRole('link', { name: 'Back to step 1' }).count(), i ? 1 : 0, 'Back link on every step but the first');
  const block = page.locator('main section.next-step');
  const text = tidy(await block.textContent());
  assert(text.includes(`Step ${i + 1} of 11 done.`), text);
  const button = tidy(await block.locator('.btn').innerText());
  assert.equal(await block.locator('.btn').count(), 1, 'Exactly one Next button');
  if (id === 'entanglement') {
    assert(text.includes('You finished the First steps path.'));
    assert.equal(await block.getByRole('link', { name: 'See all paths in All lessons' }).getAttribute('href'), '/map/');
    assert.equal(button, 'Next on Spooky action: EPR paradox →');
    assert((await page.locator('main details.paths').textContent()).includes('Quantum communication path'));
  } else {
    assert(!text.includes('You finished'));
    assert.equal(button, `Next on First steps: ${stepNames[i + 1]} →`);
  }
  const fold = page.locator('main details.paths');
  const folded = [...lineRows.values()].filter(ids => ids.includes(id)).length > 1;
  assert.equal(await fold.count(), folded ? 1 : 0);
  if (folded) {
    assert.equal(await fold.evaluate(el => el.open), false, 'Folded at first');
    assert(await fold.locator('summary').isVisible());
    assert.equal(await fold.locator('.lines-here').first().isVisible(), false, 'The paths are hidden');
    assert((await fold.locator('summary').boundingBox()).height >= 24, 'Summary target is at least 24px');
    await fold.locator('summary').click();
    assert(await fold.locator('.lines-here').first().isVisible(), 'Opening shows them');
  }
  await checkLayout(page);
  await checkAxe(page, `390px ${id} beginner step`);
}));

test('a stop not on First steps has no First steps line, and no step done', { timeout: 180_000, skip: notOut('/learn/grover/') || notOut('/learn/oracles/') }, async () => {
  await visit(390, '/learn/grover/', async page => {
    assert.equal(await page.locator('main .first-steps').count(), 0);
    assert.doesNotMatch(await page.locator('main section.next-step').innerText(), /Step \d+ of \d+ done/);
  });
  await visit(390, '/learn/oracles/', async page => {
    assert.equal(await page.locator('main .first-steps').count(), 0);
    assert((await page.locator('main section.next-step .pos').innerText()).startsWith('You are on step 7 of 8 on Classical inside quantum.'));
  });
});

// Level switch first. Lesson order: head, level tabs, lesson text, Myth box, Next step, Before and after this lesson.
// Checked on a plain lesson, the first stop and one with a lab: document order, keyboard Tab order, and the level choice kept on the next lesson.
for (const width of widths) for (const id of ['qubit', 'probabilistic-bits', 'hadamard']) test(`${width}px /learn/${id}/ level switch comes before the Myth box`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const order = ['.level', 'fieldset.dial', '#what', '[data-depth="kid"]', '.myth', '#faq-title', 'section.next-step', '.near'];
  for (const sel of order) assert.equal(await page.locator(`main ${sel}`).count(), 1, `${sel} is on the page once`);
  const wrong = await page.evaluate(order => order.slice(1).map((sel, i) => [order[i], sel])
    .filter(([a, b]) => !(document.querySelector(`main ${a}`).compareDocumentPosition(document.querySelector(`main ${b}`)) & Node.DOCUMENT_POSITION_FOLLOWING)).map(p => p.join(' before ')), order);
  assert.deepEqual(wrong, [], 'Order: head, level switch, lesson text, Myth, Next step, Before and after this lesson');
  // The level tabs are the first control of the lesson column, right above the text, and the Myth box is on screen below the lesson text.
  const y = sel => page.locator(`main ${sel}`).first().evaluate(el => el.getBoundingClientRect().top + scrollY);
  assert(await y('fieldset.dial') < await y('.body'), 'Level switch is above the lesson text');
  assert(await y('.body') < await y('.myth'), 'Myth box is below the lesson text');
  assert(await page.locator('main .myth').isVisible(), 'Myth box still shows');
  // Keyboard: Tab from the end of the lesson top (and, when wide, of the side column) lands on the tabs, then moves on into the lesson text (or past it when it has no control).
  await page.evaluate(() => { const before = [...document.querySelectorAll('main .page-head a, main .side:has(.path-list) a')].filter(a => a.checkVisibility()).at(-1) ?? document.querySelector('main .level'); if (before.tabIndex < 0) before.tabIndex = -1; before.focus(); });
  await page.keyboard.press('Tab');
  assert(await page.evaluate(() => document.activeElement.matches('fieldset.dial input[name="depth"]')), 'First Tab after the title block reaches the level switch');
  assert(await page.evaluate(() => document.activeElement.checked), 'Tab enters the group at the chosen level');
  let next = 'top';
  for (let i = 0; i < 40 && next !== 'body' && next !== 'next'; i++) {
    await page.evaluate(() => { window.__from = document.activeElement; });
    await page.keyboard.press('Tab');
    assert(await page.evaluate(() => !!(window.__from.compareDocumentPosition(document.activeElement) & Node.DOCUMENT_POSITION_FOLLOWING)), 'Tab goes on down the page, never back up');
    next = await page.evaluate(() => document.activeElement.closest('.body') && !document.activeElement.closest('.levels') ? 'body' : document.activeElement.closest('section.next-step') ? 'next' : 'top or side');
  }
  assert.equal(next, id === 'hadamard' ? 'body' : await page.locator('main .body a, main .body button, main .body input:not([name="depth"])').count() ? 'body' : 'next', 'Tab reaches the lesson text');
  await checkLayout(page);
  await checkAxe(page, `${width}px ${id} level switch first`);
  if (id === 'qubit') {
    // The chosen level stays chosen on the next lesson, as before.
    await pickLevel(page, 'kid');
    await page.goto(`${origin}/learn/probabilistic-bits/`, { waitUntil: 'load' });
    assert(await page.locator('input[name="depth"][value="kid"]').isChecked(), 'Kid stays chosen on the next lesson');
  }
}));

// Phone header. Below 64rem the header sticks, hides while the reader scrolls down and shows on a scroll up.
// The numbers here are written out by hand (64rem = 1024px, a few px up, 24px Rail offset), not read from the page script. The scroll rule itself, with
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
  return { position: s.position, top: s.top, transform: s.transform, background: s.backgroundColor, layer: getComputedStyle(h, '::before').content, blur: s.backdropFilter, height: r.height, padding: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, vh: innerHeight, duration: s.transitionDuration };
});

for (const width of phoneWidths) test(`${width}px header sticks, hides on scroll down and shows on scroll up`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const s = await headerStyle(page);
  assert.deepEqual([s.position, s.top], ['sticky', '0px'], 'Sticky at the top');
  // the bar is solid midnight, with no glass layer and no blur.
  assert.deepEqual([s.background, s.layer, s.blur], ['rgb(12, 34, 49)', 'none', 'none'], 'Solid midnight');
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
  assert.equal((await headerStyle(page)).background, s.background);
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
    return { visibility: s.visibility, display: s.display, hiddenAround: !!h.closest('[aria-hidden="true"], [inert], [hidden]'), hiddenLinks: [...h.querySelectorAll('a')].filter(a => a.closest('[aria-hidden="true"], [inert], [hidden]')).length, toggles: h.querySelectorAll('button:not([data-mode]), [aria-expanded], [role="dialog"]').length };
  });
  assert.deepEqual(tree, { visibility: 'visible', display: 'flex', hiddenAround: false, hiddenLinks: 0, toggles: 0 }, 'No script-made menu toggle (the Menu is a native details; the only buttons are the light and dark switch), no aria-hidden or inert');
  // Only the header: its hidden state is the point. The page under it sits at an arbitrary offset here, and a lab button at the window edge is not a header defect. The full page is checked at the top below.
  await checkAxe(page, `${width}px header hidden`, 'body > header');
  await jump(page, 0);
  assert(await headerShown(page), 'Always shown at the top');
  await checkLayout(page);
  await checkAxe(page, `${width}px header at the top`);
}));

// Scenario 3: focus into a hidden header shows it, in the DOM order the links always had, and the focused link is on screen.
for (const width of phoneWidths) test(`${width}px keyboard focus shows a hidden header`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await scroll(page, 900);
  assert(await headerAway(page));
  // One row: the controls a keyboard reaches are the logo and the Menu button.
  const links = page.locator('body > header :is(a, summary)').filter({ visible: true });
  assert.equal(await links.count(), 2);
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
  for (let i = 0; i < 2; i++) {
    await page.keyboard.press('Shift+Tab');
    await frames(page);
    const f = await page.evaluate(() => { const a = document.activeElement, r = a.getBoundingClientRect(); return { inHeader: document.querySelector('body > header').contains(a), href: a.getAttribute('href'), top: r.top, bottom: r.bottom, vh: innerHeight }; });
    assert(f.inHeader, `Shift+Tab ${i + 1} is in the header`);
    assert(f.top >= 0 && f.bottom <= f.vh, `Focused link ${f.href} is on screen: ${f.top}..${f.bottom}`);
    assert(await headerShown(page), 'Shown while focus is in it');
    seen.push(f.href);
  }
  assert.deepEqual(seen, [null, '/'], 'Menu button (no href), logo');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.tagName), 'SUMMARY', 'Tab goes forward in the same order');
  await checkAxe(page, `${width}px header with focus`);
}));

// scroll-padding-top keeps content clear of the header, and must not push the page when focus goes to the header itself
// (it once scrolled the page up about 416px). Focus in the header never moves the reader's place, shown or away, with or without motion.
for (const width of phoneWidths) for (const reducedMotion of ['reduce', 'no-preference']) test(`${width}px focus in the header does not move the page, ${reducedMotion} motion`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const y = () => page.evaluate(() => scrollY);
  const settle = state => page.waitForFunction(state => { const b = document.querySelector('body > header').getBoundingClientRect(); return state === 'shown' ? Math.abs(b.top) < .5 && b.bottom > 0 : b.bottom <= .5; }, state);
  const links = page.locator('body > header :is(a, summary)').filter({ visible: true });
  assert.equal(await links.count(), 2);
  const firstInLesson = () => page.evaluate(() => document.querySelector('main').querySelector('a, button, input, summary, [tabindex="0"]').focus({ preventScroll: true }));
  await jump(page, 2500);
  await scroll(page, -10);
  await settle('shown');
  const deep = await y();
  assert(deep > 2000, `Setup: deep in the lesson, y ${deep}`);
  // The header is shown: focus() on every link, then real keys from the lesson (Shift+Tab walks back through the header), keep the page where it is.
  for (let i = 0; i < 2; i++) {
    await links.nth(i).evaluate(el => el.focus());
    await frames(page);
    assert.equal(await y(), deep, `focus() on header link ${i} moved the page`);
  }
  await firstInLesson();
  for (let i = 0; i < 2; i++) {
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
for (const width of phoneWidths) test(`${width}px jumps and focus land below the header`, { timeout: 180_000 }, async () => {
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
    // A control sits 20px from the top of the window, under the header (60px, one row) once it shows. Focusing it must scroll it clear (or leave the header hidden).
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

// Scenario 5: no script-made toggle (the Menu is one native details element). Same links in the same order, then the same links in the Menu, with the skip link first.
test('header has one native Menu and no custom toggle, and its links keep their order', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const h = await page.evaluate(() => { const hd = document.querySelector('body > header'); return { links: [...hd.querySelectorAll('a')].map(a => a.getAttribute('href')), others: hd.querySelectorAll('button, input, select, [aria-expanded], [aria-controls], [popover], details').length, nav: hd.querySelectorAll('nav[aria-label="Main"]').length, before: [...document.body.children].map(e => e.tagName).filter(t => t !== 'SCRIPT').slice(0, 3) }; });
  assert.deepEqual(h.links, ['/', ...menuHrefs, ...menuHrefs]);
  assert.deepEqual([h.others, h.nav], [3, 1], 'Only the one details and the two copies of the theme switch; no input, aria-expanded, aria-controls or popover');
  assert.deepEqual(h.before, ['A', 'HEADER', 'MAIN'], 'Skip link, header, main');
}));

// Scenario 6: with reduced motion there is no slide, otherwise it slides.
test('header slides only when motion is allowed', { timeout: 180_000 }, async () => {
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
for (const width of phoneWidths) test(`${width}px header without JavaScript stays sticky and shown`, { timeout: 180_000 }, async () => {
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

// Scenarios 8 and 9: at 64rem (1024px) and above the header does not stick (relative, so the open Menu hangs under it); the Rail sticks as before. Resizing across the line leaves no stale state.
for (const [width, sticky] of [[1023, true], [1024, false], [1280, false]]) test(`${width}px header is ${sticky ? 'sticky' : 'static'}`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const s = await headerStyle(page);
  assert.equal(s.position, sticky ? 'sticky' : 'relative');
  if (sticky) assert(s.padding >= s.height, `Scroll padding ${s.padding} covers the header ${s.height}`);
  else assert.equal(s.padding, 0, 'No scroll padding when the header is static');
  await scroll(page, 900);
  await scroll(page, -10);
  assert.equal(await headerShown(page), sticky, sticky ? 'A scroll up shows it' : 'Static: it stays where the page left it');
  if (!sticky) {
    assert.equal((await headerStyle(page)).transform, 'none');
    // The Rail sits under the path list, so scroll past that list first.
    await scroll(page, 1200);
    const rail = page.locator('.rail');
    assert.equal(await rail.evaluate(el => getComputedStyle(el).position), 'sticky', 'The lesson Rail still sticks');
    const top = await rail.evaluate(el => el.getBoundingClientRect().top);
    assert(Math.abs(top - 22) < 1, `Rail stays 22px (--s4) from the top, top ${top}`);
  }
  await checkLayout(page);
}));

test('header resets when the window crosses 64rem', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  await scroll(page, 900);
  assert(await headerAway(page));
  await page.setViewportSize({ width: 1280, height: 900 });
  await frames(page);
  const wide = await headerStyle(page);
  assert.deepEqual([wide.position, wide.transform], ['relative', 'none'], 'Wide: not sticky, not slid away');
  await page.setViewportSize({ width: 390, height: 900 });
  await frames(page);
  assert(await headerShown(page), 'Narrow again: shown, not stuck hidden');
  await scroll(page, 500);
  assert(await headerAway(page), 'And it works again');
  await checkLayout(page);
}));

// Scenario 10, with larger text: a header taller than 40% of the window would leave too little room to read and to land a focus,
// so it stops sticking (one row is 57px; it wraps to 229px at 320px wide with root text at 150%, 457px at 300%). At every size the rule holds: sticky only if it leaves room, and padding matches.
for (const width of phoneWidths) for (const size of ['100%', '150%', '200%', '300%']) test(`${width}px header with text at ${size} leaves room to read`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  // the header is one row even with large text, so the "too tall" case needs a shorter window.
  if (width === 320 && size === '300%') await page.setViewportSize({ width, height: 400 });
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
  if (width === 320 && size === '300%') assert.equal(s.position, 'relative', 'At 320x400 with 300% text the header is taller than 40% of the window (relative, not static: it still anchors the open Menu)');
  await checkLayout(page);
  await checkAxe(page, `${width}px header text ${size}`);
}));

// A very short window (400% browser zoom on a 1280x1024 screen is 320x256 CSS px). The one row (57px) is 22% of it, so it sticks;
// it did not when it was 185px. The open Menu then scrolls inside what is left.
test('header sticks in a 320x256 window and its open Menu fits', { timeout: 180_000 }, () => visit(320, '/learn/qubit/', async page => {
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

// Phone menu. Below 77rem the header is one row (logo, name, Menu) and the eight links and the theme switch sit in a native <details> panel under it.
// Expectations are written out by hand (60px, 44px targets, the eight header links), not read from the page script.
const menuHrefs = ['/learn/probabilistic-bits/', '/map/', '/mindmap/', '/timeline/', '/words/', '/blog/', '/faq/', '/search/'];
const menuOpen = page => page.evaluate(() => document.querySelector('body > header details').open);
const headerStops = page => page.evaluate(() => [...document.querySelectorAll('body > header a, body > header summary')].filter(e => e.checkVisibility()).map(e => e.tagName === 'SUMMARY' ? 'summary' : e.getAttribute('href')));
const focusAt = page => page.evaluate(() => {
  const a = document.activeElement;
  return a === document.body ? 'body' : a.tagName === 'SUMMARY' ? 'summary' : a.matches('button[data-mode]') ? 'switch' : a.closest('body > header') ? `header ${a.getAttribute('href')}` : a.closest('main') ? 'main' : a.tagName;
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

// Scenario 1: one row of 60px or less at 320, 390 and 768px, logo and Menu both on it.
for (const width of phoneWidths) test(`${width}px header is one row of 60px or less with a Menu button`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const row = await page.evaluate(() => {
    const h = document.querySelector('body > header'), box = e => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height, width: r.width }; };
    return { header: box(h), brand: box(h.querySelector('.brand')), menu: box(h.querySelector('summary')), menuText: h.querySelector('summary').textContent.trim(), vw: innerWidth };
  });
  assert(row.header.height <= 60, `Header is ${row.header.height}px tall`);
  const mid = b => (b.top + b.bottom) / 2;
  assert(Math.abs(mid(row.brand) - mid(row.menu)) < 2, 'Logo and Menu share one row');
  assert(row.brand.right <= row.menu.left, 'In order: logo, Menu');
  assert(row.menu.width >= 44 && row.menu.height >= 44, `Menu button is ${row.menu.width}x${row.menu.height}`);
  assert(row.brand.left >= 0 && row.menu.right <= row.vw, 'Inside the window');
  assert.equal(row.menuText, 'Menu');
  // the site name shows in full on phones.
  assert.equal(await page.getByRole('banner').getByRole('link', { name: 'Quantum Computing Central', exact: true }).count(), 1);
  assert.equal(await page.locator('body > header .brand').innerText(), 'Quantum Computing Central');
  await checkLayout(page);
  await checkAxe(page, `${width}px one-row header`);
}));

// Scenario 1, text enlarged: it may wrap, never overflow.
for (const width of phoneWidths) test(`${width}px header with text at 200% does not overflow`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await frames(page);
  const edges = await page.evaluate(() => [...document.querySelectorAll('body > header a, body > header summary')].filter(e => e.checkVisibility()).map(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), innerWidth]; }));
  assert.equal(edges.length, 2);
  for (const [left, right, vw] of edges) assert(left >= 0 && right <= vw, `Control at ${left}..${right} runs off a ${vw}px window`);
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  await checkLayout(page);
  await checkAxe(page, `${width}px menu open, text 200%`);
}));

// Scenario 2: closed, the links are not shown and Tab skips them. The button is named Menu and reads collapsed.
for (const width of phoneWidths) test(`${width}px closed menu hides its links from sight and Tab`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  for (const href of menuHrefs) assert.equal(await page.locator(`body > header a[href="${href}"]`).filter({ visible: true }).count(), 0, `${href} is hidden while closed`);
  assert.deepEqual(await headerStops(page), ['/', 'summary']);
  assert.equal(await page.locator('body > header button[data-mode]').filter({ visible: true }).count(), 0, 'The switch waits in the closed Menu');
  await page.keyboard.press('Tab'); // the skip link
  const seen = [];
  for (let i = 0; i < 3; i++) { await page.keyboard.press('Tab'); seen.push(await focusAt(page)); }
  assert.deepEqual(seen, ['header /', 'summary', 'main'], 'Tab order: logo, Menu, then the lesson');
  const state = await menuAccessibility(page);
  assert.equal(state?.expanded, false, `Menu reads collapsed: ${JSON.stringify(state)}`);
  assert.equal(await page.locator('body > header summary').getAttribute('aria-expanded'), null, 'The native state is enough, no hand-set aria-expanded to disagree with it');
  assert.equal(await page.locator('body > header summary').getAttribute('role'), null);
}));

// Scenario 3: click, tap, Enter and Space open it; every link shows, in order, and the state reads expanded; Tab goes from the button into the links.
for (const width of phoneWidths) test(`${width}px Menu opens with click, tap, Enter and Space`, { timeout: 180_000 }, async () => {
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
    await page.keyboard.press('Tab');
    assert.equal(await focusAt(page), 'switch', 'The theme switch is the last row');
    assert(await menuOpen(page), 'Tabbing through the links keeps it open');
  });
  await visit(width, '/learn/qubit/', async page => {
    await page.touchscreen.tap(...await page.locator('body > header summary').evaluate(el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    assert(await menuOpen(page), 'A tap opens it');
  }, { hasTouch: true });
});

// Scenario 4: Escape closes it and puts focus back on the button, from a link or from the button.
for (const width of phoneWidths) test(`${width}px Escape closes the menu and returns focus to Menu`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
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
for (const width of phoneWidths) test(`${width}px the menu closes on a link tap, an outside tap or Tab leaving`, { timeout: 180_000 }, async () => {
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
    for (let i = 0; i <= menuHrefs.length + 1; i++) await page.keyboard.press('Tab'); // the links, the switch, then out
    assert.equal(await menuOpen(page), false, 'Tab past the last row closes it');
    assert.equal(await focusAt(page), 'main', 'and focus is where Tab put it');
    await page.locator('body > header summary').focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await menuOpen(page), false, 'Shift+Tab off the button closes it');
    assert.equal(await focusAt(page), 'header /');
  });
  await visit(width, '/learn/qubit/', async page => {
    await page.touchscreen.tap(...await page.locator('body > header summary').evaluate(el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }));
    assert(await menuOpen(page));
    await page.touchscreen.tap(6, 700);
    assert.equal(await menuOpen(page), false, 'A tap outside closes it');
  }, { hasTouch: true });
});

// Scenario 6: at 77rem and up it closes, and the inline links show as before.
test('menu closes when the window reaches 77rem and the inline links show', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  await page.setViewportSize({ width: 1280, height: 900 });
  await frames(page);
  assert.equal(await menuOpen(page), false, 'Closed on reaching 77rem');
  assert.deepEqual(await headerStops(page), ['/', ...menuHrefs], 'Wide: the inline links');
  assert.equal(await page.locator('body > header summary').isVisible(), false, 'No Menu button when wide');
  assert.equal(await page.locator('body > header details').filter({ visible: true }).count(), 0);
  await page.setViewportSize({ width: 390, height: 900 });
  await frames(page);
  assert.equal(await menuOpen(page), false, 'Still closed when narrow again');
  assert.deepEqual(await headerStops(page), ['/', 'summary']);
  await checkLayout(page);
}));
test('at 1231px the Menu shows, at 1232px (77rem) the inline links', { timeout: 180_000 }, async () => {
  await visit(1231, '/', async page => assert.deepEqual(await headerStops(page), ['/', 'summary']));
  await visit(1232, '/', async page => assert.deepEqual(await headerStops(page), ['/', ...menuHrefs]));
});

// all eight links and the switch on one row from 77rem.
const headerRow = page => page.evaluate(() => [...document.querySelectorAll('body > header :is(a, button, summary)')].filter(e => e.checkVisibility())
  .map(e => { const r = e.getBoundingClientRect(); return { mid: (r.top + r.bottom) / 2, left: r.left, right: r.right }; }));
for (const width of [1232, 1280, 1920]) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} header: the eight links and the switch are on one row`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const row = await headerRow(page);
  assert.equal(row.length, menuHrefs.length + 2, 'logo, links, switch');
  assert(row.every(r => Math.abs(r.mid - row[0].mid) < 2), `One row: ${row.map(r => r.mid)}`);
  assert(row.every((r, i) => !i || r.left >= row[i - 1].right - .5), 'No overlap');
  assert(row.at(-1).right <= width, 'The switch is inside the window');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} one-row header`);
}, { colorScheme }));

// between the phone and the full row the header does not stick, the Menu is there and hangs under it, and the lesson's tabs take the top.
for (const width of [1024, 1100, 1231]) test(`${width}px lesson: every link is in the Menu, worked by keyboard`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  assert.deepEqual(await headerStops(page), ['/', 'summary']);
  assert.equal(await page.locator('body > header button[data-mode]').filter({ visible: true }).count(), 0, 'The switch waits in the Menu');
  await page.locator('body > header summary').focus();
  await page.keyboard.press('Enter');
  assert(await menuOpen(page));
  const m = await page.evaluate(() => { const h = document.querySelector('body > header').getBoundingClientRect(), p = document.querySelector('body > header .panel').getBoundingClientRect();
    return { bottom: h.bottom, top: p.top, right: p.right, end: p.bottom, vw: innerWidth, vh: innerHeight }; });
  assert(Math.abs(m.top - m.bottom) <= 2 && m.right <= m.vw && m.end <= m.vh, `The panel hangs under the header, inside the window: ${JSON.stringify(m)}`);
  const order = [];
  for (let i = 0; i <= menuHrefs.length; i++) { await page.keyboard.press('Tab'); order.push(await focusAt(page)); }
  assert.deepEqual(order, [...menuHrefs.map(h => `header ${h}`), 'switch']);
  await checkAxe(page, `${width}px open Menu`, 'body > header');
  await page.keyboard.press('Escape');
  assert.equal(await menuOpen(page), false);
  assert.equal(await focusAt(page), 'summary');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px lesson with the Menu`);
}));

// Scenario 7: the header never hides while the menu is open; closed, it hides again on a scroll down.
for (const width of phoneWidths) test(`${width}px the header stays while the menu is open`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await jump(page, 1500);
  await scroll(page, -10);
  assert(await headerShown(page));
  await page.locator('body > header summary').click();
  assert(await menuOpen(page));
  // Focus in the header would keep it shown by itself, and Safari does not focus a button on a tap: so take focus away, and only the open menu is left to hold it.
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
  await page.evaluate(() => document.activeElement.blur()); // focus in the header would keep it shown
  await scroll(page, 200);
  assert(await headerAway(page), 'Closed and with focus gone, it hides again on a scroll down');
}));

// Scenario 8: with JavaScript off the button still opens and closes the menu (native details), with the pointer or the keyboard.
for (const width of phoneWidths) test(`${width}px Menu works without JavaScript`, { timeout: 180_000 }, async () => {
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
    assert(await page.locator('body > header details a').first().evaluate(el => el === document.activeElement), 'Tab reaches the first link');
    assert.equal(await page.locator('body > header button').filter({ visible: true }).count(), 0, 'No switch without JavaScript');
    await link.click();
    await page.waitForURL(url => new URL(url).pathname === '/map/', { timeout: 5000 });
    assert.equal(await page.locator('body > header details a[href="/words/"]').isVisible(), false, 'The next page starts closed');
  } finally { await page.close(); }
});

// Scenario 9: the current page keeps aria-current="page", in the Menu and, for the pages that moved there, in the footer.
const footerHrefs = ['/mindmap/', '/timeline/', '/tools/', '/blog/', '/faq/', '/privacy/'];
test('Menu and footer keep aria-current, and the footer lists its six links', { timeout: 180_000 }, async () => {
  await visit(390, '/map/', async page => {
    await page.locator('body > header summary').click();
    const current = await page.locator('body > header details a').evaluateAll(as => as.map(a => [a.getAttribute('href'), a.getAttribute('aria-current')]));
    assert.deepEqual(current, menuHrefs.map(h => [h, h === '/map/' ? 'page' : null]));
    const lines = await page.locator('body > header .panel a').evaluateAll(as => as.map(a => getComputedStyle(a).textDecorationLine));
    assert.deepEqual(lines, menuHrefs.map(h => (h === '/map/' ? 'underline' : 'none')), 'The current page is marked, not only announced');
    assert.equal(await page.locator('body > header a[aria-current]').filter({ visible: true }).count(), 1);
    const footer = await page.locator('footer nav a').evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(footer, footerHrefs);
    assert.equal(await page.locator('footer details, footer summary').count(), 0);
  });
  await visit(1280, '/words/born-rule/', async page => {
    const current = await page.locator('body > header a[aria-current]').filter({ visible: true }).evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(current, ['/words/'], 'Wide: the inline link keeps it too');
  });
  await visit(1280, '/blog/why-learn-quantum-now/', async page => {
    const current = await page.locator('footer a[aria-current="page"]').evaluateAll(as => as.map(a => a.getAttribute('href')));
    assert.deepEqual(current, ['/blog/'], 'The footer marks Blog too');
  });
});

// Scenario 10: no animation with reduced motion, targets of 44px, visible focus, contrast (light and dark).
for (const colorScheme of ['light', 'dark']) for (const width of phoneWidths) test(`${width}px Menu targets, focus, motion and contrast ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.emulateMedia({ colorScheme });
  const button = page.locator('body > header summary');
  await button.click();
  const m = await page.evaluate(() => {
    // the bar is solid midnight and the panel is solid paper, so each is checked against its own background.
    const parse = c => { const n = c.match(/[\d.]+/g).map(Number), k = c.startsWith('color(') ? 255 : 1; return { rgb: n.slice(0, 3).map(x => x * k), a: n.length > 3 ? n[3] : 1 }; };
    const luminance = rgb => { const v = rgb.map(x => x / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
    const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05);
    const header = document.querySelector('body > header'), summary = header.querySelector('summary'), panel = header.querySelector('details > :not(summary)'), link = panel.querySelector('a');
    const bgCss = getComputedStyle(header).backgroundColor, panelCss = getComputedStyle(panel).backgroundColor, bg = parse(bgCss).rgb, panelBg = parse(panelCss).rgb;
    const size = e => { const r = e.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
    const motion = e => [getComputedStyle(e).transitionDuration, getComputedStyle(e).animationName, getComputedStyle(e, '::after').transitionDuration, getComputedStyle(e, '::after').animationName];
    return {
      sizes: { summary: size(summary), switch: size(panel.querySelector('button[data-mode]')), brand: size(header.querySelector('.brand')), links: [...panel.querySelectorAll('a')].map(size) },
      motion: [motion(summary), motion(panel), motion(link)],
      contrast: { text: ratio(parse(getComputedStyle(header.querySelector('.brand')).color).rgb, bg), icon: ratio(parse(getComputedStyle(summary).color).rgb, bg), link: ratio(parse(getComputedStyle(link).color).rgb, panelBg), alpha: [parse(bgCss).a, parse(panelCss).a], bgCss, panelCss },
    };
  });
  for (const [name, [w, h]] of Object.entries({ summary: m.sizes.summary, switch: m.sizes.switch, brand: m.sizes.brand })) assert(w >= 44 && h >= 44, `${name} target is ${w}x${h}`);
  for (const [w, h] of m.sizes.links) assert(w >= 44 && h >= 44, `Menu link target is ${w}x${h}`);
  for (const motion of m.motion) assert.deepEqual(motion, ['0s', 'none', '0s', 'none'], 'No transition or animation with reduced motion');
  assert(m.contrast.text >= 4.5 && m.contrast.link >= 4.5, `Text contrast ${JSON.stringify(m.contrast)}`);
  assert(m.contrast.icon >= 3, `Menu icon contrast ${JSON.stringify(m.contrast)}`);
  assert.deepEqual(m.contrast.alpha, [1, 1], `Bar and panel are opaque ${JSON.stringify(m.contrast)}`);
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
test('the menu itself has no animation, with or without reduced motion', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  // The panel and the button open and close at once; only the bar's own slide is animated, and not the menu inside it.
  await page.locator('body > header summary').click();
  const motion = await page.evaluate(() => [...document.querySelectorAll('body > header details, body > header details *')].map(e => [getComputedStyle(e).animationName, getComputedStyle(e).transitionDuration, getComputedStyle(e, '::after').transitionDuration]));
  assert(motion.length >= 6);
  for (const m of motion) assert.deepEqual(m, ['none', '0s', '0s']);
}, { reducedMotion: 'no-preference' }));

// Scenario 11: a long panel (12 links and the switch; a landscape phone is 844x390) scrolls inside the window and never runs off it, and focusing its links does not move the page.
for (const [width, height] of [[320, 568], [844, 390], [768, 400]]) test(`${width}x${height} a long menu scrolls inside the window`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => {
    const panel = document.querySelector('body > header details > :not(summary)');
    for (let i = 5; i <= 12; i++) { const a = panel.querySelector('a').cloneNode(true); a.href = `/extra-${i}/`; a.textContent = `Extra link ${i}`; a.removeAttribute('aria-current'); panel.querySelector('button[data-mode]').before(a); }
  });
  await jump(page, 900);
  await scroll(page, -10);
  await page.locator('body > header summary').click();
  const y = await page.evaluate(() => scrollY);
  const panelStyle = () => page.evaluate(() => { const p = document.querySelector('body > header details > :not(summary)'), r = p.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, overflowY: getComputedStyle(p).overflowY, scroll: p.scrollHeight, client: p.clientHeight, scrollTop: p.scrollTop, vh: innerHeight }; });
  const before = await panelStyle();
  assert(before.bottom <= before.vh + .5, `The panel (bottom ${before.bottom}) fits the ${before.vh}px window`);
  assert.equal(before.overflowY, 'auto');
  assert(before.scroll > before.client, `17 links need scrolling: ${before.scroll} > ${before.client}`);
  // Wheel over the panel scrolls the panel, not the page.
  const column = await page.locator('body > header details > :not(summary)').boundingBox();
  await page.mouse.move(column.x + column.width / 2, before.top + 40);
  await page.mouse.wheel(0, 300);
  await page.waitForFunction(() => document.querySelector('body > header details > :not(summary)').scrollTop > 0);
  assert.equal(await page.evaluate(() => scrollY), y, 'The page did not scroll');
  // Tab to the last link: it scrolls into view inside the panel, and the page stays put.
  await page.locator('body > header summary').focus();
  for (let i = 0; i < menuHrefs.length + 8; i++) await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Extra link 12');
  const last = await page.evaluate(() => { const r = document.activeElement.getBoundingClientRect(), p = document.querySelector('body > header details > :not(summary)').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, panelTop: p.top, panelBottom: p.bottom, vh: innerHeight }; });
  assert(last.top >= last.panelTop - .5 && last.bottom <= last.panelBottom + .5 && last.bottom <= last.vh, `The last link is inside the panel: ${JSON.stringify(last)}`);
  assert.equal(await page.evaluate(() => scrollY), y, 'Tabbing the links did not move the page');
  assert(await headerShown(page));
  await checkLayout(page);
  // The open panel hides part of the page, and axe calls a link peeking out under it too small (the lesson's Back to step 1 at this scroll
  // position). So check the header with the menu open, then the whole page with it closed.
  await checkAxe(page, `${width}x${height} long menu`, 'body > header');
  await page.locator('body > header summary').click();
  await checkAxeFromTop(page, `${width}x${height} long menu closed`);
}));

// Scenario 11, large text: a header taller than 40% of the window stops sticking but still anchors the open panel right under it.
test('320px at 300% text: the tall header does not stick and its open Menu hangs right under it', { timeout: 180_000 }, () => visit(320, '/learn/qubit/', async page => {
  await page.setViewportSize({ width: 320, height: 400 }); // short enough that the header is over 40% of it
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

// Logo: the gold sphere with three orbits is the header mark and the tab icon. Expectations are written out by hand (34 to 46px by window width, a 60px phone header,
// no black square, one accessible name), not read from the markup. Pixels are read back from the image the browser actually drew.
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
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px header shows the new logo ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  await page.emulateMedia({ colorScheme });
  const brand = page.locator('body > header .brand');
  assert.equal(await brand.locator('svg').count(), 0, 'The old inline dots mark is gone');
  const logo = brand.locator('img');
  assert.equal(await logo.count(), 1, 'One logo image in the brand link');
  const box = await logo.boundingBox();
  const want = Math.min(46, Math.max(34, width * .094));
  assert(Math.abs(box.width - want) < .5 && Math.abs(box.width - box.height) < .5, `Logo is ${box.width}x${box.height}px, the design says ${want}`);
  const art = await drawn(page, await logo.getAttribute('src'), 64);
  assert(art.natural[0] > 0 && art.natural[0] === art.natural[1], 'The logo loads and is square');
  assert(art.corners.every(c => c[3] === 0), `No black square behind it: corners ${JSON.stringify(art.corners)}`);
  assert(art.warm > art.pixels * .05, `It is the gold art (${art.warm} of ${art.pixels} pixels are warm)`);
  const h = (await page.locator('body > header').boundingBox()).height;
  if (width < 1024) assert(h <= 60, `Header is ${h}px tall`);
  await checkLayout(page);
  await checkAxe(page, `${width}px logo ${colorScheme}`);
}, { colorScheme }));

// Scenario 2: a screen reader hears the link name once, and no picture text. Read on a page with no pictures of its own: the header is the same everywhere.
for (const width of widths) test(`${width}px brand link is named once and its picture is silent`, { timeout: 180_000 }, () => visit(width, '/faq/', async page => {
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
test('favicon.svg is the new logo with no background and scales', async () => {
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
test('every page links the SVG icon, a 32px PNG and a 180px apple-touch-icon', () => {
  const links = ['<link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any"', '<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"', '<link rel="apple-touch-icon" href="/apple-touch-icon.png"'];
  for (const file of [...builtPages(), 'dist/404.html']) {
    const html = readFileSync(resolve(file), 'utf8');
    for (const link of links) assert(html.includes(link), `${file} has ${link}`);
  }
});
test('the PNG icons draw the logo at the right size', { timeout: 180_000 }, () => visit(390, '/', async page => {
  for (const [src, size, clear] of [['/favicon-32.png', 32, true], ['/apple-touch-icon.png', 180, false]]) {
    const art = await drawn(page, src, size);
    assert.deepEqual(art.natural, [size, size], `${src} is ${size}x${size}`);
    // The tab icon keeps the clear corners of the SVG; the home-screen icon is opaque (iOS fills a clear one with black anyway).
    assert(art.corners.every(c => clear ? c[3] === 0 : c[3] === 255), `${src} corners ${JSON.stringify(art.corners)}`);
    assert(art.warm > art.pixels * .05, `${src} is the gold art (${art.warm} of ${art.pixels} pixels are warm)`);
  }
}));
// The share image and the Organization logo (meta tags and JSON-LD in Layout.astro) keep their pixel size and carry the new mark; the old files had no warm pixels.
test('og.png and logo.png keep their size and show the new logo', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const og = await drawn(page, '/og.png', 1200, 630), logo = await drawn(page, '/logo.png', 512);
  assert.deepEqual(og.natural, [1200, 630], 'og.png is 1200x630');
  assert.deepEqual(logo.natural, [512, 512], 'logo.png is 512x512');
  assert(og.warm > 1000, `og.png shows the gold logo (${og.warm} warm pixels)`);
  assert(logo.warm > logo.pixels * .05, `logo.png is the gold art (${logo.warm} of ${logo.pixels} pixels are warm)`);
}));

// A path's line: one solid line through ring dots in the topic color; a planned lesson's dot and line are dashed.
// The words "(Planned)" are written at build time, so serving built lessons marked planned cannot show them.
// Colours are the tokens in src/styles/tokens.css.
const lineColours = {
  light: { soon: 'rgb(108, 131, 145)', paper: 'rgb(255, 255, 255)' },
  dark: { soon: 'rgb(127, 149, 161)', paper: 'rgb(8, 24, 37)' },
};
// 404 page: an unknown path shows the site 404 page with status 404, and the page is noindex.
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
  assert.equal(h['strict-transport-security'], 'max-age=31536000', 'HSTS: one year, this host only, no preload');
});

test('headers: files with a hash in the name are kept a year, and nothing else is in that folder', () => {
  assert.equal(builtHeaders('/_astro/*')['cache-control'], 'public, max-age=31536000, immutable');
  assert.equal(builtHeaders()['cache-control'], undefined, 'no other rule sets a second value');
  const plain = readdirSync(resolve('dist/_astro'), { recursive: true }).filter(f => !/\.[\w-]{8}(_[\w-]+)?\.(css|js|svg|webp|woff2?)$/.test(f));
  assert.deepEqual(plain, [], 'every name carries a hash');
});

test('headers: every page carries an Astro CSP meta with hashes and no unsafe-inline for scripts', () => {
  for (const file of builtPages()) {
    const meta = readFileSync(resolve(file), 'utf8').match(/<meta http-equiv="content-security-policy" content="([^"]*)"/);
    assert(meta, `${file} has a CSP meta`);
    const script = meta[1].match(/script-src ([^;]*)/)?.[1] ?? '';
    assert(script.startsWith("'self'") && !script.includes('unsafe-inline') && !script.includes('unsafe-eval'), `${file} script-src`);
    // Only 'self', Astro's hashes and the Cloudflare Web Analytics beacon origin.
    const extra = script.split(' ').filter(t => t && t !== "'self'" && !/^'sha(256|384|512)-/.test(t));
    assert.deepEqual(extra, ['https://static.cloudflareinsights.com'], `${file} script-src extra sources`);
    // Automatic injection reports to the page's own origin (Cloudflare Web Analytics CSP FAQ), so the newsletter form's host is the only other one.
    assert.equal(meta[1].match(/connect-src ([^;]*)/)?.[1], "'self' https://app.kit.com", `${file} connect-src`);
    assert.equal(meta[1].match(/form-action ([^;]*)/)?.[1], "'self' https://app.kit.com", `${file} form-action`);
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

test('CSP allows the Cloudflare Web Analytics beacon script and nothing else foreign', async () => {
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

// The redesign's header, page top and light and dark switch. Colors and sizes are written out by hand, not read from the stylesheet.
const brandColor = 'rgb(12, 34, 49)';
const paper = { light: 'rgb(255, 255, 255)', dark: 'rgb(8, 24, 37)' };
const other = theme => theme === 'light' ? 'dark' : 'light';
const themeState = page => page.evaluate(() => [document.documentElement.dataset.theme ?? null, getComputedStyle(document.body).backgroundColor]);
const savedTheme = page => page.evaluate(() => localStorage.getItem('qce-theme'));
const switchTo = (page, to) => page.getByRole('banner').getByRole('button', { name: `Switch to ${to} mode`, exact: true });
// A press changes the colors on the page itself: a mark on window is still there after it.
async function pressSwitch(page, to) {
  await openMenuIfNarrow(page);
  await page.evaluate(() => { window.__old = true; });
  await switchTo(page, to).click();
  await switchTo(page, other(to)).waitFor({ timeout: 5000 });
  assert.equal(await page.evaluate(() => window.__old), true, 'No reload');
}

// Given a visitor who never chose, when they press the switch, then the page is in the other theme, and stays there on other pages and after a reload.
for (const device of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px theme switch on a ${device} device: press, move, reload, press back`, { timeout: 180_000 }, () => visit(width, '/faq/', async page => {
  const to = other(device);
  assert.deepEqual(await themeState(page), [null, paper[device]], 'Starts from the device setting');
  await openMenuIfNarrow(page);
  const button = switchTo(page, to);
  assert.equal(await button.count(), 1, `One button named Switch to ${to} mode`);
  assert.equal(await switchTo(page, device).count(), 0);
  const box = await button.boundingBox();
  assert(box.width >= 44 && box.height >= 44, `Switch is ${box.width}x${box.height}`);
  const icons = () => page.evaluate(() => [...document.querySelectorAll('body > header button[data-mode] svg')].filter(s => s.checkVisibility()).map(s => s.getAttribute('class')));
  assert.deepEqual(await icons(), [device === 'light' ? 'moon' : 'sun'], 'A moon in light, a sun in dark');
  if (width < 1232) {
    assert.equal(await button.innerText(), `${to === 'dark' ? 'Dark' : 'Light'} mode`, 'The Menu row says it in words');
    const rows = await page.locator('body > header .panel > *').evaluateAll(els => els.map(el => el.tagName));
    assert.deepEqual(rows, [...menuHrefs.map(() => 'A'), 'BUTTON'], 'Nine links, then the switch as the last row');
    assert.equal(await button.evaluate(el => getComputedStyle(el).borderTopStyle), 'solid', 'A thin line above it');
  }
  await pressSwitch(page, to);
  assert.deepEqual(await themeState(page), [to, paper[to]]);
  assert.equal(await savedTheme(page), to);
  assert.equal(await page.locator('body > header button[data-mode][aria-label]').first().getAttribute('aria-label'), `Switch to ${device} mode`);
  await page.goto(origin + '/words/');
  assert.deepEqual(await themeState(page), [to, paper[to]], 'The choice holds on another page');
  await page.reload();
  assert.deepEqual(await themeState(page), [to, paper[to]], 'and after a reload');
  await pressSwitch(page, device);
  assert.deepEqual(await themeState(page), [device, paper[device]]);
  assert.equal(await savedTheme(page), device);
}, { colorScheme: device }));

// Given a device setting that changes while the page is open and no saved choice, then the switch names the new way out.
test('the switch follows a change of the device setting', { timeout: 180_000 }, () => visit(1280, '/faq/', async page => {
  assert.equal(await switchTo(page, 'dark').count(), 1);
  await page.emulateMedia({ colorScheme: 'dark' });
  await switchTo(page, 'light').waitFor({ timeout: 5000 });
  assert.equal(await savedTheme(page), null, 'Nothing is saved until a press');
}));

// Given a saved choice, then <html> carries it before the body is parsed, so no page flashes in the wrong theme.
for (const [device, choice] of [['light', 'dark'], ['dark', 'light']]) test(`a saved ${choice} choice on a ${device} device is set before the body is there`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ colorScheme: device });
  try {
    await applyHeaders(page);
    const errors = [];
    page.on('console', m => { if (/Content Security Policy/.test(m.text())) errors.push(m.text()); });
    await page.addInitScript(choice => {
      localStorage.setItem('qce-theme', choice);
      new MutationObserver((_, watch) => {
        if (!document.documentElement?.dataset.theme) return;
        window.__beforeBody = !document.body;
        watch.disconnect();
      }).observe(document, { attributes: true, childList: true, subtree: true });
    }, choice);
    for (const route of ['/', '/learn/qubit/', '/faq/', '/no-such-page-xyz/']) {
      await page.goto(origin + route);
      assert.equal(await page.evaluate(() => window.__beforeBody), true, `${route}: data-theme is set before <body>`);
      assert.deepEqual(await themeState(page), [choice, paper[choice]], route);
    }
    assert.deepEqual(errors, [], 'The head script passes the CSP');
  } finally { await page.close(); }
});

test('headers: the theme script in <head> is allowed by its hash, not by unsafe-inline', () => {
  const html = readFileSync(resolve('dist/faq/index.html'), 'utf8');
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].find(m => m[1].includes('qce-theme'));
  assert(script, 'A plain inline script reads qce-theme');
  assert(script.index < html.indexOf('<body'), 'It is in <head>');
  const policy = html.match(/<meta http-equiv="content-security-policy" content="([^"]*)"/)[1];
  const hash = `'sha256-${createHash('sha256').update(script[1]).digest('base64')}'`;
  assert(policy.match(/script-src ([^;]*)/)[1].split(' ').includes(hash), `script-src lists ${hash}`);
});

// Given anything else in storage, then the page follows the device.
for (const bad of ['blue', '', 'Dark', 'null']) test(`a stored theme of ${JSON.stringify(bad)} is ignored`, { timeout: 180_000 }, () => visit(1280, '/faq/', async page => {
  await page.evaluate(v => localStorage.setItem('qce-theme', v), bad);
  await page.reload();
  assert.deepEqual(await themeState(page), [null, paper.dark]);
  assert.equal(await switchTo(page, 'light').count(), 1);
}, { colorScheme: 'dark' }));

// Given storage that throws, when the switch is pressed, then the theme changes and the page does not reload (a reload would undo it).
const blockedStorage = {
  'methods that throw': () => { for (const name of ['getItem', 'setItem']) Storage.prototype[name] = () => { throw new Error('blocked'); }; },
  'no localStorage at all': () => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); },
};
for (const [how, block] of Object.entries(blockedStorage)) for (const width of [390, 1280]) test(`${width}px theme switch with storage blocked, ${how}`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  try {
    await applyHeaders(page);
    await page.addInitScript(block);
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(origin + '/faq/');
    await page.evaluate(() => { window.__old = true; });
    await openMenuIfNarrow(page);
    for (const to of ['dark', 'light', 'dark']) {
      await switchTo(page, to).click({ timeout: 5000 });
      await delay(200);
      assert.equal(await page.evaluate(() => window.__old), true, 'No reload');
      assert.deepEqual(await themeState(page), [to, paper[to]]);
      assert.equal(await switchTo(page, other(to)).count(), 1, 'The name follows');
    }
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

// Given a page restored from the back cache after the choice changed elsewhere, then it takes the saved choice.
test('a page brought back by Back takes the choice saved since', { timeout: 180_000 }, () => visit(1280, '/faq/', async page => {
  await page.evaluate(() => { localStorage.setItem('qce-theme', 'dark'); window.__old = true; dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })); });
  await switchTo(page, 'light').waitFor({ timeout: 5000 });
  assert.equal(await page.evaluate(() => window.__old), true, 'No reload');
  assert.deepEqual(await themeState(page), ['dark', paper.dark]);
}));

// Given JavaScript off, then there is no switch and every header link still works.
for (const width of [390, 1100, 1280]) test(`${width}px without JavaScript there is no theme switch and the links work`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false, colorScheme: 'dark' });
  try {
    await applyHeaders(page);
    await page.goto(origin + '/faq/');
    if (width < 1232) await page.locator('body > header summary').click();
    assert.equal(await page.locator('button:not(.newsletter button)').filter({ visible: true }).count(), 0, 'No button to press, but the newsletter form, which works without JavaScript');
    assert.deepEqual(await themeState(page), [null, paper.dark], 'The device setting still works');
    const links = page.locator('body > header nav a').filter({ visible: true });
    assert.deepEqual(await links.allInnerTexts(), ['Start here', 'All lessons', 'Mindmap', 'Timeline', 'Glossary', 'Blog', 'FAQ', 'Search']);
    await links.nth(4).click();
    await page.waitForURL(url => new URL(url).pathname === '/words/', { timeout: 5000 });
  } finally { await page.close(); }
});

// Given a lab drawn on canvas, when the switch is pressed, then the drawing uses the new theme's colors.
test('a lab canvas is drawn with the new colors after the switch', { timeout: 180_000 }, () => visit(1280, '/learn/bloch/', async page => {
  const signals = { light: [163, 74, 18], dark: [255, 173, 114] };
  const inks = async () => {
    const canvas = page.locator('qce-bloch-sphere canvas');
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => { const c = document.querySelector('qce-bloch-sphere canvas'); return c.width > 0 && c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); });
    return canvas.evaluate((c, signals) => {
      const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, count = { light: 0, dark: 0 };
      for (let i = 0; i < data.length; i += 4) for (const [name, rgb] of Object.entries(signals)) if (data[i + 3] === 255 && rgb.every((v, k) => Math.abs(data[i + k] - v) <= 2)) count[name]++;
      return count;
    }, signals);
  };
  const before = await inks();
  assert(before.light > 20 && before.dark === 0, `Light drawing: ${JSON.stringify(before)}`);
  await page.evaluate(() => scrollTo(0, 0));
  await pressSwitch(page, 'dark');
  const after = await inks();
  assert(after.dark > 20 && after.light === 0, `Dark drawing: ${JSON.stringify(after)}`);
}, { colorScheme: 'light' }));

// Given dark is saved on a light device, when the page is printed, then the text is dark ink: paper has no dark background.
test('the printed page top is black text, not pale on white', { timeout: 180_000 }, () => visit(1280, '/faq/', async page => {
  await page.emulateMedia({ media: 'print' });
  const colors = await page.locator('.page-head').evaluate(h => [...h.querySelectorAll('h1, p')].map(e => getComputedStyle(e).color));
  assert.deepEqual(colors, Array(3).fill('rgb(0, 0, 0)'));
}));

test('a saved dark choice still prints dark text on a light device', { timeout: 180_000 }, () => visit(1280, '/faq/', async page => {
  await page.evaluate(() => { localStorage.setItem('qce-theme', 'dark'); });
  await page.reload();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).color), 'rgb(10, 31, 45)');
}, { colorScheme: 'light' }));

// The two link lists.
test('header and footer link lists', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const list = selector => page.locator(selector).evaluateAll(as => as.map(a => [a.textContent.trim(), a.getAttribute('href')]));
  const header = [['Start here', '/learn/probabilistic-bits/'], ['All lessons', '/map/'], ['Mindmap', '/mindmap/'], ['Timeline', '/timeline/'], ['Glossary', '/words/'], ['Blog', '/blog/'], ['FAQ', '/faq/'], ['Search', '/search/']];
  assert.deepEqual(await list('body > header .links a'), header);
  assert.deepEqual(await list('body > header .panel a'), header);
  assert.deepEqual(await list('footer nav a'), [['Mindmap', '/mindmap/'], ['Timeline', '/timeline/'], ['Practice with gates', '/tools/'], ['Blog', '/blog/'], ['FAQ', '/faq/'], ['Privacy', '/privacy/']]);
}));

test('search: the index still lists every main page', () => {
  const { pages } = JSON.parse(readFileSync(resolve('dist/search-index.json'), 'utf8'));
  assert.deepEqual(pages.filter(p => p.kind === 'page').map(p => `${p.title} ${p.url}`).sort(),
    ['All lessons /map/', 'Blog /blog/', 'FAQ /faq/', 'Glossary /words/', 'Mindmap /mindmap/', 'Practice with gates /tools/', 'Timeline /timeline/']);
});

// Given a phone, when the Menu opens, then the three lines become a cross.
test('the Menu button is three lines, and a cross when open', { timeout: 180_000 }, () => visit(390, '/faq/', async page => {
  const icons = () => page.locator('body > header summary svg').evaluateAll(all => all.filter(s => s.checkVisibility()).map(s => s.getAttribute('class')));
  assert.deepEqual(await icons(), ['bars']);
  await page.locator('body > header summary').click();
  assert.deepEqual(await icons(), ['cross']);
}));

// The site name in full: at 320px, and with large text.
for (const width of [320, 390]) for (const size of ['100%', '200%', '300%']) test(`${width}px the whole site name shows with text at ${size}`, { timeout: 180_000 }, () => visit(width, '/faq/', async page => {
  await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
  const name = await page.locator('body > header .brand .name').evaluate(el => {
    const s = getComputedStyle(el), text = el.firstChild, words = [], range = document.createRange();
    for (const m of el.textContent.matchAll(/\S+/g)) { range.setStart(text, m.index); range.setEnd(text, m.index + m[0].length); words.push([m[0], [...range.getClientRects()].map(r => [r.left, r.right])]); }
    return { words, clip: s.clipPath, position: s.position, vw: innerWidth };
  });
  assert.deepEqual(name.words.map(([w]) => w), ['Quantum', 'Computing', 'Central']);
  for (const [word, rects] of name.words) assert(rects.length === 1 && rects[0][0] >= 0 && rects[0][1] <= name.vw, `"${word}" is whole and on screen: ${JSON.stringify(rects)}`);
  assert.deepEqual([name.clip, name.position], ['none', 'static'], 'Not hidden from sight');
  if (size === '100%') assert((await page.locator('body > header').boundingBox()).height <= 60);
  await checkLayout(page);
}));

// The midnight top of the simple pages.
const simplePages = ['/map/', '/words/', '/words/born-rule/', '/search/', '/timeline/', '/mindmap/', '/tools/', '/faq/', '/blog/', '/blog/why-learn-quantum-now/', '/no-such-page-xyz/'];
for (const width of [390, 1280]) for (const route of simplePages) test(`${width}px midnight page top ${route}`, { timeout: 180_000 }, () => visit(width, route, async page => {
  const m = await page.evaluate(() => {
    const top = document.querySelector('main .page-head'), r = top.getBoundingClientRect(), header = document.querySelector('body > header');
    // Everything a reader works with stays under the block, on the page, but a search box.
    const under = [...document.querySelectorAll('main :is(input, select, .jump, .key, .notice, .start, #results)')].filter(el => el.checkVisibility() && el.type !== 'search').map(el => el.getBoundingClientRect().top);
    return {
      h1: top.querySelectorAll('h1').length, bg: getComputedStyle(top).backgroundColor, header: getComputedStyle(header).backgroundColor,
      gap: r.top - header.getBoundingClientRect().bottom, left: r.left, width: r.width, page: document.documentElement.clientWidth,
      h1Left: top.querySelector('h1').getBoundingClientRect().left, brandLeft: header.querySelector('.brand').getBoundingClientRect().left,
      above: under.filter(y => y < r.bottom),
    };
  });
  assert.equal(m.h1, 1, 'The page title is in the block');
  assert.deepEqual([m.bg, m.header], [brandColor, brandColor]);
  assert(Math.abs(m.gap) < .5, `Joined to the header, gap ${m.gap}`);
  assert.deepEqual([m.left, m.width], [0, m.page], 'Full width');
  assert(Math.abs(m.h1Left - m.brandLeft) < 1, `Title lines up with the logo: ${m.h1Left} and ${m.brandLeft}`);
  assert.deepEqual(m.above, [], 'Controls and notes are under the block');
  await checkLayout(page);
}, { status: route.includes('no-such') ? 404 : 200 }));

// Text on midnight reads at 4.5 to 1 or more, in both themes.
for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} text on midnight is at least 4.5 to 1`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  for (const route of ['/', '/map/', '/words/born-rule/', '/timeline/', '/blog/why-learn-quantum-now/', '/learn/qubit/']) {
    await page.goto(origin + route);
    const texts = await page.evaluate(() => [...document.querySelectorAll('body > header *, main .page-head *')]
      .filter(el => el.checkVisibility() && !el.closest('.panel, .visually-hidden, .dial label') && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
      .map(el => [el.textContent.trim().slice(0, 30), getComputedStyle(el).color, getComputedStyle(el.closest('body > header, .page-head')).backgroundColor]));
    assert(texts.length >= (route === '/' ? 1 : 2), route);
    for (const [text, color, bg] of texts) {
      assert.equal(bg, brandColor, `${route} "${text}" sits on midnight`);
      assert(contrast(color, bg) >= 4.5, `${route} "${text}" ${color} on midnight is ${contrast(color, bg)}`);
    }
  }
}, { colorScheme }));

// The focus ring on midnight is white, at least 3 to 1; on the panel it stays the signal color.
for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} focus ring on midnight`, { timeout: 180_000 }, () => visit(width, '/words/born-rule/', async page => {
  const ring = () => page.evaluate(() => { const a = document.activeElement, s = getComputedStyle(a); return { on: a.closest('.panel') ? 'panel' : a.closest('body > header, .page-head') ? 'midnight' : a.closest('main') ? 'page' : 'skip', color: s.outlineColor, style: s.outlineStyle, width: parseFloat(s.outlineWidth), panel: a.closest('.panel') && getComputedStyle(a.closest('.panel')).backgroundColor }; });
  let midnight = 0;
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab');
    const r = await ring();
    if (r.on === 'skip') continue;
    if (r.on === 'page') break;
    assert.deepEqual([r.style, r.width, r.color], ['solid', 3, 'rgb(255, 255, 255)']);
    assert(contrast(r.color, brandColor) >= 3);
    midnight++;
  }
  // Phone: logo, Menu, the word page's Glossary link. Wide: logo, eight links, the switch, that link.
  assert.equal(midnight, width < 1024 ? 3 : menuHrefs.length + 3, 'Controls on midnight');
  if (width < 1024) {
    await page.locator('body > header summary').focus();
    await page.keyboard.press('Enter');
    for (let i = 0; i <= menuHrefs.length; i++) {
      await page.keyboard.press('Tab');
      const r = await ring();
      assert.equal(r.on, 'panel');
      assert.deepEqual([r.style, r.width], ['solid', 3]);
      assert(contrast(r.color, r.panel) >= 3, `Ring ${r.color} on the panel ${r.panel}`);
    }
  }
}, { colorScheme }));

// SEO basics: every built page has a canonical, is in the sitemap, and has valid JSON-LD.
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
  const built = seoPages.filter(f => f !== 'dist/search/index.html').map(seoUrl); // the search page is noindex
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

// Beginner labs: short steps on 8 labs, and a closed "More controls" fold on 3 of them.
// A lab with help keeps its steps in the "How it works" pop-up, under "What to do"; another lab shows a "Try this" list.
// `before` is every control of the tool, folded ones too (role and name, in page order), as the accessibility tree names them.
// `fold` lists the controls that moved into the fold; `first` is the first of them. `labels` are the quoted names in the steps:
// 'control' must be a visible button, slider or radio of the tool, 'text' must be visible text in it.
const guidedLabs = {}, driveSteps = {};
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
guidedLabs['probabilistic-bits'] = {
  tag: 'qce-random-bit', fold: ['button Always 0', 'button ¾ zeros', 'button Fair coin', 'button Always 1'], first: /^Always 0/,
  labels: { 'Flip once': 'control', 'Last flip, after you look': 'text', 'Flip 100': 'control', 'Chance of 1': 'control' },
  before: ['slider Chance of 1', 'button Always 0', 'button ¾ zeros', 'button Fair coin', 'button Always 1', 'button Flip once', 'button Flip 100', 'button Clear'],
};
driveSteps['probabilistic-bits'] = async (page, tool) => {
  await tool.getByRole('button', { name: 'Flip once' }).press('Enter');
  assert.deepEqual([await tool.locator('[data-a0]').innerText(), await tool.locator('[data-a1]').innerText()].sort(), ['0', '1'], 'After a look one chance is 1 and the other is 0');
  const hundred = tool.getByRole('button', { name: 'Flip 100' });
  await hundred.press('Enter');
  await hundred.press('Enter');
  assert.equal(Number(await tool.locator('[data-n0]').innerText()) + Number(await tool.locator('[data-n1]').innerText()), 201, '1 + 100 + 100 flips');
};

// qubit
guidedLabs['qubit'] = {
  tag: 'qce-qubit-vs-bit', fold: [],
  labels: { 'Half flip': 'control', Odds: 'text' },
  before: ['button Half flip', 'button Flip', 'button Read 100 new copies', 'button Start over'],
};
driveSteps['qubit'] = async (page, tool) => {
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
guidedLabs['superposition'] = {
  tag: 'qce-four-ways', fold: ['button |0⟩ , 0 degrees', 'button |+⟩ , 90 degrees', 'button |1⟩ , 180 degrees'], first: /^\|0⟩/,
  labels: { 'Rotate the qubit': 'control', Words: 'text', Ket: 'text', Vector: 'text', Circuit: 'text' },
  before: ['slider Rotate the qubit', 'button |0⟩ , 0 degrees', 'button |+⟩ , 90 degrees', 'button |1⟩ , 180 degrees'],
};
driveSteps['superposition'] = async (page, tool) => {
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

test('Superposition: no "Try this" list, each lab keeps its steps in its pop-up', { timeout: 180_000 }, () => visit(390, '/learn/superposition/', async page => {
  assert.equal(await tryList(page).count(), 0);
  assert.equal(await page.getByText('Try this').count(), 0);
  assert.equal(await page.locator('section.lab .help > ol').count(), 3);
}));

// measurement
guidedLabs['measurement'] = {
  tag: 'qce-measure-again', fold: [],
  labels: { '|+⟩': 'control', 'the same qubit twice more': 'control', 'Run 10 times': 'control', 'Repeats that matched': 'text', 'two fresh copies': 'control' },
  before: ['slider Amplitude of 1', 'button |0⟩ , amplitude of 1 is 0', 'button |+⟩ , amplitude of 1 is 0.707', 'button |−⟩ , amplitude of 1 is minus 0.707', 'button |1⟩ , amplitude of 1 is 1',
    'radio the same qubit twice more', 'radio two fresh copies', 'button Run once', 'button Run 10 times', 'button Clear'],
};
driveSteps['measurement'] = async (page, tool) => {
  await tool.getByRole('button', { name: /^\|\+⟩/ }).press('Enter');
  assert.equal(await tool.locator('[data-odds]').textContent(), 'Chance of 0: |0.707|² ≈ 50%. Chance of 1: |0.707|² ≈ 50%.');
  assert.equal(await tool.locator('[data-odds]').innerText(), 'Chance of 0: 50%. Chance of 1: 50%.', 'At Overview the working is hidden');
  const run = tool.getByRole('button', { name: 'Run 10 times' });
  await run.press('Enter');
  assert.equal(await tool.locator('[data-m]').innerText(), '20 of 20', 'The same qubit repeats its result');
  await tool.getByRole('radio', { name: 'two fresh copies' }).press('Space');
  await run.press('Enter');
  assert.match(await tool.locator('[data-m]').innerText(), /^\d+ of 20$/);
  assert.equal(await tool.locator('[data-em]').innerText(), 'expected about 50%');
};

// quantum-random
guidedLabs['quantum-random'] = {
  tag: 'qce-quantum-coins', fold: [],
  labels: { 'Generate 32 more bits': 'control', 'Generate again': 'control', 'Exposed LCG seed': 'control' },
  before: ['button Generate 32 more bits', 'button Generate again', 'slider Exposed LCG seed'],
};
driveSteps['quantum-random'] = async (page, tool) => {
  await tool.getByRole('button', { name: 'Generate 32 more bits' }).press('Enter');
  await tool.getByRole('button', { name: 'Generate again' }).press('Enter');
  assert.match(await tool.locator('.tool-readout').innerText(), /^Generate again, 64 bits\. Weak LCG, seed 42: all 64 bits are the same as last time/);
};

// bloch
guidedLabs['bloch'] = {
  tag: 'qce-bloch-sphere', fold: ['slider Tilt'], first: /^Tilt/,
  labels: { '|+⟩': 'control', 'Named states': 'text', 'φ, around from |+⟩ toward |+i⟩': 'control', 'θ, down from |0⟩': 'control' },
  before: ['button Measure 100 new copies', 'slider θ, down from |0⟩', 'slider φ, around from |+⟩ toward |+i⟩', 'button |0⟩ : θ 0°, φ 0°', 'button |1⟩ : θ 180°, φ 0°', 'button |+⟩ : θ 90°, φ 0°', 'button |−⟩ : θ 90°, φ 180°',
    'button |+i⟩ : θ 90°, φ 90°', 'button |−i⟩ : θ 90°, φ 270°', 'slider Turn', 'slider Tilt'],
};
driveSteps['bloch'] = async (page, tool) => {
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
guidedLabs['phase'] = {
  tag: 'qce-phase-dials', fold: [],
  labels: { 'Global phase: turn both amplitudes': 'control', '180°': 'control', 'Relative phase: turn only the amplitude of 1': 'control', 'Measure now': 'text', 'Hadamard gate, then measure': 'text' },
  before: ['button New batch of shots', 'slider Global phase: turn both amplitudes', 'button 0°', 'button 90°', 'button 180°', 'button 270°', 'slider Relative phase: turn only the amplitude of 1', 'button 0°', 'button 90°', 'button 180°', 'button 270°'],
};
driveSteps['phase'] = async (page, tool) => {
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
guidedLabs['interference'] = {
  tag: 'qce-two-ways', fold: [],
  labels: { '90°': 'control', '180°': 'control' },
  before: ['slider Phase φ on the way through 1', 'button 0°', 'button 90°', 'button 180°', 'button Run 200 new shots'],
};
driveSteps['interference'] = async (page, tool) => {
  const chances = () => tool.locator('[data-p]').allInnerTexts();
  const shots = () => tool.locator('[data-n]').allInnerTexts();
  await tool.getByRole('button', { name: '90°', exact: true }).press('Enter');
  assert.deepEqual(await chances(), ['50%', '50%']);
  await tool.getByRole('button', { name: '180°', exact: true }).press('Enter');
  assert.deepEqual(await chances(), ['0%', '100%']);
  await page.waitForFunction(() => [...document.querySelectorAll('qce-two-ways [data-n]')].reduce((t, e) => t + Number(e.textContent), 0) === 200);
  assert.deepEqual(await shots(), ['0', '200']);
};

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const [id, lab] of Object.entries(guidedLabs)) test(`${width}px ${colorScheme} /learn/${id}/ Steps: place, wording, labels and exact results by keyboard`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const tool = await readyLab(page, lab);
  const list = tryList(page), plate = page.locator('section.lab', { has: page.locator(lab.tag) }), open = plate.locator('.help-open');
  const helped = await open.count() > 0;
  assert.equal(await list.count(), helped ? 0 : 1, 'One list of steps: in the pop-up, or "Try this"');
  let steps;
  if (helped) {
    await open.press('Enter');
    const todo = plate.locator('.help:popover-open ol > li');
    assert(await todo.first().isVisible(), 'The pop-up shows the steps');
    steps = await todo.allInnerTexts();
    await checkLayout(page);
    await page.keyboard.press('Escape');
    assert.equal(await plate.locator('.help:popover-open').count(), 0, 'Escape closes the pop-up');
  } else steps = await list.locator('li').allInnerTexts();
  assert(steps.length >= 2 && steps.length <= 3, `2 or 3 steps, got ${steps.length}`);
  // Before the tool, in the same lab. A "Try this" list also stands after the Guess, under a label and not a heading.
  const placed = await (helped ? open : list).evaluate((el, [tag, helped]) => {
    const lab = el.closest('section.lab'), after = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const here = [lab?.contains(document.querySelector(tag)), after(el, document.querySelector(tag))];
    return helped ? here : [...here, after(lab.querySelector('qce-guess'), el), el.parentElement.querySelectorAll('h1,h2,h3,h4,h5,h6').length, el.parentElement.firstElementChild.textContent];
  }, [lab.tag, helped]);
  assert.deepEqual(placed, helped ? [true, true] : [true, true, true, 0, 'Try this']);
  // Plain, short words for Kid level: no dashes, and shots are never called measured or sampled in a step.
  for (const step of steps) {
    assert.doesNotMatch(step, /[—–]/, step);
    assert.doesNotMatch(step, /\b(measured|observed|sampled)\b/i, step);
    assert(step.length <= 130, `Short step: ${step}`);
  }
  // Every quoted name is a visible control or visible text of this tool, once the guess is done.
  await passGuess(page);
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
  await driveSteps[id](page, tool);
  await checkLayout(page);
}, { colorScheme }));

for (const width of widths) for (const colorScheme of ['light', 'dark']) for (const [id, lab] of Object.entries(guidedLabs)) test(`${width}px ${colorScheme} /learn/${id}/ controls: same list with the fold open, axe and no overflow`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const tool = await readyLab(page, lab);
  const folds = foldOf(tool);
  assert.equal(await folds.count(), lab.fold.length ? 1 : 0, 'A fold only where the list above has one');
  assert.deepEqual(await controlList(tool), lab.before.filter(c => !lab.fold.includes(c)), 'Closed: every control but the folded ones');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} ${id} fold closed`);
  if (lab.fold.length) {
    assert.equal(await folds.evaluate(el => el.open), false, 'Closed by default');
    await folds.locator('summary').click();
    assert.equal(await folds.evaluate(el => el.open), true);
  }
  assert.deepEqual(await controlList(tool), lab.before, 'Open: the same role and name list as before');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} ${id} fold open`);
}, { colorScheme }));

for (const [id, lab] of Object.entries(guidedLabs)) if (lab.fold.length) test(`/learn/${id}/ More controls: out of the Tab order until opened, 24px summary, visible focus, no motion`, { timeout: 180_000 }, () => visit(390, `/learn/${id}/`, async page => {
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

// First physics labs: the parts of one readout must agree with each other and with the setting, so a swapped or unwired lab fails.
const setRange = (tool, value) => tool.locator('input[type="range"]').evaluate((el, v) => {
  el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
}, String(value));
const texts = (tool, ...parts) => Promise.all(parts.map(p => tool.locator(p).innerText()));

test('Bits and coins: vector, last flip, piles and words agree', { timeout: 180_000 }, () => visit(390, '/learn/probabilistic-bits/', async page => {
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

test('Double slit: the marker and the spacing change the detections, not only the words', { timeout: 180_000 }, () => visit(1280, '/learn/double-slit/', async page => {
  await passGuess(page); // a script's own events do not count as using the lab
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

test('Qubit: amplitudes, odds, counts and words agree', { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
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

test('Superposition: the four views agree away from the middle, and the run counts match the words', { timeout: 180_000 }, () => visit(390, '/learn/superposition/', async page => {
  await passGuess(page); // a script's own events do not count as using the lab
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

test('a stop not in the beginner labs has no Try this and no fold', { timeout: 180_000 }, () => visit(390, '/learn/bases/', async page => {
  assert.equal(await tryList(page).count(), 0);
  assert.equal(await page.locator('summary', { hasText: 'More controls' }).count(), 0);
  assert.equal(await page.locator('.try').count(), 0);
}));

test('bases: a rounded angle in the picture has "≈", a whole one has not', { timeout: 180_000 }, () => visit(390, '/learn/bases/', async page => {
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

// Guess why names the lab setting that shows the answer, on the seven First steps stops that named none.
// `guess` is the sim's own Guess. `labels` are the quoted names in its why: 'control' is a visible button, slider or radio of the tool, 'text' is visible text in it.
// `shows` does what the why says with every fold closed and checks the answer on the page. Only exact results: no sampled count is asserted.
const guessWhys = {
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
const isNamed = async (tool, label, kind) => {
  if (kind !== 'control') return tool.getByText(new RegExp(`^${rx(label)}`)).first().isVisible();
  const name = new RegExp(`^${rx(label)}(?: ?[,:]|$)`);
  for (const role of ['button', 'slider', 'radio']) {
    const found = tool.getByRole(role, { name });
    if (await found.count()) return found.first().isVisible();
  }
  return false;
};

for (const width of widths) for (const [id, w] of Object.entries(guessWhys)) test(`${width}px /learn/${id}/ Guess why: the sim's text is shown, its quoted names are on the page, and doing it shows the answer`, { timeout: 180_000 }, () => visit(width, `/learn/${id}/`, async page => {
  const why = w.guess.why;
  assert.doesNotMatch(why, /[—–]/, 'No dashes');
  assert(why.split(/(?<=[.!?])\s+/).length <= 2, 'One or two sentences');
  const quoted = [...new Set((why.match(/"[^"]+"/g) ?? []).map(q => q.slice(1, -1)))];
  assert.deepEqual(quoted.sort(), Object.keys(w.labels).sort(), 'The quoted names are the ones this test expects');
  const guess = page.locator('qce-guess');
  assert.equal(await guess.count(), 1, 'One Guess');
  await guess.locator('summary').click();
  assert.equal(await guess.locator('details p').last().innerText(), why, 'The Guess shows the why of the sim');
  const tool = await readyLab(page, guidedLabs[id]);
  for (const [label, kind] of Object.entries(w.labels)) assert(await isNamed(tool, label, kind), `"${label}" is visible in the lab`);
  await w.shows(page, tool);
  await checkLayout(page);
}));

// SEO tags and structured data over dist/: importing registers its tests in this run.
import './seo.test.mjs';

// Site search.
const titles = page => page.locator('#results li').evaluateAll(lis => lis.map(li => [li.querySelector('a').textContent, li.querySelector('a').getAttribute('href'), li.querySelector('.note span').textContent]));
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

for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px search by keyboard ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/search/', async page => {
  const loaded = [];
  page.on('request', r => { if (r.url().endsWith('/search-index.json')) loaded.push(r.url()); });
  assert.match(await status(page).textContent(), /^Type a word/);
  assert.equal(await page.locator('#results li').count(), 0);
  assert.equal(loaded.length, 0, 'the index waits for the first focus');
  const box = page.getByRole('searchbox', { name: 'Search the site' });
  for (let i = 0; i < 20 && !(await box.evaluate(el => el === document.activeElement)); i++) await page.keyboard.press('Tab');
  // An abbreviation of a lesson that is out.
  const [short, name, id] = isOut('qft') ? ['qft', 'Quantum Fourier transform', 'qft'] : ['bb84', 'BB84', 'bb84'];
  await page.keyboard.type(short);
  await found(page);
  assert.equal(loaded.length, 1, 'loaded once');
  const results = await titles(page);
  assert.deepEqual(results[0], [name, `/learn/${id}/`, 'Lesson']);
  // The count is of all of them; the first 10 show.
  assert(Number((await status(page).textContent()).match(/^(\d+) results?$/)[1]) >= results.length && results.length <= 10);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} search results`);

  await box.fill('BB84');
  assert.deepEqual((await titles(page))[0], ['BB84', '/learn/bb84/', 'Lesson']);
  if (isOut('t1-t2')) {
    await box.fill('T1');
    assert.equal((await titles(page))[0][1], '/learn/t1-t2/');
  }
  if (isOut('pictures')) {
    await box.fill('SCHRODINGER');
    assert.equal((await titles(page))[0][0], 'Schrödinger and Heisenberg pictures');
  }

  await box.fill('<img src=x onerror=alert(1)> zzz');
  assert.equal(await status(page).textContent(), 'No page matches.');
  assert.equal(await page.locator('main img').count(), 0, 'typed text is never HTML');
  assert(await page.locator('#elsewhere').getByRole('link', { name: 'All lessons', exact: true }).isVisible());
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} search no result`);

  await box.fill('');
  assert.match(await status(page).textContent(), /^Type a word/);
  assert(await page.locator('#elsewhere').isHidden());

  // Tab goes from the box past its x and the three Try buttons into the first result, and Enter opens it.
  await box.fill(short);
  await box.focus();
  for (let i = 0; i < 2 + await page.locator('.tries button').count(); i++) await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), `/learn/${id}/`);
  await page.keyboard.press('Enter');
  await page.waitForURL(url => new URL(url).pathname === `/learn/${id}/`, { timeout: 5000 });
}, { colorScheme }));

test('search: an address with ?q= searches at once, and only lessons that are out are in the index', { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  const index = siteIndex();
  const found = index.pages.filter(p => p.kind === 'lesson');
  assert.equal(found.length, lessonFiles);
  assert.deepEqual(index.pages.filter(p => p.kind === 'planned' || (p.kind === 'lesson' && !builtIds.has(p.url.split('/')[2]))), []);
  const lesson = found[0];
  const query = lesson.title.toLowerCase();
  await page.goto(`${origin}/search/?q=${encodeURIComponent(query)}`);
  await page.locator(`#results a[href="${lesson.url}"]`).waitFor();
  assert.equal(await page.getByRole('searchbox').inputValue(), query);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://quantumcomputingcentral.com/search/');
  await page.locator(`#results a[href="${lesson.url}"]`).click();
  await page.waitForURL(url => new URL(url).pathname === lesson.url);
}));

// The index comes after the first paint, as on a slow network, so results push whatever is under them.
for (const width of [390, 1280]) test(`search: results that come in late do not make the page jump ${width}px`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 844 } });
  try {
    await page.addInitScript(() => {
      window.shift = 0;
      new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.shift += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.route('**/search-index.json', async route => { await delay(500); await route.continue(); });
    await page.goto(origin + '/search/?q=qubit');
    await found(page);
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => setTimeout(done, 200))));
    const shift = await page.evaluate(() => window.shift);
    assert(shift < 0.1, `Layout shift ${shift.toFixed(3)}`);
  } finally { await page.close(); }
});

test('search: a failed load says so, links to the map and tries again', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 } });
  try {
    let fail = true;
    await page.route('**/search-index.json', route => fail ? route.abort() : route.continue());
    await page.goto(origin + '/search/');
    await page.getByRole('searchbox').fill('qubit');
    await found(page);
    assert.match(await status(page).textContent(), /^Search did not load\./);
    assert(await page.locator('#elsewhere').getByRole('link', { name: 'All lessons', exact: true }).isVisible());
    fail = false;
    await page.getByRole('searchbox').fill('qubit ');
    await page.waitForFunction(() => /results/.test(document.querySelector('#status').textContent));
  } finally { await page.close(); }
});

for (const width of widths) test(`search: ${width}px without JavaScript shows a sentence and two links`, { timeout: 180_000 }, async () => {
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
    assert.equal(await main.locator('input:visible').count(), 0);
    assert(!(await main.innerText()).includes('Type a word'));
    await checkLayout(page);
  } finally { await page.close(); }
});

test('search: results at 320px with 200% text do not overflow', { timeout: 180_000 }, () => visit(320, '/search/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await page.getByRole('searchbox').fill('a');
  await page.getByRole('searchbox').fill('quantum');
  await found(page);
  await checkLayout(page);
  await checkAxeFromTop(page, '320px search results, text 200%');
}));

// The word pages. Four of them at every width and both themes, then all of them with large text.
const wordPages = readdirSync(resolve('src/content/words')).map(f => f.replace(/\.md$/, ''));
for (const colorScheme of ['light', 'dark']) for (const width of widths) for (const slug of ['born-rule', 'ket', 'coherence-time', 'quantum-register']) {
  test(`${width}px /words/${slug}/ ${colorScheme}`, { timeout: 180_000 }, () => visit(width, `/words/${slug}/`, async page => {
    // The Lessons part is there only when a lesson of the word is out.
    const listed = readFileSync(resolve(`src/content/words/${slug}.md`), 'utf8').match(/^lessons: \[(.*)\]$/m)[1].split(',').some(x => isOut(x.trim()));
    assert.deepEqual(await page.locator('main h2').allInnerTexts(), ['Notation and assumptions', 'Example', 'Common mistake', ...(listed ? ['Lessons'] : []), 'Sources']);
    assert.equal(await page.locator('.katex-error').count(), 0);
    assert.equal(await page.locator('[aria-labelledby="lessons-h"] a').count() > 0, listed, 'links a lesson');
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

for (const width of widths) test(`${width}px /words/ dark`, { timeout: 180_000 }, () => visit(width, '/words/', async page => {
  await checkAxe(page, `${width}px dark /words/`);
  await glossaryPage(page, width);
}, { colorScheme: 'dark' }));

for (const slug of wordPages) test(`320px /words/${slug}/ with 200% text does not overflow`, { timeout: 180_000 }, () => visit(320, `/words/${slug}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await checkLayout(page);
  await checkAxeFromTop(page, `320px ${slug}, text 200%`);
}));

test('search: a word with its own page opens that page', { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  await page.getByRole('searchbox', { name: 'Search the site' }).fill('born rule');
  await found(page);
  assert((await titles(page)).some(([title, url]) => title === 'Born rule' && url === '/words/born-rule/'));
}));

// The two tools on /tools/: by keyboard at every width in both themes.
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
for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px tools by keyboard ${colorScheme}`, { timeout: 180_000 }, () => visit(width, '/tools/', async page => {
  await playViews(page);
  await playGolf(page);
  assert.equal(await smallTargets(page), 0, 'Every control is 24px or more');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} tools after play`);
}, { colorScheme }));

test('tools: 320px with 200% text, played to the longest circuit, does not overflow', { timeout: 180_000 }, () => visit(320, '/tools/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await playViews(page);
  for (const g of ['H', 'T', 'H', 'T']) await press(viewsTool(page), g);
  await playGolf(page);
  await checkLayout(page);
  await checkAxeFromTop(page, '320px tools played, text 200%');
}));

for (const width of widths) test(`tools: ${width}px without JavaScript says so`, { timeout: 180_000 }, async () => {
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

// The six practice tools, one row each: by keyboard, a wrong answer, then the whole tool done right, then Reset.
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
for (const { lesson, tool, run } of practice) test(`practice tool by keyboard at 320px: ${lesson}`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(320, `/learn/${lesson}/`, async page => {
  // A proof full of signs waits for Core, and so does its link in the side list.
  if (lesson === 'bell-test') {
    const parts = [page.locator(tool), page.locator('.rail li', { hasText: 'Name the reason' })];
    const shown = () => Promise.all(parts.map(part => part.evaluate(el => getComputedStyle(el.closest('.from-core')).display !== 'none')));
    assert.deepEqual(await shown(), [false, false], 'Hidden at Overview');
    await pickLevel(page, 'student');
    assert.deepEqual(await shown(), [true, true], 'Shown at Core');
  }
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

// Each lesson's own tool, one file each in scripts/own-tools: { lesson, tool, run }. Not a top-level await: with one, this file never ends. run uses it by keyboard and checks what it says.
// k.press focuses a control and presses a key, k.slide sets a slider with the keys a reader has, k.says reads the tool's report.
const ownTools = existsSync(resolve('scripts/own-tools')) ? readdirSync(resolve('scripts/own-tools')).filter(f => f.endsWith('.mjs')).sort().map(f => createRequire(import.meta.url)(`./own-tools/${f}`).default) : [];
for (const { lesson, tool, run } of ownTools) for (const [width, colorScheme] of [[320, 'light'], [1280, 'dark']]) test(`own tool ${lesson} by keyboard at ${width}px ${colorScheme}`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  const t = page.locator(`section.lab ${tool}`), report = t.locator('.tool-readout').first();
  assert.equal(await t.count(), 1);
  assert((await report.textContent()).trim(), 'The report says something from the start');
  const k = {
    press: async (control, key = 'Enter', times = 1) => { await control.focus(); for (let i = 0; i < times; i++) await page.keyboard.press(key); },
    slide: async (slider, value) => {
      await slider.focus();
      const [at, step] = await slider.evaluate(e => [+e.value, +(e.step || 1)]);
      for (let i = Math.round(Math.abs(value - at) / step); i > 0; i--) await page.keyboard.press(value > at ? 'ArrowRight' : 'ArrowLeft');
      assert.equal(+await slider.inputValue(), value);
    },
    says: async message => {
      for (const end = Date.now() + 8000; !message.test((await report.innerText()).replace(/\s+/g, ' ').trim()) && Date.now() < end;) await delay(50);
      assert.match((await report.innerText()).replace(/\s+/g, ' ').trim(), message);
    },
  };
  await t.evaluate(e => e.scrollIntoView({ block: 'start' }));
  await checkLayout(page);
  await run({ page, t, k, width });
  await checkLayout(page);
  // Every control is named and at least 24px, a picture says what it shows.
  assert.deepEqual(await t.evaluate(el => [...el.querySelectorAll('button, input, select, [tabindex="0"]')].filter(e => e.checkVisibility()).map(e => { const r = (e.matches('input[type=radio], input[type=checkbox]') ? e.closest('label') ?? e : e).getBoundingClientRect(); return r.width < 24 || r.height < 24 ? `${e.outerHTML.slice(0, 80)} ${Math.round(r.width)}x${Math.round(r.height)}` : null; }).filter(Boolean)), []);
  await checkAxeFromTop(page, `own tool ${lesson}`);
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await checkLayout(page);
  assert.deepEqual(await page.evaluate(() => [Object.keys(localStorage).filter(key => key !== 'qce-depth'), Object.keys(sessionStorage), document.cookie]), [[], [], '']);
}, { colorScheme }));

// The redesigned home page. Names, order and pictures are written out by hand; counts are read from docs/curriculum.md and
// the newest post from src/content/posts, each on its own.
const lineRows = new Map(readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## Lines\n')[1].split('\n## ')[0].split('\n')
  .filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => { const [name, seq] = r.split('|').map(c => c.trim()).filter(Boolean); return [name, seq.split(',').map(x => x.trim())]; }));
const goals = [
  ['Get the math', 'Math warm-up', '/map/?line=Math+warm-up'],
  ['See the famous experiments', 'Famous experiments', '/map/?line=Famous+experiments'],
  ['Build quantum circuits', 'Circuit builder', '/map/?line=Circuit+builder'],
  ['Share a secret key', 'Secret keys', '/map/?line=Secret+keys'],
  ['Write your first program', 'First program', '/map/?line=First+program'],
  ['Learn how quantum breaks codes', 'Road to Shor', '/map/?line=Road+to+Shor'],
];
// A path has a card only when all its lessons are out.
const shownGoals = goals.filter(([, name]) => lineRows.get(name).every(isOut));
const homeHeadings = [
  ['H1', 'Learn quantum computing one measurement at a time.'],
  ['H2', 'Why do two slits make so many stripes?'],
  ['H2', `First steps: ${beginnerPath.length} short lessons`],
  ['H2', 'Then choose where to go'],
  ...shownGoals.map(([want]) => ['H3', want]),
  ['H2', 'Every lesson works the same way'],
  ...['Pick your reading level', 'Read the idea', 'Guess', 'Try it', 'Check a myth'].map(t => ['H3', t]),
  ['H2', 'The Quantum Newsletter'],
  ['H2', 'Just need one thing?'],
  ['H2', 'More ways in'],
  ...['Mindmap', 'Timeline', 'Practice with gates', 'Blog', 'FAQ'].map(t => ['H3', t]),
];
const posts = (() => {
  const all = readdirSync(resolve('src/content/posts')).map(file => {
    const front = readFileSync(resolve('src/content/posts', file), 'utf8').split('---')[1];
    const field = name => front.match(new RegExp(`^${name}: *"?(.*?)"? *$`, 'm'))[1];
    return { title: field('title'), date: +new Date(field('date')), href: `/blog/${file.replace(/\.mdx?$/, '')}/` };
  });
  return all.sort((a, b) => b.date - a.date);
})();
const newestPost = posts[0];
const headings = page => page.locator('main :is(h1, h2, h3)').evaluateAll(all => all.map(h => [h.tagName, h.textContent.replace(/\s+/g, ' ').trim()]));
const links = locator => locator.evaluateAll(as => as.map(a => [a.textContent.replace(/\s+/g, ' ').trim(), a.getAttribute('href')]));

for (const width of [390, 1280]) test(`${width}px home: the design's sections in order, the old ones gone`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  assert.deepEqual(await headings(page), homeHeadings);
  assert.equal(await page.locator('#doors-title, #kit-title, #timeline-title, #close-title, #ket, .mini-track').count(), 0, 'Old sections are gone');
  const unnamed = await page.locator('main section').evaluateAll(all => all.filter(s => !s.getAttribute('aria-label') && !document.getElementById(s.getAttribute('aria-labelledby'))?.textContent.trim()).length);
  assert.equal(unnamed, 0, 'Every section is labelled');
  assert.equal(await page.locator('main qce-double-slit').count(), 1, 'The live double slit');
  // How many paths there are is said only when every lesson is out.
  const seeAll = builtIds.size === topicOfLesson.size ? `See all ${lineRows.size} paths` : 'See all paths';
  assert.deepEqual(await links(page.locator('main a[href="/map/"]')), [['I know the basics, show all lessons', '/map/'], [seeAll, '/map/']]);
  assert.match(await page.locator('.slit .ask figcaption').innerText(), /drawing: not to scale, and not in true colors/i);
}));

test('home: First steps lists the path from the data, in order, each linked', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const list = page.getByRole('region', { name: `First steps: ${beginnerPath.length} short lessons` });
  assert.deepEqual(await links(list.locator('li a')), beginnerPath.map((id, i) => [stepNames[i], `/learn/${id}/`]));
  assert.equal(await list.locator('li').count(), beginnerPath.length);
  assert((await list.innerText()).includes(`From ${stepNames[0]} to ${stepNames.at(-1)}.`));
}));

test('home: the goal cards, each a real path with its count, line and link', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const cards = page.getByRole('region', { name: 'Then choose where to go' }).locator(':scope ul > li');
  // A path has a card only when all its lessons are out.
  assert.equal(await cards.count(), shownGoals.length);
  const trail = await page.locator('.goals').evaluate(el => { const i = el.appendChild(document.createElement('i')); i.style.color = 'var(--trail)'; const c = getComputedStyle(i).color; i.remove(); return c; });
  for (const [i, [want, name, href]] of shownGoals.entries()) {
    const card = cards.nth(i), ids = lineRows.get(name), count = ids.length;
    assert.equal(await card.locator('h3').innerText(), want);
    assert.equal(await card.locator('a').getAttribute('href'), href);
    assert.equal(tidy(await card.locator('.about').innerText()), `${name}: ${nLessons(count)}`);
    assert(tidy(await card.innerText()).endsWith(`${name}: ${nLessons(count)} See the path →`), name);
    assert.equal(await card.locator('svg').getAttribute('aria-hidden'), 'true');
    assert.equal(await card.locator('path.through').evaluate(e => getComputedStyle(e).stroke), trail, `${name}: the path color`);
    assert.equal(await card.locator('img').getAttribute('alt'), '');
  }
  assert.doesNotMatch(await page.locator('main').innerText(), /coming soon|dashed/i);
}));

for (const [i, [want, name, href]] of goals.entries()) test(`home: the card "${want}" opens All lessons on ${name}, by ${i % 2 ? 'keyboard' : 'click'}`, { timeout: 180_000, skip: !lineRows.get(name).every(id => builtIds.has(id)) && 'the path is not all out' }, () => visit(390, '/', async page => {
  const card = page.getByRole('link', { name: want });
  if (i % 2) { await card.focus(); await page.keyboard.press('Enter'); } else await card.click();
  await page.waitForURL(url => new URL(url).pathname + new URL(url).search === href, { timeout: 5000 });
  const path = paths.find(p => p.name === name);
  await page.waitForFunction(i => document.querySelector(`.track[data-line="${i}"] input`).checked, path.index);
  assert(await radio(page, 'topic', path.topic).isChecked());
  assert(await trackOf(page, path).locator('h3').isVisible());
}));

// An odd number of cards leaves no hole: the last one sits in the middle.
test('home: with an odd number of goal cards the last one sits in the middle', { timeout: 180_000, skip: shownGoals.length < 3 && 'too few cards' }, () => visit(1280, '/', async page => {
  const off = await page.evaluate(() => {
    const list = document.querySelector('.goals ul');
    if (list.children.length % 2 === 0) list.lastElementChild.remove();
    const all = list.getBoundingClientRect(), last = list.lastElementChild.getBoundingClientRect(), first = list.firstElementChild.getBoundingClientRect();
    return [Math.abs((last.left - all.left) - (all.right - last.right)), Math.abs(last.width - first.width)];
  });
  assert(off[0] <= 1 && off[1] <= 1, `Middle and as wide as the others: off by ${off}`);
}));

// The middle sizes, written out by hand, in px at 1440 and 390 wide.
const sizes = {
  1440: { home: 60, page: 54, section: 40, part: 29, card: 24, button: 19 }, // the wider cards of have a larger heading
  390: { home: 38, page: 34, section: 28, part: 23, card: 20, button: 19 },
};
const fontOf = locator => locator.first().evaluate(e => Math.round(parseFloat(getComputedStyle(e).fontSize)));
for (const [width, want] of Object.entries(sizes)) {
  test(`${width}px home: the sizes of titles, text, button and sphere`, { timeout: 180_000 }, () => visit(+width, '/', async page => {
    assert.equal(await fontOf(page.locator('body')), 17, 'body text');
    assert.equal(await fontOf(page.locator('h1')), want.home, 'home title');
    assert.equal(await fontOf(page.locator('#first-title')), want.section, 'section title');
    if (shownGoals.length) assert.equal(await fontOf(page.locator('.goals h3')), want.card, 'card title');
    assert.equal(await fontOf(page.locator('.hero .btn')), want.button, 'home button');
    assert.deepEqual(await page.locator('.hero .btn').evaluateAll(all => all.map(e => e.getBoundingClientRect().height)), [54, 54]);
    if (+width === 1440) assert.equal(await page.locator('.hero canvas').evaluate(e => e.getBoundingClientRect().width), 448, 'sphere');
  }));
  test(`${width}px page title is ${want.page}px`, { timeout: 180_000 }, () => visit(+width, '/map/', async page => {
    assert.equal(await fontOf(page.locator('h1')), want.page);
  }));
  test(`${width}px lesson: text 18px, section titles ${want.part}px`, { timeout: 180_000, skip: notOut('/learn/qubit/') }, () => visit(+width, '/learn/qubit/', async page => {
    assert.equal(await fontOf(page.locator('.depth:visible p')), 18, 'lesson text');
    assert.equal(await fontOf(page.locator('.lesson-part > h2')), want.part, 'section title');
    assert.equal(await fontOf(page.locator('h1')), want.page, 'lesson title');
    const [line, tabs] = await Promise.all(['.page-head .path', '.levels'].map(s => page.locator(s).boundingBox()));
    assert(tabs.y >= line.y + line.height, `The tabs start at ${tabs.y}, under the path line that ends at ${line.y + line.height}`);
  }));
}

// Smaller must stay readable and easy to hit: text to read 16px or more, notes 14px or more, main buttons 44px high.
// Lab drawings and a lab's own parts are not measured: each lab sets those.
const newestPostRoute = newestPost.href;
const limitPages = ['/', '/map/', '/search/', '/tools/', '/timeline/', '/mindmap/', '/words/', '/words/amplitude/', '/blog/', newestPostRoute, '/faq/', '/no-such-page', '/learn/qubit/', '/learn/probabilistic-bits/'];
for (const width of [320, 1440]) for (const route of limitPages) test(`${width}px ${route}: no text or main button under its smallest size`, { timeout: 180_000, skip: notOut(route) }, () => visit(width, route, async page => {
  const small = await page.evaluate(() => {
    const out = [];
    const shown = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('.visually-hidden, .skip, .tool, svg, .katex, sup, sub');
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      const e = n.parentElement;
      if (!n.textContent.trim() || !shown(e)) continue;
      const size = parseFloat(getComputedStyle(e).fontSize), reading = e.closest('.depth, .lead, .answer, .post-text, .word-text, .truth, .faq') && !e.closest('.label, .by, code, table, button, summary');
      if (size && size < (reading ? 16 : 14)) out.push(`${size}px "${n.textContent.trim().slice(0, 30)}"`);
    }
    for (const b of document.querySelectorAll('main .btn:not(.btn-sm)')) if (shown(b) && b.getBoundingClientRect().height < 44) out.push(`button ${b.textContent.trim()} ${b.getBoundingClientRect().height}px high`);
    return out;
  });
  assert.deepEqual(small, []);
}, route === '/no-such-page' ? { status: 404 } : {}));

// The Timeline link left this row when the strip under it got its own.
test('home: Just need one thing links the Glossary and the newest post', { timeout: 180_000 }, () => visit(390, '/', async page => {
  assert.deepEqual(await links(page.getByRole('region', { name: 'Just need one thing?' }).getByRole('link')),
    [['Look up a word', '/words/'], [newestPost.title, newestPost.href]]);
}));

// Given the last Circuit builder lesson, when the reader is done, then one button opens the gate exercises; the menu does not name them.
for (const width of [320, 1280]) test(`${width}px Circuit builder ends with Practice with gates`, { timeout: 180_000, skip: notOut('/learn/universal/') }, () => visit(width, '/learn/universal/', async page => {
  const button = page.locator('.next-step .next-btn');
  assert.equal(tidy(await button.innerText()), 'Practice with gates →');
  assert.equal(await page.locator('header a[href="/tools/"]').count(), 0);
  await checkLayout(page);
  await button.click();
  await page.waitForURL('**/tools/');
  assert.equal(await page.locator('h1').innerText(), 'Practice with gates');
}));

// The strip "More ways in". The count and the year are read from the timeline's own list.
const ways = [
  ['Mindmap', '/mindmap/', 'All topics and lessons in one picture'],
  ['Timeline', '/timeline/', `${events.length} turning points, from ${Math.min(...events.map(e => e.year))} to now`],
  ['Practice with gates', '/tools/', 'See one qubit in several ways, and play gate golf'],
  ['Blog', '/blog/', 'What the news means, in plain words'],
  ['FAQ', '/faq/', 'Is it free, how it is checked, how to report a mistake'],
];
for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} home: More ways in has five drawn links`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const cards = page.getByRole('region', { name: 'More ways in' }).locator('li');
  assert.deepEqual(await cards.evaluateAll(lis => lis.map(li => [li.querySelector('h3').textContent.trim(), li.querySelector('a').getAttribute('href'), li.querySelector('p').textContent.trim(),
    li.querySelectorAll('a').length, li.querySelector('a svg').getAttribute('aria-hidden')])), ways.map(w => [...w, 1, 'true']));
  // Every line, ring and letter of a drawing stands out from what is under it.
  const faint = await cards.locator('svg').evaluateAll(svgs => svgs.flatMap(svg => [...svg.querySelectorAll('*')].map(e => {
    const s = getComputedStyle(e);
    return [e.tagName === 'text' ? s.fill : s.stroke, getComputedStyle(svg).backgroundColor];
  })));
  assert(faint.length > 15);
  for (const [ink, under] of faint) assert(contrast(ink, under) >= 3, `${ink} on ${under} is ${contrast(ink, under).toFixed(2)} to 1`);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} home`);
  await cards.nth(1).getByRole('link').press('Enter');
  await page.waitForURL(url => new URL(url).pathname === '/timeline/', { timeout: 5000 });
}, { colorScheme }));

for (const width of [390, 1280]) test(`${width}px home: every picture has a size and an alt and loads, none of them a glass ball`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const images = page.locator('main img');
  const cards = shownGoals.map(() => '');
  assert.equal(await images.count(), 1 + cards.length);
  for (const img of await images.all()) {
    await img.scrollIntoViewIfNeeded();
    await page.waitForFunction(el => el.complete && el.naturalWidth > 0, await img.elementHandle());
  }
  const found = await images.evaluateAll(all => all.map(i => ({
    alt: i.getAttribute('alt'), loading: i.getAttribute('loading'), priority: i.getAttribute('fetchpriority'),
    sized: Number(i.getAttribute('width')) > 0 && Number(i.getAttribute('height')) > 0,
    // The file width the browser chose from srcset.
    chosen: Number(i.srcset.split(', ').map(s => s.split(' ')).find(([u]) => new URL(u, location.href).href === i.currentSrc)?.[1].replace('w', '')),
    stretched: getComputedStyle(i).objectFit === 'fill' && Math.abs(i.clientWidth / i.clientHeight - Number(i.getAttribute('width')) / Number(i.getAttribute('height'))) > .03,
  })));
  assert.deepEqual(found.map(i => i.alt), [
    'A laser sends a beam through a plate with two thin slits. The light spreads and makes stripes on a screen.',
    ...cards,
  ]);
  assert.deepEqual(found.map(i => i.loading), ['lazy', ...cards.map(() => 'lazy')]);
  assert(found.every(i => i.sized), 'width and height on each');
  assert(!found.some(i => i.stretched), 'No picture is stretched');
  if (width === 390) assert(found[0].chosen < 1200, `A phone takes smaller files: ${found.map(i => i.chosen)}`);
}));

// The home page's sphere is the lesson's own drawing in gold.
const heroBall = page => page.locator('.hero canvas');
const ballShown = async page => {
  await heroBall(page).scrollIntoViewIfNeeded();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => { const c = document.querySelector('.hero canvas'); return c.width > 0 && c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); });
};
const ballPicture = page => heroBall(page).evaluate(c => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(c.toDataURL())))));

for (const colorScheme of ['light', 'dark']) for (const width of widths) test(`${width}px ${colorScheme} home: the lesson's sphere in gold, at its start state and view`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  await ballShown(page);
  assert.equal(await page.locator('.hero img').count(), 0, 'No picture of a glass ball');
  assert.equal(await heroBall(page).getAttribute('role'), 'img');
  assert.match(await heroBall(page).getAttribute('aria-label'), /^A qubit state drawn on the Bloch sphere.*60 degrees.*\|\+i⟩/);
  assert.equal(await page.locator('.hero figcaption').innerText(), 'Up means 0. Down means 1.');
  // The big dot sits where the lesson's own math puts θ 60, φ 90 seen at turn 30, tilt 20.
  const seen = await heroBall(page).evaluate((c, at) => {
    const g = c.getContext('2d'), data = g.getImageData(0, 0, c.width, c.height).data;
    const w = c.getBoundingClientRect().width, d = c.width / w, R = w / 2 - (14 + .07 * w);
    let teal = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] >= 100 && data[i + 1] - data[i] > 60 && data[i + 2] - data[i] > 60) teal++;
    return { teal, state: [...g.getImageData(Math.round((w / 2 + R * at.x) * d), Math.round((w / 2 - R * at.y) * d), 1, 1).data] };
  }, project(pointOf(60, 90), camera(30, 20)));
  assert.deepEqual(seen.state, [83, 229, 218, 255], 'The state, in teal');
  assert(seen.teal > 100, `Teal sphere: ${seen.teal} pixels`);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} home sphere`);
}, { colorScheme }));

test('home: the sphere stands still, a drag turns it, up and down on a touch screen is left to the page', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  await ballShown(page);
  const still = await ballPicture(page);
  await delay(600);
  assert.equal(await ballPicture(page), still, 'It stands still');
  assert.equal(await heroBall(page).evaluate(c => getComputedStyle(c).touchAction), 'pan-y');
  const finger = (dx, dy) => heroBall(page).evaluate((c, [dx, dy]) => {
    c.setPointerCapture = () => {};
    const fire = (type, x, y) => c.dispatchEvent(new PointerEvent(type, { pointerId: 5, pointerType: 'touch', clientX: x, clientY: y, bubbles: true }));
    fire('pointerdown', 100, 100); fire('pointermove', 100 + dx, 100 + dy); fire('pointerup', 100 + dx, 100 + dy);
  }, [dx, dy]);
  await finger(0, 80);
  assert.equal(await ballPicture(page), still, 'A finger going up or down does not tilt it');
  await finger(60, 0);
  const turned = await ballPicture(page);
  assert.notEqual(turned, still, 'A finger going sideways turns it');
  const box = await heroBall(page).boundingBox(), x = box.x + box.width / 2, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 60, { steps: 3 });
  await page.mouse.up();
  assert.notEqual(await ballPicture(page), turned, 'A mouse drag down tilts it');
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.hero figure').isVisible(), false, 'Pale labels are not printed on white paper');
}));

// WCAG 2.1.1 and 2.5.7: what a drag does, keys and a single press do too.
test('home: arrow keys and one press turn the sphere', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  await ballShown(page);
  const start = await ballPicture(page);
  await heroBall(page).focus();
  const ring = await heroBall(page).evaluate(c => [getComputedStyle(c).outlineStyle, parseFloat(getComputedStyle(c).outlineWidth)]);
  assert(ring[0] !== 'none' && ring[1] >= 2, `Focus ring: ${ring}`);
  for (const [go, back] of [['ArrowRight', 'ArrowLeft'], ['ArrowUp', 'ArrowDown']]) {
    await page.keyboard.press(go);
    assert.notEqual(await ballPicture(page), start, go);
    await page.keyboard.press(back);
    assert.equal(await ballPicture(page), start, back);
  }
  await heroBall(page).click();
  assert.notEqual(await ballPicture(page), start, 'One press turns it');
}));

test('home without JavaScript leaves no empty place for the sphere', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(origin + '/', { waitUntil: 'load' });
    assert.equal(await page.locator('.hero figure').isVisible(), false);
    const [hero, button] = await Promise.all(['.hero', '.hero .btn-line'].map(s => page.locator(s).boundingBox()));
    assert(hero.y + hero.height - (button.y + button.height) < 80, 'The midnight block ends after the buttons');
  } finally { await page.close(); }
});

test('home without JavaScript shows every section, link and picture', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(origin + '/', { waitUntil: 'load' });
    assert.deepEqual(await headings(page), homeHeadings);
    assert.equal(await page.locator('main ol li a').count(), beginnerPath.length);
    for (const [, , href] of shownGoals) assert(await page.locator(`main a[href="${href}"]`).isVisible(), href);
    for (const img of await page.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded();
      assert(await img.isVisible());
    }
    await checkLayout(page);
  } finally { await page.close(); }
});

test('home: many turns of the sphere in one frame draw it once', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const draws = await page.evaluate(async () => {
    await document.fonts.ready;
    const frame = () => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
    await frame();
    const canvas = document.querySelector('.hero canvas'), g = canvas.getContext('2d'), clear = g.clearRect;
    let n = 0;
    g.clearRect = (...a) => { n++; clear.apply(g, a); };
    for (let i = 0; i < 5; i++) canvas.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await frame();
    return n;
  });
  assert.equal(draws, 1);
}));

// The midnight look: thin path lines, one dot for each lesson, plain words and a full screen of dots at once on the home page.
const px = v => parseFloat(v);
for (const width of [390, 1280]) test(`${width}px home: every path line is at most 2px`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const lines = await page.evaluate(() => {
    const out = [];
    for (const [sel, pseudo] of [['.path .slit'], ['.path .slit', '::before'], ['.path .slit', '::after'], ['.path .head'], ['.path .head', '::before'], ['.path li']]) for (const el of document.querySelectorAll(sel)) {
      const s = getComputedStyle(el, pseudo ?? null);
      for (const side of ['Top', 'Right', 'Bottom', 'Left']) if (s[`border${side}Style`] !== 'none') out.push([sel + (pseudo ?? ''), s[`border${side}Width`]]);
    }
    for (const el of document.querySelectorAll('.path .rail path, .goals svg path')) if (el.checkVisibility()) {
      const s = getComputedStyle(el), scale = s.vectorEffect === 'non-scaling-stroke' ? 1 : el.ownerSVGElement.getScreenCTM().a;
      out.push(['svg', parseFloat(s.strokeWidth) * scale + 'px']);
    }
    return out;
  });
  assert(lines.length > 6, `Lines found: ${lines.length}`);
  assert.deepEqual(lines.filter(([, w]) => px(w) > 2), []);
}));

for (const [route, sel, pseudo, side] of [['/learn/qubit/', '.into', '::before', 'height'], ['/learn/qubit/', '.page-head .bar', null, 'height'], ['/timeline/', '.ev', '::before', 'borderLeftWidth'], ['/mindmap/', '.tree li', '::after', 'borderLeftWidth'], ['/map/', '.trail:not(.plain) .dot', null, 'borderTopWidth']]) {
  test(`390px ${route}: the line ${sel}${pseudo ?? ''} is as thin as the path`, { timeout: 180_000, skip: notOut(route) }, () => visit(390, route, async page => {
    assert.equal(await page.locator(sel).first().evaluate((el, [pseudo, side]) => getComputedStyle(el, pseudo)[side], [pseudo, side]), '2px');
  }));
}

for (const width of [320, 390, 768, 1024, 1280, 1600]) test(`${width}px home: a card's line reaches the edges and keeps clear of the picture`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const cards = await page.locator('.goals li').evaluateAll(lis => lis.map(li => {
    const a = li.querySelector('a').getBoundingClientRect(), path = [...li.querySelectorAll('svg path')].find(p => p.checkVisibility()), line = path.getBoundingClientRect();
    const img = li.querySelector('img').getBoundingClientRect(), svg = li.querySelector('svg').getBoundingClientRect(), to = path.getScreenCTM();
    let room = Infinity;
    for (let at = 0, end = path.getTotalLength(); at <= end; at += 2) { const p = path.getPointAtLength(at).matrixTransform(to); room = Math.min(room, Math.hypot(Math.max(img.left - p.x, p.x - img.right, 0), Math.max(img.top - p.y, p.y - img.bottom, 0))); }
    return { across: line.left <= a.left || (line.top <= a.top && line.bottom >= a.bottom), room: room / svg.width };
  }));
  assert.equal(cards.length, shownGoals.length);
  for (const c of cards) assert(c.across && c.room >= .12, JSON.stringify(c));
  await checkLayout(page);
}));

// The First steps names, with the path as it is and a lesson longer or shorter, at normal and doubled text.
for (const width of [320, 1024, 1280, 1600]) for (const size of ['100%', '200%']) for (const change of [0, 1, -1]) test(`${width}px home, text ${size}, ${change} lessons: First steps names never touch each other or leave the page`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const bad = await page.evaluate(([size, change]) => {
    document.documentElement.style.fontSize = size;
    const list = document.querySelector('.rail ol');
    if (change > 0) { const more = list.lastElementChild.cloneNode(true); more.querySelector('a').textContent = 'Superposition'; list.append(more); }
    if (change < 0) list.lastElementChild.remove();
    list.style.setProperty('--n', list.children.length);
    const boxes = [...list.querySelectorAll('a')].map(a => { const r = document.createRange(); r.selectNodeContents(a); return [a.textContent, [...r.getClientRects()]]; });
    const out = boxes.filter(([, rects]) => rects.some(r => r.left < 0 || r.right > document.documentElement.clientWidth + .5)).map(([name]) => `${name} leaves the page`);
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) if (boxes[i][1].some(a => boxes[j][1].some(b => a.left < b.right + 2 && b.left < a.right + 2 && a.top < b.bottom - 1 && b.top < a.bottom - 1))) out.push(`${boxes[i][0]} touches ${boxes[j][0]}`);
    return out;
  }, [size, change]);
  assert.deepEqual(bad, []);
}));

for (const width of [320, 390, 768, 1024, 1280, 1600]) test(`${width}px home: every First steps link is 24px high or more, its name beside its dot`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const all = await page.locator('.first .rail li').evaluateAll(lis => lis.map(li => {
    const a = li.querySelector('a'), r = document.createRange(); r.selectNodeContents(a);
    const words = [...r.getClientRects()], dot = li.getBoundingClientRect();
    const top = Math.min(...words.map(w => w.top)), bottom = Math.max(...words.map(w => w.bottom));
    // Across the page the dot is at the far end of the item from the name; down the page it is beside the first line.
    const gap = innerWidth < 1024 ? null : li.classList.contains('up') ? dot.top - bottom : top - dot.bottom;
    return { name: a.textContent, high: a.getBoundingClientRect().height, size: parseFloat(getComputedStyle(a).fontSize), gap };
  }));
  for (const l of all) assert(l.high >= 24 && l.size >= 12.8 && (l.gap === null || (l.gap >= 4 && l.gap <= 16)), JSON.stringify(l));
}));

// Large text: a card's heading keeps its words whole, and the path does not run through the words.
for (const width of [320, 390, 1280]) test(`${width}px home, text 200%: card words are whole and the path line does not cross them`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const bad = await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    const out = [];
    for (const li of document.querySelectorAll('.goals li')) {
      const words = [], walk = document.createTreeWalker(li.querySelector('.words'), NodeFilter.SHOW_TEXT);
      for (let n; (n = walk.nextNode());) for (const m of n.textContent.matchAll(/[^\s-]+-?/g)) { // a break after a hyphen is a normal one
        const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
        const rects = [...r.getClientRects()];
        if (rects.length > 1) out.push(`${m[0]} is broken`);
        words.push([m[0], ...rects]);
      }
      for (const path of li.querySelectorAll('svg path')) {
        if (!path.checkVisibility()) continue;
        const to = path.getScreenCTM(), length = path.getTotalLength();
        for (let at = 0; at <= length; at += 2) {
          const p = path.getPointAtLength(at).matrixTransform(to);
          const hit = words.find(([, ...rects]) => rects.some(r => p.x > r.left && p.x < r.right && p.y > r.top && p.y < r.bottom));
          if (hit) { out.push(`the line crosses ${hit[0]}`); break; }
        }
      }
    }
    return out;
  });
  assert.deepEqual(bad, []);
  await checkLayout(page);
}));

const homeLab = page => page.locator('main qce-double-slit');
for (const width of [320, 390, 1280]) test(`${width}px home: the two slits question has a link to its lesson, above the lab on a phone`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const link = page.locator('.slit').getByRole('link', { name: 'Learn why in Double slit' });
  if (!builtIds.has('double-slit')) return assert.equal(await link.count(), 0);
  assert.equal(await link.getAttribute('href'), '/learn/double-slit/');
  assert.equal(await link.evaluate(e => getComputedStyle(e).textDecorationLine), 'underline', 'it looks like a link');
  const [box, lab] = [await link.boundingBox(), await page.locator('.slit .panel').boundingBox()];
  assert(box.height >= 24, `${box.height}px high`);
  if (width < 1024) assert(box.y + box.height <= lab.y, 'before the lab');
}));
test('home: the plain words, at the start and with the record on', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const lab = homeLab(page);
  assert.equal(await page.locator('.slit .lead').innerText(), 'Send light at a wall with two thin openings, one photon at a time. A photon is a single particle of light. Each photon that gets through leaves one dot on a screen behind the wall. When nothing records which slit each one takes, thousands of dots make stripes. Then the two ways through act like waves that stay in step. Where the waves build up, more dots land. Where they cancel, few do.');
  assert.equal(await lab.locator('.key').innerText(), 'Bars count the dots. The line is what quantum theory predicts, on average.');
  assert.deepEqual(await lab.locator('button, .switch, .row label, summary').allInnerTexts().then(t => t.map(tidy)), ['How it works', 'Pause', 'Add 1,000 dots', 'Record which slit each photon uses', 'Distance between slit centers']);
  assert.equal(await lab.locator('.tool-readout').innerText(), 'Bright stripes are about 5.0 mm apart.');
  await lab.getByRole('switch', { name: 'Record which slit each photon uses' }).press('Space');
  assert.equal(await lab.locator('.tool-readout').innerText(), 'The narrow stripes are gone. A record now tells which slit each photon used.');
  assert.equal(await lab.locator('details p, details > :not(summary)').first().isVisible().catch(() => false), false);
}));

test('home: 4,000 dots are there before the lab is seen, 9,000 once it is', { timeout: 180_000 }, () => visit(390, '/', async page => {
  assert.equal(await homeLab(page).locator('[data-n]').textContent(), '4,000');
  await homeLab(page).locator('canvas').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('main qce-double-slit [data-n]').textContent === '9,000');
}, { viewport: { width: 390, height: 500 }, reducedMotion: 'no-preference' }));

test('home: Pause holds the screen, Go on fills it', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const lab = homeLab(page), count = () => lab.locator('[data-n]').textContent(), seen = () => lab.locator('canvas').evaluate(c => c.toDataURL());
  await lab.getByRole('button', { name: 'Pause' }).press('Enter');
  const [n, picture] = [await count(), await seen()];
  await delay(900);
  assert.deepEqual([await count(), await seen() === picture], [n, true]);
  await lab.getByRole('button', { name: 'Go on' }).press('Enter');
  await page.waitForFunction(n => document.querySelector('main qce-double-slit [data-n]').textContent !== n, n);
}, { reducedMotion: 'no-preference' }));

test('the Double slit lesson keeps its own words and starts from an empty screen', { timeout: 180_000, skip: notOut('/learn/double-slit/') }, () => visit(390, '/learn/double-slit/', async page => {
  const lab = page.locator('qce-double-slit');
  assert.deepEqual(await lab.locator('button, .switch, .row label').allInnerTexts().then(t => t.map(tidy)), ['Pause sampling', 'Sample 1,000 more', 'Mark which slit', 'Slit spacing']);
  assert.equal(await lab.locator('details, .key').count(), 0);
  assert.match(tidy(await lab.locator('.count').innerText()), /^0 detections in window$/);
}));

test('home printed: no dark picture behind the black words', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  await page.emulateMedia({ media: 'print' });
  assert.deepEqual(await page.locator('.hero').evaluate(e => [getComputedStyle(e).backgroundImage, getComputedStyle(e).backgroundColor, getComputedStyle(e.querySelector('h1 b')).color]), ['none', 'rgba(0, 0, 0, 0)', 'rgb(0, 0, 0)']);
}));

// Text on midnight and every line and dot, in both themes.
for (const colorScheme of ['light', 'dark']) for (const width of [320, 390, 768, 1280]) test(`${width}px ${colorScheme} home contrast: text 4.5 to 1, lines and dots 3 to 1`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const m = await page.evaluate(() => {
    const bg = el => { for (; el; el = el.parentElement) { const c = getComputedStyle(el).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; } };
    const texts = [...document.querySelectorAll('main .midnight *')]
      .filter(el => !el.closest('.btn') && el.checkVisibility() && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
      .map(el => [el.textContent.trim().slice(0, 30), getComputedStyle(el).color, bg(el)]);
    const lines = [...document.querySelectorAll('main ol > li')].map(li => [li.textContent.trim() || 'dot', getComputedStyle(li, '::before').borderTopColor, bg(li)])
      .concat([...document.querySelectorAll('.goals path.through')].map(p => ['card path', getComputedStyle(p).stroke, bg(p)]));
    return { texts, lines };
  });
  assert(m.texts.length >= 14, `Texts found: ${m.texts.length}`);
  assert.equal(m.lines.length, beginnerPath.length + shownGoals.length + 5);
  for (const [text, color, on] of m.texts) assert(contrast(color, on) >= 4.5, `"${text}" ${color} on ${on} is ${contrast(color, on)}`);
  for (const [text, color, on] of m.lines) assert(contrast(color, on) >= 3, `dot ${text} ${color} on ${on} is ${contrast(color, on)}`);
}, { colorScheme }));

for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} home focus ring shows on midnight, paper and pale plate`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  await page.locator('main a[href="/map/"]').first().focus();
  await page.keyboard.press('Shift+Tab');
  const seen = new Set();
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(() => {
      const a = document.activeElement, s = getComputedStyle(a);
      if (!a.closest('main')) return null;
      // The double slit's switch draws its ring on the track beside the hidden checkbox.
      if (a.matches('.switch input')) return { skip: true };
      let el = a.parentElement, on = 'rgba(0, 0, 0, 0)';
      for (; el && on === 'rgba(0, 0, 0, 0)'; el = el.parentElement) on = getComputedStyle(el).backgroundColor;
      return { name: a.textContent.trim().slice(0, 30), style: s.outlineStyle, width: parseFloat(s.outlineWidth), color: s.outlineColor, on };
    });
    if (!r) break;
    if (r.skip) continue;
    assert(r.style !== 'none' && r.width >= 2, `${r.name} has a ring`);
    assert(contrast(r.color, r.on) >= 3, `${r.name}: ${r.color} on ${r.on}`);
    seen.add(r.on);
  }
  assert.equal(seen.size, 3, `Midnight, paper and pale plate: ${[...seen]}`);
}, { colorScheme }));

// The page's name is as large as on every page, so at 200% on a phone its longest word may still break; the rest must not.
for (const width of widths) test(`${width}px home with text at 200% does not overflow and keeps words whole`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await checkLayout(page);
  // The line under the sphere stays on screen and on the midnight.
  assert(await page.locator('.hero figcaption').evaluate(c => {
    const r = c.getBoundingClientRect();
    return r.left >= 0 && r.right <= innerWidth && r.bottom <= document.querySelector('.hero').getBoundingClientRect().bottom;
  }));
  const broken = await page.locator(width < 768 ? 'main :is(li a, h3)' : 'main :is(li a, h3, h1)').evaluateAll(all => all.flatMap(el => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), out = [], range = document.createRange();
    for (let n; (n = walk.nextNode());) for (const m of n.textContent.matchAll(/[\p{L}]+/gu)) {
      range.setStart(n, m.index); range.setEnd(n, m.index + m[0].length);
      const rects = [...range.getClientRects()];
      if (rects.length !== 1 || rects[0].left < 0 || rects[0].right > innerWidth + .5) out.push(m[0]);
    }
    return out;
  }));
  assert.deepEqual(broken, []);
}));

// The home page's shared styles sit in base.css, so their names must not reach a lab. The GHZ lab has its own `band` class.
test('the GHZ lab team labels take no padding from the home page styles', { timeout: 180_000, skip: notOut('/learn/ghz-paradox/') }, () => visit(1280, '/learn/ghz-paradox/', async page => {
  const labels = await page.getByText(/^(Classical team, your plan|Quantum team, GHZ state)$/).evaluateAll(all => all.map(e => {
    const s = getComputedStyle(e);
    return [e.textContent, e.checkVisibility(), s.paddingTop, s.paddingBottom, e.getBoundingClientRect().height < 40];
  }));
  assert.deepEqual(labels, [['Classical team, your plan', true, '0px', '0px', true], ['Quantum team, GHZ state', true, '0px', '0px', true]]);
}));

// The lesson page. Places, path names and needs are read by hand from the Lines and lesson tables in docs/curriculum.md.
const lessonCases = {
  qubit: { level: 'Beginner', path: ['First steps', 2, 11], paths: 1, color: 'rgb(184, 89, 28)', needs: null },
  toffoli: { level: 'Intermediate', path: ['Circuit builder', 11, 13], paths: 2, color: 'rgb(200, 51, 26)', needs: 'CNOT' },
  'surface-code': { level: 'Intermediate', path: ['Stabilizer codes', 6, 7], paths: 1, color: 'rgb(5, 142, 214)', needs: 'Syndrome measurement and Code distance and [[n,k,d]]' },
  binary: { level: 'Beginner', path: ['Math warm-up', 1, 9], paths: 1, color: 'rgb(194, 112, 156)', needs: null },
  universal: { level: 'Intermediate', path: ['Circuit builder', 13, 13], paths: 1, color: 'rgb(200, 51, 26)', needs: 'Hadamard, Phase gates, Rotation gates, and CNOT' },
  'stochastic-matrices': { level: 'Intermediate', path: null, paths: 0, needs: 'Probability and Matrices' },
};
for (const width of widths) for (const [id, want] of Object.entries(lessonCases)) test(`${width}px /learn/${id}/ page top, path line and side list`, { timeout: 180_000, skip: notOut(`/learn/${id}/`) }, () => visit(width, `/learn/${id}/`, async page => {
  const top = page.locator('main .page-head');
  const m = await top.evaluate(t => {
    const header = document.querySelector('body > header');
    const order = ['nav[aria-label="Breadcrumb"]', 'h1', '.answer', '.level', '.where'].map(s => t.querySelector(s)).filter(Boolean);
    const tabs = document.querySelector('main fieldset.dial'), strip = document.querySelector('main .levels');
    return {
      gap: t.getBoundingClientRect().top - header.getBoundingClientRect().bottom, bg: getComputedStyle(t).backgroundColor,
      parts: order.length, ordered: order.every((el, i) => !i || order[i - 1].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING),
      lines: t.querySelectorAll('.lines-here').length,
      tabsAfter: !!(order.at(-1).compareDocumentPosition(tabs) & Node.DOCUMENT_POSITION_FOLLOWING), tabsEdge: strip.getBoundingClientRect().bottom - t.getBoundingClientRect().bottom,
    };
  });
  assert(Math.abs(m.gap) < .5, `Joined to the header, gap ${m.gap}`);
  assert.equal(m.bg, brandColor);
  assert.equal(m.parts, want.path ? 5 : 4, 'Breadcrumb, title, answer, level word' + (want.path ? ', path line' : ''));
  assert(m.ordered, 'In this order');
  assert(m.tabsAfter && Math.abs(m.tabsEdge) < 1, `The reading level tabs come next, on the lower edge of the top: ${m.tabsEdge}`);
  assert.equal(m.lines, 0, 'Previous and next are not in the top');
  assert.equal(await top.locator('.level').innerText(), want.level);

  const needs = page.locator('main p.needs');
  assert.equal(await needs.count(), want.needs ? 1 : 0, 'Good to know first only when the lesson needs one');
  if (want.needs) assert.equal(tidy(await needs.innerText()), `Good to know first: ${want.needs}`);

  const side = page.locator('main .side:has(nav.path-list)'), list = side.locator('nav.path-list');
  assert.equal(await page.locator('main .lines-here').count(), want.paths > 1 ? want.paths : 0, 'Every path of the lesson, with previous and next; one path needs no list');
  assert.equal(await page.locator('main .rail').count(), 1, 'On this lesson');
  if (!want.path) {
    assert.equal(await top.locator('.where, .bar').count(), 0, 'No path line and no bar');
    assert.equal(await list.count(), 0, 'No side list');
  } else {
    const [name, at, of] = want.path;
    assert.equal(await top.locator('.where span').innerText(), `${name}, lesson ${at} of ${of}`);
    assert.equal(await top.locator('.where span a').getAttribute('href'), `/map/?line=${name.replaceAll(' ', '+')}`);
    const bar = await top.locator('.where .bar').evaluate(el => ({ hidden: el.getAttribute('aria-hidden'), fill: getComputedStyle(el).backgroundImage }));
    const copper = 'rgb(255, 173, 114)';
    assert.equal(bar.hidden, 'true', 'The sentence says the same');
    const [, color, done] = bar.fill.match(/^linear-gradient\(to right, (rgb\([^)]*\)) ([\d.]+)%/);
    assert.equal(color, copper);
    assert(Math.abs(done - 100 * at / of) < .01, `The copper part is step of total: ${done}%`);
    assert(contrast(copper, brandColor) >= 3);
    assert.equal(await side.isVisible(), width >= 1024, 'Side column from 64rem');
    assert.equal(await list.getAttribute('aria-label'), `${name} path`);
    assert.equal(await list.locator('li a').count(), of);
    assert.equal(await list.locator('[aria-current="page"]').getAttribute('href'), `/learn/${id}/`);
    assert.equal(await list.locator('[aria-current]').count(), 1);
    assert.equal(await list.getByRole('link', { name: 'See all paths', includeHidden: true }).getAttribute('href'), '/map/');
    assert.equal(await list.locator('li').first().evaluate(li => getComputedStyle(li, '::after').backgroundColor), want.color, 'The path color');
    assert(contrast(want.color, paper.light) >= 3);
    if (width >= 1024) {
      const boxes = await page.evaluate(() => ['.side', 'article', '.path-list', '.rail'].map(s => { const r = document.querySelector(`main ${s}`).getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; }));
      assert(boxes[0][1] < boxes[1][0], 'The side column is left of the lesson');
      assert(boxes[3][2] >= boxes[2][3], 'On this lesson is under the path list');
      for (const a of await list.locator('a').all()) assert((await a.boundingBox()).height >= 24, 'Target at least 24px');
    }
  }
  if (width >= 1024) assert.equal(await page.locator('main .rail').isVisible(), true);
  await checkLayout(page);
  await checkAxe(page, `${width}px ${id} lesson top`);
}));

// The path in the lesson top: the words, then a short bar that pictures them. Where no total is said there is no bar.
test('built pages: the path bar shows where the words say a total, filled to the step', () => {
  let bars = 0;
  for (const route of lessonRoutes) {
    const html = readFileSync(resolve(`dist${route}index.html`), 'utf8');
    const where = html.match(/<p class="[^"]*\bwhere\b[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1];
    if (!where) { assert.doesNotMatch(html, /<i class="bar"/, route); continue; }
    const [, step, total] = where.replace(/<[^>]*>/g, '').match(/lesson (\d+)(?: of (\d+))?/);
    const bar = where.match(/<i class="bar"[^>]*>/)?.[0];
    if (!total) { assert.equal(bar, undefined, route); continue; }
    assert.match(bar, /aria-hidden="true"/, route);
    assert(Math.abs(bar.match(/--done: ?([\d.]+)%/)[1] - 100 * step / total) < .01, `${route}: ${bar}`);
    bars++;
  }
  assert(bars > 0, 'some lessons are on a path that is all out');
});

for (const colorScheme of ['light', 'dark']) test(`1280px ${colorScheme} the part of the path bar that is not done is 3 to 1 on the page top`, { timeout: 180_000, skip: notOut('/learn/hadamard/') }, () => visit(1280, '/learn/hadamard/', async page => {
  const ratio = await page.locator('.page-head .bar').evaluate(bar => {
    const rgb = color => { const g = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d'); g.fillStyle = color; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
    const lum = c => rgb(c).slice(0, 3).map(v => v / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0);
    const rest = getComputedStyle(bar).backgroundImage.match(/(?:rgb|color|oklab|oklch|lab)\([^()]*\)/g).at(-1);
    let el = bar;
    while (getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)') el = el.parentElement;
    const [a, b] = [lum(rest), lum(getComputedStyle(el).backgroundColor)].sort((x, y) => y - x);
    return (a + .05) / (b + .05);
  });
  assert(ratio >= 3, ratio.toFixed(2));
}, { colorScheme }));

// The words, the bar, "Back to step 1" and "Reading level" never crowd each other: a plain lesson, the first step, a later
// First steps lesson and the longest path name.
const barRoutes = ['/learn/hadamard/', '/learn/probabilistic-bits/', '/learn/superposition/', '/learn/process-tomography/'];
for (const width of widths) for (const route of barRoutes) for (const size of width < 640 ? ['100%', '200%', '300%'] : ['100%', '200%']) test(`${width}px ${route} text ${size}: the path bar has its own room`, { timeout: 180_000, skip: notOut(route) }, () => visit(width, route, async page => {
  await page.evaluate(s => { document.documentElement.style.fontSize = s; return document.fonts.ready; }, size);
  const r = await page.evaluate(() => {
    const box = s => { const el = document.querySelector(`main .page-head ${s}`); return el?.checkVisibility() ? el.getBoundingClientRect().toJSON() : null; };
    return {
      rem: parseFloat(getComputedStyle(document.documentElement).fontSize), room: box('.where').width, words: box('.where > span'), bar: box('.bar'),
      back: box('.where > a'), where: box('.where'), level: box('.level'), path: box('.path'), name: box('.tabs-name'),
      levels: document.querySelector('main .levels').getBoundingClientRect().top,
    };
  });
  const { words, bar, back } = r;
  assert(Math.abs(bar.height - 2) < .5 && Math.abs(bar.width - Math.min(8 * r.rem, r.room)) < .5, `Bar ${bar.width}x${bar.height}`);
  if (bar.top >= words.bottom - .5) assert(bar.top - words.bottom >= 11.5, `${bar.top - words.bottom}px under the words`);
  else {
    assert(width >= 640, 'On a phone the bar has its own line');
    assert(bar.left - words.right >= 11.5 && bar.top > words.top && bar.bottom < words.bottom, 'Beside the words, level with them');
  }
  // .75rem: 12px, and more with larger text.
  if (width < 640) assert(Math.abs(bar.top - words.bottom - .75 * r.rem) < 1, `Under the words: ${bar.top - words.bottom}`);
  if (back) assert(back.top >= bar.bottom - .5 || back.left >= bar.right, 'Back to step 1 is not between the words and the bar');
  // As much room before "Reading level" as above the path line.
  const above = r.path.top - r.level.bottom;
  const below = (r.name ? r.name.top : r.levels) - r.where.bottom;
  if (r.name) assert(Math.abs(below - above) < 1, `${below}px before Reading level; ${above}px above the path line`);
  else assert(below >= 0, 'The tabs are under the path line');
  await checkLayout(page);
}));

for (const width of [390, 1280]) test(`${width}px the path bar is not printed`, { timeout: 180_000, skip: notOut('/learn/hadamard/') }, () => visit(width, '/learn/hadamard/', async page => {
  assert(await page.locator('.page-head .bar').isVisible());
  await page.emulateMedia({ media: 'print' });
  assert(!await page.locator('.page-head .bar').isVisible());
}));

// Given a lesson, when the reader works by keyboard, then every stop in the midnight top shows a white ring and the reading level works there.
for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} reading level and focus ring in the lesson top`, { timeout: 180_000 }, () => visit(width, '/learn/qubit/', async page => {
  const ring = () => page.evaluate(() => { const a = document.activeElement, shown = a.matches('input[name="depth"]') ? a.closest('label') : a, s = getComputedStyle(shown); return { top: !!a.closest('.page-head, .levels'), ring: [s.outlineStyle, parseFloat(s.outlineWidth), s.outlineColor] }; });
  await page.locator('main .page-head nav a').first().focus();
  await page.keyboard.press('Shift+Tab');
  let seen = 0;
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    const r = await ring();
    if (!r.top) break;
    assert.deepEqual(r.ring, ['solid', 3, 'rgb(255, 255, 255)']);
    seen++;
  }
  assert.equal(seen, width < 1024 ? 6 : 4, 'Two breadcrumb links, the path name, Back to step 1 and, with no side column between, the reading level and the lab link');
  await page.locator('input[name="depth"][value="kid"]').focus();
  assert.deepEqual((await ring()).ring, ['solid', 3, 'rgb(255, 255, 255)']);
  await page.keyboard.press('ArrowRight');
  assert(await page.locator('.levels input[name="depth"][value="student"]').isChecked());
  assert(await page.locator('.body [data-depth="student"]').first().isVisible());
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'student');
  const colors = await page.locator('.dial label').evaluateAll(ls => ls.map(l => [getComputedStyle(l).color, getComputedStyle(l).backgroundColor]));
  for (const [color, bg] of colors) assert(contrast(color, bg) >= 4.5, `${color} on ${bg}`);
  const texts = await page.evaluate(() => [...document.querySelectorAll('main .page-head *, main .levels *')]
    .filter(el => el.checkVisibility() && !el.closest('label, .visually-hidden') && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
    .map(el => [el.textContent.trim().slice(0, 30), getComputedStyle(el).color]));
  assert(texts.length >= 6);
  for (const [text, color] of texts) assert(contrast(color, brandColor) >= 4.5, `"${text}" ${color} on midnight`);
}, { colorScheme }));

// Reading level tabs: new names on the lower edge of the lesson top, in view while the text they change is read.
const names = ['Overview', 'Core', 'Deep dive'];
const stripBox = page => page.evaluate(() => {
  const r = s => document.querySelector(s).getBoundingClientRect();
  const strip = r('main .levels'), head = r('body > header'), text = [...document.querySelectorAll('main .depth')].find(d => d.checkVisibility()).getBoundingClientRect();
  return { top: strip.top, bottom: strip.bottom, headerBottom: Math.max(head.bottom, 0), pageHeadBottom: r('main .page-head').bottom, textTop: text.top, textBottom: text.bottom, position: getComputedStyle(document.querySelector('main .levels')).position };
});
// What a pointer gets at the middle of the chosen tab: the tab itself, when nothing covers it.
const tabOnTop = page => page.evaluate(() => { const l = document.querySelector('main .dial label:has(:checked)'), r = l.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('label') === l; });
const readMiddle = async page => { const b = await stripBox(page); await jump(page, await page.evaluate(() => scrollY) + b.textTop + (b.textBottom - b.textTop) / 2 - 300); };

test('home names the three reading levels', { timeout: 180_000 }, () => visit(390, '/', async page => {
  const text = await page.locator('main .steps').innerText();
  assert.match(text, /Overview, Core or Deep dive\. New readers start at Overview\./);
  assert.doesNotMatch(text, /Kid|Engineer/);
}));

for (const width of widths) test(`${width}px reading level tabs: names, saved value, place on the lesson top`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  assert.deepEqual(await page.locator('main .dial label').allInnerTexts(), names);
  assert.deepEqual(await page.locator('main .dial input').evaluateAll(list => list.map(i => i.value)), levels);
  assert.equal(await page.getByRole('group', { name: 'Reading level' }).getByRole('radio', { name: 'Deep dive' }).count(), 1);
  assert.equal(await page.evaluate(() => [...document.querySelectorAll('main *')].filter(el => el.textContent === 'Reading level' && el.checkVisibility() && !el.matches('.visually-hidden')).length), 1, 'Written once on screen');
  await page.evaluate(() => localStorage.setItem('qce-depth', 'engineer'));
  await page.reload({ waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(axe.source); // the reload dropped it
  await frames(page);
  assert(await page.getByRole('radio', { name: 'Deep dive' }).isChecked(), 'A saved engineer opens Deep dive');
  assert(await page.locator('.body [data-depth="engineer"]').isVisible());
  const b = await stripBox(page);
  assert(Math.abs(b.bottom - b.pageHeadBottom) < 1, `Tabs stand on the lower edge of the lesson top: ${b.bottom} and ${b.pageHeadBottom}`);
  assert(await page.evaluate(() => document.querySelector('main .page-head .where').getBoundingClientRect().bottom <= document.querySelector('main .levels').getBoundingClientRect().top), 'Under the path line');
  assert(b.textTop > b.bottom, 'Above the text');
  const chosen = await page.locator('main .dial label').evaluateAll(list => list.map(l => { const s = getComputedStyle(l), r = l.getBoundingClientRect(); return { bg: s.backgroundColor, color: s.color, edge: s.borderTopColor, height: r.height, width: r.width, top: r.top }; }));
  const [on, ...off] = [chosen[2], chosen[0], chosen[1]];
  for (const tab of chosen) assert(contrast(tab.color, tab.bg) >= 4.5, `${tab.color} on ${tab.bg}`);
  assert.equal(on.edge, 'rgb(184, 89, 28)', 'Copper top edge');
  assert(off.every(t => t.height < on.height), 'The chosen tab is taller');
  assert.equal(new Set(chosen.map(t => Math.round(t.top + t.height))).size, 1, 'One row');
  if (width < 640) assert(Math.max(...chosen.map(t => t.width)) - Math.min(...chosen.map(t => t.width)) < 1, 'Three equal tabs on a phone');
  const hovered = page.locator('main .dial label').first();
  await hovered.hover();
  assert.notEqual(await hovered.evaluate(l => getComputedStyle(l).backgroundColor), off[0].bg, 'Hover shows');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px reading level tabs`);
  // Paper has no midnight: no tab is filled, the chosen one is underlined, and nothing sticks.
  await page.emulateMedia({ media: 'print' });
  assert.deepEqual(await page.locator('main .dial label').evaluateAll(list => list.map(l => [getComputedStyle(l).backgroundColor, getComputedStyle(l).textDecorationLine])),
    [['rgba(0, 0, 0, 0)', 'none'], ['rgba(0, 0, 0, 0)', 'none'], ['rgba(0, 0, 0, 0)', 'underline']]);
  assert.equal(await page.locator('main .levels').evaluate(el => getComputedStyle(el).position), 'static');
}));

for (const width of [390, 1100, 1280]) test(`${width}px reading level tabs stay while the text is read and leave with it`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  await pickLevel(page, 'engineer');
  await readMiddle(page);
  let b = await stripBox(page);
  const stick = width < 1024 ? b.headerBottom : 0;
  assert(Math.abs(b.top - stick) < 1, `Stuck at ${stick}: ${b.top}`);
  assert(await tabOnTop(page), 'Nothing covers the tabs');
  if (width < 1024) {
    assert(await headerAway(page), 'The header slid away, the tabs are at the top');
    await scroll(page, -40);
    b = await stripBox(page);
    assert(await headerShown(page));
    assert(Math.abs(b.top - b.headerBottom) < 1, `Right under the header: ${b.top} and ${b.headerBottom}`);
    assert(await tabOnTop(page), 'The header does not cover them');
  }
  // The end of the text: the tabs go with it, and are gone by the labs.
  await page.locator('main .lab').first().evaluate(el => el.scrollIntoView());
  await scroll(page, 200);
  b = await stripBox(page);
  assert(b.bottom <= 0, `Gone after the text: bottom ${b.bottom}`);
  await checkLayout(page);
}));

for (const width of [390, 1280]) for (const how of ['press', 'arrow key']) test(`${width}px a level changed deep in the text by ${how} goes back to its start`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  await pickLevel(page, 'student');
  await readMiddle(page);
  if (how === 'press') await page.locator('main .dial label').filter({ hasText: 'Deep dive' }).click();
  else {
    await page.locator('input[name="depth"][value="student"]').evaluate(el => el.focus({ preventScroll: true }));
    await page.keyboard.press('ArrowRight');
  }
  await frames(page);
  assert(await page.getByRole('radio', { name: 'Deep dive' }).isChecked());
  const b = await stripBox(page);
  assert(Math.abs(b.top - b.headerBottom) < 1 || (width >= 1024 && Math.abs(b.top) < 1), `Tabs at the top of the window: ${b.top}, header ${b.headerBottom}`);
  assert(Math.abs(b.bottom - b.pageHeadBottom) < 1, 'At their own place, at the start of the text');
  assert(b.textTop >= b.bottom && b.textTop < 500, `The new text starts on screen: ${b.textTop}`);
  if (how === 'arrow key') {
    assert(await page.evaluate(() => document.activeElement.matches('input[name="depth"][value="engineer"]')), 'Focus stays on the radio');
    assert.equal(await page.locator('main .dial label:has(:checked)').evaluate(l => getComputedStyle(l).outlineColor), 'rgb(255, 255, 255)', 'White focus ring');
  }
  // A change at the start of the text moves nothing.
  const at = await page.evaluate(() => scrollY);
  await page.keyboard.press('Tab');
  await page.locator('main .dial label').filter({ hasText: 'Core' }).click();
  await frames(page);
  assert.equal(await page.evaluate(() => scrollY), at);
}));

// Given the tabs stuck over the text, when focus moves back up to a link in that text, then the link is not left under the header or the tabs.
for (const width of [390, 1100, 1280]) test(`${width}px focus in the text does not end under the reading level tabs`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  await pickLevel(page, 'engineer');
  const link = page.locator('main .body [data-depth="engineer"] a').first();
  for (const above of [0, 30, 100]) {
    // Put the link just above or under the top edge, then give it the focus.
    await jump(page, await link.evaluate((a, above) => scrollY + a.getBoundingClientRect().top - above, above));
    await scroll(page, -20);
    await link.evaluate(a => { a.blur(); a.focus(); });
    await frames(page);
    const top = await link.evaluate(a => a.getBoundingClientRect().top), b = await stripBox(page);
    assert(top >= Math.max(b.bottom, b.headerBottom) - .5, `Link at ${top} is under the tabs (bottom ${b.bottom}) or the header (${b.headerBottom}), case ${above}`);
  }
}));

for (const [width, height, size] of [[320, 256, '100%'], [390, 844, '300%'], [1280, 300, '200%']]) test(`${width}x${height} at ${size} text: tabs that would fill the window do not stick`, { timeout: 180_000 }, () => visit(width, '/learn/superposition/', async page => {
  await page.setViewportSize({ width, height });
  await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
  await frames(page);
  const m = await page.evaluate(() => ({ tabs: document.querySelector('main .levels').getBoundingClientRect().height, bar: parseFloat(document.documentElement.style.getPropertyValue('--bar-h')) || 0, position: getComputedStyle(document.querySelector('main .levels')).position, wide: matchMedia('(min-width: 64rem)').matches }));
  assert.equal(m.position === 'sticky', (m.wide ? 0 : m.bar) + m.tabs <= height * .4, JSON.stringify(m));
  const b = await stripBox(page);
  assert(Math.abs(b.bottom - b.pageHeadBottom) < 1, 'Still on the lower edge of the lesson top');
  await checkLayout(page);
}));

for (const width of [390, 1280]) test(`${width}px reading level tabs without JavaScript`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/learn/superposition/`, { waitUntil: 'load' });
    await page.locator('main .dial label').filter({ hasText: 'Deep dive' }).click();
    assert(await page.locator('.body [data-depth="engineer"]').isVisible(), 'The tabs still switch the text');
    assert(!await page.locator('.body [data-depth="kid"]').isVisible());
    let b = await page.locator('main .levels').evaluate(el => ({ position: getComputedStyle(el).position, bottom: el.getBoundingClientRect().bottom, head: document.querySelector('main .page-head').getBoundingClientRect().bottom }));
    assert(Math.abs(b.bottom - b.head) < 1, 'On the lower edge of the lesson top');
    // The header's height is unknown without the script, so on a narrow screen the tabs scroll away like any block.
    assert.equal(b.position, width < 1024 ? 'static' : 'sticky');
    // Into the middle of the text.
    await page.mouse.wheel(0, await page.locator('.body [data-depth="engineer"]').evaluate(el => el.getBoundingClientRect().top));
    await delay(300);
    const top = await page.locator('main .levels').evaluate(el => el.getBoundingClientRect().top);
    if (width < 1024) assert(top < 0); else assert(Math.abs(top) < 1, `Stuck: ${top}`);
    await checkLayout(page);
  } finally { await page.close(); }
});

// The tabs stick inside .read, which StopLayout opens and the Deep dive block closes: the text, and nothing after it, is in there.
test('built pages: the reading level tabs stick over the three tellings and nothing after them', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const pages = readdirSync(resolve('dist/learn'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => [d.name, readFileSync(resolve('dist/learn', d.name, 'index.html'), 'utf8')]);
  assert.equal(pages.length, lessonFiles);
  const wrong = await page.evaluate(pages => pages.filter(([, html]) => {
    const doc = new DOMParser().parseFromString(html, 'text/html'), read = doc.querySelectorAll('main article > .body > .read');
    return read.length !== 1 || !read[0].querySelector(':scope > .levels') || read[0].querySelectorAll(':scope > .depth').length !== 3
      || read[0].querySelector('.lab') || read[0].lastElementChild.dataset.depth !== 'engineer' || doc.querySelectorAll('main .lab:not(article > .body > .lab)').length;
  }).map(([id]) => id), pages);
  assert.deepEqual(wrong, []);
}));

// the lessons that had a "Proofs and experiments" part read the same without it, and On this lesson does not list it.
for (const id of ['bbbv', 'bell-test']) for (const width of widths) test(`${width}px /learn/${id}/ has no Proofs and experiments part`, { timeout: 180_000, skip: notOut(`/learn/${id}/`) }, () => visit(width, `/learn/${id}/`, async page => {
  assert.equal(await page.getByRole('heading', { name: 'Proofs and experiments' }).count(), 0);
  assert.equal(await page.locator('main .records, #records-title').count(), 0);
  assert.deepEqual(await page.locator('main .rail a').allTextContents(), await page.locator('main h2[id]').allTextContents());
  assert.equal(await page.locator('main #faq-title').count(), 1);
  await checkLayout(page);
}));

// Given the redesign, when a lesson is built, then every part it had is still there, once.
test('the lesson keeps every part: data source, Not shown, Try this, myth, ids, JSON-LD', { timeout: 180_000, skip: notOut('/learn/teleportation/') }, () => visit(1280, '/learn/teleportation/', async page => {
  const once = selectors => page.evaluate(list => list.filter(s => document.querySelectorAll(`main ${s}`).length !== 1), selectors);
  const every = ['nav[aria-label="Breadcrumb"]', '#what', '.myth', '.near', '#near-title', '.refs', '#refs-title', '.questions', '#faq-title', '.rail', 'section.next-step', '#next-title'];
  assert.deepEqual(await once(every), []);
  assert(await page.locator('main .models li').count() > 0, 'Model badge');
  assert(await page.locator('main .lab', { hasText: 'Not shown:' }).count() > 0, 'In a lab, or in its How it works pop-up');
  assert.equal(await page.locator('script[type="application/ld+json"]').count(), 4);
  assert.deepEqual(await page.locator('main .rail a').allInnerTexts(), await page.locator('main h2[id]').allTextContents(), 'On this lesson lists every section');
  const lab = await page.locator('main .lab').first().evaluate(el => { const s = getComputedStyle(el), column = el.closest('article').getBoundingClientRect(); return { border: s.borderTopWidth, fill: s.backgroundColor, gap: column.width - el.getBoundingClientRect().width }; });
  assert.deepEqual([lab.border, lab.fill], ['0px', 'rgb(238, 244, 246)'], 'Pale plate, no border box');
  assert(Math.abs(lab.gap) < 1, 'The lab spans the column');
  await page.goto(`${origin}/learn/annealing-claims/`);
  assert.match(await page.locator('main .lab a[href^="https://"]').first().innerText(), /Data source/);
  await page.goto(`${origin}/learn/qubit/`);
  assert.equal(await page.locator('main .lab .help ol > li').count() >= 2, true, 'Try this, now the steps of the pop-up');
  const end = await page.evaluate(() => { const b = document.querySelector('.next-btn'), line = getComputedStyle(b.parentElement, '::before'), i = b.parentElement.appendChild(document.createElement('i')); i.style.color = 'var(--quantum)'; const teal = getComputedStyle(i).color; i.remove(); return { line: line.backgroundColor, button: getComputedStyle(b).backgroundColor, width: parseFloat(line.width), teal }; });
  assert.deepEqual([end.line, end.button], [end.teal, end.teal], 'The line and the button it runs into are teal');
  assert(end.width >= 16, `Line is ${end.width}px`);
}));

// Given much larger text on a wide window, when a lesson opens, then there is no room for the side list and the page does not scroll sideways.
test('a lesson drops its side list when large text leaves no room', { timeout: 180_000 }, () => visit(1280, '/learn/hadamard/', async page => {
  assert(await page.locator('.path-list').isVisible(), 'the side list shows at normal text');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  assert(!await page.locator('.path-list').isVisible(), 'the side list is hidden at 200% text');
  const [scroll, inner] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  assert(scroll <= inner + 1, `no sideways scroll: ${scroll} > ${inner}`);
}));

// Given forced colors, which drop backgrounds, when a lesson opens, then the chosen reading level is still marked.
test('the chosen reading level shows in forced colors', { timeout: 180_000 }, () => visit(1280, '/learn/qubit/', async page => {
  await page.emulateMedia({ forcedColors: 'active' });
  const lines = await page.locator('.dial label').evaluateAll(list => list.map(el => getComputedStyle(el).textDecorationLine));
  assert.deepEqual(lines, ['underline', 'none', 'none']);
}));

// Given a path whose first lesson is in another topic, when a lesson of it opens, then the side list has the topic of most of its lessons.
test('the side list has the path\u2019s topic color', { timeout: 180_000, skip: notOut('/learn/surface-code/') }, () => visit(1280, '/learn/surface-code/', async page => {
  const colors = await page.locator('.path-list').evaluate(el => { const probe = el.appendChild(document.createElement('i')); probe.style.color = 'var(--r-qec)'; const want = getComputedStyle(probe).color; probe.remove(); return [getComputedStyle(el.querySelector('li'), '::before').borderTopColor, want]; });
  assert.equal(colors[0], colors[1], 'Stabilizer codes is an error correction path');
}));

// Given the breadcrumb, when a lesson opens, then its last item, plain text, sits on the same line as the links beside it.
test('the breadcrumb is level', { timeout: 180_000, skip: notOut('/learn/surface-code/') }, () => visit(1280, '/learn/surface-code/', async page => {
  const tops = await page.locator('.crumbs li').evaluateAll(list => list.map(li => { const r = document.createRange(); r.selectNodeContents(li.querySelector('a') ?? li); return r.getBoundingClientRect().top; }));
  assert.equal(tops.length, 3);
  assert(Math.max(...tops) - Math.min(...tops) < .5, `breadcrumb text tops differ: ${tops}`);
}));

// All lessons, paths first. Topics, paths and lessons are read from docs/curriculum.md here, apart from the site's code.
const curriculum = readFileSync(resolve('docs/curriculum.md'), 'utf8').split('\n## ').slice(1);
const tableOf = block => block.split('\n').filter(r => r.startsWith('|') && !r.startsWith('|---')).slice(1).map(r => r.split(/\s\|\s/).map(c => c.replace(/^\|\s*|\s*\|$/g, '').trim()));
const topics = curriculum.filter(b => /^[^\n]*\(`[\w-]+`\)/.test(b)).map(b => ({ id: b.match(/\(`([\w-]+)`\)/)[1], name: b.split(' (')[0], lessons: tableOf(b).map(r => r[0]) }));
const topicOfLesson = new Map(topics.flatMap(t => t.lessons.map(id => [id, t.id])));
const namedTopics = { 'Noise and channels': 'information', 'Beyond Bell': 'information', 'Grading a machine': 'hardware', 'Road to advantage': 'industry' };
const paths = [...lineRows].map(([name, ids], index) => {
  const count = t => ids.filter(id => topicOfLesson.get(id) === t).length;
  return { name, ids, index, topic: namedTopics[name] ?? ids.map(id => topicOfLesson.get(id)).reduce((a, b) => (count(b) > count(a) ? b : a)) };
});
const onAPath = new Set(paths.flatMap(p => p.ids));
const loose = [...topicOfLesson.keys()].filter(id => !onAPath.has(id));
const firstTopic = paths.find(p => p.name === 'First steps').topic;

const radio = (page, name, value) => page.locator(`input[name="${name}"][value="${value}"]`);
const pickTopic = (page, id) => page.locator('.topic-tab', { has: radio(page, 'topic', id) }).click();
const trackOf = (page, p) => page.locator(`.track[data-line="${p.index}"]`);

// The words that large text splits over two lines, in the parts that `within` names.
const splitWords = (page, root, within) => page.locator(root).evaluate((root, within) => {
  const found = [], range = document.createRange(), walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node; (node = walk.nextNode());) {
    if (!node.parentElement.closest(within) || !node.parentElement.checkVisibility()) continue;
    for (const word of node.textContent.matchAll(/[\p{L}\p{N}]+/gu)) {
      range.setStart(node, word.index);
      range.setEnd(node, word.index + word[0].length);
      if (new Set([...range.getClientRects()].map(r => Math.round(r.top))).size > 1) found.push(word[0]);
    }
  }
  return found;
}, within);

// Large text must not squeeze a row until its words stack letter by letter. Every word of a topic's row and of a
// path's row and of its lesson names stays whole, in each topic.
for (const width of [390, 1024, 1280]) test(`All lessons at ${width}px with 200% text splits no word in its topics, paths and lesson names`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  for (const id of topics.map(t => t.id)) {
    await pickTopic(page, id);
    assert.deepEqual(await splitWords(page, '.topics', '.topic-tab, .row, .trail'), [], `words split with ${id} open`);
  }
  await checkLayout(page);
}));
const rowNames = page => page.locator('.track:visible h3').allInnerTexts();
// What the data says is out: a lesson with a built page. Every expected count and link comes from this.
const lessonNames = new Map([...curriculum.join('\n').matchAll(/^\| ([\w-]+) \| ([^|]+?) \|/gm)].map(m => [m[1], m[2]]));
const outOf = ids => ids.filter(id => builtIds.has(id));
const nLessons = n => `${n} ${n === 1 ? 'lesson' : 'lessons'}`;
const countText = ids => { const n = outOf(ids).length; return n === 0 ? 'Coming soon' : `${nLessons(n)}${n < ids.length ? ' open' : ''}`; };
const search = page => page.getByRole('searchbox', { name: 'Search lessons' });
for (const width of [1024, 1280]) test(`timeline at ${width}px with 200% text splits no word in its events`, { timeout: 180_000 }, () => visit(width, '/timeline/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  assert.deepEqual(await splitWords(page, '.timeline', '.ev'), []);
  await checkLayout(page);
}));
// A lesson of a path that is not out. With every lesson out there is none, so one is turned into one on the page, in the built shape.
const comingLesson = async (page, ids) => {
  const real = ids.find(id => !builtIds.has(id));
  if (real) return real;
  await page.evaluate(id => {
    for (const li of document.querySelectorAll(`.track .trail li[data-stop="${id}"]`)) {
      const a = li.querySelector('a.stop'), b = document.createElement('button');
      for (const at of a.attributes) if (at.name !== 'href') b.setAttribute(at.name, at.value);
      b.type = 'button';
      b.setAttribute('popovertarget', 'coming');
      b.innerHTML = `${a.innerHTML}<span class="visually-hidden">, coming soon</span>`;
      a.replaceWith(b);
      li.classList.add('later');
      li.removeAttribute('data-q');
    }
  }, ids[1]);
  return ids[1];
};

for (const width of widths) test(`All lessons opens on the paths of one topic, with no cards or switch ${width}px`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  assert.equal(await page.locator('h1').innerText(), 'All lessons');
  assert.equal(await page.locator('.page-head #q').count(), 1, 'the search box is in the midnight top');
  assert.equal(await page.locator('.tile, .chips, .view, #line-pick, #show-planned, #clear-filters').count(), 0, 'no cards, chips, switch or path menu');
  assert.equal(await page.locator('main a[href^="http"]').count(), 0, 'no links that leave the site');
  assert.deepEqual(await page.locator('input[name="topic"]').evaluateAll(es => es.map(e => e.value)), topics.map(t => t.id));
  assert.equal(await page.locator('input[name="topic"]:checked').inputValue(), firstTopic);
  assert.equal(await page.getByRole('group', { name: 'Topics' }).locator('input[name="topic"]').count(), topics.length, 'the topic radios are a named group');
  const own = paths.filter(p => p.topic === firstTopic);
  assert.deepEqual(await rowNames(page), own.map(p => p.name));
  // Under 1024px every path of the open topic shows its lessons; from there, the picked path.
  const open = width < 1024 ? own : own.filter(p => p.name === 'First steps');
  assert.equal(await page.locator('.track .trail li:visible').count(), open.reduce((n, p) => n + p.ids.length, 0));
  // New here comes first, then the topics.
  const tops = await page.evaluate(() => ['.page-head', '.start', '.topics'].map(s => document.querySelector(s).getBoundingClientRect().top));
  assert(tops[0] < tops[1] && tops[1] < tops[2], `order ${tops}`);
  // Headings that are on the page for a screen reader: seen, or hidden only by eye.
  const outline = await page.locator('main :is(h1, h2, h3, h4, h5, h6)').evaluateAll(es => es.filter(e => e.getClientRects().length && getComputedStyle(e).visibility === 'visible').map(e => `${e.tagName} ${e.textContent.trim()}`));
  const loose = topics.find(t => t.id === firstTopic).lessons.filter(id => !onAPath.has(id) && builtIds.has(id));
  assert.deepEqual(outline, ['H1 All lessons', 'H2 New here?', `H2 ${topics.find(t => t.id === firstTopic).name}`, ...own.map(p => `H3 ${p.name}`), ...(loose.length ? ['H3 More lessons'] : [])]);
  await checkLayout(page);
  await checkAxe(page, `paths default ${width}`);
}));

for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} every topic lists its paths, dots and lessons from the data`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const paper = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const soon = lineColours[colorScheme].soon;
  const seen = [];
  for (const topic of topics) {
    await pickTopic(page, topic.id);
    const own = paths.filter(p => p.topic === topic.id);
    const names = await rowNames(page);
    assert.deepEqual(names, own.map(p => p.name), `paths of ${topic.name}`);
    seen.push(...names);
    // How many paths is said only when every lesson is out; a topic with nothing open says so.
    const open = [...own.flatMap(p => p.ids), ...topic.lessons.filter(id => !onAPath.has(id))].some(id => builtIds.has(id));
    const note = builtIds.size === topicOfLesson.size ? ` ${own.length} ${own.length === 1 ? 'path' : 'paths'}` : open ? '' : ' Coming soon';
    assert.equal(tidy(await page.locator('.topic-tab', { has: radio(page, 'topic', topic.id) }).innerText()), `${topic.name}${note}`);
    for (const p of own) {
      const row = trackOf(page, p);
      assert.equal(await row.locator('.count').innerText(), countText(p.ids));
      // The small picture of the path is on wide screens only.
      if (width < 1024) continue;
      const dots = await row.locator('.dot-line > li').evaluateAll((es, p) => {
        const probe = document.body.appendChild(document.createElement('i'));
        probe.style.color = p;
        const want = getComputedStyle(probe).color;
        probe.remove();
        const before = es.map(e => getComputedStyle(e, '::before'));
        return { want, rings: before.every(b => b.width === '10px' && b.height === '10px' && b.backgroundColor === getComputedStyle(document.body).backgroundColor),
          centred: es.every(e => { const dot = getComputedStyle(e, '::before'), line = getComputedStyle(e, '::after'); return line.content === 'none' || Math.abs(parseFloat(dot.top) + parseFloat(dot.height) / 2 - parseFloat(line.top) - parseFloat(line.height) / 2) <= .01; }),
          got: es.map(e => getComputedStyle(e, '::before').borderTopColor), styles: es.map(e => getComputedStyle(e, '::before').borderTopStyle), line: es.map(e => { const s = getComputedStyle(e, '::after'); return s.content === 'none' ? 'none' : s.backgroundImage.startsWith('repeating-linear-gradient') ? 'dashed' : s.backgroundColor; }) };
      }, p.name === 'First steps' ? 'var(--trail)' : `var(--r-${p.topic})`);
      assert.equal(dots.got.length, p.ids.length, `${p.name}: one dot per lesson`);
      assert(dots.rings && dots.centred, `${p.name}: rings with the line through their middle`);
      p.ids.forEach((id, i) => {
        const out = builtIds.has(id);
        assert.deepEqual([dots.styles[i], dots.got[i]], out ? ['solid', dots.want] : ['dashed', soon], `${p.name} dot ${i + 1}`);
        assert.equal(dots.line[i], i === p.ids.length - 1 ? 'none' : out ? dots.want : 'dashed', `${p.name} line ${i + 1}`);
      });
      assert(contrast(dots.want, paper) >= 3, `${p.name}: ${dots.want} on ${paper} is ${contrast(dots.want, paper)}`);
      assert(contrast(soon, paper) >= 3, `dashed ${soon} on ${paper}`);
    }
    // The lessons on no path: only those that are out, each a link.
    const loose = topic.lessons.filter(id => !onAPath.has(id) && builtIds.has(id));
    assert.deepEqual(await page.locator('.topic', { has: radio(page, 'topic', topic.id) }).locator('.more li a').evaluateAll(as => as.map(a => a.getAttribute('href'))), loose.map(id => `/learn/${id}/`), `more lessons of ${topic.name}`);
  }
  assert.deepEqual([...seen].sort(), paths.map(p => p.name).sort());
  assert.equal(seen.length, paths.length, 'each path once');
  // Every lesson of every path, in order: a link when it is out, else a button for the "Coming soon" pop-up.
  const rows = await page.locator('.track').evaluateAll(list => list.map(tr => [Number(tr.dataset.line), [...tr.querySelectorAll('.trail li')].map(li => { const el = li.querySelector('.stop'); return [el.tagName, el.getAttribute('href') ?? el.getAttribute('popovertarget'), el.querySelector('.name').textContent]; })]));
  assert.equal(rows.length, paths.length);
  for (const [index, items] of rows) assert.deepEqual(items, paths[index].ids.map(id => builtIds.has(id) ? ['A', `/learn/${id}/`, lessonNames.get(id)] : ['BUTTON', 'coming', lessonNames.get(id)]), paths[index].name);
  await checkLayout(page);
}, { colorScheme }));

// The trail: numbered dots in rows that turn at the edge, each dot centred on its line. Under 64rem, a list on a line down the left.
for (const width of widths) test(`${width}px each dot sits on the middle of its line`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const trail = page.locator('.track .trail:visible').first();
  const at = await trail.locator('li').evaluateAll(es => es.map(li => {
    const box = li.getBoundingClientRect(), dot = li.querySelector('.dot').getBoundingClientRect(), line = getComputedStyle(li, '::after'), name = li.querySelector('.name');
    const range = document.createRange();
    range.selectNodeContents(name);
    return { number: li.querySelector('.dot').textContent, x: dot.x + dot.width / 2, y: dot.y + dot.height / 2, text: range.getClientRects()[0], line: line.content === 'none' ? null : { left: box.x + parseFloat(line.left), top: box.y + parseFloat(line.top), width: parseFloat(line.width), height: parseFloat(line.height), across: parseFloat(line.borderTopWidth), down: parseFloat(line.borderLeftWidth) } };
  }));
  assert.equal(at.length, paths.find(p => p.name === 'First steps').ids.length);
  assert.equal(at.at(-1).line, null, 'no line past the last dot');
  if (width < 1024) {
    for (const d of at) {
      assert(Math.abs(d.y - (d.text.y + d.text.height / 2)) <= 1.5, `dot level with the first line of its name: ${d.y} ${d.text.y}`);
      if (d.line) assert(Math.abs(d.x - (d.line.left + d.line.down / 2)) <= .6, `dot ${d.x} on its line ${d.line.left}`);
    }
    return;
  }
  assert.deepEqual(at.map(d => d.number), at.map((d, i) => String(i + 1)));
  const rows = Map.groupBy(at, d => Math.round(d.y));
  assert(rows.size > 1, 'the path turns');
  [...rows.values()].forEach((row, r) => {
    const xs = row.map(d => d.x);
    assert.deepEqual(xs, [...xs].sort((a, b) => r % 2 ? b - a : a - b), `row ${r + 1} runs ${r % 2 ? 'right to left' : 'left to right'}`);
    for (const d of row) if (d.line) assert(Math.abs(d.y - (d.line.top + d.line.across / 2)) <= .6, `dot ${d.number} at ${d.y} on its line ${d.line.top}`);
  });
}));

for (const width of [390, 1280]) test(`${width}px topics, paths and lessons work by keyboard`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const ring = () => page.evaluate(() => { const a = document.activeElement, el = a.matches('input') ? a.closest(a.name === 'topic' ? 'label' : '.row') : a, s = getComputedStyle(el); return [s.outlineStyle, parseFloat(s.outlineWidth) >= 2]; });
  const focused = () => page.evaluate(() => { const a = document.activeElement; return a.matches('input') ? `${a.name}=${a.value}` : `${a.tagName} ${a.querySelector('.name')?.textContent}`; });
  await radio(page, 'topic', firstTopic).focus();
  await page.keyboard.press('ArrowDown');
  const next = topics[topics.findIndex(t => t.id === firstTopic) + 1];
  assert(await radio(page, 'topic', next.id).isChecked());
  assert.deepEqual(await ring(), ['solid', true], 'focus ring on the topic');
  assert.deepEqual(await rowNames(page), paths.filter(p => p.topic === next.id).map(p => p.name));
  await page.keyboard.press('ArrowUp');
  const own = paths.filter(p => p.topic === firstTopic), first = own.find(p => p.name === 'First steps');
  await page.keyboard.press('Tab');
  if (width >= 1024) {
    // The picked path's radio, then its lessons. An arrow picks the next path.
    assert.equal(await focused(), `path-${firstTopic}=${first.index}`);
    assert.deepEqual(await ring(), ['solid', true], 'focus ring on the path');
    await page.keyboard.press('ArrowDown');
    const second = own[own.indexOf(first) + 1];
    assert(await radio(page, `path-${firstTopic}`, second.index).isChecked());
    assert.equal(await trackOf(page, second).locator('.trail li:visible').count(), second.ids.length);
    assert.equal(await trackOf(page, first).locator('.trail li:visible').count(), 0, 'the first path closed');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Tab');
  }
  assert.equal(await focused(), `A ${lessonNames.get(first.ids[0])}`);
  assert.deepEqual(await ring(), ['solid', true], 'focus ring on the lesson');
  await checkLayout(page);
  await checkAxeFromTop(page, `path keyboard ${width}`);
  // A pressed topic stays on screen.
  await pickTopic(page, topics.at(-1).id);
  assert((await page.locator('.topic-tab', { has: radio(page, 'topic', topics.at(-1).id) }).boundingBox()).y >= 0, 'the picked topic stays in view');
  // One press on a lesson opens it.
  await pickTopic(page, firstTopic);
  await trackOf(page, first).locator('.trail a.stop').first().press('Enter');
  await page.waitForURL(url => new URL(url).pathname === `/learn/${first.ids[0]}/`);
}));

test('390px the topic name stays on top while its lessons scroll', { timeout: 180_000 }, () => visit(390, '/map/', async page => {
  const tab = page.locator('.topic-tab', { has: radio(page, 'topic', firstTopic) });
  await page.locator('.track:visible').nth(1).evaluate(e => e.scrollIntoView());
  await page.mouse.wheel(0, 200);
  await page.waitForFunction(() => document.querySelector('.topic-tab:has(:checked)').getBoundingClientRect().top <= 1);
  const top = await tab.evaluate(e => e.getBoundingClientRect().top);
  assert(top >= -1 && top <= 1, `the name is at ${top}`);
}));

for (const width of [390, 1280]) test(`${width}px a lesson that is not out says so in a pop-up`, { timeout: 180_000 }, () => visit(width, '/map/?line=Famous+experiments', async page => {
  const p = paths.find(x => x.name === 'Famous experiments');
  const coming = paths.find(x => x.ids.some(id => !builtIds.has(id))) ?? p;
  await page.goto(`${origin}/map/?${new URLSearchParams({ line: coming.name })}`);
  await page.evaluate(axe.source);
  const id = await comingLesson(page, coming.ids);
  const button = trackOf(page, coming).locator(`.trail li[data-stop="${id}"] button`), note = page.getByText('Coming soon. Stay tuned.');
  assert.equal(await note.isVisible(), false);
  assert.equal(await trackOf(page, coming).locator(`.trail li[data-stop="${id}"] a`).count(), 0, 'no link');
  assert.match(await button.evaluate(b => b.textContent), /, coming soon$/);
  assert.equal(await button.locator('.dot').evaluate(e => getComputedStyle(e).borderTopStyle), 'dashed');
  await button.focus();
  await page.keyboard.press('Enter');
  assert(await note.isVisible());
  await checkLayout(page);
  // axe cannot judge the contrast of a pop-up that lies over other text, so it is computed here.
  const [ink, paper] = await note.evaluate(e => [getComputedStyle(e).color, getComputedStyle(e.closest('[popover]')).backgroundColor]);
  assert(contrast(ink, paper) >= 4.5, `pop-up text ${ink} on ${paper}`);
  await checkAxe(page, `coming soon ${width}`);
  await page.keyboard.press('Escape');
  assert.equal(await note.isVisible(), false);
  await button.click();
  assert(await note.isVisible());
  const box = await note.boundingBox();
  assert(box.x >= 0 && box.x + box.width <= width + 1, `pop-up inside the window: ${box.x}`);
  await page.mouse.click(2, 2);
  assert.equal(await note.isVisible(), false, 'a press outside closes it');
}));

for (const width of widths) test(`${width}px search shows the matches, and x clears it`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  const x = page.getByRole('button', { name: 'Clear the search query' });
  const hits = (term, ids, group) => outOf(ids).filter(id => `${lessonNames.get(id)} ${group}`.toLowerCase().includes(term));
  const found = term => {
    const inPaths = paths.filter(p => hits(term, p.ids, p.name).length);
    const loose = topics.flatMap(t => hits(term, t.lessons.filter(id => !onAPath.has(id)), t.name));
    return { inPaths, loose, unique: new Set([...inPaths.flatMap(p => hits(term, p.ids, p.name)), ...loose]).size, entries: inPaths.reduce((n, p) => n + hits(term, p.ids, p.name).length, 0) };
  };
  // A word that matches lessons out now, in more than one topic.
  const term = ['grover', 'entang'].find(t => new Set(found(t).inPaths.map(p => p.topic)).size > 1);
  assert(term, 'a search word with matches in two topics');
  const want = found(term);
  assert.equal(await x.isVisible(), false, 'no text, no x');
  await search(page).fill(term);
  assert.deepEqual((await rowNames(page)).sort(), want.inPaths.map(p => p.name).sort());
  for (const p of want.inPaths) assert.equal(await trackOf(page, p).locator('.trail li:visible a').count(), hits(term, p.ids, p.name).length, p.name);
  assert.equal(await page.locator('.more .trail li:visible').count(), want.loose.length);
  assert.equal(await page.locator('.trail button:visible').count(), 0, 'no lesson that is not out');
  assert.equal(await page.locator('#found').innerText(), `${want.unique} of ${builtIds.size} lessons (${want.entries} path entries)`);
  assert.equal(await page.locator('#found').getAttribute('aria-live'), 'polite');
  await checkLayout(page);
  await checkAxe(page, `path search ${width}`);
  // On midnight the box's ring is white; the x sits on the box, so its ring is the usual one.
  await search(page).focus();
  assert.deepEqual(await search(page).evaluate(el => [getComputedStyle(el).outlineStyle, getComputedStyle(el).outlineColor]), ['solid', 'rgb(255, 255, 255)']);
  await page.keyboard.press('Tab');
  const ring = await x.evaluate(el => [el === document.activeElement, getComputedStyle(el).outlineColor, getComputedStyle(el.parentElement.querySelector('input')).backgroundColor]);
  assert(ring[0] && contrast(ring[1], ring[2]) >= 3, `x ring ${ring}`);
  // A keyboard press on x empties the box and returns to it; the paths are as they were before the search.
  await x.press('Enter');
  assert.equal(await search(page).inputValue(), '');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'q');
  assert.equal(await x.isVisible(), false);
  assert.deepEqual(await rowNames(page), paths.filter(p => p.topic === firstTopic).map(p => p.name));
  // A pointer press does not call the keyboard up.
  await search(page).fill(term);
  await x.click();
  assert.equal(await search(page).inputValue(), '');
  assert.notEqual(await page.evaluate(() => document.activeElement.id), 'q');
  // Nothing is found for nonsense.
  await search(page).fill('definitely-not-a-quantum-stop-63');
  assert(await page.getByText('No lesson matches.').isVisible());
  assert.equal(await page.locator('.track:visible, .more:visible, .trail li:visible').count(), 0);
  assert.match(await page.locator('#found').innerText(), /^0 of /);
  await checkAxe(page, `path search empty ${width}`);
}));

for (const width of [390, 1280]) test(`${width}px old addresses land: a lesson, a path, the lessons on no path`, { timeout: 180_000 }, () => visit(width, '/map/#qubit', async page => {
  const inView = async locator => { const b = await locator.boundingBox(); return b && b.y >= 0 && b.y < 900; };
  const onFocus = id => page.waitForFunction(id => document.activeElement.id === id, id);
  await onFocus('qubit');
  assert(await inView(page.locator('#qubit')), 'the lesson is in view');
  const road = paths.find(p => p.name === 'Road to Shor');
  const landed = async () => {
    assert(await radio(page, 'topic', road.topic).isChecked());
    assert(await radio(page, `path-${road.topic}`, road.index).isChecked());
    await page.waitForFunction(i => { const r = document.querySelector(`.track[data-line="${i}"] h3`).getBoundingClientRect(); return r.top >= -1 && r.top < innerHeight; }, road.index);
    assert.equal(await trackOf(page, road).locator('.trail li:visible').count(), road.ids.length);
  };
  await page.goto(`${origin}/map/?line=Road+to+Shor`);
  await landed();
  // A lesson address on the open page moves to its topic and first path.
  await page.evaluate(() => { location.hash = 'double-slit'; });
  await onFocus('double-slit');
  assert(await radio(page, 'topic', firstTopic).isChecked());
  assert(await inView(page.locator('#double-slit')));
  // The lessons on no path, alone, with a way back.
  await page.goto(`${origin}/map/#no-path`);
  const loose = [...topicOfLesson.keys()].filter(id => !onAPath.has(id) && builtIds.has(id));
  if (loose.length) {
    assert.deepEqual(await page.locator('.trail a:visible').evaluateAll(as => as.map(a => a.getAttribute('href'))), loose.map(id => `/learn/${id}/`));
    assert.equal(await page.locator('.track:visible').count(), 0);
    await checkLayout(page);
    await page.getByRole('link', { name: 'All topics' }).click();
  }
  // With none of them out, the address shows the normal page.
  await page.locator('.track:visible').first().waitFor();
  assert(await page.locator('.topic-tab').first().isVisible());
  // A path that is not there changes nothing, and the skip link's # leaves the path link working.
  await page.goto(`${origin}/map/?line=No+such+path`);
  assert(await radio(page, 'topic', firstTopic).isChecked());
  await page.goto(`${origin}/map/?line=Road+to+Shor#main`); // the browser scrolls to #main last, so only the pick is checked
  assert(await radio(page, `path-${road.topic}`, road.index).isChecked());
  assert(await trackOf(page, road).locator('h3').isVisible());
  // A lesson address on a fresh load.
  await page.goto(`${origin}/map/?fresh#grover`);
  await onFocus('grover');
  assert(await inView(page.locator('#grover')));
}));

test('without JavaScript every topic opens, the lesson addresses land and the pop-up works', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/map/`, { waitUntil: 'load' });
    assert.equal(await search(page).isVisible(), false);
    for (const topic of topics) {
      await pickTopic(page, topic.id);
      const own = paths.filter(p => p.topic === topic.id);
      assert.deepEqual(await rowNames(page), own.map(p => p.name), topic.name);
      for (const p of own) assert.equal(await trackOf(page, p).locator('.trail li').filter({ visible: true }).count(), p.ids.length, p.name);
    }
    await pickTopic(page, firstTopic);
    assert.equal(await page.locator('.start a.btn').getAttribute('href'), `/learn/${firstSteps[0]}/`);
    const coming = paths.find(x => x.ids.some(id => !builtIds.has(id))) ?? paths.find(x => x.name === 'Famous experiments');
    await pickTopic(page, coming.topic);
    const id = await comingLesson(page, coming.ids);
    await trackOf(page, coming).locator(`.trail li[data-stop="${id}"] button`).click();
    assert(await page.getByText('Coming soon. Stay tuned.').isVisible());
    await page.goto(`${origin}/map/#qubit`);
    assert(await page.locator('#qubit').isVisible());
    assert.deepEqual(await rowNames(page), paths.filter(p => p.topic === topicOfLesson.get('qubit') || p.topic === paths.find(x => x.ids.includes('qubit')).topic).map(p => p.name));
    await page.getByRole('link', { name: 'All topics' }).click();
    assert(await page.locator('.topic-tab').first().isVisible());
    await page.goto(`${origin}/map/#no-path`);
    if (loose.some(id => builtIds.has(id))) assert.equal(await page.locator('.track:visible').count(), 0);
    else assert(await page.locator('.topic-tab').first().isVisible() && await page.locator('.track:visible').count() > 0, 'no lesson off the paths is out: the normal page');
    await checkLayout(page);
  } finally { await page.close(); }
});

// A search box offers a name only when its lesson is out, and each offered name finds something.
const tipPages = [
  ['/map/', 'Search lessons', [['Grover', 'grover'], ['entanglement', 'entanglement'], ['crypto', 'crypto-basics']], page => page.locator('.trail li:visible').count()],
  ['/words/', 'Search the glossary', [['density', 'density-matrix'], ['Bell', 'bell-test'], ['entropy', 'von-neumann-entropy']], page => page.locator('.letters li:visible').count()],
  ['/search/', 'Search the site', [['qubit', 'qubit'], ['Grover', 'grover'], ['BB84', 'bb84']], async page => { await found(page); return page.locator('#results li').count(); }],
];
for (const [route, label, pairs, matches] of tipPages) test(`${route} offers to try only what is out`, { timeout: 180_000 }, () => visit(390, route, async page => {
  const want = pairs.filter(([, id]) => builtIds.has(id)).map(([word]) => word);
  const box = page.getByRole('searchbox', { name: label });
  const offered = route === '/search/' ? await page.locator('.tries button').allInnerTexts() : (await box.getAttribute('placeholder')).replace(/^Try: /, '').split(', ');
  assert.deepEqual(offered, want);
  for (const word of want) {
    await box.fill(word);
    assert(await matches(page) > 0, `"${word}" finds something on ${route}`);
  }
}));

// What is in the window without scrolling while a lesson is searched for.
const onScreen = page => page.evaluate(() => {
  const box = s => [...document.querySelectorAll(s)].find(e => e.getClientRects().length)?.getBoundingClientRect();
  return { count: box('#found')?.bottom, result: box('.trail li:not(.off) .stop')?.top, box: box('#q').top, scrollY, focus: document.activeElement.id };
});

for (const [width, height] of [[390, 844], [1280, 800]]) test(`${width}x${height} a search shows its results without scrolling`, { timeout: 180_000 }, () => visit(width, '/map/', async page => {
  await page.setViewportSize({ width, height });
  const extras = page.locator('.start, .about');
  const shown = () => extras.evaluateAll(es => es.map(e => e.getClientRects().length > 0));
  await search(page).focus();
  const before = await onScreen(page);
  await search(page).pressSequentially('gate');
  const at = await onScreen(page);
  assert(at.count <= height, `the count ends at ${at.count} of ${height}`);
  assert(at.result < height, `the first result starts at ${at.result} of ${height}`);
  assert.deepEqual([at.scrollY, at.box, at.focus], [0, before.box, 'q'], 'no scroll, and the box stays put with focus');
  assert.deepEqual(await shown(), [false, false]);
  // Each way of clearing brings them back.
  await page.locator('.search .x').click();
  assert.deepEqual(await shown(), [true, true], 'after x');
  await search(page).fill('gate');
  await search(page).fill('');
  assert.deepEqual(await shown(), [true, true], 'after emptying the box');
}));

// Search, Glossary and the lesson checks in the new look.
const siteIndex = () => JSON.parse(readFileSync(resolve('dist/search-index.json'), 'utf8'));
const pathUrl = name => `/map/?${new URLSearchParams({ line: name })}`;
const colorOf = (page, name) => page.evaluate(name => { const probe = document.body.appendChild(document.createElement('i')); probe.style.color = `var(${name})`; const color = getComputedStyle(probe).color; probe.remove(); return color; }, name);
const hits = page => page.locator('#results li').evaluateAll(lis => lis.map(li => ({
  title: li.querySelector('a').textContent, url: li.querySelector('a').getAttribute('href'),
  note: [...li.querySelectorAll('.note span')].map(s => s.textContent),
  ring: getComputedStyle(li.querySelector('.ring')).visibility === 'visible' ? getComputedStyle(li.querySelector('.ring')).borderTopColor : null,
})));
const typeSearch = async (page, text) => {
  await page.getByRole('searchbox', { name: 'Search the site' }).fill(text);
  await found(page);
};

test('search: every path of the curriculum is in the index, under its own name', () => {
  const listed = siteIndex().paths.map(p => [p.title, p.url]);
  assert.deepEqual(listed, paths.map(p => [p.name, pathUrl(p.name)]));
});

test('search: a path is found by its name and opens it; a lesson of the same name stays first', { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  if (isOut('shor')) {
    await typeSearch(page, 'Shor');
    assert.equal((await hits(page))[0].url, '/learn/shor/');
  }
  await typeSearch(page, 'Query complexity');
  const twins = (await hits(page)).filter(h => h.title === 'Query complexity');
  const both = isOut('query-model') ? [['Lesson', false], ['Path', true]] : [['Path', true]];
  assert.deepEqual(twins.map(h => [h.note[0], h.url === pathUrl('Query complexity')]), both);
  assert.equal((await hits(page))[0].note[0], both[0][0]);
  await typeSearch(page, 'Road to Shor');
  const [first] = await hits(page);
  assert.deepEqual([first.title, first.url, first.note[0]], ['Road to Shor', pathUrl('Road to Shor'), 'Path']);
  await page.locator('#results a').first().press('Enter');
  await page.waitForURL(url => new URL(url).pathname === '/map/');
  const road = page.locator('.track', { has: page.locator('h3', { hasText: 'Road to Shor' }) });
  await road.locator('input:checked').waitFor({ state: 'attached' });
  assert(await road.locator('h3').isVisible());
}));

for (const colorScheme of ['light', 'dark']) test(`search: lessons and paths wear their topic's dot, next to its name ${colorScheme}`, { timeout: 180_000 }, () => visit(390, '/search/', async page => {
  for (const [query, url, color, topic] of [
    ['Shor', '/learn/shor/', '--r-algorithms', 'algorithms'],
    ['Road to Shor', pathUrl('Road to Shor'), '--r-algorithms', 'algorithms'],
    ['First steps', pathUrl('First steps'), '--trail', firstTopic],
  ]) {
    if (notOut(url)) continue;
    await typeSearch(page, query);
    const hit = (await hits(page)).find(h => h.url === url);
    assert.equal(hit.ring, await colorOf(page, color), `${query}: dot`);
    assert.equal(hit.note[1], topics.find(t => t.id === topic).name, `${query}: topic name`);
  }
  await typeSearch(page, 'born rule');
  const word = (await hits(page)).find(h => h.url === '/words/born-rule/');
  assert.deepEqual([word.ring, word.note], [null, ['Glossary']], 'a word has no topic');
}, { colorScheme }));

for (const width of [390, 1280]) test(`${width}px search: the Try buttons fill the box, and x clears it`, { timeout: 180_000 }, () => visit(width, '/search/', async page => {
  const box = page.getByRole('searchbox', { name: 'Search the site' }), x = page.getByRole('button', { name: 'Clear the search query' });
  assert.equal(await page.locator('.page-head #sq').count(), 1, 'the box is in the midnight top');
  assert.equal(await page.getByRole('button', { name: /^Search$/ }).count(), 0, 'no Search button');
  assert(!(await x.isVisible()), 'no x while the box is empty');
  const tries = page.locator('.tries button');
  assert.deepEqual(await tries.allInnerTexts(), ['qubit', 'Grover', 'BB84'].filter(t => isOut(t.toLowerCase())));
  await tries.last().press('Enter');
  await found(page);
  assert.equal(await box.inputValue(), 'BB84');
  assert.equal((await hits(page))[0].url, '/learn/bb84/');
  await x.press('Enter');
  assert.equal(await box.inputValue(), '');
  assert(await box.evaluate(el => el === document.activeElement), 'a keyboard press returns focus to the box');
  assert.match(await status(page).textContent(), /^Type a word/);
  assert.equal(await page.locator('#results li').count(), 0);
  await box.fill('qft');
  await x.click();
  assert.equal(await box.inputValue(), '');
  assert(!(await box.evaluate(el => el === document.activeElement)), 'a pointer press leaves a phone keyboard closed');
}));

test('search: the first 10 results show, the count says how many there are, and a button shows them all', { timeout: 180_000 }, () => visit(1280, '/search/', async page => {
  await typeSearch(page, 'qubit');
  const total = Number((await status(page).textContent()).match(/^(\d+) results$/)[1]);
  assert(total > 10);
  assert.equal(await page.locator('#results li').count(), 10);
  const all = page.getByRole('button', { name: `Show all ${total} results` });
  await all.press('Enter');
  assert.equal(await page.locator('#results li').count(), total);
  assert(!(await page.locator('#show-all').isVisible()));
  assert(await page.locator('#results li a').nth(10).evaluate(el => el === document.activeElement), 'focus goes to the first new result');
  await typeSearch(page, 'bb84');
  assert((await page.locator('#results li').count()) <= 10, 'a new search starts short again');
}));

// Given a search is on, then its count and first result are on the first screen, without a scroll.
for (const [width, height] of [[390, 844], [1280, 800]]) for (const [route, name, text, count, result] of [
  ['/search/', 'Search the site', 'noise', '#status', '#results li'],
  ['/words/', 'Search the glossary', 'gate', '#found', '.meanings dl > div, .letters li'],
  ['/words/', 'Search the glossary', 'density', '#found', '.meanings dl > div, .letters li'],
]) test(`${width}x${height} ${route} "${text}" shows its results without scrolling`, { timeout: 180_000, skip: text === 'density' && notOut('/learn/density-matrix/') }, () => visit(width, route, async page => {
  await page.setViewportSize({ width, height });
  await page.getByRole('searchbox', { name }).focus();
  await page.keyboard.type(text);
  await page.waitForFunction(count => /\d/.test(document.querySelector(count).textContent), count);
  const at = await page.evaluate(([count, result]) => {
    const first = [...document.querySelectorAll(result)].find(e => e.getClientRects().length)?.getBoundingClientRect();
    return { count: document.querySelector(count).getBoundingClientRect().bottom, top: first?.top, bottom: first?.bottom, scrollY };
  }, [count, result]);
  assert.equal(at.scrollY, 0);
  assert(at.count <= height, `the count ends at ${at.count} of ${height}`);
  assert(at.top < height - 24, `the first result starts at ${at.top} of ${height}`);
  await checkLayout(page);
}));

const meanings = wordPages.map(slug => {
  const text = readFileSync(resolve(`src/content/words/${slug}.md`), 'utf8');
  const field = key => JSON.parse(text.match(new RegExp(`^${key}: (".*")$`, 'm'))[1]);
  return { slug, title: field('title'), definition: field('definition') };
}).sort((a, b) => a.title.localeCompare(b.title, 'en'));
const shownMeanings = page => page.locator('.meanings dl > div:visible').evaluateAll(es => es.map(e => [e.querySelector('a').textContent, e.querySelector('a').getAttribute('href'), e.querySelector('dd').textContent]));

for (const width of [390, 1280]) test(`${width}px glossary: the short meanings on top are the word pages' own, and a search filters both lists`, { timeout: 180_000 }, () => visit(width, '/words/', async page => {
  assert.equal(await page.locator('.page-head #gq').count(), 1, 'the box is in the midnight top');
  assert.equal(await page.locator('#meanings h2').innerText(), `${meanings.length} short meanings`);
  assert.deepEqual(await shownMeanings(page), meanings.map(m => [m.title, `/words/${m.slug}/`, m.definition]));
  const order = await page.evaluate(() => ['.jump', '.meanings', '.letters'].map(s => document.querySelector(s).getBoundingClientRect().top));
  assert(order[0] < order[1] && order[1] < order[2], `order ${order}`);
  const search = page.getByRole('searchbox', { name: 'Search the glossary' });
  await search.fill('born');
  assert.deepEqual((await shownMeanings(page)).map(m => m[0]), ['Born rule']);
  assert.deepEqual(await page.locator('.letters li:visible a').allInnerTexts(), ['Born rule']);
  await search.fill('density'); // no word page has it: the meanings go, the list stays
  assert(!(await page.locator('.meanings').isVisible()));
  assert.equal((await page.locator('.letters li:visible').count()) > 0, isOut('density-matrix'));
  await search.fill('zzzz');
  assert(!(await page.locator('.meanings').isVisible()));
  assert.equal(await page.locator('.letters li:visible').count(), 0);
  await checkLayout(page);
  await page.getByRole('button', { name: 'Clear the search query' }).press('Enter');
  assert.equal((await shownMeanings(page)).length, meanings.length);
  await checkAxeFromTop(page, `${width}px glossary after clear`);
}));

test('glossary: a letter link lands on its letter', { timeout: 180_000 }, () => visit(1280, '/words/#letter-H', async page => {
  const top = await page.locator('#letter-H').evaluate(e => e.getBoundingClientRect().top);
  assert(top > -2 && top < 200, `letter H at ${top}`);
}));

// Given no JavaScript, then every page still shows everything, and no control that does nothing.
for (const width of [320, 1280]) for (const route of ['/words/']) test(`${width}px ${route} without JavaScript shows everything`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + route);
    assert.equal(await page.locator('main input:visible, main select:visible, main button:visible').count(), 0);
    assert.equal(await page.locator('main section:not(:visible), main li:not(:visible)').count(), 0);
    assert.equal((await shownMeanings(page)).length, meanings.length);
    await checkLayout(page);
  } finally { await page.close(); }
});

// The hint in a box is the only text that says what it is for, so it reads like any text, in both themes.
for (const colorScheme of ['light', 'dark']) for (const route of ['/search/', '/words/', '/map/']) test(`the search box hint is readable on ${route} ${colorScheme}`, { timeout: 180_000 }, () => visit(1280, route, async page => {
  await page.emulateMedia({ colorScheme });
  const hint = await page.locator('.search-box input').evaluate(el => ({ color: getComputedStyle(el, '::placeholder').color, opacity: getComputedStyle(el, '::placeholder').opacity, box: getComputedStyle(el).backgroundColor }));
  assert.equal(hint.opacity, '1');
  assert(contrast(hint.color, hint.box) >= 4.5, `${hint.color} on ${hint.box} is ${contrast(hint.color, hint.box).toFixed(2)} to 1`);
}));

// The last pages of the redesign: Timeline, Mindmap, Tools, FAQ, Blog, 404.
const kindGroups = [['algorithm'], ['theory'], ['hardware'], ['crypto'], ['claim', 'reply']]
  .map(kinds => ({ kinds, word: kinds.length > 1 ? 'Claims and replies' : kindLabel[kinds[0]], list: events.filter(e => kinds.includes(e.kind)) }));
const shownEvents = async page => (await page.locator('.ev:visible h3').allInnerTexts()).map(t => t.replace(/\s*, coming soon$/, ''));
const kindColor = { algorithm: '--quantum', theory: '--r-foundations', hardware: '--trail', crypto: '--r-math', claim: '--hot', reply: '--hot' };
const eraNames = list => [...new Set(list.map(e => `${Math.floor(e.year / 10) * 10}s`))];

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} timeline: every event in view under its era, and a filter by kind`, { timeout: 180_000 }, () => visit(width, '/timeline/', async page => {
  const chips = page.getByRole('group', { name: 'Kind of event' }).getByRole('button'), found = page.locator('#found');
  const eras = page.locator('main h2:visible');
  assert.deepEqual(await shownEvents(page), events.map(e => e.title), 'All events, oldest first, with nothing to press');
  assert.deepEqual(await eras.allInnerTexts(), eraNames(events));
  assert.deepEqual(await page.locator('.ev:visible .kind').allInnerTexts(), events.map(e => kindLabel[e.kind]), 'The kind is in words on each event');
  assert.deepEqual(await page.locator('.ev:visible time').allInnerTexts(), events.map(e => String(e.year)));
  assert.deepEqual(await chips.allInnerTexts(), ['All', ...kindGroups.map(g => `${g.word} (${g.list.length})`)]);
  assert.equal(await found.innerText(), `${events.length} events`);
  // A classical reply is a hollow dot: the page shows through it.
  const dots = await page.locator('.ev').evaluateAll(els => els.map(el => getComputedStyle(el.querySelector('.dot')).backgroundColor));
  const ground = await colorOf(page, '--paper'), colors = {};
  for (const [kind, name] of Object.entries(kindColor)) colors[kind] = await colorOf(page, name);
  assert.deepEqual(dots, events.map(e => e.kind === 'reply' ? ground : colors[e.kind]));
  // Each kind has its own color, the same on its dot, beside its word and on its chip, and it stands out from the page.
  assert.equal(new Set(Object.values(colors)).size, 5);
  for (const c of Object.values(colors)) assert(contrast(c, ground) >= 3, `${c} on ${ground}`);
  const keys = sel => page.locator(sel).evaluateAll(all => all.map(e => getComputedStyle(e).backgroundColor));
  assert.deepEqual(await keys('.ev .kind .key'), events.map(e => colors[e.kind]));
  assert.deepEqual(await keys('.chip-row .key'), kindGroups.map(g => colors[g.kinds[0]]));
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} timeline`);
  for (const [i, group] of kindGroups.entries()) {
    await page.evaluate(() => scrollTo(0, 0));
    await chips.nth(i + 1).press('Enter');
    assert.deepEqual(await shownEvents(page), group.list.map(e => e.title), group.word);
    assert.deepEqual(await eras.allInnerTexts(), eraNames(group.list), 'An era with nothing to show goes away');
    assert.equal(await found.innerText(), `${group.list.length} of ${events.length} events`);
    assert.deepEqual(await chips.evaluateAll(bs => bs.map(b => b.getAttribute('aria-pressed'))), ['All', ...kindGroups].map((_, j) => String(j === i + 1)));
    // The line stops at the last dot shown in each era.
    const tails = await page.locator('main section:visible').evaluateAll(all => all.map(s => {
      const rows = [...s.querySelectorAll('.ev')].filter(el => el.checkVisibility()), last = rows.at(-1);
      return parseFloat(getComputedStyle(last, '::before').height) < last.getBoundingClientRect().height / 2;
    }));
    assert(tails.every(Boolean), `${group.word}: ${tails}`);
    if (width < 640) assert((await page.locator('.ev:visible h3').first().boundingBox()).y < 900, `${group.word}: the first event is on the first screen`);
  }
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} timeline filtered`);
  await chips.first().press('Enter');
  assert.equal((await shownEvents(page)).length, events.length);
  assert.equal(await found.innerText(), `${events.length} events`);
}, { colorScheme }));

// Given an event, then its title opens its first lesson that is out; with none out it is dim and a press says "stay tuned".
const comingEvents = events.filter(e => !e.lessons.some(id => builtIds.has(id)));
for (const width of [320, 1280]) test(`${width}px timeline: a title opens its lesson, and only then is a link`, { timeout: 180_000 }, () => visit(width, '/timeline/', async page => {
  assert.deepEqual(await page.locator('.ev h3').evaluateAll(hs => hs.map(h => h.querySelector('a')?.getAttribute('href') ?? h.querySelector('button').getAttribute('popovertarget'))), events.map(e => { const id = e.lessons.find(x => builtIds.has(x)); return id ? `/learn/${id}/` : 'coming'; }));
  for (const box of await page.locator('.ev h3 > *').evaluateAll(all => all.map(e => e.getBoundingClientRect().height))) assert(box >= 24, `${box}px high`);
}));
for (const width of [320, 390, 1280]) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} timeline: a title with no lesson out is dim and opens the pop-up`, { timeout: 180_000, skip: !comingEvents.length }, () => visit(width, '/timeline/', async page => {
  const button = page.locator('.ev h3 button').first(), note = page.getByText('Coming soon. Stay tuned.');
  assert.equal(await button.textContent(), `${comingEvents[0].title}, coming soon`);
  assert.equal(await button.evaluate(e => getComputedStyle(e).color), await colorOf(page, '--ink-2'));
  assert.equal(await note.isVisible(), false);
  await button.focus();
  await page.keyboard.press('Enter');
  assert(await note.isVisible());
  await checkLayout(page);
  const box = await note.boundingBox();
  assert(box.x >= 0 && box.x + box.width <= width + 1, `pop-up inside the window: ${box.x}`);
  await page.keyboard.press('Escape');
  assert.equal(await note.isVisible(), false);
  await button.click();
  assert(await note.isVisible());
  await page.mouse.click(2, 2);
  assert.equal(await note.isVisible(), false, 'a press outside closes it');
}, { colorScheme }));

for (const width of [320, 1280]) test(`${width}px timeline without JavaScript shows everything and no filter`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/timeline/');
    assert.equal((await shownEvents(page)).length, events.length);
    assert.equal(await page.locator('main button:visible:not([popovertarget])').count(), 0);
    await checkLayout(page);
  } finally { await page.close(); }
});

// The topics and their lessons, from the tree the page itself carries (mindmap.test.ts checks that tree against the curriculum).
const mindTree = async page => JSON.parse(await page.locator('#mindmap-data').textContent()).children.map(t => ({
  name: t.content.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&'), color: t.payload.color,
  links: t.children.map(c => c.content.match(/href="([^"]*)"/)?.[1]).filter(Boolean),
}));
const shownLessons = page => page.locator('.mind .topic:visible li a').evaluateAll(as => as.map(a => a.getAttribute('href')));

async function walkTopics(page, width) {
  const tree = await mindTree(page), topics = page.locator('.mind .topics a');
  assert.equal(await topics.count(), tree.length);
  // The counts are of what is out: a lesson that is out is a link.
  const count = t => (t.links.length ? `${t.links.length} ${t.links.length === 1 ? 'lesson' : 'lessons'}` : 'Coming soon');
  for (const [i, t] of tree.entries()) assert.equal(tidy(await topics.nth(i).innerText()), `${t.name} ${count(t)}`);
  assert.equal(await page.locator('.mind .topic:visible').count(), 0, 'No lesson list before a topic is pressed');
  await topics.first().press('Enter');
  const open = page.locator('.mind .topic:visible');
  for (const [i, t] of tree.entries()) {
    assert.equal(await open.count(), 1);
    assert.equal(await open.locator('h2').innerText().then(tidy), `${t.name} ${count(t)}`);
    assert.deepEqual(await shownLessons(page), t.links, t.name);
    assert.equal(await page.locator('.mind .topics:visible').count(), 0);
    const next = tree[(i + 1) % tree.length];
    if (i < 2) {
      const first = await open.locator('li a').first().boundingBox();
      assert(first.y > 0 && first.y < 900, `${t.name}: the first lesson is on the first screen, at ${first.y}`);
      await checkLayout(page);
      await checkAxe(page, `${width}px mindmap ${t.name}`, '.mind');
    }
    await open.getByRole('link', { name: `Next: ${next.name}` }).press('Enter');
  }
  assert.equal(await open.locator('h2 .name').innerText(), tree[0].name, 'After the last topic comes the first');
  // Tab goes on from the topic that opened: All topics is the next stop.
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'All topics');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.mind .topic:visible').count(), 0);
  assert.equal(await topics.filter({ visible: true }).count(), tree.length);
}

for (const width of [320, 390]) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} mindmap on a phone: topics, their lessons, and the zoom map on demand`, { timeout: 180_000 }, () => visit(width, '/mindmap/', async page => {
  const map = page.locator('#mindmap'), button = page.getByRole('button', { name: 'Open the zoom map' });
  assert.equal(await map.isVisible(), false);
  assert.equal(await map.locator('g').count(), 0, 'Not built until asked for');
  assert((await page.locator('.mind .topics a').first().boundingBox()).y < 900, 'The topics start on the first screen');
  await walkTopics(page, width);
  await button.press('Enter');
  await map.locator('g.markmap-node').first().waitFor();
  assert.equal(await map.locator('g.markmap-node[data-depth="2"]').count(), (await mindTree(page)).length);
  const box = await map.boundingBox();
  assert(box.y >= -1 && box.y < 600, `The press shows the map: ${box.y}`);
  const close = page.getByRole('button', { name: 'Close the zoom map' });
  assert.equal(await close.getAttribute('aria-expanded'), 'true');
  await checkLayout(page);
  await close.press('Enter');
  assert.equal(await map.isVisible(), false);
  await button.press('Enter');
  assert.equal(await map.isVisible(), true);
  assert.equal(await map.locator('g.markmap-node[data-depth="2"]').count(), (await mindTree(page)).length, 'Built once');
}, { colorScheme }));

test('mindmap: 320px with 200% text, a topic open, does not overflow', { timeout: 180_000 }, () => visit(320, '/mindmap/', async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await checkLayout(page);
  for (const link of await page.locator('.mind .topics a').all()) {
    await link.press('Enter');
    await checkLayout(page);
    await page.locator('.mind .topic:visible').getByRole('link', { name: 'All topics' }).press('Enter');
  }
}));

// As designed, names on both sides of the line. A word cut in two reads as two words, so the narrowest phones get one side (seen only in a picture at 320px).
for (const [width, sides] of [[320, 1], [360, 2], [375, 2], [390, 2]]) test(`${width}px mindmap: names on ${sides === 2 ? 'both sides' : 'one side'} of the line, no word split`, { timeout: 180_000 }, () => visit(width, '/mindmap/', async page => {
  await page.evaluate(() => document.fonts.ready);
  const { split, columns } = await page.evaluate(() => {
    for (const el of document.querySelectorAll('.mind .topic')) el.style.display = 'block';
    const columns = [...document.querySelectorAll('.mind .tree')].map(tree => new Set([...tree.querySelectorAll('li > *')].map(el => Math.round(el.getBoundingClientRect().left))).size);
    const out = [], range = document.createRange();
    for (const el of document.querySelectorAll('.mind .tree li > *, .mind .pill')) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) for (const word of node.data.matchAll(/[^\s-]+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        if (range.getClientRects().length > 1) out.push(word[0]);
      }
    }
    return { split: out, columns };
  });
  // The topic list and each topic's lessons.
  assert.deepEqual(columns, Array((await mindTree(page)).length + 1).fill(sides));
  assert.deepEqual(split, []);
}));

for (const width of [320, 390, 1280]) test(`${width}px mindmap without JavaScript`, { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
  try {
    await page.goto(origin + '/mindmap/');
    assert.equal(await page.locator('main button:visible').count(), 0);
    if (width < 640) {
      assert.doesNotMatch(await page.locator('main').innerText(), /JavaScript/);
      const topic = page.locator('.mind .topics a').nth(1);
      await topic.click();
      assert((await shownLessons(page)).length > 0);
      await page.locator('.mind .topic:visible').getByRole('link', { name: 'All topics' }).click();
      assert.equal(await page.locator('.mind .topic:visible').count(), 0);
    } else assert.match(await page.locator('main').innerText(), /The mind map needs JavaScript/);
    await checkLayout(page);
  } finally { await page.close(); }
});

for (const width of [768, 1280]) test(`${width}px mindmap shows the zoom map and no phone list`, { timeout: 180_000 }, () => visit(width, '/mindmap/', async page => {
  await page.locator('#mindmap g.markmap-node').first().waitFor();
  assert.equal(await page.locator('.mind:visible').count(), 0);
  assert.equal(await page.getByRole('button', { name: 'Open the zoom map' }).count(), 0);
  // A window made narrow gets the phone view; made wide again, the map is still there.
  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.locator('.mind:visible').count(), 1);
  await page.setViewportSize({ width, height: 900 });
  assert(await page.locator('#mindmap').isVisible());
}));

test('mindmap: a phone turned wide builds the zoom map', { timeout: 180_000 }, () => visit(390, '/mindmap/', async page => {
  assert.equal(await page.locator('#mindmap g').count(), 0);
  await page.setViewportSize({ width: 844, height: 390 });
  await page.locator('#mindmap g.markmap-node').first().waitFor();
}));

// The zoom map: an open lesson's name is a bold link with no line under it at rest, so the map's own lines stay clear. A lesson
// that is not out is a disabled link, dim on purpose: about 3 to 1. One name is turned into a coming one on the page,
// so the look is checked also when every lesson is out.
// Given any page, then each link to another site opens in a new tab and says so, and a link within the site does not.
test('built pages: links to other sites open in a new tab', () => {
  const wrong = [], pages = readdirSync(resolve('dist'), { recursive: true }).filter(f => f.endsWith('.html'));
  let away = 0;
  for (const f of pages) for (const [link, attrs] of readFileSync(resolve('dist', f), 'utf8').matchAll(/<a\b([^>]*)>[\s\S]*?<\/a>/g)) {
    const out = /\shref="https?:\/\/(?!quantumcomputingcentral\.com)/.test(attrs);
    away += out;
    if (out !== (attrs.includes('target="_blank"') && attrs.includes('rel="noopener"') && link.includes('(opens in a new tab)')) || (!out && attrs.includes('_blank'))) wrong.push(`${f}: ${link.slice(0, 120)}`);
  }
  assert(away > 100, `Links found: ${away}`);
  assert.deepEqual(wrong, []);
});
for (const colorScheme of ['light', 'dark']) test(`${colorScheme} "How it works": teal words and border, no background`, { timeout: 180_000 }, () => visit(390, '/learn/qubit/', async page => {
  const button = page.locator('.help-open').first(), teal = await colorOf(page, '--quantum');
  const look = () => button.evaluate(e => { const s = getComputedStyle(e); return { color: s.color, back: s.backgroundColor, border: s.boxShadow }; });
  const rest = await look();
  assert.deepEqual([rest.color, rest.back], [teal, 'rgba(0, 0, 0, 0)']);
  assert(rest.border.includes(teal), rest.border);
  assert(contrast(teal, await colorOf(page, '--plate')) >= 4.5);
  await button.hover();
  await page.waitForFunction(([e, teal]) => getComputedStyle(e).backgroundColor === teal, [await button.elementHandle(), teal]);
  await delay(300);
  assert(contrast((await look()).color, teal) >= 4.5, 'Readable under the pointer');
}, { colorScheme }));
for (const colorScheme of ['light', 'dark']) for (const width of [390, 1280]) test(`${width}px ${colorScheme} home: the line of the five steps is teal and its dots are copper`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const [line, dot, teal, copper] = await page.locator('.steps li').first().evaluate(li => {
    const s = getComputedStyle(li), swatch = document.body.appendChild(document.createElement('i')), rgb = name => { swatch.style.color = s.getPropertyValue(name); return getComputedStyle(swatch).color; };
    return [getComputedStyle(li, '::after').backgroundColor, getComputedStyle(li, '::before').borderTopColor, rgb('--ball-state'), rgb('--brand-accent')];
  });
  assert.deepEqual([line, dot], [teal, copper]);
  assert.notEqual(teal, copper);
}, { colorScheme }));
for (const width of [320, 390, 768, 1280]) test(`${width}px home: "one measurement at a time." is a smaller line of its own under the title`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const [name, line, size, small] = await page.locator('.hero h1').evaluate(h => {
    const r = document.createRange(); r.selectNode(h.firstChild);
    const b = h.querySelector('b');
    return [r.getBoundingClientRect().bottom, b.getBoundingClientRect().top, ...[h, b].map(e => parseFloat(getComputedStyle(e).fontSize))];
  });
  assert(line >= name - 1, `${line} under ${name}`);
  assert(small < size * .7, `${small} of ${size}`);
  assert.equal(tidy(await page.locator('.hero h1').innerText()), 'Learn quantum computing one measurement at a time.');
}));
for (const width of [320, 390, 640, 768, 1000, 1024, 1100, 1280, 1440, 1920]) test(`${width}px home: the title is one line from 640px, and the two buttons stand side by side, or fill a phone's width`, { timeout: 180_000 }, () => visit(width, '/', async page => {
  const [lines, [a, b], all] = await page.locator('.hero-in').evaluate(box => {
    const r = document.createRange(); r.selectNodeContents(box.querySelector('h1').firstChild);
    return [new Set([...r.getClientRects()].map(x => Math.round(x.top))).size, [...box.querySelectorAll('.btn')].map(e => e.getBoundingClientRect().toJSON()), box.getBoundingClientRect().width];
  });
  assert.equal(lines, width < 640 ? 2 : 1, 'Title lines');
  if (width < 640) assert(b.top - a.bottom >= 8 && [a, b].every(x => Math.abs(x.width - all) < 1), JSON.stringify([a, b, all]));
  else assert(a.top === b.top && b.left - a.right >= 8, JSON.stringify([a, b]));
}));
test('home: the second button is an outline that fills under the pointer, readable both times', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const button = page.locator('.hero .btn-line'), look = () => button.evaluate(e => { const s = getComputedStyle(e); return [s.color, s.backgroundColor]; });
  const [color, back] = await look();
  assert.equal(back, 'rgba(0, 0, 0, 0)');
  assert(contrast(color, await colorOf(page, '--brand')) >= 4.5);
  await button.hover();
  await delay(400);
  assert(contrast(...await look()) >= 4.5);
  await button.click();
  await page.waitForURL('**/map/');
}));
for (const width of [390, 1024, 1280]) test(`${width}px home: path cards side by side mirror each other`, { timeout: 180_000, skip: shownGoals.length < 2 }, () => visit(width, '/', async page => {
  const cards = await page.locator('.goals li').evaluateAll(lis => lis.map(li => {
    const a = li.querySelector('a').getBoundingClientRect(), at = e => { const r = e.getBoundingClientRect(); return [r.left - a.left, a.right - r.right]; };
    return { picture: at(li.querySelector('.picture')), img: at(li.querySelector('img')), words: at(li.querySelector('.words')), flip: getComputedStyle(li.querySelector('svg')).transform, turned: getComputedStyle(li.querySelector('img')).transform };
  }));
  const near = (x, y) => x.every((v, i) => Math.abs(v - y[i]) < 1.5);
  for (const [i, c] of cards.entries()) {
    const mirrored = width >= 1024 && i % 2 === 1, want = mirrored ? { picture: cards[0].picture.toReversed(), img: cards[0].img.toReversed() } : cards[0];
    assert(near(c.picture, want.picture) && near(c.img, want.img), JSON.stringify([i, c, want]));
    assert.equal(c.flip, mirrored ? 'matrix(-1, 0, 0, 1, 0, 0)' : 'none');
    assert.equal(c.turned, 'none', 'The picture is not flipped');
  }
}));
test('home on paper: the line of the five steps prints black like its dots', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  await page.emulateMedia({ media: 'print' });
  assert.deepEqual(await page.locator('.steps li').first().evaluate(li => [getComputedStyle(li, '::after').backgroundColor, getComputedStyle(li, '::before').borderTopColor]), ['rgb(0, 0, 0)', 'rgb(0, 0, 0)']);
}));
// Given one topic with nothing out, then its name, line and ring are dim and the others teal; rings are open, and an open topic's many lines stay light.
for (const colorScheme of ['light', 'dark']) test(`1280px ${colorScheme} mindmap: thin lines, open rings, and a topic that is not out is dim`, { timeout: 180_000 }, () => visit(390, '/mindmap/', async page => {
  await page.evaluate(() => {
    const el = document.querySelector('#mindmap-data'), tree = JSON.parse(el.textContent), t = tree.children[3];
    Object.assign(t, { content: `<span class="soon">${t.content.replace(/<[^>]*>/g, '')}</span>`, payload: { color: 'var(--off)' } });
    Object.assign(tree.children[0], { content: tree.children[0].content.replace(/<[^>]*>/g, ''), payload: { color: 'var(--quantum)' } });
    el.textContent = JSON.stringify(tree);
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  const map = page.locator('#mindmap'), topics = map.locator('g.markmap-node[data-depth="2"]');
  await topics.first().waitFor();
  await delay(700); // the map draws its lines in 300 ms
  const look = i => topics.nth(i).evaluate(g => { const s = sel => getComputedStyle(g.querySelector(sel)); return { name: s(g.querySelector('.soon') ? '.soon' : '.markmap-foreign > div > div').color, line: s(':scope > line').stroke, ring: s(':scope > circle').stroke, fill: s(':scope > circle').fill, width: [s(':scope > line').strokeWidth, s(':scope > circle').strokeWidth] }; });
  const plate = await colorOf(page, '--plate'), teal = await colorOf(page, '--quantum'), dim = await colorOf(page, '--off');
  assert.deepEqual(await look(0), { name: await colorOf(page, '--ink'), line: teal, ring: teal, fill: plate, width: ['1.75px', '1.75px'] });
  assert.deepEqual(await look(3), { name: await colorOf(page, '--ink-2'), line: dim, ring: dim, fill: plate, width: ['1.75px', '1.75px'] });
  assert(contrast(teal, plate) >= 3 && contrast(await colorOf(page, '--ink-2'), plate) >= 4.5);
  const center = map.locator('g.markmap-node[data-depth="1"]');
  assert.equal(await center.locator(':scope > circle').evaluate(c => getComputedStyle(c).stroke), await colorOf(page, '--trail'));
  // No name touches its line.
  const near = await topics.evaluateAll(all => all.map(g => { const r = document.createRange(); r.selectNodeContents(g.querySelector('.markmap-foreign > div > div')); return g.querySelector(':scope > line').getBoundingClientRect().top - r.getBoundingClientRect().bottom; }));
  for (const gap of near) assert(gap >= 2, `Names stand clear of their lines: ${near}`);
  await topics.first().locator('.markmap-foreign').click();
  await map.locator('g[data-depth="3"] a').first().waitFor();
  assert.deepEqual(await map.locator('.markmap-link[data-depth="3"]').first().evaluate(e => { const s = getComputedStyle(e); return [s.strokeWidth, s.opacity]; }), ['1px', '0.4']);
}, { colorScheme }));
for (const colorScheme of ['light', 'dark']) test(`1280px ${colorScheme} mindmap: open names bold without a line, coming names dim and disabled`, { timeout: 180_000 }, () => visit(390, '/mindmap/', async page => {
  const region = await page.evaluate(() => {
    const el = document.querySelector('#mindmap-data'), tree = JSON.parse(el.textContent), t = tree.children[1], leaf = t.children[0];
    leaf.content = `<span role="link" aria-disabled="true">${leaf.content.replace(/<[^>]*>/g, '')}</span>`;
    el.textContent = JSON.stringify(tree);
    return t.content;
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  const map = page.locator('#mindmap');
  await map.locator('g.markmap-node[data-depth="2"]').filter({ hasText: region }).locator('.markmap-foreign').click();
  const coming = map.locator('[aria-disabled="true"]').first();
  await map.locator('g[data-depth="3"] a').first().waitFor();
  // The map pans after a topic opens: wait until it stands, then take a link that is inside the window.
  await page.waitForFunction(async () => { const at = () => document.querySelector('#mindmap > g').getAttribute('transform'); const before = at(); await new Promise(done => setTimeout(done, 400)); return at() === before; });
  await map.evaluate(svg => { const box = svg.getBoundingClientRect(); [...svg.querySelectorAll('g[data-depth="3"] a')].find(a => { const r = a.getBoundingClientRect(); return r.top > box.top && r.bottom < Math.min(box.bottom, innerHeight) && r.left > box.left && r.right < box.right; }).dataset.seen = ''; });
  const link = map.locator('a[data-seen]');
  const look = el => { const s = getComputedStyle(el); return { color: s.color, line: s.textDecorationLine, weight: s.fontWeight }; };
  const plate = await colorOf(page, '--plate'), dim = await coming.evaluate(look), rest = await link.evaluate(look);
  assert.equal(dim.color, await colorOf(page, '--off'));
  const ratio = contrast(dim.color, plate);
  assert(ratio >= 2.8 && ratio <= 3.3, `Coming name against the map: ${ratio}`);
  assert.equal(dim.line, 'none');
  assert.deepEqual([rest.line, rest.weight, rest.color], ['none', '700', await colorOf(page, '--signal')]);
  assert(contrast(rest.color, plate) >= 4.5);
  await link.hover();
  assert.equal((await link.evaluate(look)).line, 'underline', 'Under the pointer');
  await page.mouse.move(0, 0);
  await page.keyboard.press('Shift'); // the last input was a key, so focus shows as for a keyboard reader
  await link.focus();
  assert.equal((await link.evaluate(look)).line, 'underline', 'With keyboard focus');
  const over = await map.locator('g[data-depth="3"] .markmap-foreign').evaluateAll(all => all.filter(f => f.firstElementChild.firstElementChild.scrollWidth > f.getBoundingClientRect().width / f.getCTM().a + 1).map(f => f.textContent));
  assert.deepEqual(over, [], 'No name runs over its line');
  await checkAxe(page, `1280px ${colorScheme} mindmap open topic`, '#mindmap');
}, { colorScheme }));

// The sentence about gray names is there only when there are some, and only where the map that has them is shown.
for (const width of [390, 1280]) test(`${width}px mindmap: the gray names are explained where they show`, { timeout: 180_000 }, () => visit(width, '/mindmap/', async page => {
  const coming = (await page.locator('#mindmap-data').textContent()).includes('aria-disabled');
  const note = page.getByText('Gray names are coming soon.');
  assert.equal(await note.count(), coming ? 1 : 0);
  if (!coming) return;
  assert.equal(await note.isVisible(), width >= 640, 'A phone starts with the list, which says it in words');
  if (width >= 640) return;
  await page.getByRole('button', { name: 'Open the zoom map' }).press('Enter');
  assert(await note.isVisible());
}));

for (const width of [390, 1280]) test(`${width}px tools: the two links at the top land`, { timeout: 180_000 }, () => visit(width, '/tools/', async page => {
  for (const [name, id] of [['Gate golf', 'gate-golf'], ['Four views of a state', 'state-views']]) {
    await page.getByRole('navigation', { name: 'Parts' }).getByRole('link', { name }).click();
    const r = await page.locator(`#${id}`).evaluate(el => [el.getBoundingClientRect().top, el.getBoundingClientRect().bottom, innerHeight]);
    assert(r[0] < r[2] / 2 && r[1] > 100, `${name}: ${r}`);
  }
}));

// The FAQ page puts each question beside its answer from 64rem. A lesson's one question looks as before.
for (const width of [390, 1280]) test(`${width}px FAQ: questions as section headings, and a way to search`, { timeout: 180_000 }, () => visit(width, '/faq/', async page => {
  const rows = await page.locator('main .qa').evaluateAll(all => all.map(el => {
    const q = el.querySelector('h3'), a = el.querySelector('p').getBoundingClientRect(), r = q.getBoundingClientRect();
    return { beside: a.left >= r.right, under: a.top >= r.bottom, size: parseFloat(getComputedStyle(q).fontSize), line: getComputedStyle(el).borderTopStyle };
  }));
  assert(rows.length >= 25, `${rows.length} rows`);
  for (const row of rows) assert.deepEqual([width >= 1024 ? row.beside : row.under, row.line], [true, 'solid']);
  const sectionSize = await page.evaluate(() => { const h = document.querySelector('main').appendChild(Object.assign(document.createElement('h2'), { className: 'lesson-h2' })); const s = parseFloat(getComputedStyle(h).fontSize); h.remove(); return s; });
  assert.deepEqual(rows.map(r => r.size), rows.map(() => sectionSize));
  const groups = await page.locator('main h2').evaluateAll(all => all.map(h => parseFloat(getComputedStyle(h).fontSize)));
  assert.equal(groups.length, 4);
  for (const size of groups) assert(size > sectionSize, `group ${size}px over question ${sectionSize}px`);
  assert.equal(await page.getByRole('link', { name: 'Search the lessons' }).getAttribute('href'), '/search/');
  await checkLayout(page);
  await page.goto(origin + '/learn/qubit/');
  const lesson = await page.locator('main .qa').evaluateAll(all => all.map(el => {
    const q = el.querySelector('h3'), a = el.querySelector('p').getBoundingClientRect();
    return { under: a.top >= q.getBoundingClientRect().bottom, size: parseFloat(getComputedStyle(q).fontSize), line: getComputedStyle(el).borderTopStyle };
  }));
  assert.equal(lesson.length, 1, 'The myth card holds the other question');
  for (const row of lesson) assert.deepEqual([row.under, row.line, row.size <= 24], [true, 'none', true]);
}));

for (const width of [320, 390, 768, 1280]) test(`${width}px blog: every post once, newest first, with its short answer, minutes and date`, { timeout: 180_000 }, () => visit(width, '/blog/', async page => {
  const rows = await page.locator('.posts li').evaluateAll(lis => lis.map(li => ({ title: li.querySelector('h2').textContent.trim(), href: li.querySelector('h2 a').getAttribute('href'), answer: li.querySelector('p').textContent.trim(), meta: li.querySelector('.meta').textContent.trim(), card: !!li.querySelector('.btn') })));
  assert.deepEqual(rows.map(r => [r.title, r.href]), posts.map(p => [p.title, p.href]));
  for (const [i, r] of rows.entries()) assert(r.answer.length > 40 && /^[1-9]\d* min read · [A-Z][a-z]+ \d+, \d{4}$/.test(r.meta) && r.card === !i, JSON.stringify(r));
  await checkLayout(page);
}));
for (const { title, href } of posts) for (const width of [320, 1280]) test(`${width}px ${href}: its parts, lessons and other posts are linked, and its tables fit`, { timeout: 180_000 }, () => visit(width, href, async page => {
  const parts = await page.locator('nav[aria-label="In this post"] a').evaluateAll(as => as.map(a => [a.textContent, document.getElementById(decodeURIComponent(a.hash.slice(1)))?.textContent]));
  assert(parts.length > 2);
  for (const [name, part] of parts) assert.equal(name, part);
  assert.equal(await page.locator('nav[aria-label="In this post"]').isVisible(), width >= 1024);
  const inText = await page.locator('.post-text a[href^="/learn/"]:not([data-start])').evaluateAll(as => [...new Set(as.map(a => a.pathname))]);
  assert.deepEqual(await page.locator('.after .row a').evaluateAll(as => as.map(a => a.pathname)), inText, 'Lessons in this post');
  assert.deepEqual(await page.locator('.others a').evaluateAll(as => as.map(a => a.getAttribute('href'))), posts.filter(p => p.title !== title).slice(0, 3).map(p => p.href));
  for (const over of await page.locator('.post-text table').evaluateAll(all => all.map(t => t.getBoundingClientRect().right - t.parentElement.getBoundingClientRect().right))) assert(over < 1, `Table ${over}px too wide`);
  await checkLayout(page);
}));
for (const width of [390, 1280]) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} blog: the newest post is a card, and a post has room around its headings`, { timeout: 180_000 }, () => visit(width, '/blog/', async page => {
  const card = page.locator('main article').first();
  assert.equal(await card.evaluate(el => getComputedStyle(el).backgroundColor), await colorOf(page, '--plate'));
  const read = card.getByRole('link', { name: `Read the post: ${newestPost.title}` });
  assert.equal(await read.getAttribute('href'), newestPost.href);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} blog`);
  await read.press('Enter');
  await page.waitForURL(url => new URL(url).pathname === newestPost.href, { timeout: 5000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(axe.source); // a new page
  const gaps = await page.locator('.post-text > h2').evaluateAll(hs => hs.map(h => {
    const r = h.getBoundingClientRect();
    return { above: h.previousElementSibling ? r.top - h.previousElementSibling.getBoundingClientRect().bottom : null, below: h.nextElementSibling.getBoundingClientRect().top - r.bottom };
  }));
  assert(gaps.length > 1);
  for (const g of gaps) assert((g.above === null || g.above >= 32) && g.below >= 12, JSON.stringify(g));
  assert.equal(await page.locator('.page-head').getByRole('link', { name: 'Blog', exact: true }).getAttribute('href'), '/blog/');
  const start = page.locator('main').getByRole('link', { name: 'Start learning' });
  assert.equal(await start.getAttribute('href'), '/learn/probabilistic-bits/');
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} blog post`);
  await start.press('Enter');
  await page.waitForURL(url => new URL(url).pathname === '/learn/probabilistic-bits/', { timeout: 5000 });
  assert.equal(await page.evaluate(() => localStorage.getItem('qce-depth')), 'kid');
}, { colorScheme }));

// The ket on the 404 page: how much of it is drawn, and in what color.
const ketDots = page => page.locator('.page-head canvas').evaluate(c => {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let drawn = 0, colored = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 100) { drawn++; if (d[i] < 250 || d[i + 1] < 250 || d[i + 2] < 250) colored++; }
  return { drawn, colored, width: c.width, box: Math.round(c.getBoundingClientRect().width), ratio: Math.min(devicePixelRatio, 2) };
});

for (const width of widths) for (const colorScheme of ['light', 'dark']) test(`${width}px ${colorScheme} 404 at a deep address: the ket in white dots, and three ways on`, { timeout: 180_000 }, () => visit(width, '/no/such/deep/page/', async page => {
  assert.equal(await page.locator('h1').innerText(), 'Page not found');
  assert.deepEqual(await links(page.locator('main a')), [['Go to the home page', '/'], ['All lessons', '/map/'], ['Search', '/search/']]);
  assert.match(await page.locator('main a[href="/"]').getAttribute('class'), /\bbtn\b/);
  assert.equal(await page.locator('.page-head canvas').getAttribute('aria-hidden'), 'true');
  assert.equal(await page.locator('.page-head').evaluate(el => getComputedStyle(el).backgroundColor), brandColor, 'The styles load');
  // Reduced motion (the suite's default): the whole picture at once, and it stays still.
  await page.waitForFunction(() => { const c = document.querySelector('.page-head canvas'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 100); });
  const first = await ketDots(page);
  assert(first.drawn > 2000 * first.ratio && first.colored === 0, JSON.stringify(first));
  await page.waitForTimeout(300);
  assert.deepEqual(await ketDots(page), first);
  await checkLayout(page);
  await checkAxe(page, `${width}px ${colorScheme} 404`);
  // A new width or theme draws it again.
  await page.setViewportSize({ width: width === 320 ? 390 : 320, height: 900 });
  await page.waitForFunction(w => document.querySelector('.page-head canvas').width !== w, first.width);
  await page.waitForTimeout(300);
  const again = await ketDots(page);
  assert(again.drawn > 1000 && again.colored === 0 && Math.abs(again.width - again.box * again.ratio) <= 2, JSON.stringify(again));
  await page.emulateMedia({ colorScheme: other(colorScheme) });
  await page.waitForTimeout(300);
  const themed = await ketDots(page);
  assert(themed.drawn > 1000 && themed.colored === 0, JSON.stringify(themed));
}, { status: 404, colorScheme }));

test('404: the ket is drawn dot by dot, and only once it is seen', { timeout: 180_000 }, () => visit(390, '/no-such-page-xyz/', async page => {
  await page.waitForFunction(() => { const c = document.querySelector('.page-head canvas'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 100); });
  const first = await ketDots(page);
  await page.waitForTimeout(400);
  assert((await ketDots(page)).drawn > first.drawn, 'It goes on');
}, { status: 404, reducedMotion: 'no-preference' }));

// Whole-site behavior: controls after a reload or Back, theme switches, guess verdicts and forced colors.
// The same random numbers on every load, so two loads of a lab can be compared.
const seeded = () => {
  let s = 1;
  Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
  crypto.getRandomValues = array => { for (let i = 0; i < array.length; i++) array[i] = Math.random() * 2 ** 32; return array; };
};
async function inEngine(engine, body, options = {}) {
  const own = engine === webkit ? await webkit.launch() : null;
  const context = await (own ?? browser).newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', ...options });
  context.setDefaultTimeout(10_000);
  await context.addInitScript(seeded);
  const page = await context.newPage();
  const errors = [];
  // WebKit reports a resize that changes a size again as an error; mach-zehnder's canvas does, on any load. It is harmless: the next frame draws it.
  page.on('pageerror', e => { if (!String(e).includes('ResizeObserver loop')) errors.push(String(e)); });
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  try {
    await applyHeaders(page);
    await body(page);
    assert.deepEqual(errors, [], 'Browser errors');
  } finally { await context.close(); await own?.close(); }
}

// Only the topic and path radios of All lessons may be put back by the browser: CSS alone reads them (map.astro).
test('every form control is built with autocomplete="off"', () => {
  const bad = [];
  let seen = 0;
  for (const file of readdirSync(resolve('dist'), { recursive: true }).filter(f => f.endsWith('.html'))) {
    const html = readFileSync(resolve('dist', file), 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
    for (const [tag] of html.matchAll(/<(?:input|select|textarea|button)\b[^>]*>/g)) {
      if (/\sname="(topic|path-[\w-]+)"/.test(tag) && /\sautocomplete="on"/.test(tag)) continue;
      // The newsletter's address: the browser may offer the reader's own (WCAG 1.3.5).
      if (/\sname="email_address"/.test(tag) && /\sautocomplete="email"/.test(tag)) continue;
      seen++;
      if (!/\sautocomplete="off"/.test(tag)) bad.push(`${file}: ${tag}`);
    }
  }
  assert(seen > 1000, `only ${seen} controls seen`);
  assert.deepEqual(bad.slice(0, 5), [], `${bad.length} controls can be put back by Back or a reload`);
});

// Given controls the reader changed, when they reload, or leave and press Back with the page built anew, then every control shows what the lab text says: the start.
const labState = page => page.evaluate(() => ({
  controls: [...document.querySelectorAll('.lab :is(input, select, textarea)')].map(el => `${el.name || [...el.attributes].map(a => a.name).filter(n => n.startsWith('data-'))}=${el.type === 'radio' || el.type === 'checkbox' ? el.checked : el.value}`),
  text: [...document.querySelectorAll('.lab')].map(lab => lab.textContent), // not innerText: the level hides some of it
}));
const changeControls = page => page.evaluate(() => {
  const fire = el => { for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true })); };
  for (const el of document.querySelectorAll('.lab :is(input, select, textarea)')) {
    if (el.disabled) continue;
    if (el.type === 'radio' || el.type === 'checkbox') el.click();
    else {
      if (el.tagName === 'SELECT') el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
      else if (el.type === 'range' || el.type === 'number') el.value = el.value === el.max ? el.min : el.max;
      else continue;
      fire(el);
    }
  }
});
for (const engine of [chromium, webkit]) for (const lesson of ['epr', 'mach-zehnder', 'probabilistic-bits']) test(`${engine.name()}: ${lesson} controls match the lab after a reload and after Back`, { timeout: 180_000, skip: (engine === webkit && noWebkit) || notOut(`/learn/${lesson}/`) }, () => inEngine(engine, async page => {
  const url = `${origin}/learn/${lesson}/`;
  // WebKit keeps no page with an unload listener for Back. Playwright's Chromium keeps none at all, and logs an error for unload.
  if (engine === webkit) await page.addInitScript(() => addEventListener('unload', () => {}));
  const open = async how => { await how(); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await delay(400); };
  await open(() => page.goto(url));
  const start = await labState(page);
  await changeControls(page);
  assert.notDeepEqual((await labState(page)).controls, start.controls, 'The controls changed');
  await open(() => page.reload());
  assert.deepEqual(await labState(page), start, 'After a reload');
  await changeControls(page);
  await page.locator('input[name="depth"][value="engineer"]').check({ force: true });
  await page.evaluate(() => { window.__old = true; });
  await open(() => page.goto(`${origin}/faq/`));
  // The level chosen elsewhere since: the tabs must show what is saved now.
  await page.evaluate(() => localStorage.setItem('qce-depth', 'student'));
  await open(() => page.goBack());
  assert.equal(page.url(), url);
  assert.equal(await page.evaluate(() => window.__old), undefined, 'The page was built anew, not kept');
  assert.deepEqual(await labState(page), start, 'After Back');
  assert.equal(await page.locator('input[name="depth"]:checked').getAttribute('value'), 'student', 'The reading level tabs after Back');
}));

// Given a lab the reader has used, when they press the light and dark switch, then it looks just as a page opened in that theme and used the same way,
// and nothing they set or sampled is lost. One lesson per lab tool that draws on a canvas.
const canvasLessons = (() => {
  const tools = new Map();
  for (const id of readdirSync(resolve('dist/learn')).sort()) {
    const html = readFileSync(resolve('dist/learn', id, 'index.html'), 'utf8');
    for (const [, lab] of html.matchAll(/<section class="lab"([\s\S]*?)<\/section>/g)) {
      const tool = lab.includes('<canvas') && [...lab.matchAll(/<(qce-(?!guess)[\w-]+)/g)].map(m => m[1]).join(' ');
      if (tool && !tools.has(tool)) tools.set(tool, id);
    }
  }
  return [...new Set(tools.values())];
})();
// Every setting moved off its start and every button pressed once, in page order.
const useLabs = page => page.evaluate(async () => {
  const frame = () => new Promise(done => requestAnimationFrame(() => setTimeout(done, 30)));
  const fire = el => { for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true })); };
  for (const el of document.querySelectorAll('.lab :is(input, select, button)')) {
    if (el.disabled || !el.isConnected) continue; // a lab may draw its controls again
    if (el.tagName === 'SELECT') { el.selectedIndex = el.options.length - 1; fire(el); }
    else if (el.type === 'range' || el.type === 'number') { el.value = String(Number(el.min) + .7 * (Number(el.max) - Number(el.min))); fire(el); }
    else el.click();
    await frame();
  }
});
// Each lab as the reader sees it, once it stands still.
async function labPictures(page) {
  const pictures = [];
  for (const lab of await page.locator('.lab').all()) {
    await lab.scrollIntoViewIfNeeded();
    let last = await lab.screenshot({ animations: 'disabled' });
    for (let i = 0; i < 25; i++) {
      await delay(120);
      const next = await lab.screenshot({ animations: 'disabled' });
      if (next.equals(last)) break;
      last = next;
    }
    pictures.push(last);
  }
  return pictures;
}
// Pixels that differ by more than a soft edge does. Dots painted one by one and all at once differ a little at their edges (stern-gerlach),
// while a lost dot or a color from the other theme differs a lot.
const differ = (page, a, b) => page.evaluate(async sources => {
  const [one, two] = await Promise.all(sources.map(async source => {
    const image = new Image();
    image.src = `data:image/png;base64,${source}`;
    await image.decode();
    const context = new OffscreenCanvas(image.width, image.height).getContext('2d');
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, image.width, image.height);
  }));
  if (one.width !== two.width || one.height !== two.height) return -1;
  let pixels = 0;
  for (let i = 0; i < one.data.length; i++) if (Math.abs(one.data[i] - two.data[i]) > 40) pixels++;
  return pixels;
}, [a.toString('base64'), b.toString('base64')]);
const flip = page => page.evaluate(() => document.querySelector('body > header nav > button[data-mode]').click());
for (const from of ['light']) for (const lesson of canvasLessons) test(`theme switch from ${from} keeps and redraws the lab: ${lesson}`, { timeout: 180_000 }, async () => {
  const to = other(from), url = `${origin}/learn/${lesson}/`;
  let used, pictures;
  await inEngine(chromium, async page => {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await useLabs(page);
    await labPictures(page);
    await flip(page);
    await delay(200);
    used = await labState(page);
    pictures = await labPictures(page);
  }, { colorScheme: from });
  await inEngine(chromium, async page => {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await useLabs(page);
    await labPictures(page);
    assert.deepEqual(used, await labState(page), 'Settings and text are kept');
    const fresh = await labPictures(page);
    assert.equal(pictures.length, fresh.length);
    for (const [i, picture] of pictures.entries()) assert.equal(await differ(page, picture, fresh[i]), 0, `Lab ${i + 1} looks as in ${to}`);
  }, { colorScheme: to });
});

// Given the double slit sampling on screen, when the switch is pressed, then a paused run stays paused and a running one runs on, with its dots.
test('theme switch keeps the double slit paused or running', { timeout: 180_000, skip: notOut('/learn/double-slit/') }, () => visit(1280, '/learn/double-slit/', async page => {
  const tool = page.locator('qce-double-slit'), canvas = tool.locator('canvas');
  const count = () => tool.locator('[data-n]').evaluate(el => Number(el.textContent.replaceAll(',', '')));
  const dots = () => canvas.evaluate(c => c.toDataURL());
  await passGuess(page);
  await canvas.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
  await tool.getByRole('button', { name: 'Pause sampling' }).press('Enter');
  const paused = await count(), light = await dots();
  await flip(page);
  await canvas.scrollIntoViewIfNeeded();
  await delay(600);
  assert.equal(await count(), paused, 'No new dots while paused');
  assert.notEqual(await dots(), light, 'Drawn again in the new colors');
  assert.equal(await tool.getByRole('button', { name: 'Resume sampling' }).count(), 1);
  await tool.getByRole('button', { name: 'Resume sampling' }).press('Enter');
  await canvas.scrollIntoViewIfNeeded();
  await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, paused);
  const running = await count();
  await flip(page);
  await canvas.scrollIntoViewIfNeeded();
  await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, running);
}, { reducedMotion: 'no-preference', colorScheme: 'light' }));

// Given a checked guess, when the reader picks another choice, then the old verdict goes. An answer they can see stays.
test('another choice clears the verdict of a guess', { timeout: 180_000, skip: notOut('/learn/probabilistic-bits/') }, () => visit(1280, '/learn/probabilistic-bits/', async page => {
  const guess = page.locator('qce-guess'), verdict = guess.locator('.verdict'), details = guess.locator('details');
  const radios = guess.locator('input[type="radio"]'), check = guess.getByRole('button', { name: 'Check my guess' });
  await radios.nth(0).check();
  await check.click();
  assert.notEqual(await verdict.textContent(), '');
  // At once, before the answer opens by itself: it must not open for a guess that was taken back.
  await radios.nth(1).check();
  assert.equal(await verdict.textContent(), '', 'The verdict goes');
  await delay(500);
  assert.equal(await details.getAttribute('open'), null, 'The answer stays closed');
  await check.click();
  await details.locator('p').first().waitFor();
  await radios.nth(0).check();
  assert.equal(await verdict.textContent(), '');
  assert.notEqual(await details.getAttribute('open'), null, 'An open answer stays open');
  await check.click();
  assert.notEqual(await verdict.textContent(), '', 'Checking again says so again');
}));

// Given Windows high contrast, which drops our fills and shadows, then buttons still have an edge, a chosen one differs, a switch shows
// its track, knob and state, and a disabled button looks disabled. Emulated in Chromium; colors are compared to the system colors.
const forced = (path, body, width = 1280) => test(`forced colors ${width}px ${path}`, { timeout: 180_000, skip: notOut(path) }, () => visit(width, path, body, { forcedColors: 'active' }));
const systemColor = (page, name) => page.evaluate(name => { const el = document.body.appendChild(document.createElement('i')); el.style.forcedColorAdjust = 'none'; el.style.color = name; const color = getComputedStyle(el).color; el.remove(); return color; }, name);
// What is pressed or chosen is filled with Highlight, nothing else is, and every filled button has an edge.
async function checkChoices(page) {
  const highlight = await systemColor(page, 'Highlight');
  const { bad, chosen } = await page.evaluate(highlight => {
    const shown = el => el.getClientRects().length > 0;
    const bad = [];
    let chosen = 0;
    for (const b of document.querySelectorAll('.btn, button[data-mode]')) if (shown(b) && getComputedStyle(b).borderTopStyle !== 'solid') bad.push(`no edge: ${b.textContent.trim()}`);
    for (const el of document.querySelectorAll('[aria-pressed], [aria-current="step"], label:has(> input[type="radio"])')) {
      if (!shown(el)) continue;
      const on = el.matches('[aria-pressed="true"], [aria-current="step"], :has(> input:checked)');
      chosen += on;
      if ((getComputedStyle(el).backgroundColor === highlight) !== on) bad.push(`${on ? 'chosen but not filled' : 'filled but not chosen'}: ${el.textContent.trim()} ${el.className}`);
    }
    return { bad, chosen };
  }, highlight);
  assert.deepEqual(bad, []);
  return chosen;
}
for (const path of ['/', '/tools/', '/timeline/', '/learn/hadamard/', '/learn/monogamy/', '/learn/epr/', '/learn/bloch/', '/learn/toric-code/', '/learn/multi-qubit/', '/learn/adapt-vqe/']) forced(path, async page => {
  // Choose what can be chosen, so both states are on the page.
  for (const radio of await page.locator('.lab input[type="radio"]').all()) await radio.evaluate(el => el.click());
  const unpressed = page.locator('.lab [aria-pressed="false"]:enabled');
  if (await unpressed.count()) await unpressed.first().evaluate(el => el.click());
  await checkChoices(page);
});
// The topic tabs and, from 64rem, the picked path. Under that the path name is a plain heading.
forced('/map/', async page => { assert(await checkChoices(page) >= 2); });
test('forced colors: a path name on a phone is not filled as chosen', { timeout: 180_000 }, () => visit(390, '/map/', async page => {
  const highlight = await systemColor(page, 'Highlight');
  assert.equal(await page.locator('.track .radio-label').evaluateAll((labels, highlight) => labels.filter(l => getComputedStyle(l).backgroundColor === highlight).length, highlight), 0);
}, { forcedColors: 'active' }));
for (const path of ['/learn/double-slit/', '/learn/mach-zehnder/', '/learn/decoherence/']) forced(path, async page => {
  const toggle = page.locator('input[role="switch"]').first();
  const look = () => toggle.evaluate(el => { const track = el.nextElementSibling, s = getComputedStyle(track), knob = getComputedStyle(track, '::after'); return { track: s.backgroundColor, edge: s.boxShadow, knob: knob.backgroundColor, at: knob.transform }; });
  const off = await look();
  assert.notEqual(off.edge, 'none', 'The track has an edge');
  assert.notEqual(off.knob, off.track, 'The knob shows on the track');
  await toggle.evaluate(el => el.click());
  const on = await look();
  assert.equal(on.track, await systemColor(page, 'Highlight'), 'On is filled');
  assert.notEqual(on.knob, on.track, 'The knob shows when on');
  assert.notEqual(on.at, off.at, 'The knob moves');
});
forced('/learn/superposition/', async page => {
  const off = page.locator('.lab button.btn:disabled').first();
  const gray = await systemColor(page, 'GrayText');
  assert.deepEqual(await off.evaluate(el => { const s = getComputedStyle(el); return [s.color, s.borderTopColor, s.opacity]; }), [gray, gray, '1']);
});

// Lab behavior: guesses, phone layout, keyboard focus, labels and input messages.
// Open the answer of the lab's guess, so its results show and it may play.
async function passGuess(page) {
  if (!await page.locator('qce-guess').count()) return;
  await page.locator('qce-guess summary').first().press('Enter');
  await page.locator('qce-guess[data-done]').first().waitFor({ state: 'attached' });
}
const guessLab = page => page.locator('section.lab', { has: page.locator('qce-guess') }).first();
const guessWays = {
  'a checked guess': async lab => { await lab.locator('qce-guess input').first().check(); await lab.getByRole('button', { name: 'Check my guess' }).click(); },
  'opening the answer': async lab => { await lab.locator('qce-guess summary').press('Enter'); },
};
// Where an element starts on the page, however far the page is scrolled.
const place = el => el.evaluate(e => { const r = e.getBoundingClientRect(); return [r.left + scrollX, r.top + scrollY]; });
// Everything the lab below its guess says: words, spoken names and values, and the words drawn on its canvases.
const said = page => guessLab(page).evaluate(lab => [...lab.querySelectorAll(':scope > :not(qce-guess)')]
  .flatMap(part => [part.innerText, ...[part, ...part.querySelectorAll('*')].flatMap(e => [e.getAttribute('aria-label'), e.getAttribute('aria-valuetext')])])
  .concat(window.drawn).join(' '));
const recordCanvasWords = page => page.addInitScript(() => {
  window.drawn = [];
  const write = CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText = function (text, ...at) { window.drawn.push(text); return write.call(this, text, ...at); };
});
// Each lab that shows an experiment: the parts seen at once, what it may not say before a guess, and the control the reader uses.
const experiments = {
  superposition: { parts: ['.views', '.dots'], told: /50% chance/, control: 'input[type=range]', use: c => c.press('ArrowRight') },
  'multi-qubit': { parts: ['.views', 'canvas', '.tool-readout'], told: /8 amplitudes|\|111⟩/, control: '[data-new]', use: c => c.click() },
  'bomb-tester': { parts: ['.piles', '.tool-readout'], told: /25%/, control: '[data-run]', use: c => c.click() },
  'double-slit': { parts: ['canvas', '.tool-readout'], told: /5\.0 mm/, control: 'input[type=range]', use: c => c.press('ArrowRight') },
  'mach-zehnder': { parts: ['canvas', '.tool-readout'], told: /100% at D0|0% at D1|D1 never|D1 is dark|D1 stays dark/, control: 'input[type=range]', use: c => c.press('ArrowRight') },
  polarization: { parts: ['canvas', '.tool-readout'], told: /1 in 8|12\.5%/, control: '.fire', use: c => c.click() },
  epr: { parts: ['.views', '.tool-readout'], told: /opposite 100%|agree 0%|never agree/i, control: '[data-send]', use: c => c.click() },
  'bell-test': { parts: ['canvas', '.tool-readout'], told: /85\.4%|beat 75%/, control: '.play', use: c => c.click() },
};
for (const [lesson, lab] of Object.entries(experiments)) for (const width of [390, 1280]) test(`${width}px guess first: ${lesson} shows its experiment at once, not the answer, and nothing moves`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, async () => {
  for (const [how, act] of [...Object.entries(guessWays), ['using the lab', null]]) await visit(width, `/learn/${lesson}/`, async page => {
    const box = guessLab(page), control = box.locator(lab.control).first();
    await box.locator(lab.parts[0]).first().scrollIntoViewIfNeeded();
    await delay(300);
    for (const part of lab.parts) {
      const found = box.locator(part).first();
      assert(await found.isVisible(), `${part} is seen`);
      // A report's kept room is a ::before too, but one that is never seen.
      assert(await found.evaluate(e => { const s = getComputedStyle(e, '::before'); return s.content === 'none' || s.visibility === 'hidden'; }), `${part} has no cover`);
    }
    assert.doesNotMatch(await said(page), lab.told);
    // The guess box grows with its answer; the rest of the lab keeps its size, and a used control its place.
    const rest = () => box.evaluate(e => e.getBoundingClientRect().height - e.querySelector('qce-guess').getBoundingClientRect().height);
    if (act) {
      const was = await rest();
      await act(box);
      await box.locator('qce-guess[data-done]').waitFor({ state: 'attached' });
      const now = await rest();
      assert(Math.abs(now - was) < .5, `nothing grows or goes after ${how}: ${was} to ${now}`);
    } else {
      await control.scrollIntoViewIfNeeded();
      const was = await place(control);
      await lab.use(control);
      await box.locator('qce-guess[data-done]').waitFor({ state: 'attached' });
      assert.deepEqual(await place(control), was, 'the control stays where it was');
    }
  }, { before: recordCanvasWords });
});
// The calculators hold their result back: its room is kept, with words in it.
const heldWords = 'Guess first, or use the lab, to see the result.';
const heldResult = lab => lab.locator(':is(qce-calc-lab, qce-math-lab) [data-result]').first().evaluate(e => {
  const words = getComputedStyle(e, '::before');
  return [getComputedStyle(e).visibility, words.content, words.visibility];
});
const held = ['hidden', `"${heldWords}"`, 'visible'], given = ['visible', 'none', 'visible'];
const calculators = lessonRoutes.filter(route => { const html = readFileSync(resolve(`dist${route}index.html`), 'utf8'); return html.includes('<qce-guess') && /<qce-(calc|math)-lab/.test(html); });
for (const width of [390, 1280]) test(`${width}px guess first: every calculator keeps room for its result, and using it moves nothing`, { timeout: 1_800_000 }, async () => {
  const bad = [], page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(10_000);
  await applyHeaders(page);
  try {
    assert(calculators.length >= 10, 'the calculator lessons were found');
    for (const route of calculators.filter(wanted)) {
      try {
        await page.goto(origin + route, { waitUntil: 'load' });
        const lab = guessLab(page), button = lab.getByRole('button', { name: 'Calculate' }).first();
        await button.and(page.locator(':enabled')).waitFor();
        assert(await lab.locator('.panel > .label').first().isVisible(), 'the label stands');
        assert.deepEqual(await heldResult(lab), held);
        await button.scrollIntoViewIfNeeded();
        const was = await place(button);
        assert(await lab.locator('[data-result]').first().evaluate(e => e.scrollHeight <= e.clientHeight + 1), 'the words fit in the room');
        await button.click();
        assert.deepEqual(await heldResult(lab), given);
        assert.deepEqual(await place(button), was, 'the button stays where it was');
      } catch (e) { bad.push(`${route} ${e.message.split('\n').slice(0, 4).join(' ')}`); }
    }
  } finally { await page.close(); }
  assert.deepEqual(bad, []);
});
// How often a screen reader meets the words. Playwright's own snapshot misses text drawn by CSS, so the browser is asked.
async function heard(page) {
  const cdp = await page.context().newCDPSession(page);
  const { nodes } = await cdp.send('Accessibility.getFullAXTree');
  await cdp.detach();
  return nodes.filter(n => !n.ignored && n.role?.value === 'StaticText' && n.name?.value === heldWords).length;
}
const publicCalculators = ['binary', 'powers-and-logs', 'probability', 'trigonometry', 'complex-numbers', 'euler-formula', 'vectors', 'matrices', 'dirac-notation', 'crypto-basics', 'authentication', 'bb84', 'bbm92', 'e91', 'info-reconciliation', 'intercept-resend', 'privacy-amplification', 'qkd'];
const calculatorWays = { ...guessWays, 'Reset': async lab => { await lab.getByRole('button', { name: 'Reset' }).click(); } };
for (const lesson of publicCalculators) test(`guess first: ${lesson} gives its result after a guess, the answer or Reset, in the room kept for it`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, async () => {
  for (const [how, act] of Object.entries(calculatorWays)) await visit(390, `/learn/${lesson}/`, async page => {
    const lab = guessLab(page), panel = lab.locator('.panel').first();
    await lab.getByRole('button', { name: 'Calculate' }).and(page.locator(':enabled')).waitFor();
    assert.deepEqual(await heldResult(lab), held);
    assert.equal(await heard(page), 1, 'a screen reader meets the words once');
    const was = await panel.evaluate(e => e.offsetHeight);
    await act(lab);
    await lab.locator('qce-guess[data-done]').waitFor({ state: 'attached' });
    assert.deepEqual(await heldResult(lab), given, how);
    assert.equal(await panel.evaluate(e => e.offsetHeight), was, `the panel keeps its size after ${how}`);
  });
});
// Given a calculator, when the reader types or picks from a list, then nothing moves, no old number stays, and only Calculate or Reset releases it.
for (const width of [390, 1280]) test(`${width}px typing or picking never moves a calculator, before or after the release`, { timeout: 1_800_000 }, async () => {
  const bad = [], page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(10_000);
  await applyHeaders(page);
  try {
    for (const route of calculators.filter(wanted)) {
      try {
        await page.goto(origin + route, { waitUntil: 'load' });
        const lab = guessLab(page), calc = lab.locator(':is(qce-calc-lab, qce-math-lab)').first();
        const button = calc.getByRole('button', { name: 'Calculate' }), rows = calc.locator('[data-result] > div'), panel = calc.locator('.panel');
        await button.and(page.locator(':enabled')).waitFor();
        const text = calc.locator('input[type=text][data-control]').first(), typed = await text.count() > 0;
        const field = typed ? text : calc.locator('select[data-control]').first();
        const change = async () => typed ? (await field.press('End'), await field.press('1'))
          : field.selectOption(await field.evaluate(e => [...e.options].find(o => !o.selected).value));
        const spots = async () => [await place(field), await place(button), (await panel.boundingBox()).height];
        const released = () => lab.locator('qce-guess[data-done]').count();
        await field.scrollIntoViewIfNeeded();
        const was = await spots();
        await change();
        assert.deepEqual(await spots(), was, 'nothing moves on the first change');
        assert.equal(await rows.count(), 0, 'no old number stays');
        assert((await calc.locator('[data-error]').innerText()).trim(), 'words stand in its place');
        assert.equal((await heldResult(lab))[1], 'none', 'one set of words, not two');
        assert.equal(await released(), 0, 'a change does not release the result');
        await button.click();
        assert.equal(await released(), 1, 'Calculate releases it');
        const height = (await panel.boundingBox()).height;
        await change();
        assert.equal((await panel.boundingBox()).height, height, 'nothing moves on a later change');
        if (typed) {
          await field.fill('?!');
          await button.click();
          // A free-text field may read anything: only refused input is checked.
          if (!await rows.count()) {
            assert.equal((await panel.boundingBox()).height, height, 'nothing moves on input that cannot be read');
            assert((await calc.locator('[data-error]').innerText()).trim(), 'the refusal is shown');
          }
        }
      } catch (e) { bad.push(`${route} ${e.message.split('\n').slice(0, 4).join(' ')}`); }
    }
  } finally { await page.close(); }
  assert.deepEqual(bad, []);
});
// A lab sizes its canvas after the page has loaded. Measuring before that sees a height no reader keeps.
// The gate lab loads its data and draws later: its first draw words the step slider.
async function labReady(page, what, tick) {
  for (const end = Date.now() + 30_000; ;) {
    const waiting = await page.evaluate(() => [
      ...[...document.querySelectorAll('section.lab *')].filter(e => e instanceof HTMLElement && e.localName.includes('-') && !customElements.get(e.localName)).map(e => `${e.localName} not defined`),
      ...[...document.querySelectorAll('section.lab canvas')].filter(c => c.checkVisibility() && !c.hasAttribute('width')).map(c => `canvas of ${c.closest('.tool')?.localName} not sized`),
      ...[...document.querySelectorAll('section.lab qce-gate-lab [data-step]:not([aria-valuetext])')].map(() => 'qce-gate-lab not drawn'),
    ]);
    if (!waiting.length) return;
    assert(Date.now() < end, `${what}: the lab never became ready: ${waiting.join(', ')}`);
    await tick?.();
    await delay(50);
  }
}
// Given a lab that plays by itself, when it has played, then it is as tall as before: its report has its room from the start.
const reporting = ['bell-test', 'bomb-tester', 'double-slit', 'epr', 'mach-zehnder', 'interference', 'polarization', 'phase', 'quantum-zeno', 'qubit', 'quantum-random', 'stern-gerlach'];
for (const width of [320, 390, 768, 1280]) test(`${width}px no lab grows or shrinks by itself`, { timeout: 180_000 }, async () => {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' });
  try {
    const moved = await Promise.all(reporting.filter(id => !notOut(`/learn/${id}/`)).map(async id => {
      const page = await context.newPage();
      await applyHeaders(page);
      await page.goto(`${origin}/learn/${id}/`, { waitUntil: 'load' });
      await labReady(page, `${width}px ${id}`);
      await delay(500);
      await page.evaluate(() => {
        const lab = document.querySelector('section.lab'), out = lab.querySelector('.tool-readout');
        window.seen = { heights: [], empty: false, words: new Set() };
        const look = () => {
          window.seen.heights.push(lab.getBoundingClientRect().height);
          window.seen.empty ||= !out.textContent.trim();
          window.seen.words.add(out.textContent);
          requestAnimationFrame(look);
        };
        look();
      });
      await page.bringToFront();
      await page.locator('section.lab .tool').first().evaluate(e => e.scrollIntoView({ block: 'start' }));
      await delay(9000);
      const { low, high, empty, changes } = await page.evaluate(() => ({ low: Math.min(...window.seen.heights), high: Math.max(...window.seen.heights), empty: window.seen.empty, changes: window.seen.words.size }));
      await page.close();
      return [high - low > .5 && `${id} moved ${Math.round(high - low)}px`, id === 'epr' && empty && 'epr readout stood empty', changes < 2 && `${id} did not play`].filter(Boolean);
    }));
    assert.deepEqual(moved.flat(), []);
  } finally { await context.close(); }
});
// Given any lesson whose labs have help, when a control is used, first or later, then it does not move; what stands below may
// change size in that moment and not again by itself; the room kept for a report leaves no big hole; no report is empty.
// The pages run on a fake clock: 3.5 s of animations and timers pass at once.
const publicLabs = lessonRoutes.filter(route => wanted(route) && readFileSync(resolve(`dist${route}index.html`), 'utf8').includes('help-open'));
// As many pages as the machine can serve: too many on a small runner and loads time out.
const eachAtOnce = (jobs, run) => Promise.all(Array.from({ length: Math.min(64, availableParallelism() * 4) }, async () => { for (let job; (job = jobs.shift());) await run(job); }));
const WIDTHS = [320, 390, 768, 1280];
// What the page knows of its controls. A control is found by its words and its place among equals, as labs draw buttons anew.
const labControls = () => {
  const words = e => (e.matches('select') ? e.getAttribute('data-control') ?? e.closest('label')?.firstChild?.textContent ?? e.id : (e.closest('label') ?? e).textContent.trim() || e.getAttribute('aria-label') || e.id).replace(/\s+/g, ' ').trim().slice(0, 40);
  const face = e => (e.matches('input:not([type=range])') ? e.closest('label') ?? e : e);
  // A pop-up's own buttons are not the lab's: "Close" leaves with its pop-up (tests them).
  const all = () => [...document.querySelectorAll('section.lab :is(button, input[type=radio], input[type=checkbox], input[type=range], select)')].filter(e => !e.closest('[popover]'));
  // The name is kept from the first look: a button that changes its words stays the same control.
  const base = e => `${e.type}|${e.matches('button') && e.matches('[data-pause], [data-run], [data-go]') ? [...e.attributes].map(a => a.name).filter(n => n.startsWith('data-') && !n.startsWith('data-astro') && n !== 'data-sweep' && n !== 'data-wide').join() : words(e)}`;
  const keys = () => { const seen = {}; return all().map(e => { const k = (e.dataset.sweep ??= base(e)); seen[k] = (seen[k] ?? 0) + 1; return [`${k}|${seen[k]}`, e]; }); };
  const on = e => !e.disabled && face(e).checkVisibility({ visibilityProperty: true });
  const find = key => keys().find(([k]) => k === key)?.[1];
  const at = e => { const r = face(e).getBoundingClientRect(); return [Math.round((r.left + scrollX) * 10) / 10, Math.round((r.top + scrollY) * 10) / 10]; };
  const readouts = () => [...document.querySelectorAll('section.lab .tool-readout:not([data-error], [data-status])')];
  const empty = new Set();
  const look = () => { for (const out of readouts()) if (!out.textContent.trim()) empty.add(out.closest('.tool')?.tagName.toLowerCase()); };
  new MutationObserver(look).observe(document.querySelector('main'), { subtree: true, childList: true, characterData: true });
  // The control's own lab: another lab on the page may still wait until it is seen. Without a key, every lab.
  const inLab = (key, what) => { const mine = find(key)?.closest('section.lab'); return [...document.querySelectorAll(`section.lab ${what}`)].filter(e => !mine || mine.contains(e)); };
  window.lab = {
    empty, name: key => words(find(key)),
    // Every control a reader can use now.
    on: () => keys().filter(([, e]) => on(e)).map(([k]) => k),
    // What else to try on one control: the same again, then every other choice of its group and back.
    others: key => {
      const e = find(key);
      if (!e || !on(e)) return [];
      if (e.matches('select')) return [...[...e.options].map(o => o.value).filter(v => v !== e.value), e.value].map(v => [key, v]);
      if (e.matches('input[type=range]')) return [[key, e.max], [key, e.min], [key, e.defaultValue]];
      const group = e.type === 'radio' ? all().filter(o => o.type === 'radio' && o.name === e.name) : e.hasAttribute('aria-pressed') ? [...e.parentElement.querySelectorAll(':scope > button[aria-pressed]')] : [];
      const name = o => keys().find(([, x]) => x === o)[0];
      return [[key], ...group.filter(o => o !== e).map(o => [name(o)]), ...(group.length > 1 ? [[key]] : [])];
    },
    // Where the control and those beside it stand, how tall the lab is, and how much kept room is blank.
    snap: key => {
      const e = find(key), box = document.querySelector('section.lab'), mine = e?.closest('section.lab') ?? box;
      const beside = e ? [...face(e).parentElement.children].flatMap(c => (c.matches('button, input, select') ? [c] : [...c.querySelectorAll(':scope > :is(button, input, select)')])).filter(c => c !== e && c.checkVisibility()).map(at) : [];
      return { at: e && at(e), beside, tall: Math.round(mine.getBoundingClientRect().height * 10) / 10 };
    },
    running: key => inLab(key, '.tool-readout').some(e => /…/.test(e.textContent) || e.getAttribute('aria-busy') === 'true'),
    look: key => inLab(key, '.tool-readout')[0]?.scrollIntoView({ block: 'center' }),
    words: key => inLab(key, '.tool-readout')[0]?.textContent.slice(0, 60),
    blank: key => inLab(key, '[data-room]').filter(e => e.checkVisibility()).map(e => {
      const room = e.dataset.room, full = e.getBoundingClientRect().height;
      e.removeAttribute('data-room');
      const bare = e.getBoundingClientRect().height;
      e.setAttribute('data-room', room);
      return Math.round(full - bare);
    }).reduce((a, b) => Math.max(a, b), 0),
    // Where a drag of this slider would end: null for a control that is not a slider.
    drag: (key, value) => { const e = find(key); return e && on(e) && e.matches('input[type=range]') ? value ?? (+e.value === +e.max ? e.min : e.max) : null; },
    act: (key, value, held) => {
      const e = find(key);
      if (!e || !on(e)) return false;
      if (e.matches('select, input[type=range]')) {
        e.value = value ?? (e.matches('select') ? [...e.options].find(o => !o.selected).value : +e.value === +e.max ? e.min : e.max);
        for (const type of held ? ['input'] : ['input', 'change']) e.dispatchEvent(new Event(type, { bubbles: true }));
      } else e.click();
      return true;
    },
    show: key => find(key)?.scrollIntoView({ block: 'center' }),
    // A choice sets a lab up; the run buttons beside it then play.
    choice: key => !!find(key)?.matches('input[type=radio], button[aria-pressed], select'),
    runs: key => keys().filter(([, e]) => on(e) && e.matches('button:not([aria-pressed])') && e.closest('section.lab') === find(key)?.closest('section.lab') && !e.closest('qce-guess')).map(([k]) => k),
  };
};
// These draw another circuit, table or picture for another choice, and draw it late. Their controls still stay put.
const LATER = ['shots'];
test('at 320, 390, 768 and 1280px no lab control moves, nothing resizes by itself, no hole is left', { timeout: 7_200_000 }, async t => {
  const bad = new Set(), started = Date.now();
  let presses = 0;
  const open = async (width, route) => {
    // One context a page: the fake clock belongs to the context.
    const page = await (await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'no-preference' })).newPage();
    page.setDefaultTimeout(60_000);
    await page.clock.install();
    await applyHeaders(page);
    await page.goto(origin + route, { waitUntil: 'load' });
    // Closed boxes hide controls, and a stuck picture moves with the scroll: open and unstick them.
    await page.evaluate(() => {
      document.querySelectorAll('.tool details').forEach(d => { d.open = true; });
      document.querySelectorAll('*').forEach(e => { if (getComputedStyle(e).position === 'sticky') e.style.setProperty('position', 'static', 'important'); });
    });
    // The clock is fake: a script waiting for a frame needs it to run.
    await labReady(page, `${width}px ${route}`, () => page.clock.runFor(50));
    await page.evaluate(labControls);
    await delay(100);
    await page.clock.runFor(100);
    return page;
  };
  const hole = width => (width < 768 ? 80 : 55);
  // A run lands only while its lab is on screen: a report still under way, or a hole, gets the reader's look and more time.
  const land = async (page, width, key) => {
    for (let i = 0; ; i++) {
      const [blank, running] = await page.evaluate(k => [window.lab.blank(k), window.lab.running(k)], key);
      if (i === 4 || !running && blank <= hole(width)) return blank;
      await page.evaluate(k => window.lab.look(k), key);
      await delay(100);
      await page.clock.runFor(2000);
    }
  };
  // Blank room half a second, one and two seconds into whatever plays; 3.5 s have passed at the end.
  const playing = async (page, key) => {
    let most = 0;
    for (const ms of [450, 500, 1000]) {
      await page.clock.runFor(ms);
      most = Math.max(most, await page.evaluate(k => window.lab.blank(k), key));
    }
    await page.clock.runFor(1500);
    return most;
  };
  const press = async (page, width, route, key, value) => {
    await page.evaluate(k => window.lab.show(k), key);
    await delay(60);
    const was = await page.evaluate(k => window.lab.snap(k), key);
    const name = was.at && await page.evaluate(k => window.lab.name(k), key);
    const at = `${width}px ${route.split('/')[2]} "${name}"${value === undefined ? '' : ` = ${value}`}`;
    // A slider is first held: the words under a finger keep their room too.
    const to = await page.evaluate(([k, v]) => window.lab.drag(k, v), [key, value]);
    if (to !== null) {
      await page.evaluate(([k, v]) => window.lab.act(k, v, true), [key, to]);
      await page.clock.runFor(50);
      const held = await page.evaluate(k => window.lab.blank(k), key);
      if (held > hole(width)) bad.add(`${at}: ${held}px of blank room while held`);
    }
    if (!await page.evaluate(([k, v]) => window.lab.act(k, v), [key, to ?? value])) return;
    presses++;
    await page.clock.runFor(50);
    const soon = await page.evaluate(k => window.lab.snap(k), key);
    const early = await playing(page, key);
    const blank = await land(page, width, key);
    const late = await page.evaluate(k => window.lab.snap(k), key);
    const moved = (a, b) => a && b && (Math.abs(a[0] - b[0]) > .5 || Math.abs(a[1] - b[1]) > .5);
    if (moved(was.at, soon.at) || moved(was.at, late.at)) bad.add(`${at}: moved from ${was.at} to ${soon.at}, ${late.at}`);
    if (was.beside.length === soon.beside.length && was.beside.some((p, i) => moved(p, soon.beside[i]))) bad.add(`${at}: a control beside it moved`);
    if (Math.abs(late.tall - soon.tall) > .5 && !LATER.includes(route.split('/')[2])) bad.add(`${at}: the lab resized later by ${Math.round(late.tall - soon.tall)}px`);
    if (early > hole(width)) bad.add(`${at}: ${early}px of blank room while it plays`);
    if (blank > hole(width)) bad.add(`${at}: ${blank}px of blank room under "${await page.evaluate(k => window.lab.words(k), key)}"`);
  };
  const done = async (page, width, route) => {
    for (const tool of await page.evaluate(() => [...window.lab.empty])) bad.add(`${width}px ${route.split('/')[2]}: ${tool} report stood empty`);
    await page.context().close();
  };
  const jobs = [];
  await eachAtOnce(publicLabs.flatMap(route => WIDTHS.map(width => ({ width, route }))), async ({ width, route }) => {
    const html = readFileSync(resolve(`dist${route}index.html`), 'utf8');
    for (const [, attrs, words] of html.matchAll(/<p\b([^>]*\bclass="[^"]*tool-readout[^"]*"[^>]*)>([\s\S]*?)<\/p>/g)) if (!/data-(status|error)|role="status"/.test(attrs) && !words.trim()) bad.add(`${route.split('/')[2]}: a report is empty in the HTML`);
    const page = await open(width, route);
    // Seen for real first: the sight check runs on the real clock, the animations on the fake one.
    await page.locator('section.lab .tool').first().evaluate(e => e.scrollIntoView({ block: 'start' }));
    await delay(200);
    const early = await playing(page);
    if (early > hole(width)) bad.add(`${width}px ${route.split('/')[2]} at first: ${early}px of blank room while it plays`);
    const blank = await land(page, width);
    if (blank > hole(width)) bad.add(`${width}px ${route.split('/')[2]} at first: ${blank}px of blank room`);
    const on = await page.evaluate(() => window.lab.on());
    jobs.push(...on.map(key => ({ width, route, key, on })));
    // Then the reader picks a guess, which turns more on.
    if (await page.locator('qce-guess').count()) jobs.push({ width, route, on, guess: true });
    await done(page, width, route);
  });
  // Given a paused double slit, the next button stays where it was.
  jobs.push(...WIDTHS.map(width => ({ width, route: '/learn/double-slit/', pause: true })));
  // Given the bomb tester's Zeno method at its most rounds, its run button is pressed too.
  const BOMB = '/learn/bomb-tester/';
  if (publicLabs.includes(BOMB)) jobs.push(...WIDTHS.map(width => ({ width, route: BOMB, zeno: true })));
  await eachAtOnce(jobs, async ({ width, route, key, on, guess, pause, zeno }) => {
    const page = await open(width, route);
    try {
      if (zeno) {
        const named = start => page.evaluate(s => window.lab.on().find(k => k.startsWith(s)), start);
        const method = await named('radio|Many small turns');
        await press(page, width, route, method);
        await press(page, width, route, await named('range|'), '100');
        const runs = await page.evaluate(k => window.lab.runs(k), method);
        assert(runs.length && await page.locator('qce-bomb-tester input[type="range"]').inputValue() === '100', `${width}px: 100 Zeno rounds`);
        for (const run of runs) await press(page, width, route, run);
        return;
      }
      if (pause) {
        const more = page.locator('qce-double-slit [data-sample], qce-double-slit button', { hasText: 'Sample 1,000 more' }).first();
        await more.scrollIntoViewIfNeeded();
        const was = await more.boundingBox();
        await page.locator('qce-double-slit [data-pause]').click();
        const now = await more.boundingBox();
        if (Math.abs(now.x - was.x) > .5 || Math.abs(now.y - was.y) > .5) bad.add(`${width}px double-slit: Pause moves "Sample 1,000 more" by ${now.x - was.x}px`);
        return;
      }
      if (guess) {
        await page.locator('qce-guess input').first().check();
        await page.locator('qce-guess').first().getByRole('button', { name: 'Check my guess' }).click();
        await page.clock.runFor(3500);
      } else {
        await press(page, width, route, key);
        if (await page.evaluate(k => window.lab.choice(k), key)) for (const run of await page.evaluate(k => window.lab.runs(k), key)) await press(page, width, route, run);
        for (const [other, value] of (await page.evaluate(k => window.lab.others(k), key)).slice(0, 8)) await press(page, width, route, other, value);
      }
      // What this turned on: each is used once.
      for (const fresh of (await page.evaluate(() => window.lab.on())).filter(k => !on.includes(k)).slice(0, 12)) await press(page, width, route, fresh);
    } finally { await done(page, width, route); }
  });
  t.diagnostic(`${presses} presses in ${publicLabs.length} labs at ${WIDTHS.length} widths, ${Math.round((Date.now() - started) / 1000)} s`);
  if (process.env.SWEEP_LOG) console.log([...bad].sort().join("\n"));
  assert(presses > publicLabs.length || (only && !publicLabs.length), 'controls were used');
  assert.deepEqual([...bad].sort(), []);
});
// Given a gate lab whose menus come and go, then a hidden menu takes no place and no menu cuts its words.
for (const [lesson, width] of ['controlled-gates', 'bell-states'].flatMap(l => [390, 1280].map(w => [l, w]))) test(`${width}px ${lesson}: the gate menus leave no hole and cut no word`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  const menus = () => page.locator('qce-gate-lab .controls label').evaluateAll(labels => labels.map(label => {
    const select = label.querySelector('select'), style = getComputedStyle(select), pen = document.createElement('canvas').getContext('2d');
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const need = Math.max(...[...select.options].map(o => pen.measureText(o.textContent).width)) + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + 18;
    return { name: select.dataset.control, seen: select.checkVisibility({ visibilityProperty: true }), tall: label.getBoundingClientRect().height, cut: need - select.getBoundingClientRect().width };
  }));
  for (const menu of await menus()) {
    if (!menu.seen) assert.equal(menu.tall, 0, `${menu.name} is hidden and takes no place`);
    else assert(menu.cut <= 0, `${menu.name} cuts ${Math.round(menu.cut)}px of its words`);
  }
}));

// Given any public lesson, before a lab's script has run, then the room kept for its reports leaves no big hole.
test('before any lab script runs, no lab holds a big blank', { timeout: 600_000 }, async () => {
  const bad = [], headers = { ...builtHeaders(), 'content-security-policy': "script-src 'none'" };
  await Promise.all(widths.map(async width => {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    try {
      await applyHeaders(page, headers);
      for (const route of publicLabs) {
        await page.goto(origin + route, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        const { run, blank } = await page.evaluate(() => ({
          run: [...document.querySelectorAll('section.lab .tool')].some(e => e.localName.includes('-') && customElements.get(e.localName)),
          blank: Math.max(0, ...[...document.querySelectorAll('section.lab [data-room]')].filter(e => e.checkVisibility()).map(e => {
            const room = e.dataset.room, full = e.getBoundingClientRect().height;
            e.removeAttribute('data-room');
            const bare = e.getBoundingClientRect().height;
            e.dataset.room = room;
            return Math.round(full - bare);
          })),
        }));
        assert(!run, `${route}: a lab script ran`);
        if (blank > (width < 768 ? 80 : 55)) bad.push(`${width}px ${route.split('/')[2]}: ${blank}px`);
      }
    } finally { await page.close(); }
  }));
  assert.deepEqual(bad.sort(), []);
});

// Given the bomb tester's Zeno method, when the rounds go from 1 to 100, then the button under the slider never moves.
for (const width of widths) test(`${width}px bomb tester: no number of rounds moves the buttons under it`, { timeout: 180_000, skip: notOut('/learn/bomb-tester/') }, () => visit(width, '/learn/bomb-tester/', async page => {
  const tool = page.locator('qce-bomb-tester');
  await tool.getByRole('radio', { name: 'Many small turns (Zeno)' }).check();
  const spots = await tool.evaluate(e => {
    const range = e.querySelector('input[type="range"]'), run = e.querySelector('[data-run]'), seen = new Set();
    for (let n = +range.min; n <= +range.max; n++) {
      range.value = n;
      range.dispatchEvent(new Event('input', { bubbles: true }));
      seen.add(Math.round(run.getBoundingClientRect().top - range.getBoundingClientRect().top));
    }
    return [...seen];
  });
  assert.equal(spots.length, 1, `the button stood at ${spots.join(', ')}px under the slider`);
}));

// Given 128 bits on a phone, when they are generated again, then the lab is as tall when the new report lands.
test('314px quantum random: the lab keeps its height when a shorter report lands', { timeout: 180_000, skip: notOut('/learn/quantum-random/') }, () => visit(314, '/learn/quantum-random/', async page => {
  const tool = page.locator('qce-quantum-coins'), words = tool.locator('.tool-readout');
  const tall = () => tool.evaluate(e => e.getBoundingClientRect().height);
  await tool.evaluate(e => e.scrollIntoView({ block: 'start' }));
  for (let n = 64; n <= 128; n += 32) {
    await tool.locator('[data-flip]').click();
    await words.filter({ hasText: `${n} bits in each row` }).waitFor();
  }
  await tool.locator('[data-again]').click();
  const was = await tall();
  await words.filter({ hasText: 'Generate again, 128 bits' }).waitFor();
  assert.equal(await tall(), was);
}, { reducedMotion: 'no-preference' }));

// Given the double slit on the narrowest phone and a wider font, then the counter keeps its height from 0 to 30,000.
test('320px double slit: the counter never wraps late', { timeout: 180_000, skip: notOut('/learn/double-slit/') }, () => visit(320, '/learn/double-slit/', async page => {
  const heights = await page.locator('qce-double-slit .count').evaluate(line => {
    line.style.letterSpacing = '.04em';
    return ['0', '30,000'].map(n => { line.querySelector('[data-n]').textContent = n; return line.getBoundingClientRect().height; });
  });
  assert.equal(heights[0], heights[1]);
}));

// Given a Zeno sweep on its way, then its words are not read aloud; the summary that follows is.
test('390px quantum Zeno: a running sweep is not read aloud, its summary is', { timeout: 180_000, skip: notOut('/learn/quantum-zeno/') }, () => visit(390, '/learn/quantum-zeno/', async page => {
  const tool = page.locator('qce-zeno-freeze'), words = tool.locator('.tool-readout');
  await tool.getByRole('button', { name: /^Run \d+ new qubits$/ }).evaluate(e => e.scrollIntoView({ block: 'center' }));
  await delay(2000);
  await tool.getByRole('button', { name: /^Run \d+ new qubits$/ }).click();
  assert.match(await words.textContent(), /running/);
  assert.equal(await words.getAttribute('aria-live'), 'off');
  await words.filter({ hasNotText: 'running' }).waitFor();
  assert.equal(await words.getAttribute('aria-live'), 'polite');
}, { reducedMotion: 'no-preference' }));

// Given a level with several formula boxes, then a screen reader can tell them apart by name.
test('320px Bell states Deep dive: no two formula boxes share a name', { timeout: 180_000, skip: notOut('/learn/bell-states/') }, () => visit(320, '/learn/bell-states/', async page => {
  await page.locator('input[name="depth"][value="engineer"]').check({ force: true });
  const boxes = page.locator('.depth .katex[role="region"]');
  await boxes.nth(1).waitFor();
  const names = await boxes.evaluateAll(all => all.map(e => e.getAttribute('aria-label')));
  assert.equal(new Set(names).size, names.length, names.join(', '));
}));

// Given a lab that plays by itself, then while its first run is under way no big empty box stands under the report.
// Given a lab that plays by itself, when its first run is half a second old, then the report holds the counts so far,
// is not read aloud, and fills its room; when the run has landed, it is read.
const firstRuns = { 'bell-test': /Won \d+ of \d+ rounds/, epr: /\d+ pairs: opposite results/, 'stern-gerlach': /up and nothing in between|\d+ atoms( so far)?:/, 'mach-zehnder': /Got \d+ at D0/, polarization: /Of [\d,]+ lamp photons/, interference: /Shots: \d+ of \d+ gave 0/, phase: /So far: \d+ zeros?|This batch of 100 gave/ };
for (const [lesson, counts] of Object.entries(firstRuns)) test(`390px ${lesson}: while the first run plays, the report counts along and fills its room`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  const readout = page.locator('section.lab .tool-readout').first();
  await readout.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await delay(500);
  const { blank, words, busy, live } = await readout.evaluate(e => {
    const room = e.dataset.room, full = e.getBoundingClientRect().height;
    e.removeAttribute('data-room');
    const bare = e.getBoundingClientRect().height;
    e.dataset.room = room;
    return { blank: Math.round(full - bare), words: e.textContent, busy: e.getAttribute('aria-busy') === 'true', live: e.getAttribute('aria-live') };
  });
  assert(blank <= 80, `${blank}px blank under "${words.slice(0, 60)}"`);
  assert.match(words, counts);
  if (busy) assert.equal(live, 'off', 'a playing run is not read aloud');
  await page.locator('section.lab .tool-readout[aria-busy="true"]').waitFor({ state: 'detached' });
  assert.equal(await readout.getAttribute('aria-live'), 'polite', 'the last report is read');
}, { reducedMotion: 'no-preference' }));

// Given a run that plays, when the slider is held at a new value with a real mouse, then the report names that value at
// once and is not read aloud until the release.
for (const [lesson, named] of [['mach-zehnder', v => `phase ${v}°`], ['interference', v => `Phase ${v}°`], ['quantum-zeno', v => `${v} checks`], ['measurement', v => `${Math.abs(v).toFixed(3)}|1⟩`]]) test(`390px ${lesson}: a held slider's report names the new value while a run plays`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  const lab = page.locator('section.lab').first(), slider = lab.locator('input[type="range"]').first(), readout = lab.locator('.tool-readout').first();
  await slider.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await delay(800);
  const box = await slider.boundingBox(), share = await slider.evaluate(e => (e.value - e.min) / (e.max - e.min)), y = box.y + box.height / 2;
  await page.mouse.move(box.x + 8 + share * (box.width - 16), y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * (share > .5 ? .2 : .85), y, { steps: 5 });
  await delay(100);
  const value = await slider.inputValue(), words = await readout.textContent();
  assert(words.includes(named(value)), `held at ${value}: "${words.slice(0, 80)}"`);
  assert.equal(await readout.getAttribute('aria-live'), 'off');
  await page.mouse.up();
  await lab.locator('.tool-readout[aria-busy="true"]').waitFor({ state: 'detached' });
  assert.equal(await readout.getAttribute('aria-live'), 'polite');
}, { reducedMotion: 'no-preference' }));

// Given a played game, when a dial is dragged away and back to where it began, which releases no new value, then new rounds
// play as the report says, also when the mouse is let go beside the slider.
for (const engine of [chromium, webkit]) for (const [where, off] of [['on', 0], ['beside', 60]]) test(`${engine.name()}: bell-test plays new rounds after a dial is dragged back to its start and let go ${where} the slider`, { timeout: 180_000, skip: (engine === webkit && noWebkit) || notOut('/learn/bell-test/') }, () => inEngine(engine, async page => {
  await page.goto(`${origin}/learn/bell-test/`, { waitUntil: 'load' });
  const tool = page.locator('qce-chsh-game'), slider = tool.locator('input[type="range"]').first(), readout = tool.locator('.tool-readout');
  await slider.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await readout.filter({ hasText: 'Won ' }).waitFor();
  const start = await slider.inputValue();
  const box = await slider.boundingBox(), share = await slider.evaluate(e => (e.value - e.min) / (e.max - e.min)), y = box.y + box.height / 2, thumb = box.x + 8 + share * (box.width - 16);
  await page.mouse.move(thumb, y);
  await page.mouse.down();
  await page.mouse.move(thumb + 60, y, { steps: 5 });
  await readout.filter({ hasText: 'Let go, and new rounds play' }).waitFor();
  await page.mouse.move(thumb, y + off, { steps: 5 });
  assert.equal(await slider.inputValue(), start);
  await page.mouse.up();
  await readout.filter({ hasText: 'Won ' }).waitFor({ timeout: 10_000 });
}));

// Given tested bombs, when Rounds is dragged away and back to where it began, which releases no new value, then the new
// batch still reports what it did.
test('390px bomb tester: after a drag back to its start the batch is still reported', { timeout: 180_000, skip: notOut('/learn/bomb-tester/') }, () => visit(390, '/learn/bomb-tester/', async page => {
  const tool = page.locator('qce-bomb-tester'), slider = tool.locator('input[type="range"]'), readout = tool.locator('.tool-readout');
  await tool.getByRole('radio', { name: /Zeno/ }).check();
  await tool.locator('[data-run]').click();
  await readout.filter({ hasText: 'tested' }).waitFor();
  await slider.evaluate(e => e.scrollIntoView({ block: 'center' }));
  const box = await slider.boundingBox(), share = await slider.evaluate(e => (e.value - e.min) / (e.max - e.min)), y = box.y + box.height / 2, thumb = box.x + 8 + share * (box.width - 16);
  await page.mouse.move(thumb, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * .9, y, { steps: 4 });
  await page.mouse.move(thumb, y, { steps: 4 });
  await page.mouse.up();
  await delay(500);
  assert.match(await readout.textContent(), /\d+ (live )?(bombs?|duds?) tested/);
}));

// Given the narrowest screen, when each bomb and test is chosen, then no pile name makes the piles taller or shorter.
test('320px bomb tester: every pile name fits the room kept for it', { timeout: 180_000, skip: notOut('/learn/bomb-tester/') }, () => visit(320, '/learn/bomb-tester/', async page => {
  const tool = page.locator('qce-bomb-tester'), heights = [];
  await page.evaluate(() => document.fonts.ready);
  for (const method of ['basic', 'zeno']) for (const bomb of ['live', 'dud']) {
    await tool.locator(`input[value="${method}"]`).check();
    await tool.locator(`input[value="${bomb}"]`).check();
    heights.push(await tool.locator('figcaption > div').evaluateAll(all => all.map(e => e.getBoundingClientRect().height).join()));
  }
  assert.deepEqual(heights, heights.map(() => heights[0]));
}));

// Given a finished Bell test, when a dial is dragged and not yet released, then the report is the new dials' start: no
// old dial and no old counts. A drag back to where it began releases nothing, so reading aloud must return anyway.
test('390px bell-test: while a dial is dragged the report names the new dial and no old counts', { timeout: 180_000, skip: notOut('/learn/bell-test/') }, () => visit(390, '/learn/bell-test/', async page => {
  const lab = page.locator('qce-chsh-game'), readout = lab.locator('.tool-readout'), dial = lab.locator('input[type="range"]').first();
  await dial.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await lab.locator('.tool-readout', { hasText: 'Won ' }).waitFor();
  const was = await dial.boundingBox();
  await dial.evaluate(e => { e.value = '-35'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  const during = await readout.textContent();
  assert.match(during, /Alice −35° if asked 0.*Let go, and new rounds play\.$/);
  assert.doesNotMatch(during, /Won /);
  assert.equal(await readout.getAttribute('aria-live'), 'off');
  assert.deepEqual(await dial.boundingBox(), was, 'the dial under the finger stays');
  await dial.evaluate(e => e.dispatchEvent(new Event('change', { bubbles: true })));
  assert.equal(await readout.getAttribute('aria-live'), 'polite');
  await lab.locator('.tool-readout', { hasText: 'Won ' }).waitFor();
  const box = await dial.boundingBox(), y = box.y + box.height / 2, thumb = box.x + box.width * (-35 + 90) / 180;
  await page.mouse.move(thumb, y);
  await page.mouse.down();
  await page.mouse.move(thumb + 60, y, { steps: 3 });
  await page.mouse.move(thumb, y, { steps: 3 });
  await page.mouse.up();
  await readout.filter({ hasText: 'Won ' }).waitFor();
  await lab.locator('.tool-readout[aria-live="polite"]').waitFor(); // a drag back to its start speaks again later
}));

// Given the same in every other lab whose report named the old setting: after one release, a drag changes the words.
for (const lesson of ['double-slit', 'entanglement', 'hadamard', 'no-cloning', 'quantum-random', 'rotations', 'superposition', 'gates']) test(`390px ${lesson}: the report follows a slider while it is dragged`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  const lab = page.locator('section.lab', { has: page.locator('input[type="range"]') }).first(), slider = lab.locator('input[type="range"]').first();
  const words = () => lab.locator(':is(.tool-readout, [data-live])').allTextContents();
  const move = (share, ...events) => slider.evaluate((e, [share, events]) => {
    const low = +e.min || 0;
    e.value = Math.round(low + (+e.max - low) * share);
    for (const type of events) e.dispatchEvent(new Event(type, { bubbles: true }));
  }, [share, events]);
  await slider.evaluate(e => e.scrollIntoView({ block: 'center' }));
  await delay(600);
  await move(1, 'input', 'change');
  await delay(600);
  const was = await words(), place = await slider.boundingBox();
  assert(was.some(t => t.trim()), 'there are words to compare');
  await move(.3, 'input');
  await delay(100);
  assert.deepEqual((await words()).filter((t, i) => t.trim() && t === was[i]), [], 'the old setting\'s words stand');
  assert.deepEqual(await slider.boundingBox(), place, 'the slider under the finger stays');
}));

// Given a dud, then the pile that would prove a live bomb says so.
test('bomb tester: with a dud no pile speaks of a live bomb', { timeout: 180_000, skip: notOut('/learn/bomb-tester/') }, () => visit(390, '/learn/bomb-tester/', async page => {
  const tool = page.locator('qce-bomb-tester'), pile = tool.locator('.safe [data-name]');
  assert.equal(await pile.textContent(), 'Dark click: never with a dud');
  assert.match(await tool.locator('.tool-readout').textContent(), /Model chances for a dud \(rounded\): 0% boom, 0% dark click, 100% bright click\.$/);
  await tool.getByRole('radio', { name: 'Live' }).check();
  assert.equal(await pile.textContent(), 'Dark click: live, no boom');
}));
// Given a lab's button, when its first press adds or drops a line above it, then the button stays where it was.
for (const [lesson, button] of [['probabilistic-bits', 'qce-random-bit [data-flip="1"]'], ['entanglement', 'qce-linked-pairs .pick[data-p="0"]']]) for (const width of [320, 390]) test(`${width}px ${lesson}: the pressed button does not move`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  const control = page.locator(button);
  await control.scrollIntoViewIfNeeded();
  const was = await place(control);
  await control.click();
  assert.deepEqual(await place(control), was);
}));
// Given filter B out of the beam, then its angle controls are off; with it in, they work and nothing has moved.
for (const width of [390, 1280]) test(`${width}px polarization: the angle of filter B is off while B is out`, { timeout: 180_000, skip: notOut('/learn/polarization/') }, () => visit(width, '/learn/polarization/', async page => {
  const tool = page.locator('qce-three-filters'), box = tool.getByRole('checkbox', { name: 'Add filter B' });
  const angle = tool.locator('.angle :is(input, button)');
  const off = () => angle.evaluateAll(all => all.map(e => e.disabled));
  await box.scrollIntoViewIfNeeded();
  assert.deepEqual(await off(), [true, true, true, true, true]);
  const pressed = () => tool.locator('[data-a="45"]').evaluate(e => getComputedStyle(e).backgroundColor);
  const outLook = await pressed(), was = [await place(box), (await guessLab(page).boundingBox()).height];
  await box.check();
  assert.deepEqual(await off(), [false, false, false, false, false]);
  assert.notEqual(await pressed(), outLook, 'the chosen angle looks on only while B is in');
  await delay(2500);
  assert.deepEqual([await place(box), (await guessLab(page).boundingBox()).height], was, 'nothing moves when B goes in');
}, { reducedMotion: 'no-preference' }));
test('guess first: without JavaScript every result shows and no words cover it', { timeout: 180_000 }, async () => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    for (const lesson of [...publicCalculators, ...Object.keys(experiments)]) {
      if (notOut(`/learn/${lesson}/`)) continue;
      await page.goto(`${origin}/learn/${lesson}/`);
      if (publicCalculators.includes(lesson)) assert.deepEqual(await heldResult(guessLab(page)), given, lesson);
      // Canvases and the superposition counts are empty or hidden without JavaScript: only text is checked.
      else for (const part of experiments[lesson].parts.filter(p => p === '.tool-readout' || p === '.views'))
        assert(await guessLab(page).locator(part).first().isVisible(), `${lesson} ${part}`);
    }
  } finally { await context.close(); }
});
// Given labs that play by themselves, when they come into view, then they play: they start where the guess stays open.
for (const [lesson, tag] of [['epr', 'qce-epr-pairs'], ['bell-test', 'qce-chsh-game'], ['double-slit', 'qce-double-slit'], ['mach-zehnder', 'qce-mach-zehnder']]) test(`guess first: ${lesson} plays at once`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  const pictures = () => page.locator(`${tag} canvas`).evaluateAll(cs => cs.map(c => c.toDataURL()).join());
  const before = await pictures();
  await page.locator(`${tag} canvas`).first().scrollIntoViewIfNeeded();
  await delay(1500);
  assert.notEqual(await pictures(), before);
}, { reducedMotion: 'no-preference' }));
test('guess first: the home page double slit runs at once', { timeout: 180_000, skip: notOut('/learn/double-slit/') }, () => visit(390, '/', async page => {
  await page.locator('qce-double-slit canvas').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > 0);
}));

// Given a 390 by 844 phone, when a control sits at the bottom edge, then the whole picture it changes is on screen under the header.
const onePhoneScreen = [
  ['bell-test', 'qce-chsh-game', 'canvas', ['.play']],
  ['epr', 'qce-epr-pairs', '.views', ['[data-send]', '.opts label']],
  ['bloch', 'qce-bloch-sphere', 'canvas', ['.again', 'input[name=theta]']],
  ['stern-gerlach', 'qce-stern-gerlach', '.views', ['[data-fire]', '.opts label']],
  ['interference', 'qce-two-ways', '.ways, .results', ['input[type=range]', '.fire']],
  ['mach-zehnder', 'qce-mach-zehnder', 'canvas', ['input[type=range]', '[data-send]']],
  ['phase', 'qce-phase-dials', '.batches', ['[data-new]', 'input[type=range]']],
  ['bases', 'qce-basis-meter', 'canvas', ['[data-shots]', '[data-basis]']],
];
for (const [lesson, tag, pictures, controls] of onePhoneScreen) test(`phone: ${lesson} shows its picture with its control`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  await passGuess(page);
  for (const control of controls) {
    const [need, room] = await page.locator(tag).evaluate((tool, [pictures, control]) => {
      const top = Math.min(...[...tool.querySelectorAll(pictures)].map(el => el.getBoundingClientRect().top));
      return [tool.querySelector(control).getBoundingClientRect().bottom - top, innerHeight - document.querySelector('body > header').getBoundingClientRect().height];
    }, [pictures, control]);
    assert(need <= room, `${lesson} ${control}: needs ${Math.round(need)}px of ${Math.round(room)}`);
  }
}, { viewport: { width: 390, height: 844 } }));

// Given keyboard focus on a lab's main button, when pressing it switches the button off, then focus stays and a second press does nothing.
const holds = button => button.evaluate(el => el === document.activeElement && !el.disabled);
const ready = (page, selector) => page.waitForFunction(s => { const b = document.querySelector(s); return !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }, selector);
for (const [lesson, button, after] of [['stern-gerlach', 'qce-stern-gerlach [data-fire]', /800 atoms/], ['epr', 'qce-epr-pairs [data-send]', /400 pairs/], ['bell-test', 'qce-chsh-game .play', /of 500 rounds/]]) test(`keyboard: ${lesson} keeps focus on its busy button`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(1280, `/learn/${lesson}/`, async page => {
  await passGuess(page);
  await page.locator(button).scrollIntoViewIfNeeded();
  await ready(page, button);
  await page.locator(button).press('Enter');
  assert.equal(await page.locator(button).getAttribute('aria-disabled'), 'true', 'Off while it runs');
  assert(await holds(page.locator(button)), 'Focus stays while it runs');
  await page.keyboard.press('Enter'); // does nothing
  await ready(page, button);
  assert(await holds(page.locator(button)), 'Focus stays when it is done');
  assert.match(await page.locator(button.split(' ')[0] + ' .tool-readout').textContent(), after, 'One batch per press');
}, { reducedMotion: 'no-preference' }));
for (const [lesson, button, presses] of [['polarization', 'qce-three-filters .fire', 3], ['double-slit', 'qce-double-slit [data-fire]', 26]]) test(`keyboard: ${lesson} keeps focus on its full button`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(1280, `/learn/${lesson}/`, async page => {
  await passGuess(page);
  await page.locator(button).scrollIntoViewIfNeeded();
  await page.locator(button).focus();
  for (let i = 0; i < presses; i++) { await page.keyboard.press('Enter'); await delay(60); }
  await page.waitForFunction(s => document.querySelector(s).getAttribute('aria-disabled') === 'true', button);
  assert(await holds(page.locator(button)), 'Focus stays at the limit');
}));

// Given the circuit lab on a narrow phone, then each label sits above its value, so a matrix row and a long word stay whole.
for (const width of [320, 390]) test(`circuit lab ${width}px: each label sits above its value`, { timeout: 180_000, skip: notOut('/learn/cnot/') }, () => visit(width, '/learn/cnot/', async page => {
  await passGuess(page);
  const lab = page.locator('qce-gate-lab').first();
  await lab.getByRole('button', { name: 'Next' }).click();
  const rows = await lab.locator('dl > div').evaluateAll(rows => rows.map(r => [r.querySelector('dt').textContent, r.querySelector('dd').getBoundingClientRect().top >= r.querySelector('dt').getBoundingClientRect().bottom - 1]));
  assert(rows.some(([label]) => label.startsWith('Matrix row 0')) && rows.some(([label]) => label.startsWith('Concurrence')), 'Both kinds of row are here');
  assert(rows.every(([, above]) => above), JSON.stringify(rows));
  await checkLayout(page);
}));
// Given a two-qubit gate with its wires turned round, then its matrix rows say the order they are written in.
test('circuit lab: a matrix row names the order of its qubits', { timeout: 180_000, skip: notOut('/learn/circuit-identities/') }, () => visit(390, '/learn/circuit-identities/', async page => {
  await passGuess(page);
  const lab = page.locator('qce-gate-lab');
  await lab.getByRole('combobox', { name: 'Identity' }).selectOption('Reverse CNOT');
  await lab.getByText('Jump to a step').click();
  await lab.getByRole('button', { name: /Right: CNOT on q1, q0/ }).click();
  assert.deepEqual(await lab.locator('dl dt').allTextContents(), [0, 1, 2, 3].map(i => `Matrix row ${i}, q1 then q0`));
}));
// Given a Toffoli run, then all eight outcomes show at once: the only row with a result was below the box.
test('toffoli 390px: every outcome row shows after shots', { timeout: 180_000, skip: notOut('/learn/toffoli/') }, () => visit(390, '/learn/toffoli/', async page => {
  await passGuess(page);
  const lab = page.locator('qce-gate-lab').first();
  await lab.getByRole('button', { name: 'Run shots' }).click();
  const box = await lab.locator('[data-outcomes]').evaluate(el => [el.children.length, el.scrollHeight - el.clientHeight]);
  assert.deepEqual(box, [8, 0]);
}));
// Given the rotation lab, then the slider spans the lab and a number box holds the same whole degrees.
for (const width of [320, 1280]) test(`rotations ${width}px: a full-width slider and a number box stay equal`, { timeout: 180_000, skip: notOut('/learn/rotations/') }, () => visit(width, '/learn/rotations/', async page => {
  const lab = page.locator('qce-bloch-gate-study');
  const slider = lab.getByRole('slider', { name: 'Angle (degrees)' }), box = lab.getByLabel('Angle as a number');
  const [sliderWidth, labWidth] = await slider.evaluate(el => [el.getBoundingClientRect().width, el.closest('qce-bloch-gate-study').getBoundingClientRect().width]);
  assert(sliderWidth >= labWidth - 1, `${sliderWidth} of ${labWidth}`);
  assert.equal(await box.inputValue(), '90');
  await slider.press('ArrowRight');
  assert.equal(await box.inputValue(), '91');
  await box.fill('-450');
  await box.press('Enter');
  assert.equal(await slider.inputValue(), '-450');
  const readout = await lab.locator('.tool-readout').textContent();
  assert.match(readout, /RX\(−450°\)/);
  // Typed key by key: a number field drops the comma of "22,5" and takes 225.
  for (const bad of ['22,5', '721', '1.5', '']) {
    await box.fill('');
    await box.pressSequentially(bad);
    await box.press('Tab');
    assert.equal(await lab.getByText('Type a whole number from −720 to 720.').count(), 1, `"${bad}"`);
    assert.equal(await box.getAttribute('aria-invalid'), 'true');
    assert.equal(await slider.inputValue(), '-450');
    assert.equal(await lab.locator('.tool-readout').textContent(), readout);
  }
  await box.fill('30');
  await box.press('Enter');
  assert.equal(await lab.getByText('Type a whole number').count(), 0);
  assert.equal(await slider.inputValue(), '30');
  await checkLayout(page);
}));
// Given the Pauli lab, when the reader picks a second operation, then the lab shows the state after it.
test('pauli: a new second operation shows the state after the second gate', { timeout: 180_000, skip: notOut('/learn/pauli/') }, () => visit(390, '/learn/pauli/', async page => {
  const lab = page.locator('qce-bloch-gate-study');
  await lab.getByRole('combobox', { name: 'Second operation' }).selectOption('Hadamard');
  assert.equal(await lab.getByRole('combobox', { name: 'Show state' }).inputValue(), '2');
  assert.match(await lab.locator('.tool-readout').textContent(), /then H/);
}));

// Given the unit circle under the calculator, when the reader calculates or resets, then the picture shows that angle.
for (const [width, colorScheme] of [[320, 'light'], [390, 'dark'], [1280, 'light']]) test(`trigonometry ${width}px ${colorScheme}: the circle follows Calculate and Reset`, { timeout: 180_000, skip: notOut('/learn/trigonometry/') }, () => visit(width, '/learn/trigonometry/', async page => {
  const circle = page.getByRole('img', { name: /^Unit circle/ }), point = circle.locator('[data-point]');
  const at = () => point.evaluate(el => [Math.round(el.cx.baseVal.value), Math.round(el.cy.baseVal.value)]);
  assert.equal(await circle.getAttribute('aria-label'), 'Unit circle. Angle ≈ 90°, cosine ≈ 0, sine ≈ 1.');
  assert.deepEqual(await at(), [0, -100]);
  const angle = page.getByRole('textbox', { name: 'Angle' });
  for (const [typed, name, xy] of [['-60', 'Angle ≈ -60°, cosine ≈ 0.5, sine ≈ -0.8660254038.', [50, 87]], ['540', 'Angle ≈ 540°, cosine ≈ -1, sine ≈ 0.', [-100, 0]]]) {
    await angle.fill(typed);
    await angle.press('Enter');
    assert.equal(await circle.getAttribute('aria-label'), 'Unit circle. ' + name);
    assert.deepEqual(await at(), xy, typed);
  }
  // No angle to speak of, no θ beside it.
  await angle.fill('0');
  await angle.press('Enter');
  assert.equal(await circle.locator('[data-label="theta"]').textContent(), '');
  await angle.fill('540');
  await angle.press('Enter');
  assert.equal(await circle.locator('[data-label="theta"]').textContent(), 'θ');
  // A turn and a half draws an arc that goes past one full turn.
  assert.equal(await circle.locator('[data-arc]').evaluate(el => el.points.length > 120), true);
  const tall = () => page.locator('section.lab').first().evaluate(e => e.getBoundingClientRect().height);
  const before = await tall();
  await angle.fill('22,5');
  await angle.press('Enter');
  assert.equal(await page.getByText('Use a point, for example 22.5.').count(), 1);
  assert.equal(await circle.count(), 0, 'No picture of an angle that was not read');
  assert((await tall()) > before - 1, 'the lab keeps the picture\'s room');
  await page.getByRole('button', { name: 'Reset' }).press('Enter');
  assert.deepEqual(await at(), [0, -100]);
  await circle.scrollIntoViewIfNeeded();
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${colorScheme} unit circle`);
}, { colorScheme }));

// Given a lab that keeps room for its longest report, then paper gets no blank lines for it.
test('interference: the kept room is for the screen only', { timeout: 180_000, skip: notOut('/learn/interference/') }, () => visit(390, '/learn/interference/', async page => {
  const kept = () => page.locator('section.lab .tool-readout[data-room]').evaluateAll(all => all.map(e => getComputedStyle(e, '::before').content));
  const onScreen = await kept();
  assert(onScreen.length && onScreen.every(room => /n/.test(room) && room !== 'none'), onScreen.join());
  await page.emulateMedia({ media: 'print' });
  assert.deepEqual(await kept(), onScreen.map(() => 'none'));
}));

// Given a calculator panel that holds its height, when the window gets another width, then it lets go.
test('binary: a kept height is dropped when the width changes', { timeout: 180_000, skip: notOut('/learn/binary/') }, () => visit(390, '/learn/binary/', async page => {
  await passGuess(page);
  const lab = page.locator(':is(qce-calc-lab, qce-math-lab)').first(), held = () => lab.locator('.panel').evaluate(e => e.style.minHeight);
  await lab.locator('input, select').first().dispatchEvent('input');
  assert.match(await held(), /px$/);
  await page.setViewportSize({ width: 390, height: 500 });
  await delay(200);
  assert.match(await held(), /px$/, 'a height change alone keeps it');
  await page.setViewportSize({ width: 768, height: 900 });
  await delay(200);
  assert.equal(await held(), '');
}));

// Given a guess, then nothing the reader sees in the lab before it states the answer.
for (const [lesson, told] of [['mach-zehnder', /D1 stays dark|where D1 is dark/], ['qubit', /reads 1 every time/], ['quantum-random', /back bit for bit/], ['bell-test', /beat 75%/]]) test(`guess first: the ${lesson} lab does not state its answer`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  assert.doesNotMatch(await guessLab(page).locator(':scope > :not(qce-guess)').evaluateAll(parts => parts.map(p => p.innerText).join(' ')), told);
}));

// Given a paused double slit, when the reader moves the slider, uses the marker or asks for more, then it samples again.
for (const reducedMotion of ['no-preference', 'reduce']) test(`double slit: a control ends the pause, motion ${reducedMotion}`, { timeout: 180_000, skip: notOut('/learn/double-slit/') }, () => visit(390, '/learn/double-slit/', async page => {
  await passGuess(page);
  const tool = page.locator('qce-double-slit'), pause = tool.locator('[data-pause]');
  const count = () => tool.locator('[data-n]').evaluate(e => Number(e.textContent.replaceAll(',', '')));
  const grows = async from => {
    await tool.locator('canvas').scrollIntoViewIfNeeded();
    await page.waitForFunction(n => Number(document.querySelector('qce-double-slit [data-n]').textContent.replaceAll(',', '')) > n, from);
  };
  await grows(0);
  for (const [how, act, from] of [
    ['slider', () => tool.getByRole('slider', { name: 'Slit spacing' }).press('ArrowRight'), () => 0],
    ['marker', () => tool.getByRole('switch', { name: 'Mark which slit' }).press('Space'), () => 0],
    ['Sample 1,000 more', () => tool.getByRole('button', { name: 'Sample 1,000 more' }).press('Enter'), n => n],
  ]) {
    await pause.press('Enter');
    assert.equal(await pause.innerText(), 'Resume sampling');
    const paused = await count();
    await act();
    assert.equal(await pause.innerText(), 'Pause sampling', how);
    await grows(from(paused));
  }
}, { reducedMotion }));

// Given the basis lab's store filling up, then focus stays on the button that was pressed, so Enter erases nothing.
test('keyboard: bases keeps focus when the piles are full and after Clear', { timeout: 180_000, skip: notOut('/learn/bases/') }, () => visit(1280, '/learn/bases/', async page => {
  const tool = page.locator('qce-basis-meter'), batch = tool.locator('[data-shots]').nth(1), clear = tool.locator('[data-clear]');
  const off = button => button.getAttribute('aria-disabled');
  await batch.scrollIntoViewIfNeeded();
  assert.equal(await off(clear), 'true', 'Nothing to clear yet');
  await batch.focus();
  for (let i = 0; i < 40 && await off(batch) !== 'true'; i++) await page.keyboard.press('Enter');
  assert.equal(await off(batch), 'true');
  assert(await holds(batch), 'Focus stays at the limit');
  const full = await tool.locator('.tool-readout').textContent();
  await page.keyboard.press('Enter');
  assert.equal(await tool.locator('.tool-readout').textContent(), full, 'Enter erases nothing');
  await clear.focus();
  await page.keyboard.press('Enter');
  assert.equal(await off(clear), 'true');
  assert(await holds(clear), 'Focus stays on Clear');
  assert.equal(await off(batch), 'false');
}, { reducedMotion: 'reduce' }));

// Page words: what each level shows, links, names of states and menu labels.
for (const width of widths) test(`${width}px qkd: the lists of runs and of agencies show at Core and Deep dive, and Overview says both in plain words`, { timeout: 180_000, skip: notOut('/learn/qkd/') }, () => visit(width, '/learn/qkd/', async page => {
  const body = page.locator('main article > .body');
  for (const level of levels) {
    await pickLevel(page, level);
    const text = await body.innerText(), plain = level === 'kid';
    for (const listed of ['What has been run', '71.9 dB', 'What some agencies say']) assert.equal(text.includes(listed), !plain, `${listed} at ${level}`);
    assert.equal(/about one key bit every five minutes over 952 km/.test(text), plain, `The plain numbers at ${level}`);
    assert.equal(/advise using other tools first/.test(text), plain, `The plain advice at ${level}`);
    if (plain) assert.doesNotMatch(text, /twin-field| dB/i);
    await checkAxeFromTop(page, `${width}px qkd ${level}`);
    // After the wait in the line above: Safari gives a long formula its own scroll box one frame after the level opens.
    await checkLayout(page);
  }
  // Written once, for both levels.
  assert.equal(await body.getByText('What some agencies say.').count(), 1);
}));

// Lab help: goal and first step above the picture, a "How it works" pop-up, and a "Go to lab" link beside the reading levels.
// `wrong`: the lab can show a wrong result. `signs`: it has signs or words to explain.
const helpLessons = {
  toffoli: [
    { id: 'lab-change-and-so-you-can-undo-it', start: 'Press "Keep a".', wrong: true },
    { id: 'lab-run-a-toffoli-gate-step-by-step', start: 'Make a guess, then press "Next".', signs: true },
  ],
  'double-slit': [
    { id: 'lab-see-what-a-marker-at-the-slits-does', start: 'Make a guess, then press "Sample 1,000 more".' },
    { id: 'lab-put-a-lamp-at-the-slits', start: 'Slide "Lamp wavelength" to the left.' },
  ],
  entanglement: [
    { id: 'lab-tell-entanglement-from-a-shared-coin', start: 'Make a guess, then press "Make 100 pairs".', signs: true },
    { id: 'lab-which-pairs-split', start: 'Move the "A\'s state" slider.', signs: true },
  ],
  bb84: [
    { id: 'lab-when-may-alice-speak', start: 'Press "Before the spy has them".', wrong: true, signs: true },
    { id: 'lab-grow-a-key-with-or-without-a-spy', start: 'Make a guess, then change "What the spy does to every qubit".', signs: true },
  ],
};
const labOf = (page, id) => page.locator(`section.lab[aria-labelledby="${id}"]`);
// The heading has the reader's eye, and nothing stuck to the top of the window lies over it.
const clearOfTheTop = (page, selector) => page.evaluate(selector => {
  const r = document.querySelector(selector).getBoundingClientRect();
  return r.top >= 0 && r.bottom <= innerHeight && document.elementFromPoint(r.left + 2, r.top + r.height / 2)?.closest(selector) !== null;
}, selector);

for (const [lesson, labs] of Object.entries(helpLessons)) for (const width of [320, 390, 1280]) test(`${width}px /learn/${lesson}/ goal and first step stand above the picture, on the first screen after a jump`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.setViewportSize({ width, height: 844 });
  assert.deepEqual(await page.locator('section.lab').evaluateAll(all => all.map(l => l.getAttribute('aria-labelledby'))), labs.map(l => l.id), 'The lesson\'s own tool first, ids unchanged');
  for (const { id, start } of labs) {
    const lab = labOf(page, id), head = lab.locator(':scope > header');
    assert.match(await head.locator('.goal').innerText(), /^Goal: \S/);
    assert.equal((await head.locator('.start').innerText()).replace(/\s+/g, ' '), `Start: ${start}`);
    const named = start.match(/"([^"]+)"/)[1];
    assert(await lab.locator('.tool').getByText(named, { exact: true }).first().isVisible(), `"${named}" is written in the tool`);
    assert(await lab.evaluate(el => el.querySelector('.start').getBoundingClientRect().bottom <= el.querySelector('.tool').getBoundingClientRect().top), 'Above the picture');
    await page.evaluate(id => { location.hash = ''; location.hash = id; }, id);
    await frames(page);
    for (const part of [`#${id}`, '.goal', '.start', '.help-open']) assert(await clearOfTheTop(page, part.startsWith('#') ? part : `section.lab[aria-labelledby="${id}"] ${part}`), `${id} ${part} on the first screen`);
    assert.equal(await lab.locator('.tool-key, qce-double-slit figcaption, qce-linked-pairs > :is(.hint, .note)').count(), 0, 'The key moved into the pop-up');
    if (await lab.locator('qce-guess').count()) assert.match(start, /^Make a guess, then /, 'The guess stands before the first press');
    const button = await head.getByRole('button', { name: 'How it works' }).boundingBox();
    assert(button.height >= 44, `How it works is ${button.height}px tall`);
  }
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${lesson} lab help`);
}));

for (const [lesson, labs] of Object.entries(helpLessons)) for (const [width, colorScheme] of [[320, 'light'], [1280, 'dark']]) test(`${width}px ${colorScheme} /learn/${lesson}/ How it works opens and closes by keyboard and mouse, the answer closed`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  assert.equal(await page.evaluate(() => document.activeElement === document.body), true, 'Nothing takes the focus as the page opens');
  for (const { id, wrong, signs } of labs) {
    const lab = labOf(page, id), open = lab.getByRole('button', { name: 'How it works' }), help = lab.locator('.help');
    const shown = () => help.evaluate(el => el.matches(':popover-open'));
    const onButton = () => open.evaluate(el => el === document.activeElement);
    assert(!await help.isVisible(), 'Closed at first');
    await open.focus();
    await page.keyboard.press('Enter');
    assert(await shown());
    assert.equal(await page.getByRole('dialog', { name: 'How it works' }).count(), 1);
    const close = help.getByRole('button', { name: 'Close' });
    assert(await close.evaluate(el => el === document.activeElement), 'Focus is on Close');
    assert.deepEqual(await help.locator('h4').allInnerTexts(), ['What this lab teaches', 'What to do', 'What you see', ...wrong ? ['When it goes wrong'] : []]);
    const steps = await help.locator('ol > li').count();
    assert(steps >= 2 && steps <= 3, `${steps} steps`);
    const see = await help.evaluate(el => { let n = 0; for (let e = [...el.querySelectorAll('h4')].find(h => h.textContent === 'What you see').nextElementSibling; e?.tagName === 'P'; e = e.nextElementSibling) n++; return n; });
    assert(see >= 1 && see <= 3, `${see} lines under "What you see"`);
    assert.deepEqual(await help.locator('summary').allInnerTexts(), [...signs ? ['The signs in this lab'] : [], 'About the model', 'Show the answer']);
    assert.deepEqual(await help.locator('details').evaluateAll(all => all.filter(d => d.open).length), 0, 'All closed');
    const answer = (await help.locator('details:last-of-type p').textContent()).trim();
    assert(answer.length > 20);
    assert(!(await help.innerText()).includes(answer), 'The finding is not seen');
    const model = /Exact simulation|Sampled from ideal model|Classical demo|Ideal probabilities/;
    assert.doesNotMatch(await help.innerText(), model, 'The model notes are closed');
    for (const name of await help.locator('summary').all()) await name.press('Enter');
    assert((await help.innerText()).includes(answer));
    assert.match(await help.innerText(), model);
    const box = await help.boundingBox();
    assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= width + .5 && box.y + box.height <= 900.5, `Inside the window: ${JSON.stringify(box)}`);
    await checkLayout(page);
    await checkAxe(page, `${width}px ${colorScheme} ${lesson} help open`, `#${await help.getAttribute('id')}`);
    await page.keyboard.press('Escape');
    assert(!await shown(), 'Escape closes');
    assert(await onButton(), 'Focus returns after Escape');
    await page.keyboard.press('Enter');
    await close.press('Enter');
    assert(!await shown(), 'Close closes by keyboard');
    assert(await onButton(), 'Focus returns after Close');
    await open.click();
    assert(await shown(), 'A press opens');
    await close.click();
    assert(!await shown(), 'A press on Close closes');
    assert(await onButton());
  }
  // Reading the help is not using the lab: the guess stays open and nothing is given away.
  assert.equal(await page.locator('qce-guess[data-done]').count(), 0);
}, { colorScheme }));

for (const width of [320, 390]) for (const [lesson, labs] of Object.entries(helpLessons)) test(`${width}px /learn/${lesson}/ How it works fits with 200% text`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  for (const { id } of labs) {
    const lab = labOf(page, id);
    await lab.getByRole('button', { name: 'How it works' }).press('Enter');
    const help = lab.locator('.help');
    for (const name of await help.locator('summary').all()) await name.press('Enter');
    assert.deepEqual(await help.evaluate(el => [el.scrollWidth - el.clientWidth, el.getBoundingClientRect().left >= 0, el.getBoundingClientRect().right <= innerWidth]), [0, true, true]);
    await help.evaluate(el => { el.scrollTop = el.scrollHeight; });
    const close = await help.getByRole('button', { name: 'Close' }).boundingBox();
    assert(close.y >= 0 && close.y + close.height <= 900, 'Close stays in sight');
    await page.keyboard.press('Escape');
  }
  await checkLayout(page);
}));

for (const [lesson, labs] of Object.entries(helpLessons)) test(`/learn/${lesson}/ no report says the goal again`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(1280, `/learn/${lesson}/`, async page => {
  for (const { id } of labs) {
    const lab = labOf(page, id), goal = (await lab.locator('.goal').innerText()).replace(/^Goal:\s*/, '').replace(/\.$/, '').toLowerCase();
    const said = (await lab.locator('.tool-readout').allInnerTexts()).join(' ').toLowerCase();
    assert.doesNotMatch(said, /\bgoal\b/);
    assert(!said.includes(goal), `${id} repeats: ${goal}`);
  }
}));

for (const width of [320, 390, 768, 1280]) for (const [lesson, labs] of Object.entries(helpLessons)) test(`${width}px /learn/${lesson}/ the lab link lands on the first lab, clear of the sticky strip`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.setViewportSize({ width, height: 844 });
  const link = page.locator('main .levels').getByRole('link', { name: /^(Go to lab|Lab)$/ });
  assert.equal(await link.count(), 1);
  assert.equal(await link.getAttribute('href'), `#${labs[0].id}`);
  assert.equal(await page.locator('main fieldset.dial a').count(), 0, 'Not a tab: outside the radio group');
  const box = await link.boundingBox(), tabs = await page.locator('main .dial .tabs').boundingBox();
  assert(box.height >= 24 && box.width >= 24 && box.x >= tabs.x + tabs.width - .5 && box.x + box.width <= width, `Beside the tabs: ${JSON.stringify([box, tabs])}`);
  assert(box.x - (tabs.x + tabs.width) <= 48 && box.y >= tabs.y - .5 && box.y + box.height <= tabs.y + tabs.height + .5, `Close to the tabs, in their row: ${JSON.stringify([box, tabs])}`);
  const look = l => l.evaluate(e => { const s = getComputedStyle(e); return [s.backgroundColor, s.borderTopLeftRadius, e.getBoundingClientRect().height]; });
  assert.deepEqual(await look(link), await look(page.locator('main .dial label').nth(1)), 'The shape of a tab');
  assert.equal(await link.getAttribute('role'), null, 'Still a link');
  const middle = l => l.evaluate(e => { const r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return b.top + b.height / 2; });
  assert(Math.abs(await middle(link) - await middle(page.locator('main .dial label').nth(1))) <= 1.5, 'Its words stand on the line of the tab names');
  assert.match(await link.innerText(), width < 640 ? /^Lab\s*↓$/ : /^Go to lab\s*↓$/);
  assert.deepEqual(await page.locator('main .dial label').evaluateAll(tabs => tabs.filter(t => { const r = document.createRange(); r.selectNodeContents(t); r.setStartAfter(t.querySelector('input')); return new Set([...r.getClientRects()].map(b => Math.round(b.top))).size > 1; }).map(t => t.textContent)), [], 'No tab name breaks in two');
  const land = async () => {
    await frames(page);
    assert.equal(await page.evaluate(() => location.hash), `#${labs[0].id}`);
    assert(await clearOfTheTop(page, `#${labs[0].id}`), 'The first lab\'s title is in sight');
  };
  await link.click();
  await land();
  // From deep in the text, where the tabs are stuck: the link sticks with them.
  await page.evaluate(() => { location.hash = ''; });
  await pickLevel(page, 'engineer');
  await jump(page, await page.locator('.body [data-depth="engineer"]').evaluate(el => scrollY + el.getBoundingClientRect().top + 400));
  await scroll(page, -40);
  assert(await clearOfTheTop(page, 'main .levels a'), 'The link is in sight while reading');
  await link.press('Enter');
  await land();
}));

for (const [lesson] of Object.entries(helpLessons)) for (const width of [320, 390]) test(`${width}px /learn/${lesson}/ with 200% text the lab link takes its own row and leaves the tabs their width`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await frames(page);
  const link = await page.locator('main .levels a').boundingBox(), tabs = await page.locator('main .dial .tabs').boundingBox(), strip = await page.locator('main .levels').boundingBox();
  assert(link.y + link.height <= tabs.y + .5 && link.x + link.width <= width, `Above the tabs: ${JSON.stringify([link, tabs])}`);
  assert(tabs.width >= strip.width - 48, `The tabs have the whole row: ${tabs.width} of ${strip.width}`);
  assert(Math.abs(tabs.y + tabs.height - strip.y - strip.height) < 1, 'The tabs stay on the lower edge');
  await checkLayout(page);
}));

for (const lesson of Object.keys(helpLessons)) test(`320px /learn/${lesson}/ with 200% text the pop-up title bar leaves room to read`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(320, `/learn/${lesson}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await page.getByRole('button', { name: 'How it works' }).first().click();
  const help = page.locator('.help:popover-open'), bar = await help.locator('.help-top').boundingBox(), box = await help.boundingBox();
  assert(bar.height <= box.height / 4, `Title bar ${bar.height} of ${box.height}px`);
  assert.equal(await help.evaluate(h => h.scrollWidth - h.clientWidth), 0, 'No sideways scroll inside the pop-up');
  assert(await help.locator('.help-top *').evaluateAll(all => all.every(e => e.scrollWidth <= e.clientWidth + 1)), 'Title and Close keep their words inside');
}));

for (const [lesson, labs] of Object.entries(helpLessons)) test(`390px /learn/${lesson}/ each pop-up opens without scrolling`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(390, `/learn/${lesson}/`, async page => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const { id } of labs) {
    const lab = labOf(page, id), help = lab.locator('.help');
    await lab.getByRole('button', { name: 'How it works' }).press('Enter');
    assert.equal(await help.evaluate(el => el.scrollHeight - el.clientHeight), 0, `${id} scrolls`);
    await page.keyboard.press('Escape');
  }
}));

test('built pages: every lesson with a lab has a link to its first lab, others none', { timeout: 180_000 }, () => visit(1280, '/', async page => {
  const pages = lessonRoutes.map(route => [route, readFileSync(resolve(`dist${route}index.html`), 'utf8')]);
  const wrong = await page.evaluate(pages => pages.flatMap(([route, html]) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const first = doc.querySelector('main section.lab')?.getAttribute('aria-labelledby');
    const links = [...doc.querySelectorAll('main .levels a')].map(a => a.getAttribute('href'));
    return JSON.stringify(links) === JSON.stringify(first ? [`#${first}`] : []) ? [] : [`${route} ${links} ${first}`];
  }), pages);
  assert.deepEqual(wrong, []);
}));

for (const [lesson, labs] of Object.entries(helpLessons)) test(`390px /learn/${lesson}/ How it works and the lab link work without JavaScript`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/learn/${lesson}/`, { waitUntil: 'load' });
    await page.locator('main .levels').getByRole('link', { name: /^(Go to lab|Lab)$/ }).click();
    await page.waitForURL(`**/#${labs[0].id}`);
    for (let i = 0; i < 50 && !await clearOfTheTop(page, `#${labs[0].id}`); i++) await delay(100);
    assert(await clearOfTheTop(page, `#${labs[0].id}`), 'The link lands on the first lab');
    const lab = labOf(page, labs[0].id), help = lab.locator('.help');
    assert(!await help.isVisible());
    await lab.getByRole('button', { name: 'How it works' }).click();
    assert(await help.isVisible());
    await help.getByRole('button', { name: 'Close' }).click();
    assert(!await help.isVisible());
    await checkLayout(page);
  } finally { await page.close(); }
});

// Calm Overview: a question on top, then one idea at a time, with no signs.
const calm = {
  entanglement: { ideas: ['Two socks that always match', 'Qubits can match like this too', 'Now measure them another way', 'What entangled means', 'Can a hidden note explain it?'], links: ['hadamard', 'dirac-notation', 'superposition', 'bell-test'] },
  toffoli: { ideas: ['AND does not tell you what went in', 'The Toffoli gate keeps what you put in', 'Swap two switches in three steps', 'Qubits do more than switches'], links: ['dirac-notation', 'superposition'] },
  bb84: { ideas: ['Alice writes each bit in one of two ways', 'Bob picks a way to read it', 'They keep the bits where both picked the same way', 'How they notice a spy', 'They need a short secret to start'], links: ['bases', 'cnot'] },
};
const flat = text => text.replace(/\s+/g, ' ').trim();
for (const [lesson, { ideas, links }] of Object.entries(calm)) for (const width of [320, 390, 1280]) test(`${width}px /learn/${lesson}/ Overview opens with a question and one idea at a time`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  const top = page.locator('main .page-head'), hook = top.locator('.hook'), answer = top.locator('.answer');
  const overview = page.locator('main .body [data-depth="kid"]');
  assert(await hook.isVisible(), 'The question shows at Overview');
  assert.match(await hook.innerText(), /\?/);
  assert(!await answer.isVisible(), 'The definition waits');
  assert((await answer.textContent()).length > 60, 'It is still in the page');
  assert((await page.locator('script[type="application/ld+json"]').allTextContents()).join(' ').includes(JSON.stringify(flat(await answer.textContent())).slice(1, -1)), 'Search engines still get it');
  assert.doesNotMatch(await top.innerText() + await overview.innerText(), /[|⟨⟩√²⊕θψΦ]/, 'No signs in the Overview');
  assert.deepEqual(await overview.locator('h3').allInnerTexts(), ideas);
  assert.equal(await overview.locator('.idea').count(), ideas.length);
  assert.equal(await overview.locator('.idea').first().locator('svg.art').count(), 1, 'It opens with a drawing');
  for (const art of await overview.locator('svg.art').all()) {
    assert.equal(await art.getAttribute('aria-hidden'), 'true');
    const box = await art.boundingBox();
    assert(box.width >= 160 && box.x >= 0 && box.x + box.width <= width, `Drawing ${JSON.stringify(box)}`);
  }
  for (const link of links) assert(await page.locator(`main a[href="/learn/${link}/"]`).count() > 0, `The link to ${link} is still on the page`);
  await checkLayout(page);
  await checkAxeFromTop(page, `${width}px ${lesson} calm overview`);
  for (const level of ['student', 'engineer']) {
    await pickLevel(page, level);
    assert(!await hook.isVisible(), `No question at ${level}`);
    assert(await answer.isVisible(), `The definition at ${level}`);
    assert(!await overview.isVisible());
  }
}));

for (const lesson of Object.keys(calm)) for (const width of [320, 390]) test(`${width}px /learn/${lesson}/ calm Overview fits with 200% text`, { timeout: 180_000, skip: notOut(`/learn/${lesson}/`) }, () => visit(width, `/learn/${lesson}/`, async page => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; return document.fonts.ready; });
  await frames(page);
  await checkLayout(page);
}));

test('390px the question and the definition swap without JavaScript, and a lesson without a question keeps its definition', { timeout: 180_000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  try {
    await applyHeaders(page);
    await page.goto(`${origin}/learn/toffoli/`, { waitUntil: 'load' });
    assert(await page.locator('main .hook').isVisible() && !await page.locator('main .page-head .answer').isVisible());
    await page.locator('input[name="depth"][value="student"]').check({ force: true });
    assert(!await page.locator('main .hook').isVisible() && await page.locator('main .page-head .answer').isVisible());
    const plain = lessonRoutes.find(route => !/class="hook\b/.test(readFileSync(resolve(`dist${route}index.html`), 'utf8')));
    if (!plain) return; // every lesson that is out has a question
    await page.goto(origin + plain, { waitUntil: 'load' });
    assert.equal(await page.locator('main .hook').count(), 0);
    assert(await page.locator('main .page-head .answer').isVisible());
  } finally { await page.close(); }
});

// Every lesson whose labs have help, found by itself: its lab help is short, names real controls and
// fits a phone; its Overview opens with a question, has plain ideas and shows no signs. The tests above hold the parts
// that all lessons share. ONLY limits this one too.
test('every lesson with lab help or an opening question keeps to the lesson rules', { timeout: 900_000 }, async t => {
  const html = route => readFileSync(resolve(`dist${route}index.html`), 'utf8');
  const bad = [], jobs = lessonRoutes.filter(wanted).filter(route => /class="(helped|hook)\b/.test(html(route))), count = jobs.length;
  await eachAtOnce(jobs, async route => {
    const say = text => bad.push(`${route} ${text}`);
    for (const [width, size] of [[390, '100%'], [320, '200%']]) {
      const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce', colorScheme: width === 390 ? 'light' : 'dark' });
      page.on('console', m => { if (m.type() === 'error') say(m.text()); });
      try {
        await applyHeaders(page);
        await page.goto(origin + route, { waitUntil: 'load' });
        await page.evaluate(size => { document.documentElement.style.fontSize = size; return document.fonts.ready; }, size);
        if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) say(`${width}px ${size}: page scrolls sideways`);
        for (const lab of await page.locator('section.lab').all()) {
          const name = await lab.locator(':scope > header h2').innerText(), open = lab.locator('.help-open');
          if (!await open.count()) { say(`"${name}" has no help, other labs of the lesson have`); continue; }
          await open.press('Enter');
          const at = await lab.evaluate(el => {
            const help = el.querySelector('.help'), flat = t => t.replace(/\s+/g, ' ').trim(), quotes = t => [...flat(t).matchAll(/"([^"]+)"/g)].map(m => m[1].replace(/[.,]$/, ''));
            const words = e => flat([e.textContent, ...[...e.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label'))].join(' '));
            const rest = [...el.children].filter(c => c.tagName !== 'HEADER').map(words).join(' ');
            const see = []; for (let e = [...help.querySelectorAll('h4')].find(h => h.textContent === 'What you see')?.nextElementSibling; e?.tagName === 'P'; e = e.nextElementSibling) see.push(e);
            const start = el.querySelector('.start').textContent, steps = [...help.querySelectorAll('ol > li')];
            return { down: help.scrollHeight - help.clientHeight, side: help.scrollWidth - help.clientWidth, steps: steps.length, see: see.length, opened: help.querySelectorAll('details[open]').length,
              unknown: [start, ...steps.map(s => s.textContent)].flatMap(quotes).filter(q => !rest.includes(q)), named: quotes(start).length, guess: !!el.querySelector('qce-guess') === /Start:\s*Make a guess/.test(flat(start)),
              key: el.querySelectorAll('.tool-key').length, empty: [...el.querySelectorAll('.goal, .start, .help p, .help li')].filter(e => flat(e.textContent).length < 4).length };
          });
          if (width === 390 && at.down > 0) say(`"${name}": pop-up hides ${at.down}px on a phone`);
          if (at.side > 0) say(`${width}px "${name}": pop-up scrolls sideways`);
          if (at.steps < 2 || at.steps > 3 || at.see < 1 || at.see > 3) say(`"${name}": ${at.steps} steps, ${at.see} lines on the picture`);
          if (at.opened) say(`"${name}": something in the pop-up is open at first`);
          if (at.unknown.length) say(`"${name}": no such control: ${at.unknown.join(' | ')}`);
          if (!at.named || !at.guess) say(`"${name}": Start names no control, or does not name the guess first`);
          if (at.key || at.empty) say(`"${name}": key text under the tool, or an empty line`);
          await page.keyboard.press('Escape');
        }
        if (await page.locator('main .hook').count()) {
          const top = await page.locator('main .page-head').innerText(), overview = page.locator('main .body [data-depth="kid"]');
          if (!/\?/.test(await page.locator('main .hook').innerText())) say('the opening has no question');
          const sign = (top + await overview.innerText()).match(/.{0,20}(?:[|⟨⟩√²⊕θψΦ]|\^).{0,20}/)?.[0];
          if (sign) say(`a sign in the Overview: ${sign}`);
          if (await overview.locator('.katex').count()) say('a formula in the Overview');
          const ideas = await overview.locator('.idea').count();
          if (ideas < 4 || ideas > 5 || await overview.locator('h3').count() !== ideas) say(`${ideas} ideas`);
          if (!await overview.locator('.idea').first().locator('svg.art').count()) say('the first idea has no drawing');
          for (const art of await overview.locator('svg.art').all()) { const box = await art.boundingBox(); if (await art.getAttribute('aria-hidden') !== 'true' || box.width < 160 || box.x < 0 || box.x + box.width > width) say(`drawing ${JSON.stringify(box)}`); }
        }
        if (width === 390) {
          await page.evaluate(axe.source);
          await checkAxeFromTop(page, `lesson rules ${route}`).catch(e => say(e.message.slice(0, 400)));
        }
      } catch (e) { say(String(e.message).split('\n')[0]); } finally { await page.close(); }
    }
  });
  t.diagnostic(`${count} lessons`);
  assert(process.env.ONLY || count >= 4, `Only ${count} lessons found`);
  assert.deepEqual([...new Set(bad)].sort(), []);
});

test('the circuit player shows formula rows from Core on in a lab with help, and always in a lab without', { timeout: 180_000 }, () => visit(390, '/learn/gates/', async page => {
  const rows = page.locator('.helped ~ * .sign-row'), lab = page.locator('section.lab', { has: page.locator('[data-details]') });
  await lab.getByRole('button', { name: 'Next', exact: true }).click();
  await rows.first().waitFor({ state: 'attached' });
  assert.equal(await rows.first().isVisible(), false, 'Hidden at Overview');
  await pickLevel(page, 'student');
  assert.equal(await rows.first().isVisible(), true, 'Shown at Core');
  await pickLevel(page, 'kid');
  await page.locator('.helped').evaluateAll(all => all.forEach(el => el.classList.remove('helped')));
  assert.equal(await page.locator('.sign-row').first().isVisible(), true, 'A lab without help is as before');
}));

for (const colorScheme of ['light', 'dark']) test(`1280px ${colorScheme} the chosen reading level keeps its paper under the mouse, and the others and the lab link light up`, { timeout: 180_000 }, () => visit(1280, '/learn/hadamard/', async page => {
  const fill = l => l.evaluate(e => getComputedStyle(e).backgroundColor), tabs = page.locator('main .dial label'), chosen = tabs.first(), paper = await fill(chosen);
  await chosen.hover();
  assert.equal(await fill(chosen), paper);
  for (const other of [tabs.nth(1), page.locator('main .try-it')]) { const before = await fill(other); await other.hover(); assert.notEqual(await fill(other), before); }
}, { colorScheme }));

// The newsletter form. Kit is always a stand-in here: no test reaches it, and every address is made up.
const kitUrl = 'https://app.kit.com/**';
const kitAnswers = (page, answer, status = 200) => {
  const posts = [];
  return page.route(kitUrl, async route => {
    posts.push(route.request().postData());
    if (answer === 'down') return route.abort();
    await route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(answer) });
  }).then(() => posts);
};
const signUpForms = [['the footer', '/learn/qubit/', 'foot-news'], ['the home page', '/', 'home-news'], ['a post', '/blog/why-learn-quantum-now/', 'post-news']];

for (const width of widths) for (const [place, route, id] of signUpForms) test(`${width}px newsletter form in ${place}: a wrong address, then a good one`, { timeout: 60_000 }, () => visit(width, route, async page => {
  const posts = await kitAnswers(page, { status: 'success' });
  const form = page.locator(`.newsletter:has(#${id}-email) form`), input = form.getByLabel('Your email'), note = form.getByRole('status');
  const height = () => form.evaluate(f => f.offsetHeight), before = await height();
  for (const wrong of ['', 'reader@', 'reader@example']) {
    await input.fill(wrong);
    await input.press('Enter');
    assert.equal(await note.textContent(), 'Check your email address.', wrong);
  }
  assert.equal(await input.getAttribute('aria-invalid'), 'true');
  assert(await input.evaluate(i => i === document.activeElement), 'the field has the focus again');
  assert.equal(posts.length, 0, 'a wrong address is not sent');
  assert.equal(await height(), before, 'the error moves nothing');
  await input.fill('reader@example.com');
  await form.getByRole('button', { name: 'Sign me up' }).click();
  await page.waitForFunction(n => document.getElementById(n).dataset.kind === 'done', `${id}-note`);
  assert.equal(await note.textContent(), 'Check your inbox to confirm.');
  assert.equal(await input.getAttribute('aria-invalid'), null);
  assert.equal(await input.inputValue(), '');
  assert.equal(posts.length, 1);
  assert.match(posts[0], /name="email_address"\r\n\r\nreader@example\.com\r\n/);
  assert.equal(posts[0].match(/name="/g).length, 1, 'only the address is sent');
  assert.equal(await height(), before, 'the answer moves nothing');
}));

for (const [what, answer, status] of [['refuses', { status: 'failed' }, 200], ['has an error', {}, 500], ['cannot be reached', 'down', 0], ['names a check on a strange site', { status: 'quarantined', url: 'https://example.com/' }, 200]])
  test(`newsletter: when Kit ${what}, the reader is told and keeps the address`, { timeout: 60_000 }, async () => {
    // Not `visit`: the failed request is meant to be in the console.
    const page = await browser.newPage();
    await applyHeaders(page);
    await kitAnswers(page, answer, status);
    try {
      await page.goto(origin + '/');
      const input = page.locator('#home-news-email');
      await input.fill('reader@example.com');
      await input.press('Enter');
      await page.waitForFunction(() => document.getElementById('home-news-note').dataset.kind === 'error');
      assert.equal(await page.locator('#home-news-note').textContent(), 'That did not work. Try again.');
      assert.equal(await input.inputValue(), 'reader@example.com');
      assert.equal(page.url(), origin + '/');
    } finally { await page.close(); }
  });

test('newsletter: Kit can ask for a check on its own page, and a second press sends nothing more', { timeout: 60_000 }, () => visit(1280, '/', async page => {
  let posts = 0;
  const input = page.locator('#home-news-email');
  await page.route(kitUrl, async route => {
    if (route.request().method() !== 'POST') return route.fulfill({ contentType: 'text/html', body: '<title>Check</title>' });
    posts++;
    await new Promise(done => setTimeout(done, 300));
    await route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ status: 'quarantined', url: 'https://app.kit.com/forms/1/guard' }) });
  });
  await input.fill('reader@example.com');
  await input.press('Enter');
  await input.press('Enter');
  await page.waitForURL('https://app.kit.com/forms/1/guard');
  assert.equal(posts, 1);
}));

test('newsletter: after a check by Kit the button works again, for a reader who comes back', { timeout: 60_000 }, () => visit(1280, '/', async page => {
  let asked;
  const check = new Promise(done => { asked = done; });
  // 204: the browser opens no new page, so this one can be looked at as Back would show it.
  await page.route(kitUrl, route => route.request().method() === 'POST'
    ? route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ status: 'quarantined', url: 'https://app.kit.com/forms/1/guard' }) })
    : route.fulfill({ status: 204 }).then(asked));
  await page.locator('#home-news-email').fill('reader@example.com');
  await page.locator('#home-news-email').press('Enter');
  await check;
  await page.waitForFunction(() => !document.querySelector('.newsletter:has(#home-news-email) button').ariaDisabled);
}));

test('newsletter: without JavaScript the form still goes to Kit, past the security rules', { timeout: 60_000 }, async () => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await applyHeaders(page);
  let sent;
  await page.route(kitUrl, route => { sent = route.request().postData(); return route.fulfill({ contentType: 'text/html', body: '<title>Thanks</title>' }); });
  try {
    await page.goto(origin + '/');
    await page.locator('#home-news-email').fill('reader@example.com');
    await page.locator('#home-news-email').press('Enter');
    await page.waitForURL('https://app.kit.com/forms/*/subscriptions');
    assert.equal(sent, 'email_address=reader%40example.com');
  } finally { await page.close(); }
});
