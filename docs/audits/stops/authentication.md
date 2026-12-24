# authentication: lesson build (#175)

[Issue #175](https://github.com/alinademi/quantum-computing-central/issues/175). Writer evidence for a new lesson. Audited 2026-12-24 at commit a7d57e2ab0ceb2f2bb6dba167845f6c398c67504. Line numbers refer to `src/content/stops/authentication.mdx`.

**Scope:** QKD needs an authenticated classical channel, so it needs a short pre-shared key or classical signatures. **Needs:** crypto-basics, bb84 (built).

**Model (lab):** tag t = m1 a + ... + mL a^L + b mod a prime p, with L < p. Counts are exact, over every key that fits what Eve saw. No qubits are simulated: the lesson uses the BB84 lesson's ideal-device model for the attack.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| authentication-01 | With no check, Eve runs one QKD exchange with each side; each sees no error with ideal devices; she holds both keys (3, 6, 18, 30) | Theorem | PROVEN | P1 | none |
| authentication-02 | Two n-bit keys made this way agree with chance 2^-n (30) | Arithmetic | PROVEN | P1 | none |
| authentication-03 | The first run needs a short shared secret for tags, or signatures with public keys already trusted; later runs can use key from earlier runs (2, 3, 6, 20, 24, 30) | Necessity and practice | SOURCE-VERIFIED; need PROVEN | P1; Portmann pp. 7, 35; NCSC | "Two usual ways", not the only ways |
| authentication-04 | Kid picture and where it breaks: a tag depends on note and secret; a changed note almost always needs another tag when numbers are large; the whole secret must not be reused (22) | Analogy limit | PROVEN | P2, P4 | none |
| authentication-05 | Worked example: tag 6; 11 pairs fit; any other message passes with chance 1/11 in one try (32, 34) | Example | PROVEN | P2; test "worked example" | none |
| authentication-06 | Tags 6 and 4 for messages 4 and 7 fit only a = 3, b = 5 (36) | Example | PROVEN | Test lists all 121 keys | none |
| authentication-07 | Signatures: private key signs, trusted public key checks; rests on forging being too hard to compute until the run ends (38) | Cryptography | SOURCE-VERIFIED | Mosca p. 10 (BB84 with signatures); Portmann p. 43 | none |
| authentication-08 | A tag or signature hides nothing and does not stop blocking; blocking can leave one or both without a key (40) | Limit | SOURCE-VERIFIED | Portmann pp. 35, 37-38 | none |
| authentication-09 | Nothing seen: any pair passes with 1/p (52) | Theorem | PROVEN | P2; exhaustive test | none |
| authentication-10 | One try after one message: at most L/p, reached (53) | Theorem | PROVEN | P2; exhaustive test for (p, L) = (5,1), (5,2), (5,3), (7,2) | none |
| authentication-11 | q tries: at most qL/p (54) | Theorem | PROVEN | P3 | none |
| authentication-12 | Different lengths: trailing zeros keep the tag (55) | Theorem | PROVEN | P2; test | none |
| authentication-13 | Same a, new b: tags say nothing about a; L/p and 1/p per try; each b accepted once (57) | Theorem | PROVEN | P4; exhaustive test for p = 7, L = 2 | none |
| authentication-14 | Same a and b twice: (2 m1 - m2, 2 t1 - t2) passes for every L, p > 2; one number per message gives a and b (59) | Theorem | PROVEN | P5; exhaustive test | none |
| authentication-15 | Universal-hash tags go back to Wegman and Carter (61) | History | SOURCE-VERIFIED through Portmann p. 35 | Wegman and Carter's paper itself NOT READ: the publisher refused the fetch | none |
| authentication-16 | 1 MB: L = 63,493, forging about 2^-111 per try; 254 bits then 127; a m + b over a field of the message's size needs about 16 million bits (63) | Arithmetic | PROVEN | P6; test | Our own choice of p |
| authentication-17 | Each run must make more key than its tags use; failure bounds add (63) | Accounting and theorem | SOURCE-VERIFIED | Portmann p. 38 | Published theorem, not proved here |
| authentication-18 | Mosca Theorem 2: long-term secrecy of BB84 with signatures, in their model (65) | Theorem, reported | SOURCE-VERIFIED | Mosca v1, pp. 6-7 (model, Definitions 3 and 4), p. 10 (Theorems 1 and 2) | Proof not checked; Theorem 1 has only a sketch |
| authentication-19 | NCSC quote and its two options (67) | Position of an agency | SOURCE-VERIFIED | NCSC page, "Quantum Key Distribution", version 1.0, 5 August 2025 | Not a theorem |
| authentication-20 | Lab rows, badge "Math calculation", not shown; guess (71-73) | Model output | PROVEN | Tests run every setting | none |

## Proofs

**P1.** The classical line lets Eve change and add messages, and nothing tells Alice or Bob who sent one. Eve plays Bob towards Alice and Alice towards Bob, each time following the protocol honestly. Each of the two runs is then an ordinary run with no one in the middle, so it passes every test a real run passes; with ideal devices the error rate is 0. Eve is a party to both, so she knows both keys. The keys come from separate random choices, so for n uniform bits they agree with chance 2^-n. Nothing inside the protocol can prevent this, so some check of who sent a message is needed.

**P2.** Write f_m(a) = m1 a + ... + mL a^L. The tag is f_m(a) + b mod p. For fixed a and m, b and t determine each other, so with b uniform and nothing seen, any (m, t) passes with chance 1/p. After one (m, t), the keys that fit are (a, t - f_m(a)), one for each a, all equally likely. A pair (m', t') passes exactly when f_{m'-m}(a) = t' - t. For m' != m of the same length, f_{m'-m}(a) - (t' - t) is a nonzero polynomial of degree at most L over the field of p elements, so it has at most L roots: chance at most L/p. For L < p take L different roots r, let D(a) be the product of (a - r), and send m' = m + (coefficients of a..a^L in D) with t' = t - D(0): it passes exactly at those L values. If messages may differ in length, f of m and of m with zeros added at the end is the same function.

**P3.** Suppose Eve has q tries. Consider the history in which all earlier tries were rejected. Along it, each next try is a fixed function of the message and tag she saw. "Some try passes" is then the event that at least one of these q fixed tries passes, and each passes with chance at most L/p (P2; a try made with nothing seen passes with 1/p). Adding gives at most qL/p.

**P4.** With the same a and independent uniform b_i, the tags t_i = f_{m_i}(a) + b_i are uniform and independent for every value of a, so they carry no information about a, even for messages Eve chose. Given the tags, each a fits exactly one (b_1, b_2, ...). A change to tagged message i passes under the same polynomial condition as in P2: at most L/p. For a b not yet used, the needed value is uniform and independent of what she saw: 1/p.

**P5.** f is linear in m with no constant term. With t_i = f_{m_i}(a) + b: f_{2 m1 - m2}(a) + b = 2 f_{m1}(a) - f_{m2}(a) + b = 2(t1 - b) - (t2 - b) + b = 2 t1 - t2. So the pair passes for every key that gave the two tags. For p > 2 and m1 != m2, 2 m1 - m2 differs from both. With L = 1, t1 - t2 = a (m1 - m2) gives a, then b.

**P6.** 8 x 10^6 bits in blocks of 126 bits give ceil(8 x 10^6 / 126) = 63,493 blocks, each below p = 2^127 - 1. L/p is about 2^15.95 / 2^127 = 2^-111.05. Two elements are about 254 bits. A strongly universal a m + b over a field with at least 2^(8 x 10^6) elements needs two elements of 8 x 10^6 bits.

## Source errors and errata

- None found in the parts used. Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| portmann-2022-security | https://arxiv.org/pdf/2102.00021v2 | arXiv v2; RMP 94, 025008 | 1673774 | `a6821d1dd84cbffa44a526b29f0840f075e35735710450f6d63822d57402f6b9` | Title, authors, arXiv stamp | pp. 7, 35-38, 40, 43 |
| mosca-2012-qkd-ake | https://arxiv.org/pdf/1206.6150v1 | arXiv v1 | 300725 | `582b72a47076559abc620b6ca0bb28748ca9be5811c815591f9eaa554d206df3` | Title, authors, arXiv stamp | pp. 1-2, 6-10 |
| ncsc-2025-quantum-networking | https://www.ncsc.gov.uk/paper/quantum-networking-technologies | 1.0, 5 August 2025 | 236793 | `f5d17356a65cd24183510c0a35268dcdf547863f67425201d6b07df77694014c` | Page title, date, version | Whole page |

## Not checked

Wegman and Carter (1981); the journal versions of Portmann and Renner and of Mosca and others; the proofs of the composition theorem and of Mosca's theorems; any signature scheme; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision b72aaa56c8871ee5db0aa61daab27b643a3d36ed

PASS. The review is the `Review:` line for this revision on [#175](https://github.com/alinademi/quantum-computing-central/issues/175).
