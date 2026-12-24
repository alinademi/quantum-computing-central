# hybrid-crypto: lesson build (#288)

[Issue #288](https://github.com/alinademi/quantum-computing-central/issues/288). Writer evidence for a new lesson. Audited 2026-12-24 at commit c85ccee35c3e4c07b64a18cb9f2085252e17e9b0. Line numbers refer to `src/content/stops/hybrid-crypto.mdx` at that commit. Sim `src/lib/sims/hybrid-crypto.ts`, tests `hybrid-crypto.test.ts`.

**Scope:** pair classical and post-quantum (for example X25519MLKEM768 in TLS 1.3) so both must break; over half of human traffic at Cloudflare used it by late 2025. **Needs:** ml-kem (built). Certificates, speed, compatibility and side channels belong to pqc-in-tls.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hy-01 | Description and answer (2, 3) | Summary | covered by hy-04 to hy-08 | those rows | none |
| hy-02 | Myth: the key is protected, the identity is a separate check, often an older signature (5, 6) | Reported | SOURCE-VERIFIED | RFC 9954 section 1.3; Cloudflare, no public post-quantum certificate on 28 October 2025 | the belief wording is a judgment |
| hy-03 | Kid: two locks, joined in the right way; Cloudflare share; where the picture breaks (16-20) | Picture | covered by hy-04, hy-07, hy-12 | those rows | break stated |
| hy-04 | Goal: safe while at least one holds, under assumptions on the joining (28, 44) | Definition | SOURCE-VERIFIED | RFC 9954 sections 1.1, 1.4, 6 | condition stated beside it |
| hy-05 | Shor breaks X25519; ML-KEM is newer; recorded traffic (26) | Reported | covered by the linked lessons; RFC 9954 section 1.2 | shor, ml-kem, hndl pages | none |
| hy-06 | TLS 1.3 construction and its assumption, fixed-length secrets (30, 48) | Reported protocol | SOURCE-VERIFIED | RFC 9954 sections 3.2, 3.3, 6 | informational, said so |
| hy-07 | Three groups, sizes, secret lengths, order, 0x11EC, recommended mark; 2272 extra bytes (32, 50-56) | Standard; arithmetic | SOURCE-VERIFIED; arithmetic PROVEN | RFC 10024 sections 4, 7.1-7.3; proof 3 | standards track, said so |
| hy-08 | Cloudflare: last week of October 2025, majority of human traffic, own count; it deploys X25519 with ML-KEM-768 (18, 34, 58) | Reported measurement by one company | SOURCE-VERIFIED | Cloudflare post | one network, its own count |
| hy-09 | A key from the two secrets alone does not keep IND-CCA; why (62) | Theorem | PROVEN (counterexample); SOURCE-VERIFIED | proof 1; SP 800-227 PDF p. 39 | stated as a general combiner, not TLS |
| hy-10 | TLS 1.3 traffic keys take the transcript hash, so different bytes give different keys (62) | Standard; consequence | SOURCE-VERIFIED; consequence under collision resistance | RFC 9846 section 7.1; RFC 10024 section 6 | no wider security claim |
| hy-11 | NIST example combiner and the published result it cites (64) | Research theorem, reported through NIST | SOURCE-VERIFIED | SP 800-227 PDF p. 39 (ideal hash; at least one IND-CCA part) | reported, not proved here |
| hy-12 | Listener, one sound part: at most q/2^n; 2^-192 (68, 70) | Theorem in a stated model | PROVEN | proof 2 | model, said not a proof about X25519MLKEM768 |
| hy-13 | SSH, PQ3, PQXDH as their designers describe them (74-76) | Reported designs | SOURCE-VERIFIED | RFC 10042; Apple post; Signal specification | designers' own claims, said so |
| hy-14 | Authentication out of scope; composite signatures RFC 10073; no public post-quantum certificate then (80) | Standard; dated report | SOURCE-VERIFIED | RFC 9954 section 1.3; RFC 10073; Cloudflare post | dated |
| hy-15 | Shared bad randomness; only where both sides accept the pair (36, 82) | Limit | SOURCE-VERIFIED | RFC 10024 section 6; RFC 9954 section 1.4 | none |
| hy-16 | Three drafts in the state RFC Ed Queue (86-90) | Status on a date | SOURCE-VERIFIED | the three datatracker pages | the pages do not use the word approved, so it is not used |
| hy-17 | NCSC: a hybrid is a step, not the end (94) | Agency advice | SOURCE-VERIFIED | NCSC paper | marked as advice |
| hy-18 | Lab rows, Guess, badge, not-shown list (98-100) | Model output | PROVEN | proof 1; hybrid-crypto.test.ts | toy values, no security |

## Proofs

**1. Secrets-only combiner.** Parts give (c1, K1) and (c2, K2). Key K = H(K1, K2) for any function H. Suppose from c2 one can make c2' != c2 with Decaps2(c2') = K2. The chosen-ciphertext experiment lets the attacker ask for the decapsulation of any ciphertext but the challenge (c1, c2). (c1, c2') differs from it, and the receiver returns H(Decaps1(c1), Decaps2(c2')) = H(K1, K2) = K. Nothing about K1 was used. With H(K1, K2, c1, c2) the returned value is H at another input. In the lab the same is checked for a toy H in all four mixing rules.

**2. Listener bound.** H a uniformly random function, K = H(s, u, pub), u uniform on 2^n values and independent of everything the attacker sees, s and pub given to her. While none of her queries has had third value u at (s, ., pub), every answer is independent of u and of K. So each new such query hits with the same chance as guessing without repeats, and after q queries the chance of having hit is at most q/2^n. Without a hit, K is uniform to her. q = 2^64, n = 256: 2^-192.

**3. Bytes.** (1216 - 32) + (1120 - 32) = 1184 + 1088 = 2272.

## Not used

- Speed, broken middleboxes, HQC, X-Wing, BSI and ANSSI positions, NSA dates, mixes with quantum key distribution.
- The Cloudflare post's sentence that hybrid certificates were not yet settled: RFC 10073 (November 2026) has appeared since.

## What goes out of date

The draft states, the certificate statement and the Cloudflare share, each dated on the page.

## Source errors and errata

None noticed. No errata search was run.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| stebila-2026-rfc9954 | https://www.rfc-editor.org/rfc/rfc9954.txt | 44581 | `db5b9f76fa7182dd02e05e1e0640f095cb51ccc8dd035fca38d66f9189d55ad0` | RFC number, authors and July 2026 on p. 1; Informational | sections 1-4, 6 |
| kwiatkowski-2026-rfc10024 | https://www.rfc-editor.org/rfc/rfc10024.txt | 21016 | `5efcfacef53549ec4ff57450dfec28085b34cf3f34d829c541c0ddbe19230dfe` | RFC number, authors, August 2026; Standards Track | whole text |
| rescorla-2026-tls13 | https://www.rfc-editor.org/rfc/rfc9846.txt | 339413 | `b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17` | RFC number on p. 1 | section 7.1 |
| alagic-2025-sp800227 | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-227.pdf | 902987 | `41e427a461c1ae0ceed2a68dc29507400983d1d495c35631306d0f4803ca4614` | title, authors, September 2025 on p. 2 | PDF pp. 34-40 |
| westerbaan-2025-pq-internet | https://blog.cloudflare.com/pq-2025/ | 408402 | `305d40b46131ae2e7df9b5d6f3f5107e31232e15c338c6824fc64b959fcbd04f` | title, Bas Westerbaan, 28 October 2025 in page data | adoption, hybrid and certificate passages |
| apple-2024-pq3 | https://security.apple.com/blog/imessage-pq3/ | 106073 | `6b5a3ed8721bc28f2946c22f16f83533a8aec24e2d3d9867bc17484b824449f6` | Apple SEAR, 21 February 2024 | design goals, key establishment |
| kret-2024-pqxdh | https://signal.org/docs/specifications/pqxdh/ | 69290 | `9e0bfacbae6bced743b17a376c8e32bae709d46db879ca201a703d78af4af8c7` | Kret and Schmidt, revision 3 | introduction, section on authentication |
| kampanakis-2026-rfc10042 | https://www.rfc-editor.org/rfc/rfc10042.txt | 32627 | `c874dfaa7414d90123c398c7a0575ed922f0d01131c0ed79edee146c33ac539c` | RFC number, August 2026; Informational | section 1, 2.4 |
| ounsworth-2026-rfc10073 | https://www.rfc-editor.org/rfc/rfc10073.txt | 661708 | `f3c1a1e2499eec60c54a6334281b3341307214c41938230a65dbb711dafb43c0` | RFC number, November 2026; Standards Track | abstract, section 1 |
| connolly-2026-tls-mlkem | https://datatracker.ietf.org/doc/draft-ietf-tls-mlkem/ | 69608 | `b9ec77bc8b93d368e14ae873a034f8a44861c89b2c2313890bcd756c5ae9debd` | draft name and revision 11 | IESG state line |
| ounsworth-2026-composite-kem | https://datatracker.ietf.org/doc/draft-ietf-lamps-pq-composite-kem/ | 417701 | `fef2300eb1508ff33d6f13f1fcf6a1d27a6fdcdc8e0851d53b508f2597543e14` | draft name and revision 24 | IESG state line, abstract |
| kampanakis-2026-ikev2-mlkem | https://datatracker.ietf.org/doc/draft-ietf-ipsecme-ikev2-mlkem/ | 81042 | `2a898106110394ef32a3e8ba6f698a85f815c75f179f36c5267a6e2db14bc6f1` | draft name and revision 09 | IESG state line |
| ncsc-2024-pqc-next-steps | https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography | 247708 | `14c77eae1a0af5547d10f11ad5a5ec07a00519393a5e7e017406695c96b67df6` | NCSC, published November 2023, updated August 2024 | hybrid schemes and recommendations |

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision 96df3223845043eed71d86050e994779b4d676ae

PASS. The review is the `Review:` line for this revision on [#288](https://github.com/alinademi/quantum-computing-central/issues/288).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
