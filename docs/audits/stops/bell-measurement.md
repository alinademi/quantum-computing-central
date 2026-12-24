# bell-measurement: lesson build (#213)

[Issue #213](https://github.com/alinademi/quantum-algos/issues/213). Writer evidence for a new lesson. Audited 2026-12-24 at commit 6186e8495a91f128f9946c3de8c17541a16d964e. Line numbers refer to `src/content/stops/bell-measurement.mdx` at that commit. One link was added after that commit (75% to Hauser p. 1), in the commit that carries this sentence; line numbers did not move. Sim `src/lib/sims/bell-measurement.ts`, tests `bell-measurement.test.ts`.

**Scope:** linear optics can only tell apart 2 of the 4 Bell states, so success is at most 50%. **Needs:** hom, bell-states (built).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| bm-01 | A Bell measurement names which of four Bell states a pair is in (3, 28) | Definition | PROVEN | standard | none |
| bm-02 | At most 1/2 under linear elements, fixed setup, empty extra modes, ideal counting detectors, equal priors, no wrong answers (3, 6, 56) | Theorem, cited | SOURCE-VERIFIED | Calsamiglia and Lutkenhaus pp. 1-2 | cited, not proved, and the page says so |
| bm-03 | Splitters and four detectors reach 1/2; two detectors name only Psi- (3, 30-34, 54) | Calculation | PROVEN | proofs 1, 2; tests | ideal |
| bm-04 | Helper photons raise it; ideal two-qubit gates name all four (6) | Theory | SOURCE-VERIFIED; PROVEN | Ewert p. 2; CNOT then H maps the Bell basis to 00, 01, 10, 11 (bell-states lesson) | none |
| bm-05 | Kid picture and its break (16-22) | Picture | PROVEN | plain form of proofs 1, 2 | none |
| bm-06 | With 0.9 per photon, both caught 0.81, certain answer per try about 0.4 (38) | Calculation | PROVEN | proof 3 | independent losses |
| bm-07 | Splitter convention and outputs of the four states (44-54) | Derivation | PROVEN | proof 1; test against a two-particle calculation | none |
| bm-08 | Even with helper bosons and feed-forward, no never-failing linear measurement (56) | Theorem, cited | SOURCE-VERIFIED | Lutkenhaus, Calsamiglia and Suominen p. 1 | none |
| bm-09 | 3/4 with four single photons, fixed setup; larger helper states closer to 1 (58) | Theory, cited | SOURCE-VERIFIED | Ewert and van Loock pp. 2, 4 | theory, and the page says so |
| bm-10 | 57.9 +- 1.4% of 62.5%; 69.3 +- 0.3% of 75%; post-selected and corrected (60-63) | Experiment | SOURCE-VERIFIED | Bayerbach pp. 1, 9; Hauser pp. 1 (75%), 3, 5 | not chances per try |
| bm-11 | Same joint step in teleportation and swapping (65) | Link | PROVEN | both protocols use a Bell measurement | none |
| bm-12 | Lab rows, Guess, badge, not-shown list (69-72) | Model output | PROVEN | proofs 1, 2; tests of all 16 settings | none |

## Proofs

**1. Splitter.** a_p -> (c_p + d_p)/sqrt 2, b_p -> (c_p - d_p)/sqrt 2 on creation operators, p = H, V. Psi+- = (a_H b_V +- a_V b_H)/sqrt 2. Expanding, a_H b_V = (c_H c_V - c_H d_V + d_H c_V - d_H d_V)/2 and a_V b_H = (c_V c_H - c_V d_H + d_V c_H - d_V d_H)/2. The sum over sqrt 2 is (c_H c_V - d_H d_V)/sqrt 2 (Psi+, same side); the difference over sqrt 2 is (c_V d_H - c_H d_V)/sqrt 2 (Psi-, opposite sides). Phi+- = (a_H b_H +- a_V b_V)/sqrt 2 gives (c_H^2 - d_H^2 +- (c_V^2 - d_V^2))/(2 sqrt 2). Since (c^dagger)^2 |0> = sqrt 2 |2>, each of the four two-photon states has amplitude of size 1/2, chance 1/4.

**2. Which patterns name a state.** By proof 1 the pattern sets of Psi+ and Psi- are disjoint from each other and from those of Phi+-; Phi+ and Phi- have the same four chances, so no click pattern separates them. With equal priors the certain answers come with chance (1+1+0+0)/4 = 1/2. With one detector per side, Psi- alone gives a coincidence; the other three give two photons on one side with chance 1/2 each side: 1/4. A detector that cannot count turns "two at x" into "one click at x", which changes no set of sources here, but equals the record of a single photon with the other lost.

**3. Loss.** If each photon is caught with chance eta independently, both are caught with chance eta^2, and only then is a certain answer counted: eta^2/2 = 0.405 at eta = 0.9.

## What goes out of date

The measured figures (bm-10).

## Source errors and errata

None found in what was read. Errata search: not run. Years on the page's reading list are of publication (Crossref); the copies read are the arXiv versions above, journal bodies not compared. A 2026 preprint on boosted swapping was read and left out, because its accepted fraction is not a success probability.

## Source manifest

Fetched on 2026-12-24 with `curl -sL`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| calsamiglia-2001-bell | https://arxiv.org/pdf/quant-ph/0007058v1 | arXiv v1 | 171133 | `c4f64465a66667509cecf7b1001c4ed452dba4e36ff87a77c00b309059dd5890` | Registry row; title on p. 1 | PDF pp. 1-3 |
| lutkenhaus-1999-bell | https://arxiv.org/pdf/quant-ph/9809063v2 | arXiv v2 | 186949 | `83f50b2141a358ac2f8b53c711f5e414af9bcead18b018135b83f824f8beb666` | Registry row; title on p. 1 | PDF p. 1 |
| ewert-2014-ancillas | https://arxiv.org/pdf/1403.4841v1 | arXiv v1 | 402727 | `511839692dba29197dfe918d6352de4a77f0951d56000d8eb41c08db0b2cb025` | Same title as Crossref 10.1103/PhysRevLett.113.140403 | PDF pp. 1, 2, 4 |
| bayerbach-2023-bsm | https://arxiv.org/pdf/2208.02271v1 | arXiv v1 | 4164393 | `4c6c6871041950a9f2aa41bf10d6aa05964ab283ab2f4997c19fb572feccfed3` | Same title as Crossref 10.1126/sciadv.adf4080 | PDF pp. 1, 4, 9 |
| hauser-2025-boosted-bsm | https://arxiv.org/pdf/2410.16380v1 | arXiv v1 | 9021980 | `f9a4621f2825c5c6c40b45d7a7ddecde15c4ffaf3dbf1f16b1acd8ed1403759f` | Same title as Crossref 10.1038/s41534-025-00986-2 | PDF pp. 1, 3-6 |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#213](https://github.com/alinademi/quantum-algos/issues/213).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
