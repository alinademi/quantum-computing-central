# Browser regression checks

[#329](https://github.com/alinademi/quantum-computing-central/issues/329), implemented against main `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`.

## Run

With the Node version in `.nvmrc` (as in CI):

```sh
npm ci
npx playwright install --with-deps chromium
npm run build
npm run test:browser
```

Use `npx playwright install chromium` if Chromium system libraries are already installed. The tests launch a loopback-only Astro preview of the built `dist` directory and clean up the browser and server. The normal CI run downloads the Chromium revision shipped with the pinned Playwright dependency. An existing Chromium executable can be supplied for a restricted local environment via `QCE_BROWSER_EXECUTABLE=/absolute/path/to/chromium`; that is not the CI configuration.

Run a focused test without skipping assertions within it:

```sh
node --test --test-name-pattern='^320px /learn/hadamard/$' scripts/browser.test.mjs
```

## Coverage

`scripts/browser.test.mjs` is the full list of tests. Its page loops open each page below at 320, 390, 768 and 1280 CSS pixels (`routes` and `lessons` in the file). Other tests in the same file cover the map, header and menu, search, tools, Evidence, word pages, security headers and SEO in more detail.

| Route | Interaction in the page loops, or in the map tests for the map |
|---|---|
| Home | Tab to the skip link and activate it, then open the Glossary from the menu |
| Map | Search with no results, then locate Hadamard. Also (#580): built stops only until "Show planned stops" is on; the New here block and its First steps line link; Clear filters (also in the empty state) leaves the planned switch alone; region counts equal visible cards; `/map/#<planned-id>` shows and focuses that tile, on load and on hash change; Learn more links name the outside host; under 640px the region chips are one row that scrolls sideways |
| Glossary (`/words/`) | The menu link, search ("dens" gives two terms and a count, a miss says "No term matches.", accents ignored), keyboard Clear, and the seven merged duplicates showing once (#581) |
| Mindmap | Every topic counted in the page description is drawn |
| Timeline, FAQ, Search, Tools, Evidence, the blog list and one blog entry | Load the built page |
| Binary | Valid XOR, invalid-input stale result removal, reset |
| CNOT | Keyboard Next/Back, concurrence 0 → 1 → 0 and back |
| Hadamard | Independent wrong and right Guess, answer reveal, keyboard slider and preset, deterministic reduced-motion batch result |
| Measurement | Keyboard state preparation, fresh-copy mode, ten deterministic runs, clear |
| Private capacity | The optical-mode wording (#481), wrong and right Guess, each erasure probability, reset |

Every page opened this way checks the HTTP result, landmarks, real browser console/page errors and horizontal page overflow. Each lesson in the table switches through all three levels by keyboard, checks the selected level matches the visible text and localStorage, inspects native MathML in the engineer level (including keyboard access to any overflowing displayed equation), tests the lab, and rechecks overflow.

In these page loops Axe runs on the **whole document**, with WCAG 2 A/AA, 2.1 A/AA and 2.2 AA rule tags. It fails on any violation and logs the IDs of rules that need manual review. Pages ask for reduced motion unless a test says otherwise, and Hadamard checks the actual immediate lab result and disabled CSS transition. The assertions use independently known outcomes (XOR and the CNOT/H identities), not the component's answer data attribute.

Limits: this is a representative Chromium regression gate, not full coverage of all lessons, controls, screen sizes, browsers, visual states or WCAG 2.2 AA criteria. An axe incomplete/manual review result is not evidence of conformance. Native assistive-technology and manual accessibility work remains separate under #587.

## Dependency choice

Playwright 1.65.2 and axe-core 4.14.1 are exact dev-only dependencies. Both are stable and compatible with the Node version in `.nvmrc`. Playwright drives actual controls and the browser layout; axe provides a maintained rule engine rather than a hand-written accessibility approximation. Node's existing test runner handles assertions and failure status; there is no second test framework.

Official documentation: [Playwright library](https://playwright.dev/docs/library), [browser install](https://playwright.dev/docs/browsers), [release notes](https://playwright.dev/docs/release-notes#version-165), [axe-core v4.14.1 release](https://github.com/dequelabs/axe-core/releases/tag/v4.14.1) and [axe-core API at v4.14.1](https://github.com/dequelabs/axe-core/blob/v4.14.1/doc/API.md).

## Negative control and local run

From the built site, temporarily remove the home page's `lang="en"` attribute in `dist/index.html`. Run the same gate narrowly:

```sh
node --test --test-name-pattern='^320px /$' scripts/browser.test.mjs
```

Observed exit 1, one failing test, exact axe violation `html-has-lang` targeting `html`. Then restore the original built HTML byte for byte (`cmp` succeeded). This was a test-only mutation of an untracked build artifact, not a source or test change.

The first local run (#329, on main `51bb730fb68588d5b4d268667ccbdcfc6d05e6f9`, with the tests as they were then) used Node 24.22.3 and Chromium 158.0.8127.0 through the explicit executable override; the Playwright CDN was unavailable in this restricted environment. The pinned CI installation was checked with Playwright's `install --dry-run chromium` (Chrome/Headless Shell 159.0.8154.6, revision 1255); neither that download nor a hosted GitHub Actions run is claimed locally. The Astro production build completed for 345 pages.

Clean run of those tests after restoration: **36/36 passed** (0 failed, cancelled or skipped), **84/84 axe scans without violations**; elapsed 241 seconds in the shared local environment. Axe marked `color-contrast` for manual review in 72 scans and no incomplete rule in the other 12. This is not a full accessibility certification.
