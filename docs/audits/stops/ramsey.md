# ramsey: lesson build (#187)

[Issue #187](https://github.com/alinademi/quantum-algos/issues/187). Writer evidence for a new lesson. Audited 2026-12-24 at commit 9a0020b5e81f65ac26d76bf224dd88bbe385d456. Line numbers refer to `src/content/stops/ramsey.mdx` at that commit. Model `src/lib/sims/ramsey.ts`, tests `ramsey.test.ts`.

**Scope:** what two pulses with a wait between them do, the fringe, its width, and why two pulses. **Needs:** phase, interference, quantum-sensing (all built). Dephasing, the best wait and many tries are in quantum-sensing and t1-t2, linked and not repeated.

The model is one atom with one speed and no noise. It is not a beam experiment.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ra-01 | Quarter turn, wait, same quarter turn: on resonance the atom always flips; half a turn of drift gives no flip (26-34) | Model fact | SOURCE-VERIFIED | Ramsey lecture p.556 (PDF p.4); Itano Eq. 2.9; tests on an evolved atom | none |
| ra-02 | Flipping at the first or at the second pulse: two ways that interfere (36) | Physics fact | SOURCE-VERIFIED | Ramsey lecture p.557 (PDF p.5), the cross term | none |
| ra-03 | T = 0.1 s: 100%, 50% at 2.5 Hz, 0% at 5 Hz, 100% at 10 Hz (38) | Calculation | PROVEN | P1; tests | none |
| ra-04 | Longer wait, narrower fringes; all fringes of one atom alike; with a spread of speeds the side fringes are lower and can still confuse (38, 40) | Model fact and source fact | PROVEN / SOURCE-VERIFIED | P1; lecture p.556 (PDF p.4) and p.559 (PDF p.7) | none |
| ra-05 | Reasons for two pulses: narrower, uneven static field averages out, first-order Doppler shift gone if no unwanted phase difference (42) | Source fact | SOURCE-VERIFIED | Lecture p.557 and p.559, points 1, 2 and 4 | Said as his reasons, for his setting |
| ra-06 | One Ramsey probe as a sensor; T2* from fading fringes; atomic clocks use such a resonance (44) | Cross-link | SOURCE-VERIFIED | quantum-sensing and t1-t2 lessons; Itano Fig. 2, p.3556 (PDF p.3) | Fig. 2 says "like that used in an atomic clock" |
| ra-07 | P about half of 1 + cos((w - w0)T), with same phase, quarter turns, pulses short against the wait and small offset times pulse length (50-54) | Theorem | SOURCE-VERIFIED | Itano Eq. 2.9, p.3557 (PDF p.4); tests, including two cases where it fails | See source errors |
| ra-08 | The opposite sign of the second pulse gives sin squared, zero on resonance (56) | Convention | SOURCE-VERIFIED | Degen Eq. 14, p.13 | none |
| ra-09 | Full width at half height 0.50/T for two pulses; Rabi formula; about 0.80/T for one long pulse; ratio 0.63 (58-62) | Calculation | PROVEN | P2, P3; widths found on an evolved atom in tests | Said to be our calculation, one atom speed |
| ra-10 | Ramsey says about 0.6, for a beam with a spread of speeds (64) | Source fact | SOURCE-VERIFIED | Lecture p.557 (PDF p.5), point 1; Figs. 5 and 6, p.558 (PDF p.6) | Kept apart from 0.63 |
| ra-11 | Angular frequency error 1/(T sqrt N) for N independent atoms, projection noise only, same at any slope; with other noise measure near the steepest slope (66-70) | Theorem | SOURCE-VERIFIED | Itano Eqs. 2.42 to 2.44, p.3559 (PDF p.6), and p.3560 (PDF p.7); test | The listed examples of other noise are ours |
| ra-12 | Clock analogy and myth: the phase keeps drifting in the wait (3, 5-6, 16-20) | Teaching picture | PROVEN | Follows from ra-01; the picture's limits are said | none |
| ra-13 | Guess answer and lab values (lab) | Calculation | PROVEN | P1 to P3; tests | none |

## Proofs

**P1.** Two ideal quarter turns about the same axis with a free turn by d T between them, d = 2 pi f: starting low, the chance of ending high is cos^2(d T / 2) = cos^2(pi f T). It has period 1/T in f and is half at f = 1/(4T), so the middle peak's full width at half height is 1/(2T).

**P2.** One drive of constant strength W and offset d for a time t: P = (W^2 / (W^2 + d^2)) sin^2(sqrt(W^2 + d^2) t / 2). A half turn on resonance has W t = pi. With x = d t = 2 pi f t this is the formula on the page.

**P3.** P from P2 depends only on f t. It is 1 at 0, falls, and reaches 0 at x = sqrt(3) pi. Bisection gives half height at f t = 0.3993, so the full width is 0.7987/t, and 0.5 / 0.7987 = 0.626.

## Source errors and errata

Itano and others define the drive by Eqs. 2.1 to 2.6 so that the rate of flipping is 2b (Eq. 2.8, sin^2(bt)). The text before Eq. 2.9 then asks for b tau = pi/2, and b t = pi for a full flip, which fit a rate of b. Under Eq. 2.8 those would be a half turn and a full turn. Eq. 2.9 itself needs two quarter turns. The page says quarter turns and does not quote b. The tests check Eq. 2.9 on an evolved atom. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version or date | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| ramsey-1990-lecture | https://www.nobelprize.org/uploads/2018/06/ramsey-lecture.pdf | Nobel Lecture, 8 Dec 1989 | 200, 1875250 | `afe47f80298ef056dbe096151720367ae8ecd4dc23e7f0bab0a110cb737ad848` | Title page: title, author, date | PDF pages 1-2 and 4-7 |
| itano-1993-projection-noise | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=104953 | Phys. Rev. A 47, 3554 (scan) | 200, 1619577 | `c2c8aa81d3ffe9a464b6230e80961a4be01f8a2546a0dc9b6086a5e2f5ec0cfe` | Title page; Crossref title, authors, volume and page | PDF pages 1-7 |
| degen-2017-sensing | https://arxiv.org/pdf/1611.02427v2 | v2 | 200, 1993882 | `fa84b788e0657d5db0add13062987ed2c8240676a122569f21b48fcf4f925df3` | arXiv identifier and title page | Section IV.C |
| ramsey-1950-separated | none (DOI 10.1103/PhysRev.78.695) | Phys. Rev. 78, 695 (1950) | not fetched | none | Crossref title, author, volume and page | Not read: paid. No claim rests on it |

**Not checked:** journal versions against the scanned and preprint copies; errata; beam averaging over speeds.

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 714ab0eb3d89129cc996d93655fc44419c21e7bf

PASS. The review is the `Review:` line for this revision on [#187](https://github.com/alinademi/quantum-algos/issues/187).
