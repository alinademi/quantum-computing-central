// Facts about a blog post, read from its own text. Pure, so a test can use it on its own.

/** Whole minutes to read it, at 200 words a minute, a calm pace for readers whose first language is not English. */
export const minutes = (body: string) => Math.max(1, Math.round(body.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length / 200));

/** The ids of the lessons it links to, each once, in the order of the text. */
export const lessonIds = (body: string) => [...new Set([...body.matchAll(/\]\(\/learn\/([a-z0-9-]+)\//g)].map((m) => m[1]))];
