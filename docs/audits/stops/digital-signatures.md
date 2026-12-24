# digital-signatures: lesson build (#126)

[Issue #126](https://github.com/alinademi/quantum-algos/issues/126). Writer evidence for a new lesson. Audited 2026-12-24 at commit 5b2c1ebcd452dadba42d4f214e709db7d1bebd4c. Line numbers refer to `src/content/stops/digital-signatures.mdx` at that commit. Sim `src/lib/sims/digital-signatures.ts`, tests `digital-signatures.test.ts`.

**Scope:** sign one bit with quantum public keys: no maths assumption, but trusted key delivery and one-time use. **Needs:** no-cloning, state-discrimination (built).

The old curriculum line said "security without math assumptions; one-time use". It left out that recipients must trust how the keys reached them, so the line now says it.

**Model:** the lab is a toy, not the Gottesman-Chuang scheme. One bit, M keys, each one qubit in the state 0, 1, + or −, chosen uniformly and independently. Ideal states and measurements. The forger attacks each key by itself. The signer's attacks are the splitting attacks of claim sig-08 only.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| sig-01 | A signature should stop forging and later denial (16, 28) | Definition | SOURCE-VERIFIED | Gottesman and Chuang, PDF p. 3, security criteria | none |
| sig-02 | Quantum public keys in limited numbers: a forger cannot learn the private key from them, with no computer-hardness assumption; each key set signs one bit once; recipients must trust the key delivery (2, 3, 20, 39) | Theorem and assumption | PROVEN and SOURCE-VERIFIED | P1; Gottesman and Chuang, PDF pp. 2-5 | "Cannot learn" means except with a chance that shrinks with L − Tn (P1) |
| sig-03 | The six steps, with accept, reject and in-between counts (32-37) | Protocol | SOURCE-VERIFIED | Gottesman and Chuang, PDF p. 4 | Thresholds and proofs of the full scheme are not re-derived here |
| sig-04 | A few copies of a small state cannot reveal a long key, and the states cannot be copied for more (39) | Holevo and no-cloning | PROVEN | P1; holevo-bound and no-cloning lessons | none |
| sig-05 | Ways to give recipients matching keys: a trusted key centre with authenticated links, or delivery by the signer (in person or an authenticated quantum channel) and swap tests between recipients (41) | Assumption | SOURCE-VERIFIED | Gottesman and Chuang, Section 6, PDF pp. 4-5 | none |
| sig-06 | Toy key: a forger with one copy passes each key with chance 3/4 at best; not rejected about 0.54% with M = 100 and about 0.00004% with M = 400 (43, 51) | Proof and numbers | PROVEN | P2, P3; tests "no measure-and-declare plan" and "the lab" | Joint measurements across keys are not covered, and the page says so |
| sig-07 | Keys with overlaps at most δ; a uniformly random key is named with chance at most 2^(Tn−L); a wrong key passes with chance at most δ² (49) | Bound | PROVEN | P1; Gottesman and Chuang, PDF pp. 2, 4, 5 | none |
| sig-08 | The gap matters; a swap test forces symmetry, not equality; the split key passes every swap test, exactly one recipient sees a failure, at random (53) | Attack | PROVEN and SOURCE-VERIFIED | P4; test "split key"; Gottesman and Chuang, PDF p. 4, the same state | none |
| sig-09 | With no gap the signer succeeds with chance exactly 1/2 by splitting 2c1M+1 keys (53; lab "no gap") | This attack | PROVEN | P5; test "no gap" | "Best" means best among splitting attacks |
| sig-10 | Dunjko and others: no quantum memory; weak light pulses; optical device instead of the swap test; authenticated classical and quantum channels; three parties, one cheat; general forging attacks left open (55) | Reported scheme | SOURCE-VERIFIED | arXiv 1309.1375v1, PDF pp. 1-5 | none |
| sig-11 | Amiri and others: no quantum memory, no trusted quantum channel; authenticated classical channels, a QKD secret between the recipients, one cheat of three (55) | Reported scheme | SOURCE-VERIFIED | arXiv 1507.02975v2, PDF pp. 2-3 | none |
| sig-12 | Classical signatures with no maths assumption exist, with shared secrets (broadcast and secret channels, or a trusted party); a copyable public key secure against unlimited computing is impossible (5, 6, 57) | Existence and no-go | SOURCE-VERIFIED and PROVEN | Amiri and Andersson, PDF pp. 2, 5, 6; P6 | The classical originals were not read |
| sig-13 | Kid level: a sample is used up by a test, and the recipients' samples must be genuine and matching (22) | Picture limit | PROVEN | A measurement leaves the state of its result; claim sig-05 | none |
| sig-14 | Lab rows for all 108 settings; Guess answer "Stays at one half"; "Exact simulation" and "Math calculation"; not shown list (61-63) | Model output | PROVEN | Test "the lab" runs all settings; the Guess answer is computed | none |

## Proofs

**P1.** A forger with T copies of an n-qubit public key holds a state ρ_k in a space of dimension at most 2^(Tn). For a uniform key k of L bits and any measurement {E_k}, the chance to name k is Σ_k 2^(−L) tr(E_k ρ_k) ≤ 2^(−L) Σ_k tr E_k = 2^(Tn−L), since ρ_k ≤ I. A declared key k' ≠ k passes the check of the copy |f_k⟩ with chance |⟨f_k'|f_k⟩|² ≤ δ².

**P2.** Let the measurement have one outcome E_g for each key g that the forger may declare. The declared g passes on the real state ψ with chance |⟨g|ψ⟩|². So the pass chance is Σ_g tr(E_g W_g) with W_g = ¼ Σ_ψ |⟨g|ψ⟩|² ψ. Over the four states, ψ = g has weight 1, the state at right angles has 0, and the other two, a basis, have ½ each. So W_g = ¼(g + ½I), with largest eigenvalue 3/8. Since Σ_g tr E_g = 2, the pass chance is at most 3/4. Measuring in a random one of the two bases and declaring the result reaches it.

**P3.** If keys are independent and each is attacked alone in the best way, failures are independent with chance 1/4, so their number is binomial. "Not rejected" is the chance of fewer than c2 M failures.

**P4.** Take ψ and φ at right angles. (ψφ + φψ)/√2 is unchanged by swapping, so a swap test between Bob's and Charlie's registers passes surely. Checking the key of ψ in a basis holding ψ and φ gives (ψ, φ) or (φ, ψ), each with chance ½. So exactly one of them records a failure, at random.

**P5.** With r split keys, Bob's failures X are Bin(r, ½) and Charlie's are r − X. With no gap, Bob accepts when X ≤ a and Charlie rejects when r − X ≥ a + 1, with a = c1 M. So the chance is Pr[X ≤ min(a, r − a − 1)]. For r = 2a + 1 this is Pr[Bin(2a+1, ½) ≤ a] = ½. For r > 2a + 1 it is Pr[X ≤ a] with a < (r−1)/2, below ½. For r < 2a + 1 it is Pr[X ≤ r − a − 1] with r − a − 1 < r/2, at most ½.

**P6.** If the public key can be copied and checking is a rule that anyone can apply, a forger with unlimited computing can try all private keys until one gives that public key or passes the check, and then sign.

## Source errors and errata

- Gottesman and Chuang write that unconditionally secure public key signatures are not possible classically (PDF p. 7) and also cite classical information-theoretic schemes with other resources (PDF p. 3). The lesson states only the narrow form (sig-12).
- Errata search, 2026-12-24: Crossref `filter=updates:` for DOIs 10.1103/PhysRevLett.112.040502, 10.1103/PhysRevA.93.032325, 10.3390/e17085635 and 10.1364/AOP.361502 returned none; the two APS abstract pages show no erratum link; an arXiv title search for comments or errata returned none. Gottesman and Chuang has no DOI. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; licenses not checked, so nothing is redistributed. Text read with `pdftotext`.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| gottesman-2001-signatures | https://arxiv.org/pdf/quant-ph/0105032v2 | arXiv v2 | 200, 161453 | `d881d58012d5771b79153a2da89e997d0b97896fc9df4c73bbde3686e75240d7` | Title and authors | PDF pp. 1-7 |
| dunjko-2014-signatures | https://arxiv.org/pdf/1309.1375v1 | arXiv v1 | 200, 937055 | `eef4529a44070c0770d212dc75356e374bce84661973bf57c6f92ea5aa22c826` | Title and authors | PDF pp. 1-5 |
| amiri-2016-signatures | https://arxiv.org/pdf/1507.02975v2 | arXiv v2 | 200, 232983 | `a571dac644821ceef7e1c1665d89041519b7f971bef9b7a3a80da3eb3b1fc341` | Title and authors | PDF pp. 1-3 |
| amiri-2015-signatures-review | https://arxiv.org/pdf/1508.01893v1 | arXiv v1 | 200, 520070 | `1bccfbeb21d71b5d00a6a044ef7148f97575aa1822e402e2835656f05c094dd3` | Title and authors | PDF pp. 2, 5, 6 |
| pirandola-2020-advances | https://arxiv.org/pdf/1906.01645v1 | arXiv v1 | 200, 3523508 | `ef1cd2003e1a3a49d912a305a4ae3d04bf7a07e8cb84bdc497a921665ec96014` | Title and authors | PDF pp. 82-90 (Section XV) |

## Independent review, 2026-12-24, revision 3e588ae4d8659bf3e0bd1bce468501f581be809d

PASS. The review is the `Review:` line for this revision on [#126](https://github.com/alinademi/quantum-algos/issues/126).
