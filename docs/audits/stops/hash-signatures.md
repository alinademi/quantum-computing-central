# hash-signatures: lesson build (#208)

[Issue #208](https://github.com/alinademi/quantum-algos/issues/208). Writer evidence for a new lesson. Audited 2026-12-24 at commit e69719d8e88932e9106b0b603d924d473a759c16. Line numbers refer to `src/content/stops/hash-signatures.mdx` at that commit. Model `src/lib/sims/hash-signatures.ts`, tests `hash-signatures.test.ts`.

**Scope:** signatures from hash functions only: one-time keys, key reuse, Merkle trees, stateless SLH-DSA, stateful LMS and XMSS. **Needs:** post-quantum (built, linked). Key search costs stay with grover-symmetric; the collision algorithm with collision-finding.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| hs-01 | A one-bit signature reveals one of two secrets whose hashes were published; v bits use 2v secrets (3, 28) | Definition, construction | SOURCE-VERIFIED | Boneh and Shoup p.600-601 | secure for one message if the hash is one-way (their Theorem 14.1), said as the need |
| hs-02 | After two signatures differing in d bits, the revealed secrets sign exactly 2^d messages, 2^d - 2 new (30, 32) | Counting | PROVEN | P1; tests | counts revealed secrets only, said |
| hs-03 | Myth: a one-time key may sign one message (6, 18) | Standard | SOURCE-VERIFIED | SP 800-208 p.10, p.39; FIPS 205 p.39 | "often", since d = 1 gives nothing new |
| hs-04 | Merkle tree: one root stands for four leaves; the path rebuilds it (34) | Construction | SOURCE-VERIFIED | Merkle p.21 and following | none |
| hs-05 | Worked tree: 30, 61, 76 (36-41) | Calculation | PROVEN | tests | toy rule, said easy to undo |
| hs-06 | A different leaf that reaches the same root needs a collision on the path (43) | Theorem | PROVEN | P2 | said for the tree only, not the whole scheme |
| hs-07 | Stateful keeps a counter; stateless keeps no record of past signatures (45) | Definition | SOURCE-VERIFIED | SP 800-208 p.10, p.37; SP 800-230 ipd p.9 | the second is from a draft |
| hs-08 | SLH-DSA assumes preimages and related properties are hard; LMS and XMSS preimages and second preimages (51) | Standard | SOURCE-VERIFIED | FIPS 205 p.11; SP 800-208 p.10 | "nobody has proved": a proof that one-way functions exist would settle P against NP, which is open |
| hs-09 | Winternitz: y = F^16(x), reveal F^9(x), 7 more steps; raising the number needs a fix (53) | Construction | SOURCE-VERIFIED | Merkle p.20 | 16 steps is his example |
| hs-10 | FIPS 205, final, August 2024: trees of WOTS+ keys and FORS; digest picks the FORS key (55) | Standard | SOURCE-VERIFIED | FIPS 205 p.17; csrc.nist.gov/pubs/fips/205/final | none |
| hs-11 | WOTS+ used twice: forgery feasible; FORS degrades gradually (55) | Standard | SOURCE-VERIFIED | FIPS 205 p.39 | none |
| hs-12 | 12 sets, at most 2^64 signatures, public key 32 to 64 bytes, signature 7,856 to 49,856 (57) | Standard | SOURCE-VERIFIED | FIPS 205 p.53, Table 2 | final |
| hs-13 | SP 800-230 draft of 13 April 2026: six sets, limit 2^24, signatures from 3,856 bytes (58) | Draft | SOURCE-VERIFIED | SP 800-230 ipd p.6, p.10; its csrc page | draft, said |
| hs-14 | SP 800-208, final, October 2020: not for general use; firmware as a fit (60) | Standard | SOURCE-VERIFIED | SP 800-208 p.10 | none |
| hs-15 | LMS height at most 25; XMSS heights 10, 16, 20; multi-tree versions (62) | Standard | SOURCE-VERIFIED | SP 800-208 p.10, p.21-22, p.25 | single tree limits |
| hs-16 | No export of secret keys; save the counter before release; copying risks reuse (63-65) | Standard | SOURCE-VERIFIED | SP 800-208 p.10, p.37, p.31 | none |
| hs-17 | Preimage: about 2^(n/2) calls against 2^n (69) | Query bound | SOURCE-VERIFIED | Grover p.1 | counts calls only, said |
| hs-18 | Collision: about 2^(n/3) calls when outputs have equally many inputs, against 2^(n/2); large table (70) | Theorem | SOURCE-VERIFIED | Brassard, Hoyer and Tapp p.1 | condition said |
| hs-19 | Counting hardware, BHT has worse price-performance than classical parallel collision search (71) | Cost analysis | SOURCE-VERIFIED | Bernstein p.1 | his model and argument, attributed |
| hs-20 | Security categories: claimed at least as costly to break as AES with a set key size, in any realistic model (73) | Standard | SOURCE-VERIFIED | FIPS 205 p.54 | claimed, said |
| hs-21 | Lab and guess values (77-79) | Calculation | PROVEN | tests run every setting against the verifier | toy hash, said in the lab |

## Proofs

**P1.** Signing m reveals secret x_{i, m_i} for each bit i. After signing a and b, a forger holds x_{i, a_i} and x_{i, b_i}. A message c can be signed from these exactly when every c_i is a_i or b_i. That is one choice where a_i = b_i and two where they differ, so 2^d messages, d being the number of differing bits. a and b are two of them when d >= 1, leaving 2^d - 2 new ones. The count assumes no secret can be found from its hash.

**P2.** Suppose a different leaf, with any values beside its path, gives the same root at the same position. At the leaf level the two inputs differ and at the root the outputs are equal. Take the lowest node on the path where the outputs are equal: at least one of its inputs differs, so two different input pairs give one output. That is a collision.

## Source errors and errata

None found in the passages used. No erratum was searched for.

## Source manifest

Fetched on 2026-12-24 with `curl`, client name `research-reader`, no cookies, logged out, from the URLs in `docs/references.md` (SP 800-230 from `nvlpubs.nist.gov`). Source bodies are kept outside Git. Pages are PDF pages.

| Key | Version | Bytes | SHA-256 | Identity check | PDF pages read |
|---|---|---|---|---|---|
| nist-2024-fips205 | August 2024 | 1055752 | `8ef34228276f3386d23cb0da8c14592b8cfb0db3358016bba64df7a004f8d13d` | title page | 11, 17, 39, 53, 54 |
| cooper-2020-sp800208 | October 2020 | 872986 | `9ac6bee3da878e883874847b40f80d2265d6268385d8201f866581437533465f` | title page | 10, 21, 22, 25, 31, 37, 39 |
| nist-2026-sp800230ipd | initial public draft, April 2026 | 282069 | `62d092f787a1f79260454bf332b642ff3b5b73dbcce2678a133a1406065e452e` | title page | 1, 6, 8-11 |
| boneh-2023-course | 0.6, January 2023 | 9110736 | `67bc4507f7558c99f0ecc331651da224f0a73b2453fdd8ff5e67c8d4e56cc7dd` | title page | 600, 601, 603 |
| merkle-1979-certified | typescript of 14 December 1979 | 913678 | `18725c8593a7b8786ab02a0621f2e76ed525aef05290d2aa30769241441b56c6` | page header | 13, 14, 20, 21 |
| grover-1996-search | quant-ph/9605043v3 | 67338 | `630528f5297271288797900dffc9ae2a8e14854759b54d87f6bb7b75c5b770db` | title and author | 1 |
| brassard-1997-collision | quant-ph/9705002v1 | 112417 | `1560d4fe06fba805102e91fa8748448df789c8a7d215681074b86b618cb05310` | arXiv identifier | 1, 4 |
| bernstein-2009-collision | 23 August 2009 | 161526 | `85d052bc26d6b6961f2bc1a2f4c28b791ad97c0d936120286f337a3fb6e6e8e3` | title and date | 1 |

**Not checked:** RFC 8554 and RFC 8391 text; whether NIST plans a revision of SP 800-208; the security proof of SPHINCS+; Lamport's own 1979 report uses a different form and is not cited; the body of Bernstein's analysis past its first page; screen readers (#587).

**Independent review:** Pending.

## Independent review, 2026-12-24, revision 2dc291f6d277f6850d5edb7536c5f505645c70cd

PASS. The review is the `Review:` line for this revision on [#208](https://github.com/alinademi/quantum-algos/issues/208).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
