// Every link to another site opens in a new tab, and says so to a screen reader. middleware.ts runs it on every page,
// so lessons, posts and lists need nothing of their own. Pure, with no imports, so a test can use it on its own.

const outside = /<a\b(?=[^>]*\shref="https?:\/\/(?!quantumcomputingcentral\.com[/"]))([^>]*)>([\s\S]*?)<\/a>/g;

export const newTab = (html: string) => html.replace(outside, (_, attrs: string, inner: string) =>
  `<a${attrs.replace(/\s(?:target|rel)="[^"]*"/g, '')} target="_blank" rel="noopener">${inner}<span class="visually-hidden"> (opens in a new tab)</span></a>`);
