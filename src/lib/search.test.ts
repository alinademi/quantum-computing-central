// Site search (#379): what goes into the index and what a query finds.
import assert from 'node:assert/strict';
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
