// Code highlighting in lessons, for astro.config.mjs and its contrast test.
// github-dark's comment color is 3.05:1 on its own background (WCAG AA needs 4.5:1), so it alone is replaced.
/** @type {import('@astrojs/markdown-remark').AstroMarkdownOptions['shikiConfig']} */
export const shikiConfig = {
  theme: 'github-dark',
  transformers: [{ preprocess(_, options) { options.colorReplacements = { '#6a737d': '#959da5' }; } }],
};
