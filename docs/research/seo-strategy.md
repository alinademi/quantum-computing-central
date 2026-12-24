# Search and AI answer plan

Issue: #559. **Draft, waits for the owner.** Web pages were read 2026-12-23. No dashboard was opened.

## What the owner does

| # | Choice | Recommended | Why |
|---|---|---|---|
| 1 | Approve this plan | Approve | It builds on normal SEO, which [Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) say also serves their AI answers. |
| 2 | Cloudflare AI crawlers | **Allow (do not block)** for Search, Agent and Training | We want to be found, and our text is already open (CC BY 4.0). |
| 3 | Google Search Console | Yes, **Domain** property | It shows our Google searches. One record covers all addresses of the domain. |
| 4 | Bing Webmaster Tools | Yes, import from Google | It shows which pages Copilot cites. No second ownership record. |
| 5 | Extra markup on word pages (DefinedTerm) | No | We found no Google search feature that uses it ([below](#word-page-markup-definedterm)). |

Clicks:

- **2.** [Cloudflare](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/): dashboard, the domain, **Security > Settings**, filter **Bot traffic**, **AI Crawler and Agent access policies**. Set all three, **Save**. Do not pick **Block** for Training ([why](#crawlers)).
- **3.** Google: in Search Console, property menu, [**+ Add property**](https://support.google.com/webmasters/answer/34592), website, **Domain**: `quantumcomputingcentral.com`. Copy the TXT record. In Cloudflare [DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/): **Add record**, type TXT, name `@`, paste, **Save** (if Google offers to add it for you, that also works). Back in Search Console, [**Verify**](https://support.google.com/webmasters/answer/9008080); it can take two or three days. Keep the record. Then [Sitemaps](https://support.google.com/webmasters/answer/7451001), **Add a new sitemap**: `https://quantumcomputingcentral.com/sitemap.xml`, **Submit**. Leave [**Settings > Search generative AI**](https://support.google.com/webmasters/answer/16908024) on Include.
- **4.** Bing, after step 3: in Bing Webmaster Tools, [**Import** from Google Search Console](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b). This lets Bing read your Search Console account (you can disconnect it later). Pick the site, **Import**. It is then verified. If our sitemap is not listed: [**Submit sitemaps**](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed) with the same link.

**Before or after the next deploy?** Steps 1 to 4 do not wait for it. Google [reads the sitemap again by itself](https://support.google.com/webmasters/answer/7451001). Only this waits: looking for the word pages, `/tools/` and `/evidence/` in either console. They are not live yet.

Paste on #559 (change or delete what is not true):

```
1. Plan: approved.
2. Cloudflare: Allow (do not block) for Search, Agent and Training, saved. Why: we want to be found and cited.
3. Google: Domain property verified, sitemap submitted.
4. Bing: imported from Google, sitemap listed.
5. DefinedTerm: no.
```

## Who we write for

Beginners to developers, many not native English speakers ([PRODUCT.md](../../PRODUCT.md)).

## What they search, and which page answers

Guesses: we have no search data yet.

| Search like | Page |
|---|---|
| "what is a qubit", "how does Grover search work", "can a quantum computer try all answers at once" | Lesson: short answer, myth, three levels |
| "Born rule meaning" | Glossary: a word page or the lesson |
| "where to start" | All lessons page, Mind map |
| "when was Shor's algorithm found" | Timeline |
| "what does this news mean" | Blog ([plan](../blog-strategy.md), #557) |
| "is this site free", "who checks it" | FAQ |

## How AI answers should cite us

Name "Quantum Computing Central", the page title and the exact page link. Text is CC BY 4.0 ([credit form](../../LICENSE-CONTENT.md); it shows the home link today). We cannot force this.

What helps: a short answer near the top, clear facts, all levels in the HTML.

- [Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide): normal SEO applies to its AI features. No special markup, and Google Search ignores `llms.txt`.
- [Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a): sitemaps (with last-change dates where they apply), clear headings, key facts near the top, markup that matches what the page shows.

## Crawlers

This is the detail behind choice 2. For Training, **Block** also hits crawlers used for both search and training, Cloudflare says. To refuse training, pick **Disallow**: it asks through `robots.txt`, and with **Bot Preference Sync** on it [also adds `robots.txt` rules](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) and blocks training-only crawlers. New domains start on Allow, Cloudflare says. We have not seen ours, and we did not check which options our plan has.

| Crawler or robots.txt name | Run by | What it does | Suggestion |
|---|---|---|---|
| [Googlebot](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) | Google | Google Search | Allow |
| [Google-Extended](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) | Google | A name only: limits training and grounding of some Google AI; no effect on Search ranking | Allow |
| [bingbot](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) | Microsoft | Bing's standard crawler | Allow |
| [OAI-SearchBot](https://developers.openai.com/api/docs/bots) | OpenAI | ChatGPT search | Allow |
| [GPTBot](https://developers.openai.com/api/docs/bots) | OpenAI | AI training | Allow; your call |
| [ChatGPT-User](https://developers.openai.com/api/docs/bots) | OpenAI | Fetches when a user asks; `robots.txt` rules may not apply | Allow |
| [ClaudeBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | Anthropic | AI training | Allow; your call |
| [Claude-SearchBot, Claude-User](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | Anthropic | Search; fetch for a user | Allow |
| [PerplexityBot](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | Perplexity | Search, not training | Allow |
| [Perplexity-User](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | Perplexity | Fetches when a user asks; generally ignores `robots.txt` | Allow |
| [Applebot](https://support.apple.com/en-us/119829) | Apple | Siri, Spotlight, Safari search; data may also train | Allow |
| [Applebot-Extended](https://support.apple.com/en-us/119829) | Apple | A name only: opts out of training | Allow; your call |
| [CCBot](https://commoncrawl.org/ccbot) | Common Crawl, non-profit | Open web archive anyone can use | Allow; your call |

## What the site does now

### In the code (`main` at `1c30445f`)

- Every page has a canonical link and `og:url`.
- `/sitemap.xml` lists fixed pages, lessons, word pages and posts, with no last-change date.
- `robots.txt` allows all and names the sitemap. No `nosnippet`, `noarchive` or `nocache` is set.
- `noindex`: `/search/` and the 404 page only.
- JSON-LD: Organization everywhere; WebSite on home; LearningResource, BreadcrumbList and FAQPage on lessons; BlogPosting on posts; FAQPage on `/faq/`. Word pages have only Organization.
- Google [no longer shows FAQ rich results](https://developers.google.com/search/updates#removing-faq-rich-result). Expect none from FAQPage.
- There is an `llms.txt`.

### On the live site (an older deploy)

The `deploy` branch is at `6d31dffd` (2026-12-15), and its Cloudflare build passed. Checked on the live site 2026-12-23:

- `robots.txt` is the same as in `main`.
- The sitemap has 348 links, 340 of them lessons, and no word pages.
- `/search/`, `/tools/`, `/evidence/` and word pages (tried `/words/born-rule/`) answer 404.
- Home and one lesson (`/learn/qubit/`) have canonical, `og:url` and the JSON-LD types above.
- `llms.txt` is an older text.
- The home page, as a browser gets it, has the Cloudflare Web Analytics script.

## What we track, with no new analytics

- Google Search Console: [queries, pages, clicks](https://support.google.com/webmasters/answer/7576553), and its [generative AI report](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Bing: [AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c) shows which pages Copilot and Bing AI summaries cite. It shows a sample, not every citation.
- Cloudflare Web Analytics, already on (#576): [visits, page views](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/), [referring sites](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/).
- Cloudflare [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/): which AI crawlers ask for pages. On the free plan it goes by the name they send.

Proposal: look monthly; set targets after three months.

## Word page markup (DefinedTerm)

This is schema.org markup that says "this page defines this term". #558 listed it; it was not built.

- Google's [list of structured data features](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) has no DefinedTerm or glossary entry.
- Google says [its own pages, not schema.org, decide](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) what Search does, and its AI features [need no special markup](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Bing says structured data [may support clearer grounding but guarantees nothing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).

Recommendation: **no**. It is small to build, but it is one more thing to keep true, for no known gain. Look again if Google adds a feature for it.

## Record of choices

| Item | Chosen | Why | Date |
|---|---|---|---|
| Plan | | | |
| Cloudflare: Search, Agent, Training | | | |
| Google Search Console and sitemap | | | |
| Bing Webmaster Tools and sitemap | | | |
| DefinedTerm on word pages | | | |

## Missing

- Real search data, keyword research, targets.
- Meta's, Amazon's and other crawler pages were not read.
- Possible later work: sitemap last-change dates, [IndexNow](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).
