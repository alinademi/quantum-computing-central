// The search page's index (#379), made at build time from the same sources the lesson and Glossary pages use.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { stops, href } from '../lib/curriculum.ts';
import { wordDocs } from '../lib/words.ts';
import { entries, loadWords } from '../lib/word-pages.ts';
import { entries as records } from '../lib/evidence.ts';
import { siteFaq } from '../lib/faq.ts';
import { events } from '../lib/timeline.ts';
import { nav } from '../components/site/nav.ts';
import { buildIndex, plainText, type Doc } from '../lib/search.ts';

export const GET: APIRoute = async () => {
  const written = new Map((await getCollection('stops')).map((e) => [e.id, e]));
  const posts = await getCollection('posts');

  const lessons: Doc[] = [], planned: Doc[] = [];
  for (const s of stops.values()) {
    const e = written.get(s.id);
    if (!e) { planned.push({ url: href(s.id), title: s.name, kind: 'planned', id: s.id }); continue; }
    const { description, answer, myth } = e.data;
    lessons.push({ url: href(s.id), title: s.name, kind: 'lesson', id: s.id, text: [description, answer, myth.claim, myth.truth, plainText(e.body!)].join(' ') });
  }

  // Terms that are lesson titles are already above. The others lead to their own page, or to their letter in the Glossary.
  const words = wordDocs(entries, await loadWords());

  const pageText: Record<string, string> = {
    '/timeline/': events.map((e) => `${e.year} ${e.title} ${e.line}`).join(' '),
    '/faq/': siteFaq.map((i) => `${i.q} ${i.a}`).join(' '),
    '/tools/': 'Four views of a state: words, ket, density matrix and circuit. Gate golf: reach a target state with the fewest gates.',
    '/evidence/': `Proofs and experiments. ${records.map((e) => e.title).join('. ')}`,
  };
  const site: Doc[] = [...nav, { href: '/tools/', label: 'Tools' }, { href: '/evidence/', label: 'Evidence' }, { href: '/faq/', label: 'FAQ' }].map((n) => ({ url: n.href, title: n.label, kind: 'page', text: pageText[n.href] }));

  const blog: Doc[] = posts.map((p) => ({ url: `/blog/${p.id}/`, title: p.data.title, kind: 'blog', id: p.id, text: `${p.data.description} ${plainText(p.body!)}` }));

  return new Response(JSON.stringify(buildIndex([...lessons, ...planned, ...words, ...blog, ...site])), { headers: { 'Content-Type': 'application/json' } });
};
