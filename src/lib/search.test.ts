// Site search (#379): what goes into the index and what a query finds.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buildIndex, plainText, search, terms } from './search.ts';

const index = buildIndex([
  { url: '/learn/grover/', title: 'Grover search', kind: 'lesson', id: 'grover', text: 'A marked item. Amplitude grows with each oracle call.' },
  { url: '/learn/qft/', title: 'Quantum Fourier transform', kind: 'lesson', id: 'qft', text: 'It uses Hadamard gates. Schrödinger and Mølmer–Sørensen.' },
  { url: '/learn/t1-t2/', title: 'Coherence times T1 and T2', kind: 'lesson', id: 't1-t2', text: 'Energy loss time T₁. The constructor of a QFT.' },
  { url: '/learn/bb84/', title: 'BB84', kind: 'lesson', id: 'bb84', text: 'A secret key in two bases.' },
  { url: '/map/#shor-9', title: "Shor's nine-qubit code", kind: 'planned', id: 'shor-9' },
  { url: '/learn/amplitude-amplification/', title: 'Amplitude amplification', kind: 'lesson', id: 'amplitude-amplification', text: 'Grover generalised.' },
]);
const urls = (q: string) => search(index, q).map((r) => r.url);

test('Given an exact id, when searched, then that page is first', () => {
  assert.equal(urls('bb84')[0], '/learn/bb84/');
  assert.equal(urls('qft')[0], '/learn/qft/');
  assert.equal(urls('T1')[0], '/learn/t1-t2/');
  assert.equal(urls('t1-t2')[0], '/learn/t1-t2/');
});

test('Given a title or id match and a text match, then the title or id match comes first', () => {
  assert.deepEqual(urls('grover'), ['/learn/grover/', '/learn/amplitude-amplification/']);
  assert.deepEqual(urls('qft'), ['/learn/qft/', '/learn/t1-t2/']);
});

// Text-only matches (#613). Pages are given in map order.
const found = (pages: [string, string][], q: string) =>
  search(buildIndex(pages.map(([url, text]) => ({ url, title: url, kind: 'lesson', text }))), q).map((r) => r.url);

test('Given text matches, then a page that uses the word at least 4 times comes before one that is only earlier on the map', () => {
  assert.deepEqual(found([['/a/', 'fog'], ['/b/', 'fog fog fog'], ['/c/', 'fog fog fog fog']], 'fog'), ['/c/', '/a/', '/b/']);
});

test('Given more than 5 pages that use a word often, then the 5 that use it most come first, a tie going to the earlier first use', () => {
  const uses = (n: number, lead = '') => lead + ' fog'.repeat(n);
  const pages: [string, string][] = [['/a/', uses(4, 'in the end')], ['/b/', uses(4)], ['/c/', uses(5)], ['/d/', uses(6)], ['/e/', uses(7)], ['/f/', uses(8)]];
  assert.deepEqual(found(pages, 'fog'), ['/b/', '/c/', '/d/', '/e/', '/f/', '/a/']);
});

test('Given two words, then a page that uses both often comes before a page that uses one of them often', () => {
  assert.deepEqual(found([['/a/', 'fog fog fog fog rain'], ['/b/', 'fog fog fog fog rain rain rain rain']], 'fog rain'), ['/b/', '/a/']);
});

test('Given real lessons, when "noise" is searched, then the title match is first and the lesson that uses the word often passes an earlier one', () => {
  // Built from the lesson files, in map order. The bits and coins of a qubit page name noise once; PEC is about it.
  // Whole file paths, not bare ids: a bare id would tie this test to that lesson's audit evidence.
  const lesson = (path: string, title: string) =>
    ({ url: path, title, kind: 'lesson' as const, text: plainText(readFileSync(new URL(path, import.meta.url), 'utf8')) });
  const pages = [
    lesson('../content/stops/qubit.mdx', 'Qubit'),
    lesson('../content/stops/pec.mdx', 'Probabilistic error cancellation'),
    lesson('../content/stops/noise-sources.mdx', 'Noise sources'),
  ];
  const uses = pages.map((p) => terms(p.text).filter((w) => w === 'noise').length);
  assert.ok(uses[0] > 0 && uses[0] < 4 && uses[1] >= 4, `the lessons changed: ${uses}`);
  assert.deepEqual(search(buildIndex(pages), 'noise').map((r) => r.title), ['Noise sources', 'Probabilistic error cancellation', 'Qubit']);
});

test('Given accents or other case, when searched, then the same pages are found', () => {
  for (const q of ['schrodinger', 'SCHRÖDINGER', 'molmer', 'Mølmer', 'sorensen']) assert.deepEqual(urls(q), ['/learn/qft/'], q);
});

test('Given two words, when searched, then only pages with both are found, in the title or the text', () => {
  assert.deepEqual(urls('grover oracle'), ['/learn/grover/']);
  assert.deepEqual(urls('grover zebra'), []);
  assert.equal(urls('fourier transform')[0], '/learn/qft/');
});

test('Given the start of a word, when searched, then the word is found; one letter matches whole words only', () => {
  assert.deepEqual(urls('hadam'), ['/learn/qft/']);
  assert.deepEqual(urls('h'), []);
});

test('Given a planned lesson, then it is found by its title, with the kind planned and its map tile', () => {
  const [r] = search(index, 'nine qubit');
  assert.deepEqual(r, { url: '/map/#shor-9', title: "Shor's nine-qubit code", kind: 'planned' });
  assert.deepEqual(urls("shor's"), ['/map/#shor-9']);
});

test('Given an empty query or only signs, then there are no results', () => {
  for (const q of ['', '   ', '?!', '<>']) assert.deepEqual(urls(q), [], JSON.stringify(q));
});

test('Given odd input, then nothing breaks and nothing is made up', () => {
  assert.deepEqual(urls('<b>'), []);
  assert.deepEqual(urls('<b>grover</b>'), []);
  assert.deepEqual(urls('x'.repeat(10_000)), []);
  assert.deepEqual(urls('a b '.repeat(2_500)), []);
  assert.deepEqual(urls('__proto__'), []);
  assert.deepEqual(urls('toString'), []);
  assert.deepEqual(urls('constructor'), ['/learn/t1-t2/']);
});

test('Given the index after JSON, then it gives the same results', () => {
  const copy = JSON.parse(JSON.stringify(index));
  for (const q of ['grover', 'qft', 'constructor', 'nine']) assert.deepEqual(search(copy, q), search(index, q), q);
});

test('Given lesson source, then only the words a reader sees are kept', () => {
  const source = [
    "import Lab from '../../components/stop/Lab.astro';",
    '<Depth level="kid">',
    'A [coin](https://example.org/a_(b).pdf#page=2) has $1/2$ odds. **Bold** `code`.',
    '$$',
    'rho = 1',
    '$$',
    '</Depth>',
    '<Lab title="Flip it" intro="Press the button > once." model="Exact simulation" notShown="No noise.">',
    '  <Guess {...guess} />',
    '  <TrySteps steps={[',
    "    'Press \"Half flip\". Look at the dots.',",
    '  ]} />',
    '  <GateLab id="zzz" lab={lab} />',
    '</Lab>',
  ].join('\n');
  assert.deepEqual(terms(plainText(source)), terms('A coin has odds. Bold code. Flip it Press the button once. No noise. Press Half flip. Look at the dots.'));
});
