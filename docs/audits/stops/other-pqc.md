# other-pqc: lesson build (#210)

[Issue #210](https://github.com/alinademi/quantum-algos/issues/210). Writer evidence for a new lesson. Audited 2026-12-24 at commit 54e660eb0a11cc883e78a0f2cad58c5ff5a35fe8. Line numbers refer to `src/content/stops/other-pqc.mdx` at that commit. Model `src/lib/sims/other-pqc.ts`, tests `other-pqc.test.ts`.

**Scope:** multivariate and isogeny schemes, the SIKE and Rainbow attacks of 2022, NIST's extra signature round. **Needs:** post-quantum (built, linked); it owns the family list and the one-line breaks. Lattices stay with lattice-crypto, codes with code-crypto.

**The SIKE and Rainbow papers were not read.** Every claim about the attacks rests on NIST's status reports, and on accounts by Sutherland, by the SIKE attack's authors (talk slides) and by Beullens (IBM blog).

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| op-01 | Multivariate public key is a list of quadratic equations; solving them is NP-hard in general, which says nothing about a scheme's instances (28) | Theorem, reported | SOURCE-VERIFIED | IR 8413 p.31 | worst case, said |
| op-02 | Oil never multiplies oil; fixing vinegar leaves linear equations; a secret change of variables hides the split (30) | Construction | SOURCE-VERIFIED | IR 8413 p.60; IR 8610 p.26 | the source states it in its Rainbow design text |
| op-03 | Isogeny: hardness of finding a map between curves; a different use of curves from the one Shor attacks (32) | Assumption | SOURCE-VERIFIED | IR 8545 p.23 | assumption, said |
| op-04 | SIKE public key carried torsion point images; mid-2022 attack recovers the secret; Castryck and Decru, then others (40) | Report of paper | SOURCE-VERIFIED | IR 8545 p.23-24; Sutherland p.1-2 | papers not read |
| op-05 | SIKEp434 in under an hour; p503, p610, p751 in about 2, 8, 20 hours, classical computer (42) | Report of experiment | SOURCE-VERIFIED | Sutherland p.2 | dated 1 August 2022 |
| op-06 | NIST: SIKE insecure and removed (43) | Status | SOURCE-VERIFIED | IR 8545 p.24 | none |
| op-07 | The attack needs the extra points; not CSIDH or SQIsign (44) | Scope of attack | SOURCE-VERIFIED | IR 8545 p.24; authors' slides p.90 | none |
| op-08 | Rainbow category 1 private key in a little over two days on one laptop; Beullens; 53 hours (46-48) | Report of experiment | SOURCE-VERIFIED | IR 8413 p.26, p.60; IBM blog of 13 October 2022 | category and time said; paper not read |
| op-09 | Earlier attacks put all Rainbow sets below target; NIST did not select it (49) | Status | SOURCE-VERIFIED | IR 8413 p.60-61 | none |
| op-10 | Nine advanced to round three, May 2026 (51) | Status | SOURCE-VERIFIED | IR 8610 p.5 | none |
| op-11 | uov-Ip, uov-III, uov-V below target strengths (53) | Cryptanalysis, reported | SOURCE-VERIFIED | IR 8610 p.24 | not a key recovery, said |
| op-12 | Some MAYO and SNOVA sets hit; unbroken sets remain; all kept (54) | Status | SOURCE-VERIFIED | IR 8610 p.12, p.14 | none |
| op-13 | HAWK withdrawn by its team on 29 July 2026, citing a new attack (55) | Status | SOURCE-VERIFIED | NIST round 3 page; HAWK notice | the attack itself not assessed |
| op-14 | Eight remain, by family; candidates, not standards (57-64) | Status | SOURCE-VERIFIED | NIST round 3 page, read 2026-12-24 | no ranking |
| op-15 | Toy: public equations, signing, 13 of 49 vinegar pairs without a single solution, no security (68-70) | Calculation | PROVEN | P1; tests cover all 2,401 inputs | toy, said |
| op-16 | Myth: no efficient quantum attack known is not a proof; two candidates fell to classical attacks (5-6, 18) | Reading of op-04 to op-09 | PROVEN | above | sets named |

## Proofs

**P1.** The secret equations are f1 = v1·o1 + 2·v2·o2 + v1·v2 + 3·v1² and f2 = v2·o1 + v1·o2 + v2² over the integers mod 7. With v1 and v2 fixed, no term holds two oil values, so each is linear in (o1, o2), with matrix [[v1, 2·v2], [v2, v1]] and determinant v1² - 2·v2². Since 3² = 2 mod 7, the determinant is zero when v1 = 3·v2 or v1 = -3·v2: one pair for v2 = 0 and two for each of the six other v2, 13 in all. Otherwise the system has one solution. The public key is f composed with an invertible linear map T, so a solution (v, o) gives x = T⁻¹(v, o) with public(x) = f(Tx) = target.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out, from the URLs in `docs/references.md`. Source bodies are kept outside Git. Pages are PDF pages; web pages are saved HTML.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| alagic-2022-ir8413 | July 2022, update 1 | 884808 | `ba91afac81e3bccb0fabdb5cf94d49a6deba5fbcdbcaff75fdbf0dea282205ac` | title page | 26, 31, 60, 61 |
| alagic-2025-ir8545 | March 2025 | 588999 | `d802f4849a52d18001533cef86e0950f31350643cc06881ee62b2382e1ea0e9d` | title page | 23, 24 |
| alagic-2026-ir8610 | May 2026 | 389348 | `580b6f434eb3b617fcf07a2c8ef244d51899313d847eb9583136d602c9b9a068` | title page | 5, 10, 12, 14, 24, 26 |
| sutherland-2022-sidh | 1 August 2022 | 295382 | `33f7725edc2d36ab1feb407cb79ed7bfdc523c84740a751a1d00d2a6c5911546` | title and date | 1, 2 |
| castryck-2023-sidh-slides | Eurocrypt 2023 talk | 4580697 | `6e4515a559787f9008bed8982661c6401c19996c9fa8cb082ae3255a85b8fc55` | title slide | 89-91 |
| beullens-2022-ibm-note | 13 October 2022 | 63031 | `675f1f68e7f18dc022bb25ec919c24273c1b2d55bc4e020519151d0ddbbf62a1` | author and date | HTML |
| hawk-2026-withdrawal | 29 July 2026 | 17016 | `fbae7405efbecb95f4e20050efa316c8c0ed498d7278f26f92447a19da8607a3` | page heading | HTML |
| nist-2026-signature-round3 | updated 13 October 2026 | 59408 | `f414efddd136ebf5e084d5101100dd4dd48435af5f1862bd3e8f168ae77b8952` | page heading | HTML |

**Not checked:** the Castryck and Decru, Maino and others, Robert and Beullens papers; the UOV, MAYO and SNOVA attack papers; the HAWK attack; journal errata; screen readers (#587).

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#210](https://github.com/alinademi/quantum-algos/issues/210).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
