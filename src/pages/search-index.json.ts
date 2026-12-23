// The search page's index (#379), made at build time from the same sources the lesson and Glossary pages use.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { stops, extraWords, notWords, href } from '../lib/curriculum.ts';
import { glossaryEntries } from '../lib/glossary.ts';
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

  // Terms that are lesson titles are already above. The others have no page: they lead to their letter in the Glossary.
  const words: Doc[] = glossaryEntries(stops.values(), extraWords, notWords)
    .filter((w) => !w.stop)
    .map((w) => ({ url: `/words/#letter-${w.name[0].toUpperCase()}`, title: w.name, kind: 'word' }));

  const pageText: Record<string, string> = {
    '/timeline/': events.map((e) => `${e.year} ${e.title} ${e.line}`).join(' '),
    '/faq/': siteFaq.map((i) => `${i.q} ${i.a}`).join(' '),
  };
  const site: Doc[] = [...nav, { href: '/faq/', label: 'FAQ' }].map((n) => ({ url: n.href, title: n.label, kind: 'page', text: pageText[n.href] }));

  const blog: Doc[] = posts.map((p) => ({ url: `/blog/${p.id}/`, title: p.data.title, kind: 'blog', id: p.id, text: `${p.data.description} ${plainText(p.body!)}` }));

  return new Response(JSON.stringify(buildIndex([...lessons, ...planned, ...words, ...blog, ...site])), { headers: { 'Content-Type': 'application/json' } });
};
