// The site's link lists: the header (the same links in its Menu when narrow), the footer, and every page for the search index.
// `start` is the one clear start: a lesson, not a page of the site.
interface Link { href: string; label: string; start?: boolean }
export const headerLinks: Link[] = [
  { href: '/learn/probabilistic-bits/', label: 'Start here', start: true },
  { href: '/map/', label: 'All lessons' },
  { href: '/mindmap/', label: 'Mindmap' },
  { href: '/timeline/', label: 'Timeline' },
  { href: '/words/', label: 'Glossary' },
  { href: '/blog/', label: 'Blog' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/search/', label: 'Search' },
];
/** The header's pages, and the gate exercises: those need gates first, so the menu leaves them out and the Circuit builder path ends with them. */
export const sitePages: Link[] = [...headerLinks, { href: '/tools/', label: 'Practice with gates' }];
/** aria-current for a link: its page, or a page under it, is the one open. */
export const current = (pathname: string, href: string) => (pathname.endsWith('/') ? pathname : pathname + '/').startsWith(href) ? 'page' as const : undefined;
/** The link to this page: its name is written once. The build stops if the page leaves the list. */
export const link = (href: string) => {
  const found = sitePages.find((n) => n.href === href);
  if (!found) throw new Error(`nav: no link to ${href}`);
  return found;
};
export const footerLinks: Link[] = [...['/mindmap/', '/timeline/', '/tools/', '/blog/', '/faq/'].map(link), { href: '/privacy/', label: 'Privacy' }];
