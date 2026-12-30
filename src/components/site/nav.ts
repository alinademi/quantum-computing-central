// The site's two link lists: the header (the same links in its Menu when narrow) and the footer. The search index lists the header's pages.
// `start` is the one clear start: a lesson, not a page of the site.
export const headerLinks = [
  { href: '/learn/probabilistic-bits/', label: 'Start here', start: true },
  { href: '/map/', label: 'All lessons' },
  { href: '/mindmap/', label: 'Mindmap' },
  { href: '/timeline/', label: 'Timeline' },
  { href: '/tools/', label: 'Tools' },
  { href: '/words/', label: 'Glossary' },
  { href: '/blog/', label: 'Blog' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/search/', label: 'Search' },
];
/** aria-current for a link: its page, or a page under it, is the one open. */
export const current = (pathname: string, href: string) => (pathname.endsWith('/') ? pathname : pathname + '/').startsWith(href) ? 'page' as const : undefined;
/** The header link to this page: its name is written once. The build stops if the page leaves the header. */
export const link = (href: string) => {
  const found = headerLinks.find((n) => n.href === href);
  if (!found) throw new Error(`nav: no header link to ${href}`);
  return found;
};
export const footerLinks = ['/mindmap/', '/timeline/', '/tools/', '/blog/', '/faq/'].map(link);
