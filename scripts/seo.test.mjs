// SEO gate for the built site. Reads dist/, so run `npm run build` first.
// Given a built page, when its head is read, then the tags search and share previews need are present and consistent.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';

const dist = join(process.cwd(), 'dist');
const html = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? html(p) : n.endsWith('.html') ? [p] : [];
});
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`)); return m ? unescape(m[1]) : undefined; };
const metas = (head) => head.match(/<meta\s[^>]*>/g) ?? [];
const meta = (head, key, value) => { const t = metas(head).find((m) => attr(m, key) === value); return t && attr(t, 'content'); };
const titleOf = (p) => p.head.match(/<title>([\s\S]*?)<\/title>/)?.[1];

// Independent read of the curriculum: id -> Level, from every table that has id and level columns.
const split = (row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim());
const levels = new Map();
{
  let head;
  for (const row of readFileSync('docs/curriculum.md', 'utf8').split('\n')) {
    if (!row.startsWith('|')) { head = undefined; continue; }
    if (row.startsWith('|---')) continue;
    const cells = split(row);
    if (!head) { head = cells.map((c) => c.toLowerCase()); continue; }
    const i = head.indexOf('id'), l = head.indexOf('level');
    if (i >= 0 && l >= 0) levels.set(cells[i], cells[l]);
  }
}

const pages = html(dist).map((file) => {
  const src = readFileSync(file, 'utf8');
  const head = src.match(/<head[\s\S]*?<\/head>/)?.[0] ?? '';
  const route = '/' + relative(dist, file).replace(/index\.html$/, '');
  const ld = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return { file, route, head, ld };
});

test('the build has pages and the curriculum is read', () => {
  assert.ok(pages.length > 20, `only ${pages.length} pages in dist/`);
  assert.ok(levels.size > 20);
});

for (const p of pages) {
  test(`${p.route} has the search and share tags`, () => {
    assert.ok(titleOf(p), 'title');
    assert.ok(meta(p.head, 'name', 'description'), 'meta description');
    const canonical = attr(p.head.match(/<link\s[^>]*rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
    assert.ok(canonical?.startsWith('https://'), 'absolute canonical');
    for (const k of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) assert.ok(meta(p.head, 'property', k), k);
    assert.equal(meta(p.head, 'property', 'og:url'), canonical, 'og:url equals canonical');
    assert.ok(meta(p.head, 'property', 'og:image').startsWith('https://'), 'absolute og:image');
    assert.equal(meta(p.head, 'name', 'twitter:card'), 'summary_large_image');
    for (const k of ['twitter:title', 'twitter:description', 'twitter:image']) assert.ok(meta(p.head, 'name', k), k);
    assert.equal(meta(p.head, 'name', 'twitter:title'), meta(p.head, 'property', 'og:title'));
    assert.equal(meta(p.head, 'name', 'twitter:description'), meta(p.head, 'name', 'description'));
  });

  test(`${p.route} JSON-LD parses`, () => {
    const blocks = p.ld.map((raw) => JSON.parse(raw));
    const org = blocks.find((b) => b['@type'] === 'Organization');
    assert.ok(org?.logo?.startsWith('https://') && org['@id'], 'Organization has @id and an absolute logo');
    if (p.route === '/') {
      const site = blocks.find((b) => b['@type'] === 'WebSite');
      assert.ok(site?.name && site.url === org.url, 'home has WebSite name and url');
    }
  });
}

test('lesson pages carry LearningResource and BreadcrumbList from the curriculum', () => {
  const lessons = pages.filter((p) => p.route.startsWith('/learn/') && p.route !== '/learn/');
  assert.ok(lessons.length > 20);
  for (const p of lessons) {
    const id = p.route.split('/')[2];
    const blocks = p.ld.map((raw) => JSON.parse(raw));
    const org = blocks.find((b) => b['@type'] === 'Organization');
    const lr = blocks.find((b) => b['@type'] === 'LearningResource');
    assert.ok(lr, `${id}: LearningResource`);
    assert.ok(levels.has(id), `${id}: in curriculum`);
    assert.equal(lr.educationalLevel, levels.get(id), `${id}: educationalLevel`);
    assert.equal(lr.url, new URL(p.route, org.url).href);
    assert.equal(lr.inLanguage, 'en');
    assert.equal(lr.isAccessibleForFree, true);
    assert.ok(lr.name && lr.description);
    assert.deepEqual(lr.publisher, { '@id': org['@id'] });
    const bc = blocks.find((b) => b['@type'] === 'BreadcrumbList');
    assert.ok(bc, `${id}: BreadcrumbList`);
    assert.equal(bc.itemListElement.length, 3);
    bc.itemListElement.forEach((it, i) => { assert.equal(it['@type'], 'ListItem'); assert.equal(it.position, i + 1); assert.ok(it.name); assert.ok(it.item.startsWith('https://')); });
    assert.deepEqual(bc.itemListElement.map((it) => it.item), [org.url, new URL('/map/', org.url).href, lr.url]);
    assert.equal(bc.itemListElement[2].name, lr.name);
  }
});

// Search is a tool page, not content.
test('/search/ is noindex, its canonical has no query, and the sitemap leaves it and its index out', () => {
  const p = pages.find((x) => x.route === '/search/');
  assert.ok(p, '/search/ is built');
  assert.equal(meta(p.head, 'name', 'robots'), 'noindex');
  assert.equal(attr(p.head.match(/<link\s[^>]*rel="canonical"[^>]*>/)?.[0] ?? '', 'href'), 'https://quantumcomputingcentral.com/search/');
  assert.doesNotMatch(readFileSync(join(dist, 'sitemap.xml'), 'utf8'), /\/search/);
});

test('no two pages share a title or a description', () => {
  for (const [name, get] of [['title', titleOf], ['description', (p) => meta(p.head, 'name', 'description')]]) {
    const seen = new Map();
    for (const p of pages) { const v = get(p); if (v) seen.set(v, [...(seen.get(v) ?? []), p.route]); }
    const dups = [...seen].filter(([, r]) => r.length > 1);
    assert.deepEqual(dups, [], `duplicate ${name}s: ${JSON.stringify(dups)}`);
  }
});

// FAQ. The lesson source is read here on its own, never from the JSON-LD under test.
// What a screen reader alone hears, such as "opens in a new tab", is not part of a question or answer.
const strip = (s) => unescape(s.replace(/<span class="visually-hidden">[^<]*<\/span>/g, '').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
const faqPairs = (html, tag) => [...html.matchAll(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>\\s*(?:<p class="label"[^>]*>[^<]*</p>\\s*)?<p[^>]*>([\\s\\S]*?)</p>`, 'g'))].map((m) => [strip(m[1]), strip(m[2])]);
const faqLd = (p) => {
  const found = p.ld.map((raw) => JSON.parse(raw)).filter((b) => b['@type'] === 'FAQPage');
  assert.equal(found.length, 1, `${p.route}: one FAQPage`);
  return found[0].mainEntity.map((q) => { assert.equal(q['@type'], 'Question'); assert.equal(q.acceptedAnswer['@type'], 'Answer'); return [q.name, q.acceptedAnswer.text]; });
};
const quoted = (fm, key) => { const m = fm.match(new RegExp(`^\\s*${key}: ("(?:[^"\\\\]|\\\\.)*")\\s*$`, 'm')); assert.ok(m, `frontmatter ${key}`); return JSON.parse(m[1]); };

test('every lesson has two questions: its answer and its myth truth, as visible text and as FAQPage', () => {
  const lessons = pages.filter((p) => p.route.startsWith('/learn/') && p.route !== '/learn/');
  // Every lesson file has its page, whatever the set of lessons is.
  assert.equal(lessons.length, readdirSync('src/content/stops').filter((f) => f.endsWith('.mdx')).length);
  assert.ok(lessons.length > 0);
  for (const p of lessons) {
    const id = p.route.split('/')[2];
    const fm = readFileSync(`src/content/stops/${id}.mdx`, 'utf8').split('---')[1];
    const answer = quoted(fm, 'answer'), truth = quoted(fm, 'truth'), claim = quoted(fm, 'claim');
    const body = readFileSync(p.file, 'utf8');
    const title = strip(body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1]);
    const expected = [[`What does the ${title.replace(/^(the|an?) /i, '')} lesson teach?`, answer], [`Is this true? ${claim}`, truth]];
    // The myth card, then the question: the same two pairs as the FAQPage, each on the page once.
    const from = body.indexOf('<aside class="myth"'), to = body.indexOf('</section>', body.indexOf('id="faq-title"'));
    assert.ok(from > 0 && to > from, `${id}: the myth, then the question`);
    assert.equal(strip(body.match(/<h2 id="faq-title"[^>]*>([\s\S]*?)<\/h2>/)[1]), 'Question');
    assert.deepEqual(faqPairs(body.slice(from, to), 'h3'), expected.toReversed(), `${id}: visible questions`);
    assert.deepEqual(faqLd(p), expected, `${id}: FAQPage`);
    assert.ok(body.indexOf('id="faq-title"') < body.search(/id="(next|near)-title"/), `${id}: before Next step`);
  }
});

test('/faq/ has at least 25 questions in groups, its FAQPage equals the visible text, and its lesson links land', () => {
  const p = pages.find((x) => x.route === '/faq/');
  assert.ok(p, '/faq/ is built');
  const main = readFileSync(p.file, 'utf8').match(/<main[\s\S]*<\/main>/)[0];
  const visible = faqPairs(main, 'h3');
  assert.ok(visible.length >= 25, `${visible.length} questions`);
  assert.equal(new Set(visible.map(([q]) => q)).size, visible.length, 'no question twice');
  const groups = [...main.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => strip(m[1]));
  assert.deepEqual(groups, ['Starting out', 'How quantum computers work', 'Myths and news', 'This site']);
  const lessonLinks = [...main.matchAll(/href="(\/learn\/[^"]*)"/g)].map((m) => m[1]);
  assert.ok(lessonLinks.length > 0);
  for (const href of lessonLinks) assert.ok(existsSync(join(dist, href, 'index.html')), `${href} is built`);
  assert.deepEqual(faqLd(p), visible);
  for (const [q, a] of visible) assert.ok(q.endsWith('?') && a.length > 20 && !a.includes(String.fromCharCode(0x2014)), q);
});

test('every page links /faq/ in the footer', () => {
  for (const p of pages) assert.match(readFileSync(p.file, 'utf8').match(/<footer[\s\S]*<\/footer>/)?.[0] ?? '', /<a href="\/faq\/"[^>]*>FAQ<\/a>/, p.route);
});

// Proofs and experiments left the live site.
test('no page, sitemap, search index or llms.txt links the removed /evidence/ and /audits/ pages', () => {
  const link = /(?:href="|<loc>|"url":"|\]\()(?:https:\/\/quantumcomputingcentral\.com)?\/(?:evidence|audits)(?=[\/#?"<)])/;
  for (const file of [...html(dist), ...['sitemap.xml', 'search-index.json', 'llms.txt'].map((f) => join(dist, f))]) assert.doesNotMatch(readFileSync(file, 'utf8'), link, file);
  for (const gone of ['evidence', 'audits']) assert.ok(!existsSync(join(dist, gone)), `/${gone}/ is not built`);
});

// Cloudflare reads _redirects from the built folder; astro preview does not, so only the file is checked here.
test('the two old addresses redirect to the FAQ', () => {
  const rules = readFileSync(join(dist, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
  assert.deepEqual(rules.filter((l) => !l.endsWith(' 302')), ['evidence', 'audits'].flatMap((p) => [`/${p} /faq/ 301`, `/${p}/ /faq/ 301`]));
});

// An old address of a lesson that is not out leads to All lessons, with a 302: the lesson comes back later.
test('a 302 leads from a lesson with no page to All lessons, and from nothing else', () => {
  for (const rule of readFileSync(join(dist, '_redirects'), 'utf8').split('\n').filter((l) => l.endsWith(' 302'))) {
    const id = rule.match(/^\/learn\/([\w-]+)\/? \/map\/#\1 302$/)?.[1];
    assert.ok(id && !existsSync(join(dist, 'learn', id)), rule);
  }
});
