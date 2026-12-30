// The one place where a link to a lesson that is not out becomes plain text. middleware.ts runs it on every page.
// Writers always link to /learn/<id>/; the link starts to work on its own when the lesson's file is there.
// Where the text sends the reader there, the plain text says "coming soon"; that goes away with the lesson too.
// Pure, with no imports, so a test can use it on its own.

/** A whole link to a lesson page, or to a lesson's place on All lessons. Links never nest, so the first </a> closes it. */
const lessonLink = /<a\b[^>]*?\shref="(?:\/learn\/([a-z0-9-]+)\/[^"]*|\/map\/#([a-z0-9-]+))"[^>]*>([\s\S]*?)<\/a>/g;

export type NotOut = { page: (id: string) => boolean; place: (id: string) => boolean };

// The reader is sent there, not only told a name: "see X", "the lesson X", or a link that says "proof".
const sends = (before: string, inner: string) => /\b(see|lesson)\s+$/i.test(before) || inner.trim().toLowerCase() === 'proof';

export const plainLinks = (html: string, notOut: NotOut) =>
  html.replace(lessonLink, (link: string, page: string | undefined, place: string | undefined, inner: string, at: number) => {
    if (!(page ? notOut.page(page) : notOut.place(place!))) return link;
    if (!sends(html.slice(Math.max(0, at - 20), at), inner)) return `<span>${inner}</span>`;
    return `<span>${inner}${html[at + link.length] === ')' ? ', coming soon' : ' (coming soon)'}</span>`;
  });

/** The ids of the /learn/<id>/ addresses in a built file that have no page. */
export const deadLessons = (text: string, hasPage: (id: string) => boolean) =>
  [...new Set([...text.matchAll(/\/learn\/([a-z0-9-]+)\//g)].map((m) => m[1]))].filter((id) => !hasPage(id));
