# quantum-telescopes: lesson build (#258)

[Issue #258](https://github.com/alinademi/quantum-algos/issues/258). Writer evidence for a new lesson. Audited 2026-12-24 at commit ce3b20f012abb4bb069e0ad5564515e3c0b69778. Line numbers refer to `src/content/stops/quantum-telescopes.mdx` at that commit. Sim `src/lib/sims/quantum-telescopes.ts`, tests `quantum-telescopes.test.ts`.

**Scope:** join far-apart telescopes with shared entanglement for sharper images. **Needs:** entanglement-distribution, quantum-memories (built). Loss, repeaters and memories are linked, not taught again. distributed-sensing averages local phases; this lesson reads the phase between two arrivals of the same light.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| qt-01 | Description and answer: a proposed way; no star observed this way in what was read, every test with laboratory light (2, 3) | Summary; search result | UNRESOLVED as a fact about the world; reported as not found | sources below, searches on 2026-12-24 | dated in the answer |
| qt-02 | Myth: no more light is gathered (5, 6) | Physics | PROVEN | the schemes use the same apertures; Gottesman and others p. 1 | myth wording is a judgment about what readers believe |
| qt-03 | Kid picture (16-22) | Picture | covered by qt-04 to qt-08 | those rows | breaks stated |
| qt-04 | Wider spacing, finer angle; 1 km at 1.55 micrometres is about 0.32 milliarcseconds (28) | Derived | PROVEN | proof 1; tests | angle scale, not an image |
| qt-05 | CHARA carries light through vacuum tubes, spacings up to 331 m (30) | Fact, reported | SOURCE-VERIFIED | ten Brummelaar and others pp. 2, 6 | the array as described in 2005 |
| qt-06 | One shared photon: half the tries show the phase (32) | Derived | PROVEN | proof 2; test | ideal |
| qt-07 | One pair for every possible arrival time; 1,000 times fit in 10 binary digits (34) | Derived | PROVEN | proof 3; Khabiboulline and others pp. 1, 2 | counting only |
| qt-08 | State of weak thermal light, fringe formula, lambda over b (42-46) | Theorem | PROVEN; SOURCE-VERIFIED | proof 1; Tsang p. 4 | point source for the phase formula |
| qt-09 | For weak thermal light and by Fisher information about g, site-by-site measurement gets order epsilon squared per mode, interfering order epsilon; not for coherent or strong light (48) | Theorem, reported | SOURCE-VERIFIED | Tsang pp. 5, 7 | only for that regime and that measure, both said |
| qt-10 | 2012 proposal with repeaters; information halved against direct interference (50) | Proposal; reported | SOURCE-VERIFIED | Gottesman and others pp. 1-4; Tsang p. 5 | not tested as a telescope |
| qt-11 | 2019 memory proposal; about 20 qubits and 200 kHz pair rate, their estimate (52) | Proposal | SOURCE-VERIFIED | Khabiboulline and others p. 1 | estimate, said so |
| qt-12 | 2023 tabletop, simulated thermal source, no memory (56) | Experiment, reported | SOURCE-VERIFIED | Brown and others pp. 1, 2 | journal text not read |
| qt-13 | 2026: stations about 6 m apart, spooled fiber up to 1.55 km, visibility 0.11 +/- 0.04, improvements needed (57) | Experiment, reported | SOURCE-VERIFIED | Stas and others pp. 2, 6 | fiber length, said so |
| qt-14 | 2025: memories 2 m apart, 10.1 km deployed fiber each, simulated thermal light, visibility 0.51 +/- 0.04 in a short window, called a 20 km fiber-link baseline (58) | Experiment, reported | SOURCE-VERIFIED | Wang and others pp. 1, 2, 4 | preprint; fiber length, said so; the longer window gives 0.39 +/- 0.01 |
| qt-16 | Fiber loses about 0.2 dB per km, stated in the text and beside the lab result (30) | Figure | SOURCE-VERIFIED | Gisin and others p. 15 (source manifest) | assumption of the share row |
| qt-15 | Lab rows, Guess, badge, not-shown list (62-64) | Model output | PROVEN (numerical) | proofs 1, 3; tests | counts, not a simulated observation |

## Proofs

**1. Angle scale.** A distant point source at angle theta reaches two apertures b apart with a path difference b sin theta, so a phase 2 pi b sin theta / lambda. The fringe repeats when sin theta moves by lambda / b. At 1.55e-6 m and 1000 m that is 1.55e-9 rad = 0.32 milliarcseconds.

**2. One shared photon.** Star (|10> + e^(i phi)|01>)/sqrt 2 and lab photon (|10> + e^(i delta)|01>)/sqrt 2 across the two sites. In half of the four terms both photons are at one site; those terms have no interference partner and their chance does not depend on phi or delta. The other two, e^(i delta)|star left, lab right> + e^(i phi)|lab left, star right>, each over 2, interfere when each site mixes its two modes on a 50:50 splitter: matching output ports have chance (1 + cos(phi - delta))/2 of that half. The test follows the amplitudes.

**3. Binary count.** M time bins and "no photon" are M + 1 cases, which need ceil(log2(M + 1)) binary digits.

## Not used

- Khabiboulline and others, Quantum-assisted telescope arrays (arXiv:1809.03396v3), the longer version of the memory proposal; no claim rests on it.
- A 2026 review (arXiv:2609.04311) seen in a search result; not read.

## What goes out of date

The tested list and the "no star" sentence.

## Source errors and errata

Gottesman, Jennewein and Croke, p. 2 (arXiv v2), writes the phase as b sin(theta)/lambda, without the factor 2 pi of a phase in radians. The lesson writes 2 pi b sin(theta)/lambda. No errata search was run. Journal texts were not read; arXiv versions were.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| gottesman-2012-telescopes | https://arxiv.org/pdf/1107.2939v2 | 677128 | `0686c8d8bb584ffdd52680ddd9820139bbe08d56bb12c0b76102521d3fad1e3f` | title and authors on p. 1 | PDF pp. 1-7 |
| khabiboulline-2019-telescopes | https://arxiv.org/pdf/1809.01659v3 | 644179 | `da1dd853a704c2afb0376297a1ffee47ed5bb4ac903418949627b7ba16984ffd` | title and authors on p. 1 | PDF pp. 1, 2 |
| tsang-2011-interferometry | https://arxiv.org/pdf/1108.1829v2 | 230802 | `27be16e6010668354e382eea19622b765461b128ecd78084244835d196a68b69` | title and authors on p. 1 | PDF pp. 1, 4-7 |
| brown-2023-imaging | https://arxiv.org/pdf/2212.07395v4 | 2904393 | `d544c2de80bf73ba7f3bd6cd3ad12602b76bfde2c0011eab539356bb1fa74081` | title and authors on p. 1 | PDF pp. 1, 2 |
| stas-2026-interferometry | https://arxiv.org/pdf/2509.09464v2 | 30438431 | `aeeeddca916eb076c7cf3e56ddd6bf2d34f4c24dcb8687202b0e52b85869bcb8` | title and authors on p. 1 | PDF pp. 1-6 |
| wang-2025-interferometer | https://arxiv.org/pdf/2511.10988v1 | 2376914 | `cbf62e1137f7c20027b27a5cb005907eae8c9f0ab575e969ba57f0066ed5ad91` | title and authors on p. 1 | PDF pp. 1-4 |
| tenbrummelaar-2005-chara | https://arxiv.org/pdf/astro-ph/0504082v1 | 581268 | `752799a3780bdef187614424e30432be7aedd3f932ad367a47c0adf90393223f` | title and authors on p. 1 | PDF pp. 1, 2, 4, 6 |
| gisin-2002-qkd | https://arxiv.org/pdf/quant-ph/0101098v2 | 1378404 | `70ebf98a072055b58e900d4e8c3ef562edb1c7f7fbca3a55b886d32bd7d75890` | title and authors on p. 1 | PDF p. 15 |

Bodies fetched at unversioned addresses: the version is the stamp printed on p. 1.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#258](https://github.com/alinademi/quantum-algos/issues/258).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
