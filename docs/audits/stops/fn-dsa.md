# fn-dsa: lesson build (#252)

[Issue #252](https://github.com/alinademi/quantum-computing-central/issues/252). Writer evidence for a new lesson. Audited 2026-12-24 at commit 2324515836ad11d83a082291b084c180fe6c05b4. Line numbers refer to `src/content/stops/fn-dsa.mdx` at that commit. Model `src/lib/sims/fn-dsa.ts`, tests `src/lib/sims/fn-dsa.test.ts`.

**Scope:** Falcon-based signatures, small but hard to implement safely, and the status of FIPS 206. **Needs:** lattice-crypto, built.

**Status read on 2026-12-24:** https://csrc.nist.gov/pubs/fips/206/ipd returned 404; the list at https://csrc.nist.gov/publications/fips showed no FIPS 206; NIST IR 8547 (October 2026) p.11 says a FIPS derived from Falcon is in development.

**Model:** a two-number toy of hash-and-sign with plain rounding. It has no security, and plain rounding leaks the secret basis. The page says both.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| fn-01 | Not a standard; no public draft on 24 December 2026; chosen in 2022; FIPS 206 in the making (2-6, 18, 30, 44) | Source fact and dated search | SOURCE-VERIFIED | Status paragraph above; IR 8413-upd1 p.11; IR 8547 p.11 | "No draft" rests on the pages read that day |
| fn-02 | Kid picture: find a near dot; a secret short basis helps; random choice needed; where it breaks (20-24) | Teaching picture | PROVEN as a picture | Falcon spec pp.10-11; P2, P3 | "Everyone else lands far away" is the picture, not a proof; the page says anyone can find the steps in a flat picture |
| fn-03 | Hash, then sign; the verifier checks the equation and the length (32, 46-48) | Source fact | SOURCE-VERIFIED | Falcon spec pp.10, 45 | none |
| fn-04 | Worked example (34) and lab rows (65-67) | Calculation and model output | PROVEN | P1-P3; tests | none |
| fn-05 | Designed to keep public key plus signature small; Falcon-512 897 and 666 bytes against 1312 and 2420 for ML-DSA-44, levels 1 and 2 (36) | Source fact | SOURCE-VERIFIED | Falcon spec pp.9, 51; FIPS 204 pp.25-26 | Falcon's numbers, said; levels differ, said |
| fn-06 | Delicate to implement is the authors' main named shortcoming (38) | Source fact | SOURCE-VERIFIED | Falcon spec p.20 | none |
| fn-07 | Ring, q = 12289, NTRU equation, public key, NTRU assumption (46) | Source fact | SOURCE-VERIFIED | Falcon spec p.12 | none |
| fn-08 | Plain rounding leaks the basis and broke GGH and NTRUSign; Falcon samples from a Gaussian with a fast Fourier sampler (50) | Source fact | SOURCE-VERIFIED | Falcon spec pp.10, 14 | none |
| fn-09 | 53-bit floating point; constant-time implementations exist (54) | Source fact | SOURCE-VERIFIED | Falcon spec p.20 | none |
| fn-10 | NIST talk: floating point can make validation and side-channel protection harder; random salt; deterministic signing with a floating-point mistake could give two signatures of one hash (55-56) | Source facts | SOURCE-VERIFIED | Slides pp.3, 8; Falcon spec p.11 | Slide 8 is marked provisional |
| fn-11 | 6.5% and 21.8% of seeds gave different keys between a floating-point and a fixed-point version; both sets of keys valid; exact test answers need reproducibility (57) | Study result, reported | SOURCE-VERIFIED | Bros et al. pp.1, 11 | 100% minus the 93.50% and 78.20% identical |
| fn-12 | Plan of 28 September 2026: one signing procedure matched to test answers, fixed point; key generation need not match; follow-ups: current plan disallows floating point (59) | Forum posts, a plan | SOURCE-VERIFIED | pqc-forum thread | Named as a plan, no private names |
| fn-13 | Security: NTRU assumption and SIS; team states proofs in the classical and quantum random oracle models if SIS is hard, with a straightforward NTRU adaptation (61) | Assumption and reported theorem | SOURCE-VERIFIED | Falcon spec pp.11, 19 | Not re-proved |

## Proofs

Toy: q = 101, (f, g, F, G) = (7, 4, -6, 11).

**P1 (keys and equation).** fG - gF = 77 + 24 = 101. 7 x 29 = 203 = 1 mod 101, so h = 4 x 29 = 116 = 15. The pairs u = (4, -7) and v = (11, 6) both have s1 + 15 s2 = 0 mod 101 (the sums are -101 and 101). Their determinant is 24 + 77 = 101, the index of the lattice of all such pairs, so they generate it. Signing subtracts a lattice pair from (c, 0), so s1 + 15 s2 = c mod 101. The same holds for (101, 0) and (-15, 1).

**P2 (the secret basis always passes).** Rounding leaves s = a u + b v with |a|, |b| <= 1/2, a point of a parallelogram. The squared length is largest at a corner: (u + v)/2 = (7.5, -0.5), 56.5, and (u - v)/2 = (-3.5, -6.5), 54.5. So every s has squared length at most 56.5, under the limit 60. The largest value over whole targets is 49.

**P3 (the public numbers).** With (101, 0) and (-15, 1), s = (c - 101 i, 0) with i = round(c/101). s1^2 <= 60 means |s1| <= 7: targets 0 to 7 and 94 to 100, which is 15 targets.

## Reported results

The hardness assumptions, the security theorems, the study's counts and NIST's plans are reported, not re-proved or re-run.

## Source manifest

Fetched on 2026-12-24, generic client name, no cookies, logged out. Bodies are kept outside Git; re-fetch from the URL.

| Key | URL | Version | Bytes | SHA-256 | Pages read |
|---|---|---|---|---|---|
| fouque-2020-falcon | https://falcon-sign.info/falcon.pdf | 1.2, 1 October 2020 | 382156 | `f887f3f9f367c664fb36639a830bf24390f19b3505abeac2e2c076fd1ad6c6f3` | 1, 9-12, 14, 19-20, 45, 51, 53 |
| perlner-2025-fips206 | https://csrc.nist.gov/csrc/media/presentations/2025/fips-206-fn-dsa-(falcon)/images-media/fips_206-perlner_2.1.pdf | September 2025 | 546943 | `ee10fa43f377ed82f438657c7e33d96f21e90075ca608f488e3c1ce611fb9f36` | slides 1-3, 6, 8 |
| bros-2026-falcon-keygen | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=961306 | file of 24 April 2026 | 707055 | `d84d772fdb343103f1cf6b7038ef9c3e784d53b6fa258b23d1a71223624c2812` | 1, 3-4, 11-14 |
| perlner-2026-fndsa-plan | https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y | thread as read | 2359267 | `a364fdf3a6516a62413ddcf73f1348133d8cf6b49bd802f4a0bd5ed4f9f41039` | the first post and the replies by NIST's team |
| moody-2026-ir8547 | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | October 2026 | 739649 | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` | 1-2, 10-11 |
| alagic-2022-ir8413 | https://nvlpubs.nist.gov/nistpubs/ir/2022/NIST.IR.8413-upd1.pdf | update 1 | 884808 | `ba91afac81e3bccb0fabdb5cf94d49a6deba5fbcdbcaff75fdbf0dea282205ac` | 11 |

The forum page changes as replies are added, so its hash fixes only the copy read.

## Checks

`src/lib/sims/fn-dsa.test.ts`: 8 tests. Changing the rounding from round to floor makes the file fail. Falcon's sampler, real parameters and any attack were not looked at.

## Independent review, 2026-12-24, revision 8b70f48fbd500506cb9151e08c5f334316e4f7d9

PASS. The review is the `Review:` line for this revision on [#252](https://github.com/alinademi/quantum-computing-central/issues/252).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
