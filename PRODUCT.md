# Product

<!-- impeccable:product-schema 1 -->

Current product specification. Update it when product capabilities, requirements or counts change; keep repair history in its issue and pinned evidence. AGENTS.md is the repository instruction authority.

## Platform

web

## Users

Curious beginners up to developers, learning quantum computing on their own, on phone and desktop. Many readers are not native English speakers.

## Product Purpose

Quantum Computing Central teaches quantum computing from A to Z: principles, algorithms and terms. Success: a visitor understands a concept by playing with it, then moves to the next stop.

## Positioning

Learn by doing, not reading: lessons come with interactive labs in the browser, each lab says honestly what it is (exact simulation, ideal odds, math calculation, classical demo, resource model), three reading levels retell the same lesson, and the All lessons page shows how lessons connect.

## Current product

- [Curriculum](docs/curriculum.md): 12 regions, 62 lines, 530 planned stops.
- Built: 426 stops. Foundations (51), Gates and circuits (52), Algorithms (90), Math toolkit (40), Complexity and theory (27), Quantum information (33), Protocols and crypto (31), Networks and sensing (18), Hardware and machines (27), Error correction and fault tolerance (36), Software and tools (10), Industry and business (11). The other 104 are planned on the map.
- All 426 built stops have their immediate Needs built. First stop: probabilistic-bits.
- All 426 built stops include a Guess activity and a model-labelled lab. A blog sits beside the courses. A Mindmap page shows the whole course as a mind map, folded by topic, with each built lesson linked. A timeline page and home section list 30 sourced events, each linked to its lesson. A FAQ page answers five questions about the site, and each lesson ends with two questions built from its answer and its myth.
- A Glossary page (`/words/`) lists every term. A lesson title links to its lesson. Each of the 19 other words has its own page (`/words/born-rule/`) with a definition, notation, an example, a common mistake, its lessons and its sources, written as Markdown in `src/content/words/` ([record](docs/audits/words-352.md)).
- A search page (`/search/`, linked in the header) finds built lessons at all three levels, glossary words, blog posts, FAQ and timeline text, and planned lessons by title, in an index made at build time. No server.
- The curriculum and reference registry drive the All lessons page, prerequisites and Learn more picks. Lesson and post files live in `src/content/`.
- Scientific evidence and release status are separate from built counts. See the [audit standard and evidence index](docs/audits/README.md), [coverage inventory](docs/audits/coverage.json) and [live GitHub issues](https://github.com/alinademi/quantum-computing-central/issues). A fingerprint match is not a proof or certification.
- [Previous operating and repair history (pinned)](https://github.com/alinademi/quantum-computing-central/blob/d88bd2a824250565870addf944d621617d5c5bc7/PRODUCT.md) is preserved in Git; old audit verdicts refer only to their recorded revisions and scope.

## Lesson kit

| Piece | Status |
|---|---|
| Three reading levels (kid, student, engineer) with a depth dial right after the title block | Built |
| Answer and myth (claim, then the truth); the myth box comes after the lesson text | Built |
| Lab with a model badge and a "Not shown" line | Built |
| Step through a circuit (GateLab Back and Next) | Built |
| Learn more links | Built; free, exact reader access is a verification requirement, not a site-wide pass |
| All lessons page: topics and paths | Built |
| Next step at the end of the lesson text: one Next button with the step count, smaller links for other paths, an end-of-path note with an All lessons link | Built |
| Four ways to see one state (words, ket, matrix, circuit) | Built on the Tools page (`/tools/`): one qubit, up to 4 gates |
| Guess then run (predict before the lab answers) | Built: all 426 built lessons |
| Gate golf (reach a target with the fewest gates) | Built on the Tools page: 6 challenges, fewest gates proved by full search ([record](docs/audits/tools-376-381.md)) |
| Practice tools: put steps in order, find the first wrong line, finish a worked example, name the reason for a proof line, sort cases, break a claim. Nothing is saved | Built in one lesson each: `uncomputation`, `phase-kickback`, `shor`, `bell-test`, `gottesman-knill`, `hermitian-matrices`. No other lesson before the owner has judged these six |

## Capabilities and Constraints

- Free. No accounts or backend yet. Only the chosen reading level is saved, in localStorage.
- Stack: Astro + MDX. Labs are plain web components with TypeScript math, no React.
- CI uses a verified green baseline to select applicable checks. Runtime changes use locked dependencies, type-check, math tests, build, representative Chromium checks on seventeen pages at four widths and local reference rules. Registry/checker or uncertain changes run full CI; audit-only docs use evidence and review checks. Exact-tree main merges may reuse successful branch CI. Weekly CI runs the full suite and live-link replay, not proof of source authenticity. Manual source and accessibility gates remain in AGENTS.md. Cloudflare Workers Builds deploys the `deploy` branch; see [docs/deploy.md](docs/deploy.md).
- Mobile first. SEO, AEO and GEO matter: all reading levels stay in the HTML.
- The home page will later become a company page; courses become secondary. Sections stay self-contained.

## Brand Commitments

- Name: Quantum Computing Central.
- Voice: plain, short, small words. No em dashes.

## Evidence on Hand

- Claim records and the Evidence page (#340, #345, #344): 37 records with explicit evidence status, pinned anchors and a structural CI guard, listed at `/evidence/` as 25 proofs and open or false claims, and 12 experimental results, with search, filters, a link from each lesson that has a record and a footer link. A selection, not a new audit certification of any lesson. See [claim records](docs/audits/claims.md).
- Audit log page (#617) at `/audits/`, built from `docs/audits/log.json` (`scripts/audit_log.py`): when and how each lesson was checked, a timeline, what is still open, the limits, and a table of every lesson with search and a changed-since filter. Linked from `/evidence/`, not from the menu or footer. CI rebuilds the data and fails when `log.json` no longer matches its sources. A lesson built after the audit rounds shows no review until its record is reviewed.

Lesson and post content in `src/content/`. No testimonials, customers, user counts or press exist. Do not invent them.

## Product Principles

- Show the idea working before the math.
- Exact science. Every lab says what it is. Reading links must be free, require no login and open at the cited part; scanned papers require page-image verification. Follow the source gate; global checks remain separate.
- One concept graph, many views.
- Same content for every level; only the telling changes.
- Small and fast beats clever.

## Accessibility & Inclusion

Target: WCAG 2.2 AA on every page and keyboard and screen reader support for every widget. [Browser regression checks](docs/browser-checks.md) are representative, not universal conformance.
