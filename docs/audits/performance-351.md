# Speed baseline and limits (#351)

**DRAFT. The sizes are done. The timing and memory tables are PENDING: they need a quiet Mac.**

## In short

- These limits freeze today's state with some headroom. They are not goals.
- The map page is the heaviest page: 2,313,455 bytes of HTML (191,555 gzip) and 32,523 elements. A goal to make it smaller is the owner's choice.
- Size limits do not depend on the machine.
- Timing limits hold only on this machine and this browser build.
- These are lab numbers from one Mac. They are not field data from real readers.

The owner accepted this way of setting limits on 2026-12-23 and can change the limits later.

## What was measured

- Source: the site files of `main` at `1c30445fab2ed18805c2ee034b953f1618e9f40a`. This branch adds only files in `docs/audits/`.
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
- **Timings:** the worst of the 10 runs in two agreeing passes x 1.25, rounded up. A limit is never below 50 ms for an action, or 0.10 s of task time for an idle or off-screen window.
- **Memory:** kept heap growth from the first to the fifth play and pause cycle, worst x 1.25, never below 0.25 MB. DOM node growth after the first cycle: the limit is 0.
- **Two passes agree** when their medians differ by 20% or less. They also agree when the floor sets the limit anyway: 0.00 s against 0.01 s is a 100% difference that changes nothing.
- If no two passes agree for a value, that value gets no limit. The table says `too noisy`.
- A later check breaks a limit when its worst of 5 runs is above it.

## When a pass does not count

A pass is one main run and one hero run (the home double slit), 90 s apart. It is thrown out when:

- a page reports an error;
- the 1-minute load average is 4.0 or more at the start of the main or hero run. The machine has 10 cores. The load at the end is shown in the table but throws nothing out, because it includes the run itself;
- programs outside the run use 2 cores or more in more than 10% of the samples, taken every 10 s. The run's own script, server and browser are not counted. Only the number of cores is recorded. Work by a program that starts and ends between two samples is missed.

The load rule was fixed before any measured data existed. One pass was thrown away: long jobs of another program on the same Mac used about 6 of the 10 cores from about its middle. This was seen in the process list and decided before any result was read, and its files were deleted. The rule about other programs was added then, also before any result was read.

## Tables

All tables in this section are the output of `--report` on the raw files.

PENDING: until the measured passes exist, only the size tables are here. They come from a one-run desktop smoke test of the same build.

### Size by file type

| Type | Files | Raw bytes | Raw limit | Gzip bytes | Gzip limit |
|---|---|---|---|---|---|
| .html | 371 | 15587297 | 18000000 | 3599519 | 4200000 |
| .css | 89 | 276239 | 320000 | 92096 | 110000 |
| .js | 367 | 1301909 | 1500000 | 618398 | 720000 |
| .woff | 18 | 208180 | 240000 | n/a | n/a |
| .woff2 | 16 | 149348 | 180000 | n/a | n/a |
| no extension | 1 | 961 | 1200 | n/a | n/a |
| .png | 4 | 329658 | 380000 | n/a | n/a |
| .svg | 1 | 10296 | 12000 | 2301 | 2700 |
| .txt | 2 | 1425 | 1700 | n/a | n/a |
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

PENDING: passes, load event, largest contentful paint, action, task time, heap and DOM node tables.

## Too noisy

PENDING.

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
