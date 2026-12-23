# Search and AI answer plan

Issue: #559. **Draft, waits for the owner.** Web pages were read 2026-12-22.

## Who we write for

Beginners to developers, many not native English speakers ([PRODUCT.md](../../PRODUCT.md)).

## What they search, and which page answers

Guesses: we have no search data yet.

| Search like | Page |
|---|---|
| "what is a qubit", "how does Grover search work", "can a quantum computer try all answers at once" | Lesson: short answer, myth, three levels |
| "Born rule meaning" | Glossary: a word page or the lesson |
| "where to start" | All lessons page, Mindmap |
| "when was Shor's algorithm found" | Timeline |
| "what does this news mean" | Blog ([plan](../blog-strategy.md), #557) |
| "is this site free", "who checks it" | FAQ |

## How AI answers should cite us

Name "Quantum Computing Central", the page title and the exact page link. Text is CC BY 4.0 ([credit form](../../LICENSE-CONTENT.md); it shows the home link today). We cannot force this.

What helps: a short answer near the top, clear facts, all levels in the HTML. [Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says normal SEO applies to its AI features and needs no special markup or `llms.txt`. [Bing](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) asks for sitemaps, clear headings, key facts early and accurate markup.

## What the site does now (code at `dd472ad3`)

- Every page has a canonical link and `og:url`.
- `/sitemap.xml` lists fixed pages, lessons, word pages and posts, with no last-change date.
- `robots.txt` allows all and names the sitemap. No `nosnippet`, `noarchive` or `nocache` is set.
- `noindex`: `/search/` and the 404 page only.
- JSON-LD: Organization everywhere; WebSite on home; LearningResource, BreadcrumbList and FAQPage on lessons; BlogPosting on posts; FAQPage on `/faq/`. Word pages have no DefinedTerm.
- Google [no longer shows FAQ rich results](https://developers.google.com/search/updates#removing-faq-rich-result). Expect none from FAQPage.
- There is an `llms.txt`.

Live site: `robots.txt` matches ours. The sitemap has 348 links. `/search/` and word pages are not live yet (404).

## What we track, with no new analytics

- Google Search Console: [queries, pages, clicks](https://support.google.com/webmasters/answer/7576553), and its [generative AI report](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- Bing: [AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c) shows which pages Copilot and Bing AI summaries cite.
- Cloudflare Web Analytics, already on (#576): [visits, page views](https://developers.cloudflare.com/web-analytics/data-metrics/high-level-metrics/), [referring sites](https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/).
- Cloudflare [AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/features/manage-ai-crawlers/): which AI crawlers ask for pages. On the free plan it goes by the name they send.

Proposal: look monthly; set targets after three months.

## Missing

- Real search data, keyword research, targets.
- Results of steps 2 and 3 (record them here).
- Meta's, Amazon's and other crawler pages were not read.
- Possible later work: DefinedTerm on word pages, sitemap dates, IndexNow.

## Owner steps

### 1. Approve this plan

Comment on #559: approved, or what to change.

### 2. Cloudflare: choose the AI crawlers

[Clicks](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/): dashboard, the domain, **Security > Settings**, filter **Bot traffic**, **AI Crawler and Agent access policies**, set Search, Agent and Training, **Save**. Then tell us the choice and why.

Suggestion: **Allow (do not block)** for all three. We want to be found, and our text is already open. No traffic promised.

**Do not pick Block for Training.** Cloudflare says it also hits crawlers used for both search and training. To refuse training, pick **Disallow**; with **Bot Preference Sync** on, this [adds rules to `robots.txt`](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) and blocks training-only crawlers.

New domains start on Allow, Cloudflare says. We have not seen ours.

| Crawler or robots.txt name | Run by | What it does | Suggestion |
|---|---|---|---|
| [Googlebot](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) | Google | Google Search | Allow |
| [Google-Extended](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) | Google | A name only: limits training and grounding of some Google AI; no effect on Search ranking | Allow |
| [bingbot](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) | Microsoft | Bing's main crawler | Allow |
| [OAI-SearchBot](https://developers.openai.com/api/docs/bots) | OpenAI | ChatGPT search | Allow |
| GPTBot | OpenAI | AI training | Allow; your call |
| ChatGPT-User | OpenAI | Fetches when a user asks; robots.txt may not apply | Allow |
| [ClaudeBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | Anthropic | AI training | Allow; your call |
| Claude-SearchBot, Claude-User | Anthropic | Search; fetch for a user | Allow |
| [PerplexityBot](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | Perplexity | Search, not training | Allow |
| Perplexity-User | Perplexity | Fetches when a user asks; generally ignores robots.txt | Allow |
| [Applebot](https://support.apple.com/en-us/119829) | Apple | Siri, Spotlight, Safari search; data may also train | Allow |
| Applebot-Extended | Apple | A name only: opts out of training | Allow; your call |
| [CCBot](https://commoncrawl.org/ccbot) | Common Crawl, non-profit | Open web archive anyone can use | Allow; your call |

### 3. Verify the site and send the sitemap

Google ([add](https://support.google.com/webmasters/answer/34592), [verify](https://support.google.com/webmasters/answer/9008080), [sitemap](https://support.google.com/webmasters/answer/7451001)):

1. Search Console, property menu, **+ Add property**, website, **Domain**: `quantumcomputingcentral.com`.
2. Copy the TXT record. In Cloudflare, [DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/), **Add record**, type TXT, name `@`, paste, **Save**. If Google offers to do this for you, that also works.
3. Back in Search Console, verify.
4. Sitemaps report, **Add a new sitemap**: `https://quantumcomputingcentral.com/sitemap.xml`, **Submit**.
5. Leave [**Settings > Search generative AI**](https://support.google.com/webmasters/answer/16908024) on Include.

Bing ([add](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), [sitemap](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed)):

1. In Bing Webmaster Tools, pick **Import** from Google Search Console and the site. It is then verified.
2. If our sitemap is not listed, **Submit sitemaps** with the same link.
