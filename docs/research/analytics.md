# Analytics: what we get free, and what to add

For issue #620. All pages were opened on 2026-12-23. Prices and limits change.

## Short answer

1. Keep the four tools that are already set up. They cost nothing and need no new script: Cloudflare Web Analytics, Cloudflare traffic data (with AI Crawl Control), Google Search Console, Bing Webmaster Tools.
2. Add nothing today.
3. Later, add [GoatCounter][gc] for three things the four cannot tell us: are the labs used, which searches on our site find nothing, and where readers stop.
4. Do not add Google Analytics 4 or Microsoft Clarity. Reasons are [below](#not-picked).

| Part | What it adds | Still unknown |
|---|---|---|
| Search Console | Google searches, clicks, pages, countries. AI Overviews and AI Mode clicks by page. | Rare searches. The words typed before a Google AI answer. |
| Bing Webmaster Tools | Bing searches. Pages cited in Copilot and Bing AI answers. | Citations are not clicks. |
| Cloudflare Web Analytics | Page views, referrers, countries, speed. | People who block it. All visitors from the EEA, the UK and Switzerland (choice 1). |
| Cloudflare traffic data | All requests, also from blockers and bots. AI crawler visits. | Free plan does not cleanly split people from bots. |
| GoatCounter (later) | Lab use, failed searches, reading depth. | Most ad blockers block it. |

**Nothing here tells us who comes back.** Keep that unknown.

## Your choices

### 1. Visitors from the EEA, UK and Switzerland: keep the setting or change it (do now)

Our site is on [**Enable, excluding visitor data in the EU (EEA, GB, CH)**][cf-start]. It was read in the dashboard on 2026-12-23. Nothing was changed. The setting text reads: "The JS Snippet will not be injected for visitors from the European Economic Area, United Kingdom, or Switzerland." Cloudflare says [it turns this on by default for free sites][cf-rum].

- **Keep it:** Web Analytics does not load for these visitors and does not count them. Search Console, Bing and Cloudflare traffic data still include them.
- **Change to Enable:** they are counted too, and the script loads for them: see [Consent](#consent-what-others-say).

My pick: **keep it**, because the consent question for these countries has no answer yet.

To change it:

1. Open the Cloudflare dashboard, then **Web Analytics**.
2. On the site card, select **Manage site**.
3. Select **Enable**.
4. Select **Update**.

### 2. Save a copy once a month (do now)

Free dashboards forget. Keep the files somewhere private, not in this public repo.

1. Search Console: **Performance** report, **Export**. Then the [generative AI report][gsc-ai], **Export**.
2. Bing Webmaster Tools: **Search Performance**, export. Then [AI Performance][bing-ai], export.
3. Cloudflare **AI Crawl Control**, **Metrics** tab, [**Download CSV**][cf-crawl]. The free plan [shows only the past 24 hours][cf-crawl-start], so this is a small sample, not a history.

A full AI crawler history needs a script that asks the [GraphQL API][cf-gql], which keeps at least 31 days. That needs an API token. Make a new ticket only if you want it.

### 3. Count three events with GoatCounter (yes, no or later)

My pick: **yes, but later**. Wait until the newest site is live. On 2026-12-23 the live `/search/`, `/tools/` and `/evidence/` still answered 404.

1. You create a site at goatcounter.com. You get a code, used as `CODE.goatcounter.com`.
2. A build ticket then: hosts [a copy of the script][gc-host] on our site; adds `https://CODE.goatcounter.com` to `connect-src` in `astro.config.mjs`; sends the three events with [`goatcounter.count`][gc-events]; adds a short privacy note (I found none on the site).
3. You decide: send the words of a failed search, or only count it? Today the typed words never leave the browser. People can type private things. I would send the words only if the privacy note says so.
4. You also decide this: does GoatCounter load for visitors from the EEA, the UK and Switzerland? My pick: **no**, the same as in choice 1, because the consent question has no answer yet. Our site is static, so leaving these visitors out needs its own solution in the build ticket.

Why GoatCounter: [free for "reasonable public usage"][gc], no cookies, events, JSON and CSV export, no server for us. The script is 3,340 bytes gzip and fits our size limits.

Know before you say yes:

- The vendor says [most ad blockers block it, and estimates about a third of page views are missed][gc-faq]. Hosting our own copy of the script does not change this.
- I found no stated retention period.
- The script [sends the screen width and the URL query, and reads one `localStorage` key][gc-js] (`skipgc`). So a link like `/search/?q=word` sends that word.

Second choice: our own small Cloudflare Worker that writes to [Workers Analytics Engine][ae-price]. No new company, and no change to the security policy. But it is code to build and query, data is [kept three months][ae-lim], and Cloudflare says it will bill for it later.

### Not picked

- **GA4:** [sets cookies][ga-cookie]; Google's policy [asks for consent from EEA, UK and Swiss users][g-consent] where the law requires it; needs [many more security policy entries][ga-csp]; script is 157,742 bytes gzip.
- **Microsoft Clarity:** its [terms][cl-terms] let Microsoft use the data for its own purposes, including advertising profiles. Its [FAQ][cl-faq] says not to use it on sites that target people under 18. Our site has a level for kids.
- **Umami Cloud:** good, but [100K events a month and 6 months of data][um-price]. GoatCounter is enough.
- **Ahrefs Web Analytics** (not on the ticket's list): [free up to 1M events a month][ah], no cookies. But Ahrefs says it [uses the collected data, added up, to improve its own services][ah], and link clicks count as events.
- **PostHog:** [1M events free][ph-price], but a 119,440 byte script and [cookies by default][ph-less].
- **Plausible:** hosted is [paid after 30 days][pl]. The free [community edition][pl-ce] needs our own server.
- **Matomo:** cloud is [paid][ma-price]. The free version needs [our own PHP and MySQL server][ma-req].
- **Counterscale:** free on our own Cloudflare, but [one more app to run][cs].
- **Other hosted tools:** [Simple Analytics][sa] free keeps 1 month and needs a badge. [Cabin][cab] free: 10,000 page views a month, 30 days. [Vemetric][vem]: 2,500 events a month. [Swetrix][swx], [Rybbit][ryb] and [Seline][sel] offer trials.

## What we want to know

| Question | Answered today by | Open gap |
|---|---|---|
| Search queries | Search Console, Bing | Google [hides rare queries][gsc-anon]. |
| Visits from AI answers | Web Analytics referrer (for example `chatgpt.com`); Search Console [AI report][gsc-ai] | No query words in the Google report. Web Analytics [drops URL query strings][cf-faq], so `utm` tags are lost. AI Crawl Control [referrals are paid][cf-crawl]. |
| AI citations | Bing [AI Performance][bing-ai] | A sample. Not clicks. |
| AI crawler visits | [AI Crawl Control][cf-crawl-start] | 24 hours in the free dashboard. Free plan knows bots by name only, which can be faked. |
| Visitors who block scripts | Cloudflare [traffic data][cf-zone] | Includes bots and threats. |
| Use of the labs | Nothing | Needs an event. |
| Searches on our site with no result | Nothing (search runs in the browser) | Needs an event. |
| Where readers stop in a lesson | Nothing | Needs an event. |
| Returning readers | Nothing: [Web Analytics keeps nothing on the device][cf-cwv] | Stays unknown. GoatCounter [links visits for 8 hours only][gc-ses]. |
| Countries | Web Analytics, traffic data, Search Console | Web Analytics leaves out the EEA, the UK and Switzerland. |
| Broken links people hit | Search Console [shows 404s Google found][gsc-404]. Our live 404 page loads the Cloudflare script, so bad addresses should show in Web Analytics paths (not checked in the dashboard). | Not marked as 404 there. The GraphQL API [can filter by status and path][cf-gql] (needs a token). |
| Real user speed | Web Analytics [Core Web Vitals][cf-cwv] | Misses blockers. One of the three scores works only in Chromium browsers. |

## What Google does not give

Search Console:

- [Rare queries are left out, and only the top rows are kept][gsc-anon].
- The screen shows [1,000 rows at most; data is usually 2 to 3 days late][gsc-rows].
- The API gives [top rows only][gsc-api], up to [50,000 rows a day per search type][gsc-50k].
- Data is [kept 16 months][gsc-16].
- The AI report has [pages, countries, dates and devices, but no queries, and no Gemini app][gsc-ai].
- The fullest export goes to BigQuery. It [needs a Google Cloud project with billing turned on, and does not fill in the past][gsc-bulk]. Hidden queries stay hidden.

GA4:

- Detailed reports use data kept [2 or 14 months][ga-ret].
- It [hides some rows][ga-thr], groups rare values into [`(other)`][ga-oth] and [samples large queries][ga-samp].
- Its "AI Assistant" channel [does not include Google AI Overviews or AI Mode][ga-ai].
- Like other script tools, it [does not see most bots or visitors without JavaScript][cf-about].

## Tools compared

| Tool | Free limit | Above it | Data kept | Export |
|---|---|---|---|---|
| Cloudflare Web Analytics | [No site limit for proxied sites][cf-lim] | not stated | [6 months; sampled after 7 days][cf-faq] | [GraphQL][cf-dim] |
| Cloudflare traffic data | All plans | longer periods on paid plans | [30 days on screen][cf-zone]; [31 days in API][cf-gqllim] | GraphQL |
| AI Crawl Control | [All plans][cf-aicc] | paid adds referrals | [24 hours on screen][cf-crawl-start]; [31 days in API][cf-gql] | [CSV][cf-crawl], [GraphQL][cf-gql] |
| Workers Analytics Engine | [100,000 points written, 10,000 queries a day; not billed yet][ae-price] | not stated | [3 months][ae-lim] | [SQL API][ae-sql] |
| Search Console | free ([API too][gsc-price]) | rows cut, see above | [16 months][gsc-16] | [button][gsc-perf], [API][gsc-api], [BigQuery][gsc-bulk] |
| Bing Webmaster Tools | [free][bing-about] | not stated | Search: [help says 6 months][bing-sp], [blog says 16][bing-16]. AI: [not stated][bing-ai] | [CSV][bing-sp] |
| GA4 | [free of charge][ga-free] | [sampling on large queries][ga-samp] | [2 or 14 months for detailed reports][ga-ret] | [BigQuery, 1M events a day][ga-bq] |
| Clarity | [free, records up to 100,000 sessions a day per project][cl-faq] | not stated | [30 days recordings, 9 months heatmaps][cl-ret] | [API: last 1 to 3 days][cl-api] |
| Umami Cloud | [100K events a month, 1 site][um-price] | not stated | [6 months][um-price] | [included][um-price] |
| GoatCounter | [reasonable public use][gc] | not stated | not stated | [JSON][gc-json], [CSV if a setting is on][gc-exp] |
| Plausible (own server) | [free software][pl-ce] | your server | your server | not checked |
| Matomo (own server) | [free software][ma-price] | your server | your server | not checked |
| PostHog | [1M events a month, 1 project][ph-price] | [stops][ph-price] | [1 year][ph-ret] | not checked |
| Counterscale | [about 100k hits a day on Workers free, as an estimate][cs] | Cloudflare limits | [90 days, more in R2 storage][cs] | [files in R2][cs] |
| Ahrefs | [1M events a month per project][ah] | [asks you to buy more][ah] | ["Unlimited"][ah-page] | not checked |

Script size: I downloaded each public script and did not run it. Bytes are raw / gzip level 9. "CSP" is what our security policy would need.

| Tool | Cookies | Consent: what the vendor says | Stored in | Script | CSP to add |
|---|---|---|---|---|---|
| Cloudflare Web Analytics | [none, no `localStorage`][cf-cwv] | [collects no personal data][cf-priv]; consent not stated | not checked | 31,853 / 10,277 | [already allowed][cf-faq] |
| Cloudflare traffic data, AI Crawl Control | no script of ours | not stated | not checked | none | none |
| Workers Analytics Engine | our code decides | not stated | not stated | our code | none if same address |
| Search Console, Bing | no script of ours | not stated | not checked | none | none |
| GA4 | [`_ga` cookies][ga-cookie] | [consent needed where law requires][g-consent] | [EU users first on EU, Swiss or UK servers, then forwarded][ga-ip] | 452,136 / 157,742 (test ID) | [Google Tag Manager, Analytics and more][ga-csp] |
| Clarity | [several][cl-cook] | [consent signal required for EEA, UK, Switzerland][cl-cook] | [Microsoft Azure][cl-faq] | not measured: needs a project | [`*.clarity.ms`, `c.bing.com`][cl-csp] |
| Umami Cloud | [none][um-faq] | [a notice depends on your other services and the rules][um-faq] | [US or EU, you choose][um-cloud] | 9,727 / 4,326 | `cloud.umami.is`, `gateway.umami.is` (read from the script) |
| GoatCounter | [none][gc] | ["probably" no consent notice needed; not legal advice][gc-gdpr] | [Finland and Germany][gc-priv] | 9,213 / 3,340 | [`gc.zgo.at`, `CODE.goatcounter.com`][gc-csp] |
| Plausible | [none][pl-data] | [no banner needed][pl-data] | hosted: [EU][pl-data]; own server: yours | 2,841 / 1,305 (hosted) | its own host |
| Matomo | [yes by default, can be turned off][ma-cook] | [a very narrow setup may work without consent, but treat JavaScript tracking as needing it until authorities say otherwise][ma-consent] | own server, or [cloud in Europe][ma-price] | 233,787 / 68,085 | its own host |
| PostHog | [yes by default, cookieless mode exists][ph-less] | [has a cookieless mode for rules such as GDPR][ph-less] | [US or EU][ph-store] | 365,854 / 119,440 | [`*.posthog.com`, `blob:` workers][ph-csp] |
| Counterscale | [none][cs-site] | not stated | your Cloudflare account | 4,898 / 1,909 (npm 3.4.1) | your Worker |
| Ahrefs | [none][ah] | [you remain responsible][ah] | [United States][ah-priv] | 10,965 / 4,232 | [`analytics.ahrefs.com`][ah-opt] |

Script addresses measured: `static.cloudflareinsights.com/beacon.min.js`, `googletagmanager.com/gtag/js`, `cloud.umami.is/script.js`, `gc.zgo.at/count.js`, `plausible.io/js/script.js`, `demo.matomo.cloud/matomo.js`, `us-assets.i.posthog.com/static/array.js`, `analytics.ahrefs.com/analytics.js`, `unpkg.com/@counterscale/tracker`. Our size limits (issue #351) count only files built into the site, so an outside script is not counted by them.

## Consent: what others say

This is not legal advice, and I draw no conclusion.

- The EU rule ([ePrivacy, Article 5(3)][eu-law]) needs consent to store or read things on a visitor's device, unless it is needed to send the message or to give a service the visitor asked for.
- The European Data Protection Board says [scripts that make the browser send information fall under that rule][edpb] (paragraph 33). The same paper does not study the exceptions.
- France: the CNIL says [audience measurement can be exempt under conditions][cnil] (page in French). It says some tools whose makers reuse the data for themselves are outside this exemption.
- UK: since 2026-02-05 there is an [exception for statistics used to improve the site][uk]. The data must not be shared for other purposes, and visitors need clear information and a free, simple way to object.

The Cloudflare script that is already on the site is not loaded for visitors from the European Economic Area, the UK or Switzerland today. These rules may matter for it if you change that (choice 1).

## Not checked

- Anything else inside a dashboard. Only the Web Analytics setting in choice 1 was read. Menu names come from vendor pages.
- The UK regulator's guidance (its site refused the request).
- How far back one GraphQL request can read on our plan.
- Real script sizes for a real GA4 property or Clarity project. PostHog may load more files after the first one.
- Export for Plausible, Matomo, PostHog and Ahrefs. The Bing Webmaster API.
- Where Cloudflare, Google Search Console and Bing store data.
- Whether GoatCounter, Ahrefs or others block or slow anything on our pages. Nothing was run.

[ae-lim]: https://developers.cloudflare.com/analytics/analytics-engine/limits/
[ae-price]: https://developers.cloudflare.com/analytics/analytics-engine/pricing/
[ae-sql]: https://developers.cloudflare.com/analytics/analytics-engine/sql-api/
[ah]: https://docs.ahrefs.com/web-analytics/docs/introduction.md
[ah-opt]: https://docs.ahrefs.com/web-analytics/docs/tracker-options.md
[ah-page]: https://ahrefs.com/web-analytics
[ah-priv]: https://ahrefs.com/legal/privacy-policy
[bing-16]: https://blogs.bing.com/webmaster/2024/10/Bing-Webmaster-Tools-Extends-Search-Performance-Data-to-16-Months/
[bing-about]: https://www.bing.com/webmasters/about
[bing-ai]: https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c
[bing-sp]: https://www.bing.com/webmasters/help/search-performance-c680da36
[cab]: https://withcabin.com/pricing
[cf-about]: https://developers.cloudflare.com/analytics/faq/about-analytics/
[cf-aicc]: https://developers.cloudflare.com/ai-crawl-control/
[cf-crawl]: https://developers.cloudflare.com/ai-crawl-control/features/analyze-ai-traffic/
[cf-crawl-start]: https://developers.cloudflare.com/ai-crawl-control/get-started/
[cf-cwv]: https://developers.cloudflare.com/web-analytics/data-metrics/core-web-vitals/
[cf-dim]: https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/
[cf-faq]: https://developers.cloudflare.com/web-analytics/faq/
[cf-gql]: https://developers.cloudflare.com/ai-crawl-control/reference/graphql-api/
[cf-gqllim]: https://developers.cloudflare.com/analytics/graphql-api/limits/
[cf-lim]: https://developers.cloudflare.com/web-analytics/limits/
[cf-priv]: https://developers.cloudflare.com/web-analytics/about/
[cf-rum]: https://blog.cloudflare.com/the-rum-diaries-enabling-web-analytics-by-default/
[cf-start]: https://developers.cloudflare.com/web-analytics/get-started/
[cf-zone]: https://developers.cloudflare.com/analytics/account-and-zone-analytics/zone-analytics/
[cl-api]: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-data-export-api
[cl-cook]: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-cookies
[cl-csp]: https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
[cl-faq]: https://learn.microsoft.com/en-us/clarity/faq
[cl-ret]: https://learn.microsoft.com/en-us/clarity/setup-and-installation/data-retention
[cl-terms]: https://clarity.microsoft.com/terms
[cnil]: https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience
[cs]: https://github.com/benvinegar/counterscale
[cs-site]: https://counterscale.dev/
[edpb]: https://www.edpb.europa.eu/documents/guideline/guidelines-22023-on-technical-scope-of-art-53-of-eprivacy-directive_en
[eu-law]: https://eur-lex.europa.eu/eli/dir/2002/58/2009-12-19
[g-consent]: https://www.google.com/about/company/user-consent-policy/
[ga-ai]: https://support.google.com/analytics/answer/9756891
[ga-bq]: https://support.google.com/analytics/answer/9358801
[ga-cookie]: https://support.google.com/analytics/answer/11397207
[ga-csp]: https://developers.google.com/tag-platform/security/guides/csp
[ga-free]: https://marketingplatform.google.com/about/analytics/
[ga-ip]: https://support.google.com/analytics/answer/12017362
[ga-oth]: https://support.google.com/analytics/answer/13331684
[ga-ret]: https://support.google.com/analytics/answer/7667196
[ga-samp]: https://support.google.com/analytics/answer/13331292
[ga-thr]: https://support.google.com/analytics/answer/9383630
[gc]: https://www.goatcounter.com/
[gc-csp]: https://www.goatcounter.com/help/csp
[gc-events]: https://www.goatcounter.com/help/events
[gc-exp]: https://www.goatcounter.com/help/export
[gc-faq]: https://www.goatcounter.com/help/faq
[gc-gdpr]: https://www.goatcounter.com/help/gdpr
[gc-host]: https://www.goatcounter.com/help/countjs-host
[gc-js]: https://gc.zgo.at/count.js
[gc-json]: https://www.goatcounter.com/help/export-json
[gc-priv]: https://www.goatcounter.com/help/privacy
[gc-ses]: https://www.goatcounter.com/help/sessions
[gsc-16]: https://support.google.com/analytics/answer/13682862
[gsc-404]: https://support.google.com/webmasters/answer/7440203
[gsc-50k]: https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data
[gsc-ai]: https://support.google.com/webmasters/answer/16984139
[gsc-anon]: https://support.google.com/webmasters/answer/17011259
[gsc-api]: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
[gsc-bulk]: https://support.google.com/webmasters/answer/12917675
[gsc-perf]: https://support.google.com/webmasters/answer/7576553
[gsc-price]: https://developers.google.com/webmaster-tools/pricing
[gsc-rows]: https://support.google.com/webmasters/answer/96568
[ma-consent]: https://matomo.org/faq/new-to-piwik/how-do-i-use-matomo-analytics-without-consent-or-cookie-banner/
[ma-cook]: https://matomo.org/faq/general/faq_157/
[ma-price]: https://matomo.org/pricing/
[ma-req]: https://matomo.org/faq/on-premise/matomo-requirements/
[ph-csp]: https://posthog.com/docs/advanced/content-security-policy
[ph-less]: https://posthog.com/tutorials/cookieless-tracking
[ph-price]: https://posthog.com/pricing
[ph-ret]: https://posthog.com/docs/data/events-retention
[ph-store]: https://posthog.com/docs/privacy/data-storage
[pl]: https://plausible.io/
[pl-ce]: https://github.com/plausible/community-edition
[pl-data]: https://plausible.io/data-policy
[ryb]: https://rybbit.com/pricing
[sa]: https://www.simpleanalytics.com/pricing
[sel]: https://seline.com/
[swx]: https://swetrix.com/pricing
[uk]: https://www.legislation.gov.uk/uksi/2003/2426/schedule/A1
[um-cloud]: https://docs.umami.is/docs/cloud/faq
[um-faq]: https://docs.umami.is/docs/faq
[um-price]: https://umami.is/pricing
[vem]: https://vemetric.com/pricing
