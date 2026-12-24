# unclonable-crypto: lesson build (#207)

[Issue #207](https://github.com/alinademi/quantum-computing-central/issues/207). Writer evidence for a new lesson. Audited 2026-12-24 at commit dccf85cc1604e03669568924235b073919001e61. Line numbers refer to `src/content/stops/unclonable-crypto.mdx` at that commit. Sim `src/lib/sims/unclonable-crypto.ts`, tests `unclonable-crypto.test.ts`.

**Scope:** copy protection, unclonable encryption and quantum lightning: crypto that only no-cloning makes possible. **Needs:** quantum-money (built). Copying limits belong to no-cloning; bank notes and public-key money to quantum-money, which names lightning once; that page is not changed. Its statement on the group-action scheme (secure in a black-box model if D2X/min holds, Theorem 4.13) and this lesson agree.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| uc-01 | Description and answer: what the field does; message results without assumptions; copy protection and lightning under assumptions or idealized models in the papers used (2, 3) | Summary | covered by uc-05 to uc-14 | those rows | dated |
| uc-02 | Myth: one split qubit is read by both with chance at most 0.854, reached (5, 6) | Theorem | PROVEN | proofs 1, 2 | myth wording is a judgment about what readers believe |
| uc-03 | Kid picture; no experiment found (16-24) | Picture; search result | covered; UNRESOLVED as a fact about the world | searches below | breaks stated |
| uc-04 | Student: three definitions; game and timing; 3/4 and 0.854 and 0.73; what is proved and the limit (30-48) | Definition; derived | PROVEN | proofs 1, 2; Tomamichel and others p. 3 | none |
| uc-05 | One-qubit upper bound and attack (54-68) | Theorem | PROVEN | proofs 1, 2; tests | ideal qubit, uniform bit and basis |
| uc-06 | n qubits: exactly (1/2 + 1/(2 sqrt 2))^n, no computing assumption (70) | Theorem, reported | SOURCE-VERIFIED | Tomamichel and others, Theorem 3, p. 8 | not proved here |
| uc-07 | One bit, one use, two-message security at 1/2 + O(2^(-n/2)), no assumptions; preprints July 2026 (74) | Theorem, reported | SOURCE-VERIFIED | Ragavan p. 1; Ananth and others p. 1 | preprints |
| uc-08 | Any length, one use, exponentially small advantage, no assumptions; preprint July 2026 (75) | Theorem, reported | SOURCE-VERIFIED | Bhattacharyya, Broadbent and Culf pp. 1-3, Theorem 2 | preprint |
| uc-09 | One-bit BB84 scheme meets two-message security; preprint August 2026 (76) | Theorem, reported | SOURCE-VERIFIED | Coladangelo, Liu and Xie pp. 4-6, Corollary 1.2 | preprint; its authors say the result was found with an AI system |
| uc-10 | Reused keys can only be computationally secure (78) | Claim, reported | SOURCE-VERIFIED | Bhattacharyya and others p. 2 | stated there without proof |
| uc-11 | Unlimited computing breaks copy protection; possible relative to a quantum oracle (80) | Theorem, reported | SOURCE-VERIFIED | Aaronson p. 2 | none |
| uc-12 | Under LWE and QFHE some unlearnable programs cannot be copy protected (82) | Theorem, reported | SOURCE-VERIFIED | Ananth and La Placa p. 5, Corollary 3 | informal statement read |
| uc-13 | Random-oracle protection of compare programs, non-trivial only; PRFs under iO, one-way functions and compute-and-compare obfuscation; point programs under iO and LWE, preprint (83-85) | Theorem, reported | SOURCE-VERIFIED | Coladangelo, Majenz and Poremba p. 1; Coladangelo and others p. 1; Behera and others p. 10 | first and second also need the constructions' other conditions; informal statements read |
| uc-14 | Lightning: named and formalized 2017, an idea of Lutomirski and others (2010); degree-2 notes copied (2022); group actions, black-box model and D2X/min; none from standard assumptions found (87) | Theorem, reported; search result | SOURCE-VERIFIED; last part UNRESOLVED as a fact about the world | Zhandry 2017 p. 1; Bilyk and others p. 3; Zhandry p. 35, Theorem 4.13 | dated |
| uc-15 | Lab rows, Guess, badge, not-shown list (93-96) | Model output | PROVEN (numerical) | proofs 1, 2; tests | none |

## Proofs

**1. Attack.** With basis states phi0 = cos(pi/8)|0> + sin(pi/8)|1> and its orthogonal phi1, each of |0>, |1>, |+>, |-> gives the matching outcome with probability cos^2(pi/8): for |0> and |1> directly, and |<phi0|+>|^2 = (cos + sin)^2/2 = (1 + sin(pi/4))/2, the same number. Both helpers receive that outcome. cos^2(pi/8) = (1 + cos(pi/4))/2 = 1/2 + 1/(2 sqrt 2).

**2. Upper bound.** By Naimark's theorem each helper's measurements can be taken projective on a larger space with a fixed ancilla, which only changes J by a fixed state. With J = (id x channel)(Bell pair), channel(rho) = 2 Tr_A[(rho^T x 1) J], and the four states are real. So win = (1/4) sum 2 Tr[(rho x B x C) J] = (1/2) Tr[(Pi0 + Pi1) J] <= (1/2) ||Pi0 + Pi1||. Pi0 and Pi1 are projectors, so ||Pi0 + Pi1|| = 1 + ||Pi0 Pi1||. Pi0 <= P and Pi1 <= Q give Pi0 = Pi0 P and Pi1 = Q Pi1, so ||Pi0 Pi1|| <= ||PQ||. PQP = sum over x, x', y of |x><x|y><y|x'><x'| with B_x B_x' C_y; B_x B_x' vanishes unless x = x', |<x_0|y_1>|^2 = 1/2 and sum C_y = 1, so PQP = P/2 and ||PQ|| = 1/sqrt 2. The n = 1 case of Tomamichel and others' Theorem 3.

## Not used

- Broadbent and Lord's construction (the curriculum's starting source): its bound 9/2^n uses a random-function oracle; newer results without assumptions replace it in the lesson.
- Bhattacharyya and Culf, arXiv:2503.19125 (loss shrinking like a polynomial) and arXiv:2603.08916 (The uncloneable bit exists): superseded here by the later preprints.
- The attack of Roberts on the degree-2 assumption: Bilyk and others p. 3 report it did not break the system.

## Experiments

Three web searches on 2026-12-24 (experiment or photonic implementation of uncloneable encryption, copy protection or lightning) returned no experiment of any of the three. The lesson says "we found none", with the date.

## What goes out of date

All 2026 preprints, the reuse sentence, the lightning status and the experiment sentence.

## Source errors and errata

None noticed. No errata search was run. arXiv versions were read, not journal or conference texts.

## Source manifest

Fetched on 2026-12-24 with `curl`, generic client name, no cookies, logged out. All HTTP 200. Bodies kept outside Git; nothing is copied.

| Registry key | URL | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|
| tomamichel-2013-monogamy | https://arxiv.org/pdf/1210.4359v3 | 427075 | `958e6645239a7bd1d3ef6443f589ddec4a14c46a87d0ec1493e498298c3c6b0d` | title and authors on p. 1 | PDF pp. 1-3, 8 |
| broadbent-2019-uncloneable | https://arxiv.org/pdf/1903.00130v2 | 338980 | `9cfaf0e7e5f7b453c9ed5061adca9f19470703e95201ad0458ab66fea71e2a95` | title and authors on p. 1 | PDF pp. 1, 4 (background only) |
| aaronson-2009-copyprotection | https://arxiv.org/pdf/1110.5353v1 | 305786 | `9894456b83d9a31d655d7e1a1cc83eacd093b4fd506addbaddcfb80e0e8aea26` | title and authors on p. 1 | PDF pp. 1, 2 |
| ananth-2020-leasing | https://arxiv.org/pdf/2005.05289v2 | 602461 | `46bd3419546a27bf661755c29826c8fb0de9f58b383b4b526d5a6027c7c98e6b` | title and authors on p. 1 | PDF pp. 1, 4, 5 |
| coladangelo-2020-compare | https://arxiv.org/pdf/2009.13865v5 | 1323130 | `518832c4ad311c28b8e14d97ec600cfe6278ef0357e789152257a1990e42d9c4` | title and authors on p. 1 | PDF p. 1 |
| coladangelo-2021-cosets | https://arxiv.org/pdf/2107.05692v3 | 1503946 | `e90cf76cdd7dddab6a91dc69239fc5e464ea20a016e7dc410f40f6b750d70246` | title and authors on p. 1 | PDF p. 1 |
| behera-2026-monogamy | https://arxiv.org/pdf/2608.18841v2 | 943003 | `d975f47a6a4b0a36315e6c5015f06287e84af1ded366fe92695a5f68425e250c` | title and authors on p. 1 | PDF pp. 1, 9, 10 |
| ragavan-2026-pauli | https://arxiv.org/pdf/2607.21811v2 | 352647 | `2d0a12fe9020532699ad6e34b76d795130db9eb241584231720ae1a1ca802ce1` | title and authors on p. 1 | PDF p. 1 |
| ananth-2026-unclonable | https://arxiv.org/pdf/2607.21551v4 | 354135 | `fd3d18a49b2ad79bbfa84f8a47bbd7930a7f58b1052e00aaf6c75a3a3bf4c5df` | title and authors on p. 1 | PDF p. 1 |
| bhattacharyya-2026-arbitrary | https://arxiv.org/pdf/2607.28561v2 | 343456 | `6b06a4199b3f728f2a2f1fe8d9d6fb6a234ea66644fdc766474e255706992ec7` | title and authors on p. 1 | PDF pp. 1-3 |
| coladangelo-2026-bb84 | https://arxiv.org/pdf/2608.17629v2 | 570768 | `72bd50d570fb183780b851a602cbfa1c7c8d455a444429f8a983cadd4d8df9e7` | title and authors on p. 1 | PDF pp. 1-6 |
| zhandry-2019-lightning | https://arxiv.org/pdf/1711.02276v3 | 792927 | `94fa8cb29f8ba107f572588931916dbebdd5e429df67e777c862fd900f2270f6` | title and authors on p. 1 | PDF pp. 1, 2 |
| bilyk-2022-cryptanalysis | https://arxiv.org/pdf/2205.10488v2 | 281602 | `8034e1cffbff295fd23e77da5d16410684916f6ed163362f67c0d40036134643` | title and authors on p. 1 | PDF pp. 1-3, 10 |
| zhandry-2025-group-actions | https://arxiv.org/pdf/2307.12120v5 | 627327 | `58fa00537d505dcfeae7b854e122fbf875a7f0dc5b7360306597996de6f5a936` | title and authors on p. 1 | PDF pp. 1, 34, 35 |

Bodies fetched at unversioned addresses: the version is the stamp printed on p. 1.

## Verification

Recorded on the issue with the reviewed commit. Native screen reader checks are tracked in #587.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#207](https://github.com/alinademi/quantum-computing-central/issues/207).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
