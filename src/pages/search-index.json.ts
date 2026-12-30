// The search page's index, made at build time from the same sources the lesson and Glossary pages use.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { stops, lines, href } from '../lib/curriculum.ts';
import { lineTopic, lineColor } from '../lib/line-topic.ts';
import { wordDocs } from '../lib/words.ts';
import { listed, loadWords } from '../lib/word-pages.ts';
import { siteFaq } from '../lib/faq.ts';
import { events } from '../lib/timeline.ts';
import { headerLinks } from '../components/site/nav.ts';
import { buildIndex, plainText, type Doc } from '../lib/search.ts';
import type { PathDoc, TopicDoc } from '../lib/search-paths.ts';

export const GET: APIRoute = async () => {
  const written = new Map((await getCollection('stops')).map((e) => [e.id, e]));
  const posts = await getCollection('posts');

  const lessons: TopicDoc[] = [];
  for (const s of stops.values()) {
    const e = written.get(s.id);
    if (!e) continue; // not out: not in the search
    const { description, answer, myth } = e.data;
    lessons.push({ url: href(s.id), title: s.name, kind: 'lesson', id: s.id, topic: s.region, text: [description, answer, myth.claim, myth.truth, plainText(e.body!)].join(' ') });
  }

  // Terms that are lesson titles are already above. The others lead to their own page, or to their letter in the Glossary.
  const pages = await loadWords();
  const words = wordDocs(listed(pages), pages);

  const pageText: Record<string, string> = {
    '/timeline/': events.map((e) => `${e.year} ${e.title} ${e.line}`).join(' '),
    '/faq/': siteFaq.map((i) => `${i.q} ${i.a}`).join(' '),
    '/tools/': 'Four views of a state: words, ket, density matrix and circuit. Gate golf: reach a target state with the fewest gates.',
  };
  // The pages the header links to (the footer links some of them), but not the search page itself or the start lesson (it is listed as a lesson).
  const site: Doc[] = headerLinks.filter((n) => !n.start && n.href !== '/search/').map((n) => ({ url: n.href, title: n.label, kind: 'page', text: pageText[n.href] }));

  const blog: Doc[] = posts.map((p) => ({ url: `/blog/${p.id}/`, title: p.data.title, kind: 'blog', id: p.id, text: `${p.data.description} ${plainText(p.body!)}` }));

  // A path is found by its name and opens on All lessons. Only First steps has a dot that is not its topic's color.
  const paths: PathDoc[] = lines.map((l) => ({ url: `/map/?${new URLSearchParams({ line: l.name })}`, title: l.name, topic: lineTopic(l), color: l.name === 'First steps' ? lineColor(l) : undefined }));

  return new Response(JSON.stringify({ ...buildIndex([...lessons, ...words, ...blog, ...site]), paths }), { headers: { 'Content-Type': 'application/json' } });
};
