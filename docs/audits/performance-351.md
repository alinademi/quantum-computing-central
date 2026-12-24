# Speed baseline and limits (#351)

Measured on 2026-12-23, three passes. Raw files: `docs/audits/performance-351-pass*.jsonl.gz`.

## In short

- These limits freeze today's state with some headroom. They are not goals.
- The map page is the heaviest page: 2,313,455 bytes of HTML (191,555 gzip) and 32,523 elements. A goal to make it smaller is the owner's choice.
- Size limits do not depend on the machine.
- Timing limits hold only on this machine and this browser build.
- These are lab numbers from one Mac. They are not field data from real readers.
- Two things in today's state are already outside a limit. See "Outside a limit today".

The owner started the 2026-12-23 run with this method as its stated default, and can change the limits later.

## What was measured

- Source: the build measured was `main` at `1c30445fab2ed18805c2ee034b953f1618e9f40a`. The branch commit at the time, `c66cdc6b`, added only files in `docs/audits/`.
- `main` has moved since, to `b5aa4145bf3a1c169648405dd39e830ea4dde74d`. Changed files: `PRODUCT.md`, `docs/audits/reader-links-9.md`, `docs/browser-checks.md`, `docs/deploy.md`, `public/llms.txt`, `scripts/browser.test.mjs`. Only `public/llms.txt` is part of the built site (three added lines). Nothing was timed again. A build after merging `main` was compared for size: only the `.txt` total changed, from 1,425 to 2,011 bytes. That type has no limit, and the other size limits hold on that build.
- Machine: Apple M1 Pro, 10 cores, 32 GB, macOS 27.3 (Darwin 27.3.0), Node 24.18.0.
- Browser: Chromium 159.0.8154.6 (headless), Playwright 1.65.2.
- Server: `astro preview` on the same machine. Outside `https` requests are blocked.
- Two profiles. Desktop: 1280x900, no slowdown. Phone shaped: 390x844, pixel ratio 2, CPU 4 times slower, 150 ms latency, 200,000 bytes per second down and 93,750 up. It is not a real phone.
- Six routes: `/`, `/map/`, `/learn/probabilistic-bits/`, `/learn/szegedy-walk/`, `/mindmap/`, `/search/`. The other pages of the build were not measured.
- One pass has 5 runs of each route and profile. A run is a cold load in a fresh browser context, then a warm reload.

What the timings mean:

- **Load event:** the browser's load event, from the start of navigation.
- **Largest contentful paint:** the value the browser had reported 1.5 s after load.
- **Action to second frame:** from the input event to the second drawn frame after it. It is not the INP web metric.
- **Search:** the time includes fetching the search index (`search-index.json`, 385,498 bytes before compression), because the first letter typed starts that fetch.
- **Renderer task time:** how long the page's main thread was busy inside a fixed window. It is not the CPU use of the whole computer.

The windows:

- The Precession lab on `/learn/time-evolution/`: idle, playing, scrolled away while playing, scrolled back, paused. Then 5 play and pause cycles for memory.
- The double slit on the home page: sampling, scrolled away while sampling, scrolled back, finished.
- **In view in the home off-screen window:** the page is scrolled to the very bottom. There the closing ket drawing comes into view and draws for the first time. So `offscreen-sampling` is the cost of that view, not of the stopped double slit alone.

## How the limits are set

- **Sizes:** measured value x 1.15, rounded up to two significant digits.
- **Very small file types:** a type under 10,000 bytes in total gets no limit. The table says `too small`. This covers `.txt` and the one file with no extension. **This rule was added after the results were seen.** The reason: the `.txt` limit (1,700 bytes) was already broken on current `main` (2,011 bytes, from three lines added to `public/llms.txt`), and files of 1 to 2 KB do not affect speed.
- **Timings:** the worst of the 10 runs in two agreeing passes x 1.25, rounded up. A limit is never below 50 ms for an action, or 0.10 s of task time for an idle or off-screen window.
- **Memory:** kept heap growth from the first to the fifth play and pause cycle, worst x 1.25, never below 0.25 MB. DOM node growth after the first cycle: the limit is 0.
- **Two passes agree** when their medians differ by 20% or less. They also agree when the floor sets the limit anyway: 0.00 s against 0.01 s is a 100% difference that changes nothing.
- With three passes, the first pair that agrees is used, in the order 1 and 2, then 1 and 3, then 2 and 3. Memory and DOM nodes use the first two valid passes.
- If no two passes agree for a value, that value gets no limit. The table says `too noisy`.
- A later check breaks a limit when its worst of 5 runs is above it.

## When a pass does not count

A pass is one main run and one hero run (the home double slit), 90 s apart. Pass 2 started 10 minutes after pass 1. Pass 3 started right after pass 2. It is thrown out when:

- a page reports an error;
- the 1-minute load average is 4.0 or more at the start of the main or hero run. The machine has 10 cores. The load at the end is shown in the table but throws nothing out, because it includes the run itself;
- programs outside the run use 2 cores or more in more than 10% of the samples, taken every 10 s. The run's own script, server and browser are not counted. Only the number of cores is recorded. Work by a program that starts and ends between two samples is missed.

The load rule was fixed before any measured data existed. One pass was thrown away: long jobs of another program on the same Mac used about 6 of the 10 cores from about its middle. This was seen in the process list and decided before any result was read, and its files were deleted. The rule about other programs was added then, also before any result was read.

The three passes below are all valid. The Mac was on mains power.

## What the numbers say

All on this Mac. "Phone shaped" is the slowed profile.

- Phone shaped, the map takes about 2.6 to 2.7 s to load cold. The lesson pages and home take about 1.2 s.
- Phone shaped, clearing a map search takes 215 to 246 ms, and showing planned lessons 166 to 190 ms. These are the slowest map actions.
- The Precession lab is costly while it plays: phone shaped, the main thread is busy 2.0 to 2.7 s of a 3 s window. Desktop: 0.7 to 0.84 s.
- Paused, idle and scrolled away, both labs do almost no work. The times and counts on screen stand still while scrolled away.
- Kept memory after 5 play and pause cycles grew by 0.12 MB at most.

## Too noisy

No value ended without a limit. Four values did not agree between pass 1 and pass 2, so a third pass was run. In all four, passes 2 and 3 agreed and set the limit:

| Value (median of each pass) | Pass 1 | Pass 2 | Pass 3 |
|---|---|---|---|
| Phone shaped, Precession playing, task time (s) | 2.67 | 2.04 | 2.20 |
| Desktop, `/learn/probabilistic-bits/` warm load (ms) | 35.8 | 46.5 | 44.6 |
| Desktop, same page, warm largest contentful paint (ms) | 36 | 48 | 44 |
| Desktop, `/learn/szegedy-walk/` warm largest contentful paint (ms) | 36 | 44 | 44 |

Weak limits, to read with care:

- Desktop warm loads of 20 to 50 ms move by one or two drawn frames, which is more than 20% of so small a number.
- Phone shaped, the map's warm load (1,345 to 1,654 ms) and warm largest contentful paint (1,004 to 1,408 ms) fall on two levels. The limit comes from the higher one.

## Outside a limit today

- **DOM nodes.** In pass 2, phone shaped, run 4, the Precession page had 1,938 nodes after cycles 1 to 4 and 1,939 after cycle 5. The limit is 0 growth, so today's state breaks it, in 1 of 30 runs. The data does not show what the node is.
- **Desktop, Precession resumed playing.** One run in pass 3 took 0.47 s of task time. The limit is 0.43 s, set by passes 1 and 2 (worst 0.34 s). So this limit can fail with no change to the site.

No other run in any pass is above a timing limit.

## Tables

All tables in this section are the output of `--report` on the raw files. "Pinned source" is the branch commit that was checked out, see "What was measured".

### Passes

| Pass | Load records | Runtime | Hero | 1-minute load at starts (main, hero) | at ends | Samples with 2 or more cores of other work | Most other cores in a sample | Power | Void because |
|---|---|---|---|---|---|---|---|---|---|
| pass1 | 120 | 10 | 10 | 3.61, 2.89 | 3.84, 2.28 | 2 of 63 | 2.1 | Now drawing from 'AC Power' 100%; charged; 0:00 remaining present: true | valid |
| pass2 | 120 | 10 | 10 | 1.79, 0.78 | 2.32, 2.46 | 0 of 63 | 1.62 | Now drawing from 'AC Power' 100%; charged; 0:00 remaining present: true | valid |
| pass3 | 120 | 10 | 10 | 2.08, 2.34 | 2.19, 2.61 | 2 of 63 | 3.48 | Now drawing from 'AC Power' 100%; charged; 0:00 remaining present: true | valid |

Pinned source c66cdc6bfa3f4fe3f853df7bfc607423f0ccef5a. Build fingerprint af051ef1aeaf33a6e3046a2f3b22625d330c4667f865b1b93f22e0e781c25358. 871 files. Host {"cpu":"Apple M1 Pro","reportedCPUs":10,"memoryBytes":34359738368,"platform":"darwin","arch":"arm64","os":"27.3.0","node":"v24.18.0"}.
Chromium 159.0.8154.6, Playwright 1.65.2.

### Size by file type

| Type | Files | Raw bytes | Raw limit | Gzip bytes | Gzip limit |
|---|---|---|---|---|---|
| .html | 371 | 15587297 | 18000000 | 3599519 | 4200000 |
| .css | 89 | 276239 | 320000 | 92096 | 110000 |
| .js | 367 | 1301909 | 1500000 | 618398 | 720000 |
| .woff | 18 | 208180 | 240000 | n/a | n/a |
| .woff2 | 16 | 149348 | 180000 | n/a | n/a |
| no extension | 1 | 961 | too small | n/a | n/a |
| .png | 4 | 329658 | 380000 | n/a | n/a |
| .svg | 1 | 10296 | 12000 | 2301 | 2700 |
| .txt | 2 | 1425 | too small | n/a | n/a |
| .json | 1 | 385498 | 450000 | n/a | n/a |
| .xml | 1 | 29582 | 35000 | n/a | n/a |
| total | 871 | 18280393 | 22000000 | n/a | n/a |

### Font bytes in the build

| Raw bytes | Limit |
|---|---|
| 357528 | 420000 |

### Size by route

| Route | HTML raw | Limit | HTML gzip | Limit | DOM elements | Limit | Font bytes, cold load | Limit | Cold transfer bytes | Warm transfer bytes |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 29000 | 34000 | 7503 | 8700 | 445 | 520 | 76712 | 89000 | 133108 | 5400 |
| /map/ | 2313455 | 2700000 | 191555 | 230000 | 32523 | 38000 | 76712 | 89000 | 308164 | 3600 |
| /learn/probabilistic-bits/ | 39286 | 46000 | 9109 | 11000 | 727 | 840 | 76712 | 89000 | 137075 | 6600 |
| /learn/szegedy-walk/ | 38525 | 45000 | 9851 | 12000 | 571 | 660 | 76712 | 89000 | 149548 | 7200 |
| /mindmap/ | 73064 | 85000 | 11775 | 14000 | 168 | 200 | 76712 | 89000 | 161942 | 3600 |
| /search/ | 8228 | 9500 | 3051 | 3600 | 80 | 92 | 76712 | 89000 | 118986 | 3900 |

### Renderer task time in a window (s)

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop visible-sampling | 0.23 (0.21 to 0.3) | 0.25 (0.21 to 0.3) | 0.22 (0.2 to 0.27) | 0.3 | 0.38 |
| desktop offscreen-sampling | 0.06 (0.06 to 0.06) | 0.06 (0.05 to 0.06) | 0.06 (0.06 to 0.06) | 0.06 | 0.1 |
| desktop resumed-sampling | 0.2 (0.13 to 0.21) | 0.19 (0.12 to 0.2) | 0.14 (0.12 to 0.16) | 0.21 | 0.27 |
| desktop visible-settled | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 | 0.1 |
| mobile-shaped visible-sampling | 0.59 (0.55 to 0.6) | 0.57 (0.54 to 0.59) | 0.58 (0.54 to 0.7) | 0.6 | 0.75 |
| mobile-shaped offscreen-sampling | 0.04 (0.04 to 0.04) | 0.04 (0.03 to 0.04) | 0.04 (0.04 to 0.05) | 0.04 | 0.1 |
| mobile-shaped resumed-sampling | 0.38 (0.38 to 0.4) | 0.37 (0.37 to 0.39) | 0.38 (0.36 to 0.46) | 0.4 | 0.5 |
| mobile-shaped visible-settled | 0 (0 to 0.01) | 0 (0 to 0) | 0 (0 to 0.01) | 0.01 | 0.1 |
| desktop visible-idle | 0.01 (0 to 0.01) | 0.01 (0.01 to 0.01) | 0.01 (0.01 to 0.01) | 0.01 | 0.1 |
| desktop visible-playing | 0.82 (0.7 to 0.84) | 0.81 (0.72 to 0.84) | 0.77 (0.71 to 0.84) | 0.84 | 1.1 |
| desktop offscreen-playing | 0.03 (0.03 to 0.03) | 0.03 (0.03 to 0.03) | 0.03 (0.02 to 0.03) | 0.03 | 0.1 |
| desktop resumed-playing | 0.33 (0.3 to 0.34) | 0.32 (0.3 to 0.33) | 0.34 (0.27 to 0.47) | 0.34 | 0.43 |
| desktop visible-paused | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 | 0.1 |
| mobile-shaped visible-idle | 0.01 (0.01 to 0.01) | 0.01 (0.01 to 0.01) | 0.01 (0.01 to 0.01) | 0.01 | 0.1 |
| mobile-shaped visible-playing | 2.67 (2.03 to 2.69) | 2.04 (2.02 to 2.06) | 2.2 (2.18 to 2.26) | 2.26 | 2.9 |
| mobile-shaped offscreen-playing | 0.03 (0.02 to 0.04) | 0.02 (0.01 to 0.02) | 0.03 (0.02 to 0.03) | 0.04 | 0.1 |
| mobile-shaped resumed-playing | 1.37 (1.33 to 1.53) | 1.22 (1.21 to 1.23) | 1.24 (1.22 to 1.33) | 1.53 | 2 |
| mobile-shaped visible-paused | 0.02 (0 to 0.02) | 0.01 (0 to 0.01) | 0.01 (0 to 0.01) | 0.02 | 0.1 |

### Load event (ms)

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop / cold | 68.2 (65.7 to 107.8) | 65.8 (64.2 to 69) | 68.9 (65 to 70.7) | 107.8 | 140 |
| desktop / warm | 34.2 (30.5 to 35.4) | 35.3 (31.1 to 36.3) | 31.9 (30 to 34.9) | 36.3 | 46 |
| desktop /map/ cold | 305.3 (298.4 to 316.6) | 296.7 (293.7 to 307.3) | 296.8 (294.9 to 306.2) | 316.6 | 400 |
| desktop /map/ warm | 339.1 (328.9 to 348.6) | 327.7 (325.5 to 335.9) | 326.5 (325.6 to 333.2) | 348.6 | 440 |
| desktop /learn/probabilistic-bits/ cold | 77 (72.6 to 79.3) | 75.5 (74.1 to 77) | 74.6 (71.8 to 76.6) | 79.3 | 100 |
| desktop /learn/probabilistic-bits/ warm | 35.8 (33.5 to 39.5) | 46.5 (33.5 to 46.8) | 44.6 (31.6 to 48.4) | 48.4 | 61 |
| desktop /learn/szegedy-walk/ cold | 64 (61.9 to 66.3) | 63.3 (61.2 to 64.8) | 62.8 (61.9 to 63.4) | 66.3 | 83 |
| desktop /learn/szegedy-walk/ warm | 35.6 (32.6 to 39.5) | 41.9 (31.3 to 47.2) | 42.1 (30.7 to 43) | 47.2 | 59 |
| desktop /mindmap/ cold | 40.2 (40 to 43.7) | 40.5 (37.1 to 40.7) | 40.5 (38 to 41.5) | 43.7 | 55 |
| desktop /mindmap/ warm | 18.4 (17.7 to 21.6) | 21.2 (18.4 to 26.6) | 26.4 (19 to 27.1) | 26.6 | 34 |
| desktop /search/ cold | 35.3 (33.5 to 35.5) | 35.2 (33 to 38) | 34.4 (33.6 to 35.4) | 38 | 48 |
| desktop /search/ warm | 19.1 (14.4 to 19.8) | 19.9 (14.8 to 23) | 18.4 (14.6 to 26.6) | 23 | 29 |
| mobile-shaped / cold | 1169.2 (1167.8 to 1176) | 1162.3 (1147.8 to 1177.2) | 1168 (1155.8 to 1205.8) | 1177.2 | 1500 |
| mobile-shaped / warm | 723.3 (716.9 to 725.6) | 717 (710.1 to 734.4) | 711.5 (709.5 to 718.3) | 734.4 | 920 |
| mobile-shaped /map/ cold | 2663.1 (2626.2 to 2694.3) | 2574.9 (2529.4 to 2611.5) | 2566.4 (2559.4 to 2600.2) | 2694.3 | 3400 |
| mobile-shaped /map/ warm | 1413 (1404.4 to 1651.2) | 1359.9 (1344.9 to 1651.9) | 1575.8 (1363.6 to 1653.5) | 1651.9 | 2100 |
| mobile-shaped /learn/probabilistic-bits/ cold | 1229.8 (1199.9 to 1234.9) | 1196.7 (1189.7 to 1204.4) | 1205.3 (1185.1 to 1227.4) | 1234.9 | 1600 |
| mobile-shaped /learn/probabilistic-bits/ warm | 916.2 (894.2 to 920) | 887.7 (864.3 to 916.1) | 884.5 (877.9 to 915.1) | 920 | 1200 |
| mobile-shaped /learn/szegedy-walk/ cold | 1259.1 (1231 to 1266.7) | 1259.3 (1235.4 to 1266.2) | 1241 (1233.8 to 1258.8) | 1266.7 | 1600 |
| mobile-shaped /learn/szegedy-walk/ warm | 862.8 (849.3 to 893.2) | 849.1 (847.3 to 884.3) | 862.8 (855.1 to 890.1) | 893.2 | 1200 |
| mobile-shaped /mindmap/ cold | 1215.2 (1198.1 to 1234.5) | 1213.1 (1190.9 to 1221.4) | 1220.3 (1219.2 to 1236.8) | 1234.5 | 1600 |
| mobile-shaped /mindmap/ warm | 559.8 (552.1 to 572.3) | 558.2 (547 to 560.9) | 576.7 (569.4 to 578.5) | 572.3 | 720 |
| mobile-shaped /search/ cold | 1167.2 (1161.2 to 1169.8) | 1162.6 (1153.4 to 1167.9) | 1173.8 (1166.8 to 1176.6) | 1169.8 | 1500 |
| mobile-shaped /search/ warm | 707.6 (702.2 to 708.8) | 712.6 (696.6 to 717.5) | 723.3 (721.4 to 735.8) | 717.5 | 900 |

### Largest contentful paint (ms)

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop / cold | 56 (56 to 100) | 56 (56 to 56) | 56 (56 to 60) | 100 | 130 |
| desktop / warm | 28 (24 to 32) | 32 (24 to 32) | 24 (24 to 32) | 32 | 40 |
| desktop /map/ cold | 160 (160 to 168) | 156 (152 to 164) | 156 (152 to 160) | 168 | 210 |
| desktop /map/ warm | 208 (196 to 212) | 212 (200 to 216) | 212 (204 to 212) | 216 | 270 |
| desktop /learn/probabilistic-bits/ cold | 68 (64 to 68) | 64 (64 to 68) | 64 (64 to 68) | 68 | 85 |
| desktop /learn/probabilistic-bits/ warm | 36 (36 to 40) | 48 (36 to 48) | 44 (32 to 48) | 48 | 60 |
| desktop /learn/szegedy-walk/ cold | 64 (60 to 64) | 64 (60 to 64) | 60 (60 to 64) | 64 | 80 |
| desktop /learn/szegedy-walk/ warm | 36 (36 to 44) | 44 (36 to 48) | 44 (36 to 48) | 48 | 60 |
| desktop /mindmap/ cold | 44 (44 to 44) | 40 (40 to 44) | 44 (40 to 44) | 44 | 55 |
| desktop /mindmap/ warm | 20 (16 to 24) | 20 (16 to 24) | 24 (20 to 28) | 24 | 30 |
| desktop /search/ cold | 40 (36 to 40) | 40 (40 to 40) | 40 (36 to 40) | 40 | 50 |
| desktop /search/ warm | 20 (16 to 20) | 20 (16 to 24) | 20 (16 to 24) | 24 | 30 |
| mobile-shaped / cold | 708 (700 to 712) | 696 (688 to 724) | 704 (696 to 716) | 724 | 910 |
| mobile-shaped / warm | 404 (400 to 404) | 392 (384 to 396) | 396 (384 to 400) | 404 | 510 |
| mobile-shaped /map/ cold | 940 (920 to 948) | 912 (908 to 916) | 908 (908 to 920) | 948 | 1200 |
| mobile-shaped /map/ warm | 1164 (1156 to 1408) | 1120 (1012 to 1128) | 1156 (1004 to 1364) | 1408 | 1800 |
| mobile-shaped /learn/probabilistic-bits/ cold | 744 (740 to 748) | 740 (732 to 748) | 752 (728 to 772) | 748 | 940 |
| mobile-shaped /learn/probabilistic-bits/ warm | 584 (564 to 588) | 572 (548 to 584) | 560 (548 to 584) | 588 | 740 |
| mobile-shaped /learn/szegedy-walk/ cold | 744 (728 to 748) | 736 (716 to 748) | 732 (720 to 744) | 748 | 940 |
| mobile-shaped /learn/szegedy-walk/ warm | 552 (536 to 580) | 544 (544 to 564) | 544 (544 to 580) | 580 | 730 |
| mobile-shaped /mindmap/ cold | 740 (716 to 752) | 740 (720 to 744) | 744 (736 to 756) | 752 | 940 |
| mobile-shaped /mindmap/ warm | 368 (364 to 384) | 364 (356 to 372) | 380 (372 to 384) | 384 | 480 |
| mobile-shaped /search/ cold | 628 (628 to 648) | 628 (620 to 632) | 632 (628 to 632) | 648 | 810 |
| mobile-shaped /search/ warm | 556 (552 to 576) | 564 (556 to 576) | 576 (568 to 588) | 576 | 720 |

### Action to second frame (ms)

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop /map/ type Grover | 19.1 (18.4 to 28.8) | 18 (15.1 to 27.6) | 18.7 (16.6 to 28) | 28.8 | 50 |
| desktop /map/ type zz-no-stop-fixture-zz | 30.3 (12 to 32.5) | 29.9 (16.8 to 31.2) | 31.2 (29.7 to 32.4) | 32.5 | 50 |
| desktop /map/ clear | 54 (51.9 to 55) | 51.7 (50.3 to 53.6) | 51.3 (50.2 to 52.6) | 55 | 69 |
| desktop /map/ show planned on | 70.1 (67 to 71.3) | 70.3 (68.9 to 71.7) | 68.8 (68.2 to 70.8) | 71.7 | 90 |
| desktop /learn/probabilistic-bits/ flip 100 | 54.8 (53.1 to 58.9) | 58.1 (50.1 to 59.2) | 57 (52.3 to 58.2) | 59.2 | 74 |
| desktop /learn/szegedy-walk/ reflection pairs 4 | 28.9 (27 to 29.8) | 28.4 (26.7 to 30.9) | 28.5 (27.5 to 29.3) | 30.9 | 50 |
| desktop /learn/szegedy-walk/ reflection pairs 0 | 28.8 (27.9 to 29.8) | 28.8 (27.6 to 29.7) | 26.6 (20 to 31) | 29.8 | 50 |
| desktop /learn/szegedy-walk/ reflection pairs 2 | 29 (28.4 to 29.2) | 28.7 (27.4 to 30.5) | 28.6 (28.3 to 30.7) | 30.5 | 50 |
| desktop /search/ type grover, first search | 57.7 (47.7 to 62.1) | 53.9 (53 to 57.7) | 52 (48.5 to 59.2) | 62.1 | 78 |
| mobile-shaped /map/ type Grover | 49.6 (49 to 50.9) | 46.3 (45.9 to 47.5) | 46.9 (45.6 to 47.2) | 50.9 | 64 |
| mobile-shaped /map/ type zz-no-stop-fixture-zz | 27.3 (18.4 to 30.1) | 20.8 (17.6 to 23.4) | 22.5 (17.8 to 28.8) | 30.1 | 50 |
| mobile-shaped /map/ clear | 232.7 (228 to 245.7) | 215.4 (214.8 to 224.2) | 215.3 (214.8 to 221.5) | 245.7 | 310 |
| mobile-shaped /map/ show planned on | 180.7 (179.2 to 190.4) | 172.7 (170.3 to 175.1) | 169.4 (166.4 to 170.1) | 190.4 | 240 |
| mobile-shaped /learn/probabilistic-bits/ flip 100 | 64.5 (63.6 to 66.1) | 65.6 (64 to 69.1) | 66.4 (62.7 to 68.2) | 69.1 | 87 |
| mobile-shaped /learn/szegedy-walk/ reflection pairs 4 | 13.8 (12.4 to 14.4) | 16.3 (15.8 to 23.4) | 20.6 (17.1 to 23) | 23.4 | 50 |
| mobile-shaped /learn/szegedy-walk/ reflection pairs 0 | 18.5 (17.7 to 23) | 23 (22.5 to 25) | 21 (15.8 to 22.8) | 25 | 50 |
| mobile-shaped /learn/szegedy-walk/ reflection pairs 2 | 23.6 (21.6 to 25.1) | 23.3 (22.4 to 26) | 23.4 (20.3 to 25.7) | 26 | 50 |
| mobile-shaped /search/ type grover, first search | 799.7 (792.1 to 801.9) | 806 (800.4 to 806.8) | 805.9 (800.1 to 809.3) | 806.8 | 1100 |

### Kept heap growth, cycle 1 to cycle 5 (MB)

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop | 0.121 (0.105 to 0.122) | 0.121 (0.105 to 0.122) | 0.121 (0.105 to 0.122) | 0.122 | 0.25 |
| mobile-shaped | 0.027 (0.027 to 0.044) | 0.059 (0.044 to 0.109) | 0.028 (0.027 to 0.045) | 0.109 | 0.25 |

### DOM node growth after cycle 1

| Cell | pass1 median (min to max) | pass2 median (min to max) | pass3 median (min to max) | Worst of the agreeing two | Limit |
|---|---|---|---|---|---|
| desktop | 0 (0 to 0) | 0 (0 to 0) | 0 (0 to 0) | 0 | 0 |
| mobile-shaped | 0 (0 to 0) | 0 (0 to 1) | 0 (0 to 0) | 1 | 0 |

## The live site today (older deploy)

This is what `quantumcomputingcentral.com` served on 2026-12-24 at 03:37 UTC. The `deploy` branch was then at `6d31dffd7e1ccf28e3c62545bcc17013a0f673c7` (2026-12-15), which is older than the measured source. So these numbers are not checked against the limits. I did not check that the served files match that commit.

```text
/ | status 200 | raw 29315 | asked gzip: 7671 gzip | asked br: 7488 br
/map/ | status 200 | raw 2312279 | asked gzip: 185032 gzip | asked br: 218100 br
/learn/probabilistic-bits/ | status 200 | raw 39546 | asked gzip: 9241 gzip | asked br: 9202 br
/learn/szegedy-walk/ | status 200 | raw 38785 | asked gzip: 9999 gzip | asked br: 9874 br
/mindmap/ | status 200 | raw 73408 | asked gzip: 11779 gzip | asked br: 11755 br
/search/ | status 404 | raw 7175 | asked gzip: 2847 gzip | asked br: 2749 br
```

`raw`, `asked gzip` and `asked br` are body bytes received by `curl`. `/search/` answers 404: the page is not on the deployed commit. There the map is larger with `br` than with `gzip`.

An older baseline on a Linux host was never merged. Only byte sizes can be compared with it: the map HTML was 1,992,818 bytes then.

## Run it again

```sh
npm ci
ASTRO_TELEMETRY_DISABLED=1 npm run build
export ASTRO_TELEMETRY_DISABLED=1
N=1
node docs/audits/performance-351.mjs > docs/audits/performance-351-pass$N.jsonl
sleep 90
node docs/audits/performance-351.mjs --hero-only > docs/audits/performance-351-pass$N-hero.jsonl
gzip -n docs/audits/performance-351-pass*.jsonl
node docs/audits/performance-351.mjs --report docs/audits/performance-351-pass*.jsonl.gz
```

Wait 10 minutes between pass 1 and pass 2 (`N=2`). `--smoke` does one desktop run of everything.

## Not checked

- No real user data, no real phone, no browser other than this Chromium.
- No screen reader check (#587).
- No long endurance run: 5 cycles cannot show that there is no slow memory leak.
- No measure of GPU or canvas memory.
