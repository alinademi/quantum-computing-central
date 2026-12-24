# bit-commitment: lesson build (#124)

[Issue #124](https://github.com/alinademi/quantum-algos/issues/124). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3a298f4f0624edf535441ccfa1094f14224fb279. Line numbers refer to `src/content/stops/bit-commitment.mdx` at that commit. Sim `src/lib/sims/bit-commitment.ts`, tests `bit-commitment.test.ts`.

**Scope:** why quantum states alone cannot give unconditionally secure bit commitment, and what gets around it. **Needs:** schmidt, crypto-basics (both built).

**Model:** two parties who do not trust each other; finite dimensions; unlimited memory and computing; no trusted third party; one Alice in one place. ψ_b is the joint state on A (Alice) and B (Bob) after the commit step when both are honest and keep everything quantum. A classical message is a register copied to both sides.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| bc-01 | If Bob learns nothing, Alice can change the bit by acting on her part only, and Bob cannot tell (2, 3, 18, 44, 54) | No-go | PROVEN | P1; Mayers PDF p. 1; Lo and Chau PDF p. 3 | none |
| bc-02 | If Bob learns only a little, the change passes with chance at least (1−T)², or 1−η−√(1−(1−T)²) (3, 56) | No-go, approximate | PROVEN | P2; Watrous Theorems 3.22 and 3.33 | none |
| bc-03 | Toy scheme: Bob's qubit chances, best guess (1+s)/2, honest opening passes (28-36) | Model output | PROVEN | P3; tests | none |
| bc-04 | H on Alice's qubit leaves Bob's state and passes 1−s²: all, 64% and 0 at s = 0, 0.6, 1; T = s and F = 1−s² (38-42, 58, Guess) | Model output | PROVEN | P3; tests; Guess computed from the sim | none |
| bc-05 | Choosing late, either bit opens with (1+√F)/2 in this scheme: 90% at s = 0.6 (46, 60) | Model output | PROVEN | P4; Watrous Theorem 3.29 | A lower bound on her power; not claimed as best |
| bc-06 | Honest players may stay quantum, and Bob's state includes the classical messages he has seen (52) | Model | SOURCE-VERIFIED | D'Ariano Sec. II; Mayers PDF p. 3 | none |
| bc-07 | D'Ariano Theorem 4 (62) | Reported theorem | SOURCE-VERIFIED | See Reported theorems | Marked as published, not proved here |
| bc-08 | Pseudorandom states with m ≥ cn give one-message commitments, computationally hiding, statistically sum-binding (66) | Reported theorem | SOURCE-VERIFIED | Morimae and Yamakawa Theorem 1.1 | Marked as published |
| bc-09 | Split sender: weakly binding with ε exponentially small (67) | Reported theorem | SOURCE-VERIFIED | Kaniewski et al. Theorem V.1; Definition II.3 | Marked as published |
| bc-10 | Sender's memory under n/2 qubits: perfectly hiding, statistically binding in the weak sense (68) | Reported theorem | SOURCE-VERIFIED | Damgård et al. Theorem 4.5, Definitions 4.3 and 4.4 | Marked as published |
| bc-11 | Noisy storage: bit commitment with O(n) qubits (69) | Reported theorem | SOURCE-VERIFIED | König et al. Theorem I.1 (informal statement) | Marked as published |
| bc-12 | Optimal cheating bound about 0.739, approached using weak coin flipping (70) | Reported theorem | SOURCE-VERIFIED | Chailloux and Kerenidis Theorems 1 and 2 | Marked as published |
| bc-13 | A cheat-sensitive protocol exists (71) | Reported result | SOURCE-VERIFIED | Hardy and Kent | No size of the detection chance is claimed |
| bc-14 | Key distribution is between partners against an outsider; commitment is between two who do not trust each other (6) | Definition | SOURCE-VERIFIED | Broadbent and Schaffner PDF pp. 12-13 (reader pick) | none |
| bc-15 | No box; the lock is a pair of qubits; this cheat needs Alice to keep hers (20) | Picture limit | PROVEN | P1 uses A at opening time | none |
| bc-16 | Lab: six settings, ideal values, "Exact simulation" (75-77) | Model output | PROVEN | Tests run all six | none |

## Proofs

**P1.** Let ρ_B(0) = ρ_B(1) = Σ_k λ_k |f_k⟩⟨f_k| with λ_k > 0. Write ψ_b = Σ_k v_k(b) ⊗ f_k; there is no f outside the support because ρ_B vanishes there. Tr_A(ψ_b) = Σ_jk ⟨v_k|v_j⟩ |f_j⟩⟨f_k| must equal ρ_B, so ⟨v_k|v_j⟩ = λ_k δ_jk. So e_k(b) = v_k(b)/√λ_k are orthonormal. A unitary U on A with U e_k(0) = e_k(1) exists (extend both sets to bases). Then (U⊗I)ψ_0 = ψ_1, also with repeated λ. ∎

**P2.** If Alice follows the honest opening, the whole opening, with all its messages, is one channel then measurement on A and B, so one effect M with 0 ≤ M ≤ I. Honest opening of 1 passes surely: ⟨ψ1|M|ψ1⟩ = 1, so (I−M)ψ1 = 0, M = |ψ1⟩⟨ψ1| + M' with M' ≥ 0. Uhlmann (Watrous 3.22) gives U on A with |⟨ψ1|(U⊗I)ψ0⟩|² = F, F the squared fidelity of ρ_B(0), ρ_B(1). Fuchs and van de Graaf (Watrous 3.33, root fidelity) give 1−√F ≤ T, so F ≥ (1−T)². With φ = (U⊗I)ψ0: ⟨φ|M|φ⟩ ≥ |⟨ψ1|φ⟩|² = F. With honest pass at least 1−η: ⟨φ|M|φ⟩ ≥ ⟨ψ1|M|ψ1⟩ − (trace distance of φ and ψ1) ≥ 1−η−√(1−F). ∎

**P3.** ψ_0 traced over q0 is diag((1+s)/2, (1−s)/2). ψ_1 has q1 = 0 with |+⟩ and weight (1−s)/2, q1 = 1 with |−⟩ and weight (1+s)/2; |+⟩, |−⟩ are orthogonal, so it traces to diag((1−s)/2, (1+s)/2). T = s, so the best guess is (1+s)/2. F = (2√((1+s)(1−s)/4))² = 1−s². (H⊗I)ψ_0 = √((1+s)/2)|+0⟩ + √((1−s)/2)|−1⟩. Its overlap with ψ_1 is 2√((1+s)(1−s)/4) = √(1−s²), so it passes 1−s². An H on q0 does not change the trace over q0.

**P4.** Alice prepares (|00⟩+|11⟩)/√2 and, to say 1, applies H to her qubit. The overlap with ψ_0 is (√((1+s)/2)+√((1−s)/2))/√2; its square is (1+√(1−s²))/2. The same holds for ψ_1. With s = 0.6 it is 0.9. Watrous 3.29 (max over σ of F_root(ρ0,σ)² + F_root(ρ1,σ)² = 1 + F_root(ρ0,ρ1)) shows no Bob half gives a better average of the two overlaps.

## Reported theorems

- D'Ariano et al., Theorem 4, PDF p. 16: "Any ε-concealing bit commitment protocol in the sense of Sec. II B allows Alice to find a 2√ε-cheating strategy." Definition 1: ε-concealing means a trace norm difference of Bob's commitment-phase states of at most 2ε for all of Bob's strategies. Definition 2: δ-cheating means a trace norm difference of at most 2δ from the honest final state. So trace distance ε gives trace distance 2√ε. Setting (Sec. II): finite dimensions, finitely many classical message values, a uniformly bounded number of messages; no relativistic signalling constraints. Not re-proved: general protocol trees and a continuity theorem for Stinespring dilations (deep-theorem exception).
- The six results under "Ways around it" are each a research paper of their own and are reported with their stated conditions, not re-proved (deep-theorem exception). The exact locations are in the manifest.

## Source errors and errata

- No source error that the lesson depends on was found.
- Errata search, 2026-12-24: Crossref `relation` and `filter=updates:` for the DOIs of the nine papers returned no erratum. Publisher pages were not checked. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git (no license to redistribute); re-fetch from the URL. Text read with `pdftotext`.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | License | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| mayers-1997-commitment | https://arxiv.org/pdf/quant-ph/9605044v2 | arXiv v2 | 200, 112890 | `185e660af6a2fb0e528181065eb93534709cf49a53e2381d561d77ec61832d53` | arXiv distribution license | Title and authors, PDF p. 1 | PDF pp. 1-4 |
| lo-chau-1997-commitment | https://arxiv.org/pdf/quant-ph/9603004v2 | arXiv v2 | 200, 105264 | `57432a6f58aa84a6160821119fd4bee8d1164404e1cdcd9a93cc45a56be43b73` | arXiv distribution license | Title and authors, PDF p. 1 | PDF pp. 2-3 |
| dariano-2007-commitment | https://arxiv.org/pdf/quant-ph/0605224v2 | arXiv v2 | 200, 596201 | `14fe8ca496bcb09696b5ebc291b108157109c797ab54265a23a3a361dae1e9bc` | arXiv distribution license | Title and authors, PDF p. 1 | Sec. II (PDF pp. 3-8), Definitions 1-2 (p. 8), Theorem 4 (p. 16) |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | author copy | 200, 2459123 | `c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325` | © the author, free on the author's page | Title and author | Theorems 3.22 (PDF pp. 159-160), 3.29 (p. 166), 3.33 (p. 169) |
| morimae-2022-commitments | https://arxiv.org/pdf/2112.06369v3 | arXiv v3 | 200, 326109 | `ffa4e0a5481755383a769517e586a3a14214ea2b9b42c83014bd42abe2e956db` | arXiv distribution license | Title and authors, PDF p. 1 | Theorem 1.1 and the definition of sum-binding (introduction) |
| kaniewski-2013-relativistic | https://arxiv.org/pdf/1206.1740v3 | arXiv v3 | 200, 295942 | `e32ea84d988400e16ad099992477e905d35d4fd0039c591a7a0a04e883d3e9a4` | arXiv distribution license | Title and authors, PDF p. 1 | Definition II.3, Section IV, Protocol 3 and Theorem V.1 (PDF p. 10) |
| damgard-2008-bounded | https://arxiv.org/pdf/quant-ph/0508222v2 | arXiv v2 | 200, 335027 | `5bbf074a91a994ccd720343954432160b26fe58f38944305fa93b088a60da503` | arXiv distribution license | Title and authors, PDF p. 1 | Section 4: Definitions 4.3 and 4.4, Theorem 4.5 (PDF pp. 22-24) |
| konig-2012-noisy | https://arxiv.org/pdf/0906.1030v4 | arXiv v4 | 200, 526735 | `5755782cfd9daab6344e0341ed181fafc0a260bd850b552947d93077d7c16a22` | arXiv distribution license | Title and authors, PDF p. 1 | Model (introduction), Theorem I.1 (PDF p. 3) |
| chailloux-2011-commitment | https://arxiv.org/pdf/1102.1678v1 | arXiv v1 | 200, 213742 | `c8aa0c6983e8a8abfc99bad5ca5c177bb8e057eeb164854df291942580ca0654` | arXiv distribution license | Title and authors, PDF p. 1 | Theorems 1 and 2 (PDF p. 3) |
| hardy-2004-cheat | https://arxiv.org/pdf/quant-ph/9911043v5 | arXiv v5 | 200, 126908 | `d07b5a075043ff0900c7614c83fe834d189d6c3454b7c6a374b6bf7d34636b98` | arXiv distribution license | Title and authors, PDF p. 1 | Abstract, protocol and proof of cheat sensitivity |

## Independent review, 2026-12-24, revision 90257a20ab75cb5fb573a70f48745a33e8ca7fa0

PASS. The review is the `Review:` line for this revision on [#124](https://github.com/alinademi/quantum-algos/issues/124).
