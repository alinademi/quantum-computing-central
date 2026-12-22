# Shared shell accessibility audit (#350)

Pinned source: `c93452b387a4e657e5f469da622b9c4bbd4de7fa`. Tree: `3478f2008ffc27667e50e5587074b077b585a70d`. Existing production build from this source (345 pages), served locally with Astro preview. Chromium 158.0.8127.0, axe-core 4.14.1. No application files modified.

## Evidence

Run from the repository root after the normal locked install and production build:

```sh
npm run build
node docs/audits/shell-350-browser.mjs > shell-browser.jsonl
node docs/audits/shell-350-manual.mjs > shell-manual.jsonl
```

Optional `QCE_BROWSER_EXECUTABLE` selects installed Chromium; optional `QCE_SHELL_SCREENSHOTS` saves targeted pictures. The checked-in JSONL is actual output from both runs. Browser: five routes (/, /map/, /words/, /blog/, /blog/why-learn-quantum-now/), two themes, four CSS viewport widths (320, 390, 768, 1280), 900px height, reduced-motion preference. 40 default-state visits plus 8 map alternate-view scans, 0 axe violations, 0 uncaught page errors. This is not a WCAG conformance statement. The automated contrast rule returned incomplete entries in 16 default scans (352 node instances) and all 8 line-view scans (3,642 node instances).

| WCAG 2.2 criterion / area | Actual coverage and result |
|---|---|
| 1.3.1, headings and landmarks | One main per visit; Main/Footer nav names, glossary jump nav where present; map region view H1 then H3 region headings (H4 stop tile names), line view H3 line names: structural improvement to consider, not a categorical failure merely for skipped level. Article H1 then H2 sections. |
| 2.4.1, 2.1.1, 2.4.7, 2.4.11 | First Tab reveals skip link; Enter then Tab focuses a main control on all 40 visits. Visible 3px solid focus at that sample. Six shared navigation Tab stops, all 8 width/theme configurations; glossary A jump lands at #letter-A and blog article Enter opens correct article. Map view radios support arrow keys; region chip Space and details Enter work (8/8). Not exhaustive traversal or focus-obscuration proof for every stop. |
| 1.4.3, text contrast | Computed solid background sRGB sample: 85,440 text-node instances checked, zero below normal/large text threshold; 64 uncertain because of gradient/opacity/text shadow or unresolved backing. Does not cover canvas, all interaction states, overlays or every axe-incomplete node. |
| 1.4.11, non-text contrast | Visually inspected light/dark 320px map screenshots and dark focused search; computed unfocused search boundary and filter colors are low contrast: border vs plate 1.37:1 light / 1.52:1 dark; fill vs plate 1.10:1 / 1.04:1; border vs fill 1.51:1 / 1.47:1. A repair must check which boundaries are necessary to identify controls. #536. |
| 1.4.4, 1.4.10 | No document horizontal overflow at any normal viewport; 320 CSS px is the reflow-width proxy. Root font-size 200% proxy at 1280 passes all routes, at 320 fails every route: home +214px, map +248px, words/blog/article +13px. This changes rem-based layout as well as text; not a direct browser zoom or proof of formal criterion failure. #538. |
| 2.5.8, targets | 39,344 sampled visible target instances. 48 small instances, all article inline links (five or seven per visit, inline exception applies); no sampled map/home/glossary/blog-index targets below 24px in either rectangle dimension. No blanket target compliance claim. |
| 2.2.2, auto-motion; reduced motion | All 40 reduced-motion samples report matching preference and no running CSS animation. Normal home hero's automatic DoubleSlit sample count still increases at 5.018s (830), 6.022s (2,244), 7.027s (6,060); controls contain sample-more, path switch and slider, not pause/stop/hide. #537. Reduced CSS sample does not prove every JS animation stops. |
| 4.1.2, 4.1.3, status messages | Map radio, search and details semantics interact with keyboard. But in all 8 configurations, hidden Math chip remains active after switching to By line and entering Grover: live DOM count says 0 of 530 stops and empty state is visible despite three line entries. Actual nonsense query gives zero entries. #535. DOM live text is not spoken native output. |

## Reproducible findings and next steps

- #535: `src/components/map/Finder.astro` / `Track.astro`: region constraint affects region tiles/count, but line visibility has different logic. Reconcile hidden view filters, count semantics and empty state.
- #536: map visual input/selection borders (computed and visual inspection). Preserve strong focused outline; ensure required unfocused control boundary contrast.
- #537: `src/components/home/Hero.astro` and `DoubleSlit.astro`: auto animation exceeds five seconds without a pause/stop/hide affordance; verify actual duration, keyboard control and reduced-motion behavior.
- #538: 320px, root font-size 200% proxy. Home hero span extends right to 534.5px and range/canvas beyond 405px; map line selector right edge 568px; shared header nav extends to 333px. Fix the actual enlarged-text overflow and confirm real browser zoom/text scaling where supported. Not a design rewrite.

No repairs have yet been applied; all four tickets contain the failing acceptance cases. Native screen-reader/manual coverage remains open: no usable Orca/AT-SPI session in this environment despite attempted installation and virtual display setup (X clients cannot attach to Xvfb over its UNIX socket or authenticated loopback TCP). The same native-tool blocker is documented in #510; this audit covers separate shell routes, not that batch. Native spoken names, list and heading structure, live updates, focus, and actual browser zoom plus remaining manual contrast/visual states are not verified. Before closure, resolve #535–#538 and rerun failing cases on reviewed fixes, use an actual native AT/browser environment on the five routes, and record any residual visual checks. No release/WCAG 2.2 AA certification.

## Follow-up, 2026-12-22, revision 119a75b040b784ae7dd02be45960e7f21eb65535

The text above is the audit of 2026-12-05 at `c93452b`. It is left as written. Its scripts are kept at its commit and are not copied here: [browser script](https://github.com/alinademi/quantum-computing-central/blob/787972531e5b171aed9940251a57580bb1952488/docs/audits/shell-350-browser.mjs), [manual script](https://github.com/alinademi/quantum-computing-central/blob/787972531e5b171aed9940251a57580bb1952488/docs/audits/shell-350-manual.mjs). Its results are at the same commit.

This is not a WCAG 2.2 conformance statement. No screen reader was run: not run, see #587.

### Setup

Fresh `npx astro build` of this revision (349 pages), `astro preview` on `127.0.0.1:4347`; the served home page matched `dist/index.html`. Chromium 159.0.8154.6, axe-core 4.14.1. Routes: `/`, `/map/`, `/words/`, `/blog/`, `/blog/why-learn-quantum-now/`, `/timeline/`, `/faq/`, `/mindmap/` and a missing page (404). Light and dark, widths 320, 390, 768 and 1280.

The old scripts were run from a scratch folder, with import paths pointed at the locked install. The site now has a content security policy (#571), so the old browser script could not inject axe. Its scratch copy turns on `bypassCSP`. Results: [shell-350-followup-old-scripts.jsonl](shell-350-followup-old-scripts.jsonl). Results of the new checks: [shell-350-followup.jsonl](shell-350-followup.jsonl).

### The four old findings

| Ticket | Then | Now |
|---|---|---|
| #535 line filter count | A hidden topic chip stayed active in line view: 0 counted with three entries shown. | Fixed. All 8 theme and width pairs: Math chip, then By path, then "Grover" gives "2 of 340 open lessons (3 path entries)" with 3 visible entries and no empty state. A nonsense search gives 0, 0 entries and the empty state. |
| #536 control borders 3:1 | Map borders 1.37:1 (light), 1.52:1 (dark). | Fixed. Search, path select, topic chips and view switch: at least 6.59:1 (light) and 8.33:1 (dark) against the colour around them. The glossary search is 7.24:1 and 8.03:1. The Menu button is above 16:1. |
| #537 pause for the home animation | No pause, stop or hide. | Fixed. Sampling still runs past 5 s (10 at 1 s, 817 at 5 s, about 3,635 at 6.5 s). "Pause sampling" works by keyboard: the count and canvas pixels stay the same for 3 s. "Resume sampling" goes on to 9,000. Checked at 320, 1280 and 1280 dark. |
| #538 320 px at 200% text | Every route scrolled sideways (13 to 248 px). | Fixed. No document overflow at root font size 200% on any route and width, with the menu closed or open, and none with the browser's default font set to 32 px. See the new finding below about chip labels. |

### New finding: map topic chip labels spill out of their chips on narrow screens

No ticket existed when this was written. The reviewer decides; see the comments on #350.

Steps:

1. Open `/map/` in a window 320 px wide.
2. Scroll the topic chip row to "Error correction and fault tolerance".
3. At normal text size the label runs 11 px past the chip border.
4. Set the browser's default font size to 32 px, or the root font size to 200%.

At 200%, 9 of the 12 labels run 33 to 258 px past their chip at 320 px. At 390 px, 7 labels do, by 17 to 206 px. With the browser font at 32 px one label also does at 640 px (18 px). The scroll row and the next chip cover the overflowing text: scrolled to their edge, "Hardware and machines" shows as "Hardware and ma". So words are lost on screen. The full name stays in the page's text.

This concerns WCAG 2.2 1.4.4 (resize text) and 1.4.10 (reflow). The cause looks to be the phone rule in `src/components/map/Finder.astro`: the chips have `flex: none; white-space: nowrap; max-width: 100%`, so a long label cannot wrap. That rule arrived with `e78aacbc` (#580), after the first audit. No fix was made here.

### Criteria checked

| Criterion | Routes and method | Result | Limits |
|---|---|---|---|
| axe (WCAG A and AA tags) | All 9 routes, 2 themes, 4 widths (72 visits); also path view, open menu, glossary with no match and an open mind map | 0 violations | Automated rules only |
| 1.3.1 headings, landmarks | All 72 visits | One `h1` and one `main`, no skipped heading level in the default view, Main and Footer navigation names | Not heard in a screen reader |
| 2.4.1 skip link | All routes, 320 and 1280, both themes | First Tab shows the link on screen; Enter then Tab lands in `main` | |
| 2.1.1, 2.4.7, 2.4.11 keyboard and focus | Full Tab walk, 36 walks and 10,584 stops; the map has up to 1,960 stops | Each stop had an outline of 2 px or more, was on screen and was not wholly covered | Forward Tab only. Shown outline is read from styles, not judged by eye at each stop |
| 2.1.1 map and shell keys | `/map/`, `/words/`, `/blog/`, 8 theme and width pairs | Arrows switch the view; Space and Enter toggle a chip; typing picks a path; Space turns on planned lessons; Enter clears filters and opens a lesson's details; below 1024 px the Menu opens with Enter, Escape closes it and focus returns; glossary letter link and blog article open with Enter | The FAQ has no controls of its own |
| 2.1.1 mind map | `/mindmap/` | Topics fold by pointer only. After a topic opens, its lessons are links. The page links to the accessible list, `/map/` | Owner decision (#596): this page does not need keyboard folding. Not changed, not counted as passed |
| 1.4.3 text contrast | 73,110 computed text samples on the 72 visits | 0 below the threshold | Samples repeat across widths and themes |
| 1.4.3, axe "incomplete" | Every incomplete contrast node type | Computed where the background is one colour: all pass, lowest 5.24:1 (mind map links). Text on a picture or gradient (the gold buttons, the four cards under "How a lesson works"): measured from screenshot pixels with the text hidden, 136 samples at 320 and 1280 in both themes, hover included, lowest 7.24:1 | Pixel samples leave out the outer edge of each box |
| 1.4.11 non-text contrast | Controls listed under #536; mind map circles; home switch | Controls as above. Mind map circles at least 3.87:1. The switch outline and knob were looked at in both themes | Not every graphic, icon or state. The mind map lines were not measured |
| 1.4.4, 1.4.10 | All routes, 4 widths, root 200% and browser font 32 px | No document overflow. Chip labels fail, see the new finding | Not a pinch zoom test. Real devices not used |
| 2.5.8 target size | 31,646 sampled targets | No small target outside inline text links. The sweep lists 21.9 px wide menu links at 768: these are in the closed Menu and are not shown. Open, they are 44 px high at 640, 768 and 900 | Spacing exception not needed or tested |
| 2.2.2 moving content | Home | The double slit has a pause (#537). The closing ket drawing stopped changing after 0.9 s | Other pages have no automatic motion seen |
| Reduced motion | All sweep visits; home both settings | No running CSS animation. With reduced motion the double slit shows 9,000 at once and the ket is drawn at once | The mind map's zero fold time is from the code, not measured |

The console showed no errors apart from the expected 404 load of the missing page.

### Still open

- The new chip label finding.
- Screen reader names, reading order and live messages: not run, see #587.
- Real zoom on a phone, other browsers, high contrast mode and text spacing (1.4.12) were not tested.

## Chip repair, 2026-12-22, revision eef33fb01afe8ae22c05350fd5c8f2920c818a61

This part covers the chip label finding above (#609) and a keyboard focus fault on the same chips, found in the review of that fix (#350, WCAG 2.4.7). Text above is left as written.

Fix in `src/components/map/Finder.astro`: a phone chip may wrap its label when the label is wider than the chip row. Other chips stay at the top of the row. The colour dot no longer shrinks. Vertical padding is 4 px and the corner radius 1.25rem, so wrapped text stays inside the rounded border.

Setup: fresh `npx astro build`, `astro preview` on `127.0.0.1:4361`, Chromium 159.0.8154.6, `/map/`. The same measure ran before (`75ca1677`) and after: how far the label text runs past the chip border.

| Width and text size | Before: labels past the border, of 12 | After |
|---|---|---|
| 320, normal | 1, by 11 px | 0 |
| 320, 200% | 9, by 33 to 258 px | 0 |
| 390, normal | 0 | 0 |
| 390, 200% | 7, by 17 to 206 px | 0 |
| 640, 200% root font | 0 | 0 |
| 640, browser font 32 px | 1, by 18 px | 0 |
| 768 and 1280, both text sizes | 0 | 0 |

"200%" is root font size 200%. Each row was the same in light and dark. The browser font 32 px check also ran after the fix at 320, 390, 768 and 1280: 0 labels past the border.

- At normal text size, at 320, 390, 640, 768 and 1280, every chip that fitted before kept its size and place. The long chip at 320 is now two lines, 46 px high instead of 40.
- At 200% some chips are taller than before (for example 90 px instead of 80), because they now wrap.
- No document overflow, no console errors, the phone row still scrolls sideways.
- Keyboard focus, before: the browser does not scroll a chip that is already partly in view. On the sideways row 6 of 12 focused chips at 320 and 5 at 390 were cut at normal text size, and 2 at 390 at 200%; the least showed 5% of its width. It was the same before the label fix.
- Keyboard focus, after: a chip that gets keyboard focus is scrolled wholly into the row, with no smooth scrolling. With Tab and Shift+Tab, 0 focused chips are cut, at 320, 390, 640, 768 and 1280, light and dark, normal, 200% and browser font 32 px.
- A mouse click (320 and 390, both text sizes) and a touch tap (320 at normal, 390 at normal and 200%) on a partly shown chip moved neither the row nor the page.
- Browser test "map focused chips are wholly in view" (320 and 390, normal and 200%): 3 of 4 failed before the focus fix, all 4 pass after.
- Browser test "map chip labels stay inside their chips" (320 and 390, normal and 200%): 3 of 4 failed before the fix, all 4 pass after.

Not run: screen reader, see #587. Real phones and other browsers were not tested.
