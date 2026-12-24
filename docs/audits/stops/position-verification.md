# position-verification: lesson build (#125)

[Issue #125](https://github.com/alinademi/quantum-algos/issues/125). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3a298f4f0624edf535441ccfa1094f14224fb279. Line numbers refer to `src/content/stops/position-verification.mdx` at that commit. Sim `src/lib/sims/position-verification.ts`, tests `position-verification.test.ts`.

**Scope:** can timing of signals prove where someone is, and what entangled cheaters can do. **Needs:** teleportation, no-cloning (both built).

**Model:** one dimension, light speed 1, verifiers at −1 and +1, claimed place 0, messages sent at time 0, answers due at time 2. The honest prover is one device at one place and takes no time. Cheaters have no device at 0. Ideal qubits and channels.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| pv-01 | One device at x answers both verifiers by t = 2 only if x = 0 (16, 28-30) | Timing | PROVEN | P1; tests | none |
| pv-02 | Classical schemes fail: cheaters copy and forward (3, 18, 49) | No-go | PROVEN and SOURCE-VERIFIED | P2; Chandran et al. Theorem 1 | Without further assumptions |
| pv-03 | Toy scheme: measure at once gives 75% in the 0/1 basis, cos²(π/8) halfway, on time; waiting is right and late (36-38) | Model output | PROVEN | P3; tests | none |
| pv-04 | cos²(π/8) per round is the best for cheaters sharing no entanglement (37) | Bound | SOURCE-VERIFIED | Tomamichel et al. Proposition 6 with n = 1 | Marked as published in the engineer part |
| pv-05 | One entangled pair breaks the toy scheme: right and on time in all cases (20, 39, 41, 51, Guess) | Attack | PROVEN | P4; tests run all 16 cases; Kent et al. PDF pp. 5-6; Buhrman et al. p. 4 | none |
| pv-06 | Rounds: 0.854^10 is about 20.5%; repetition does not help against one pair per round (43) | Numbers | PROVEN | P3, P4: independent rounds | none |
| pv-07 | In the plain model every scheme falls to enough entanglement (3, 6, 53) | Reported theorem | SOURCE-VERIFIED | Buhrman et al. Section 5, Theorems 4.1 and 4.3 | Marked as published |
| pv-08 | General attacks: doubly exponential pairs; later, exponential and approximate (53) | Reported bounds | SOURCE-VERIFIED | Buhrman et al. (PDF p. 13 on); Beigi and König Theorem III.1 | Upper bounds only |
| pv-09 | n qubits in parallel: (cos²(π/8))^n without entanglement, exponentially small below about 0.228n shared qubits (55) | Reported theorem | SOURCE-VERIFIED | Tomamichel et al. Proposition 6, Corollary 7 | Marked as published |
| pv-10 | Basis from a function of two strings, n ≥ 10, almost every function: at most n/2 − 5 qubits each, caught with 2% (55) | Reported theorem | SOURCE-VERIFIED | Bluhm et al. Theorems 1.1 and 1.2 | Marked as published |
| pv-11 | Proved lower bounds grow at most linearly (55) | State of the field | SOURCE-VERIFIED | May, lecture notes, PDF p. 134: "The best lower bounds we've been able to prove so far for NLQC are linear." | Dated by the source (v4, 29 October 2026) |
| pv-12 | Two preprints report cheap routing attacks for every function (57) | Preprint claim | SOURCE-VERIFIED (that they report it) | May v1; Bogner v1 | Proofs not checked; the page says so |
| pv-13 | Random oracle scheme secure with any shared entanglement (59) | Reported theorem | SOURCE-VERIFIED | Unruh Theorem 2, Theorem 6 | Marked as published; not a claim about real hashes |
| pv-14 | Everything else is one dimension; an earlier three dimensional argument seems incorrect (61) | Source remark | SOURCE-VERIFIED | Unruh PDF p. 3 | none |
| pv-15 | Picture limit: light speed, no device delay (22) | Model | PROVEN | Model above | none |
| pv-16 | Lab: ten settings, "Exact simulation" (65-67) | Model output | PROVEN | Tests run all ten | none |

## Proofs

**P1.** The message from −1 reaches x at |x+1|, the one from +1 at |1−x|. Both are at most 1 + |x|, and one of them equals 1 + |x|. A device that takes no time answers then at the earliest; the answer reaches −1 at 1+|x|+|x+1| and +1 at 1+|x|+|1−x|. For x > 0 the first is 2 + 2x > 2; for x < 0 the second is 2 + 2|x| > 2; at 0 both are 2.

**P2.** Put a cheater at −a and one at +a, 0 < a < 1. Each hears its verifier's message at time 1 − a, keeps a copy and sends one to the other, who has it at 1 + a. Both then know everything the honest device knows and compute its reply. The left one sends to −1 by 1+a+(1−a) = 2, the right one to +1 by 2. Copying uses that the messages are classical. ∎

**P3.** Sent |x⟩ in basis θ, x and θ uniform. Measuring 0/1 at once is right with chance 1, 1, 1/2, 1/2 on 0, 1, +, −: average 3/4. In the basis at π/8 between 0 and +, each of the four states gives its bit with cos²(π/8). Waiting: the left cheater holds the qubit, the basis reaches it at 1+a, its answer reaches +1 at 2+2a > 2. Rounds use fresh independent states, so n rounds give the one-round chance to the power n.

**P4.** Teleport the qubit with (|00⟩+|11⟩)/√2: the right half is X^{m_x} Z^{m_z}|ψ⟩. For θ = 0, |ψ⟩ = |x⟩ and the right cheater's 0/1 outcome is x ⊕ m_x. For θ = 1, |ψ⟩ = H|x⟩; H X = Z H and H Z = X H, so after H the outcome is x ⊕ m_z. The measurement commutes with the Bell measurement on the other side, so it can be done before the result arrives. Each cheater then sends one message (the Bell result one way, the outcome the other), and both have x at 1+a, answering at time 2. ∎

## Reported theorems

- Buhrman et al., Section 5: "no position-verification scheme is secure against a coalition of quantum adversaries in the Vanilla model." Vanilla model: verifiers decide only from the replies and their timing; the honest prover shares no secret. Theorems 4.1 and 4.3: with enough shared pairs, the instantaneous computation succeeds except with probability ε, for every ε > 0.
- Beigi and König, Theorem III.1: a unitary on n+n qubits is approximated to ε in diamond norm with n(1 + 3·2^(8n+4)/ε²) ebits.
- Tomamichel et al., Proposition 6: the scheme is (1/2 + 1/(2√2))^n-sound against adversaries "that hold no entangled state at the time they receive Q and θ". Corollary 7: d·(1/2 + 1/(2√2))^n when the shared state has dimension d.
- Bluhm et al., Theorem 1.1: n ≥ 10, strings x, y uniform; there is a function f (almost every f) such that attackers who each control q ≤ n/2 − 5 qubits are caught with probability at least 2·10^−2. Theorem 1.2: the same for the measuring variant.
- Unruh, Theorem 2: with at most q queries to H the verifiers accept with probability at most 2q·2^(−ℓ/2) + (2^(h(γ))·(1+√(1/2))/2)^n, negligible if γ ≤ 0.037 and n, ℓ are superlogarithmic. Theorem 6: higher dimensions, same conditions.
- These are research results of their own and are not re-proved (deep-theorem exception).

## Source errors and errata

- No source error that the lesson depends on was found.
- Unruh PDF p. 3 says the 3D construction of Buhrman et al. has a proof that "seems incorrect". The lesson claims nothing from that construction.
- Errata search, 2026-12-24: Crossref `filter=updates:` for the DOIs of the published papers returned none. Publisher pages were not checked. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git (no license to redistribute); re-fetch from the URL. Text read with `pdftotext`. The two publisher PDFs are free to read, but `scripts/check-ref.py` rejects their links, so the lesson cites them without one.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | License | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| buhrman-2014-position | https://arxiv.org/pdf/1009.2490v4 | arXiv v4 | 200, 324595 | `b88749faf882483dc39e7f770806c417a57b94b52e5666c357e745a8e09eca89` | arXiv distribution license | Title and authors, PDF p. 1 | PDF p. 4; Theorems 4.1 and 4.3 (p. 11); Section 5 (p. 13 on); Theorem 6.1 (p. 15) |
| kent-2011-tagging | https://arxiv.org/pdf/1008.2147v6 | arXiv v6 | 200, 166082 | `072799bf370e1dd22f304b7062037e998d8e3ca4c1a3c077d8079594a94d70c2` | arXiv distribution license | Title and authors, PDF p. 1 | Teleportation attacks, PDF pp. 5-6 |
| chandran-2009-position | https://link.springer.com/content/pdf/10.1007/978-3-642-03356-8_23.pdf | publisher version | 200, 260915 | `13c30b43e08a1710ea93b853bb234637d92a4a85caa2d5a4a7541776669d5c0d` | © publisher, free to read logged out on 2026-12-24 | Title and authors, PDF p. 1 | Theorem 1 and its proof (PDF p. 9) |
| beigi-konig-2011-position | https://arxiv.org/pdf/1101.1065v3 | arXiv v3 | 200, 341772 | `c765f23a56c97e0d8d6530ce42d5c7029fdaf797c67b677856a7bf7619108ec0` | arXiv distribution license | Title and authors, PDF p. 1 | Theorem III.1 (PDF p. 9, read from the page image) |
| tomamichel-2013-monogamy | https://arxiv.org/pdf/1210.4359v3 | arXiv v3 | 200, 427075 | `958e6645239a7bd1d3ef6443f589ddec4a14c46a87d0ec1493e498298c3c6b0d` | arXiv distribution license | Title and authors, PDF p. 1 | Proposition 6 and Corollary 7 (PDF p. 14) |
| bluhm-2022-position | https://arxiv.org/pdf/2104.06301v3 | arXiv v3 | 200, 380642 | `a000b244b66e49d7b6a529961180e844a55cd5692fb6e29be53c28c36e055714` | arXiv distribution license | Title and authors, PDF p. 1 | Theorems 1.1 to 1.3 (PDF pp. 9-10) |
| may-2026-nlqc | https://arxiv.org/pdf/2605.02840v4 | arXiv v4 | 200, 1661475 | `587fb78cd1ba23316e77b053b2433181f91684b842546244087ca0c1927d0041` | arXiv distribution license | Title and authors, PDF p. 1 | PDF p. 134: lower bounds so far are linear |
| may-2026-cds | https://arxiv.org/pdf/2612.12420v1 | arXiv v1 | 200, 679956 | `5d3b5371a52c173055fb3297477c46f85fc61fee624918b44f41dcd14345bd7c` | arXiv distribution license | Title and authors, PDF p. 1 | Abstract and introduction, PDF pp. 1-5 (statement only) |
| bogner-2026-routing | https://arxiv.org/pdf/2611.30947v1 | arXiv v1 | 200, 415287 | `8699ac51d151fc2f728b54fbd68896ef54a10b5bbca8c6ab6eb07b33620435c7` | arXiv distribution license | Title and authors, PDF p. 1 | Abstract and Section 1.1 (statement only) |
| unruh-2014-position | https://link.springer.com/content/pdf/10.1007/978-3-662-44381-1_1.pdf | publisher version | 200, 497311 | `19dad9689bc4657de65cb1d1c768b323b662b77d3a3f4c3e3311beee85441b39` | © publisher, free to read logged out on 2026-12-24 | Title and authors, PDF p. 1 | Introduction (PDF p. 3), Theorem 2 (p. 4), Theorem 6 (p. 12) |

## Independent review, 2026-12-24, revision 90257a20ab75cb5fb573a70f48745a33e8ca7fa0

PASS. The review is the `Review:` line for this revision on [#125](https://github.com/alinademi/quantum-algos/issues/125).
