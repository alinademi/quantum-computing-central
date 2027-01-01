// Runs on every page at build time: links to lessons that are not out become plain text (lib/plain-links.ts),
// links to other sites open in a new tab (lib/new-tab.ts), and Back or a reload puts no old value back in a control (lib/no-restore.ts).
import { defineMiddleware } from 'astro:middleware';
import { stops, isOpen } from './lib/curriculum.ts';
import { plainLinks } from './lib/plain-links.ts';
import { newTab } from './lib/new-tab.ts';
import { noRestore } from './lib/no-restore.ts';

const notOut = { page: (id: string) => !isOpen(id), place: (id: string) => stops.has(id) && !isOpen(id) };

export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  return new Response(noRestore(newTab(plainLinks(await response.text(), notOut))), response);
});
