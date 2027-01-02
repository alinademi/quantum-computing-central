import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import linkGuard from './src/lib/link-guard.mjs';
import displayMath from './src/lib/display-math.mjs';
import { katexOptions } from './src/lib/katex-options.mjs';
import { shikiConfig } from './src/lib/shiki-options.mjs';
import { themeHead } from './src/lib/theme-head.mjs';

export default defineConfig({
  site: 'https://quantumcomputingcentral.com',
  // theme-head: the saved light or dark choice, on every page. `head-inline` scripts are hashed into the CSP like Astro's own.
  integrations: [mdx(), linkGuard, { name: 'theme-head', hooks: { 'astro:config:setup': ({ injectScript }) => injectScript('head-inline', themeHead) } }],
  // External CSS only: Astro hashes just some of the inline <style> blocks it emits, so inlined component styles break the CSP (seen with Astro 7.4.13).
  build: { inlineStylesheets: 'never' },
  // Astro hashes every inline script and style it emits and writes them to a per-page CSP <meta> tag.
  // Header-only rules (frame-ancestors) live in public/_headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' data:",
        // The newsletter form sends an address to Kit (src/lib/newsletter.ts), and nothing else leaves the site.
        "connect-src 'self' https://app.kit.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' https://app.kit.com",
      ],
      // Setting resources replaces Astro's default script sources, so 'self' is listed again (Astro docs, security.csp.scriptDirective.resources).
      // Cloudflare injects its Web Analytics beacon into HTML; it reports to the page's own origin, so connect-src needs no host for it.
      scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'] },
      // style="" attributes (CSS custom properties, bar widths): hashes cannot cover them without 'unsafe-hashes'.
      styleDirective: { resources: [{ resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  markdown: {
    shikiConfig,
    processor: unified({
      remarkPlugins: [remarkMath, displayMath],
      // MathML only: no KaTeX CSS or fonts, and screen readers can read it.
      rehypePlugins: [[rehypeKatex, katexOptions]],
    }),
  },
});
