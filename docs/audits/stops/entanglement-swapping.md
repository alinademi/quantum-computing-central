# entanglement-swapping: lesson build (#118)

[Issue #118](https://github.com/alinademi/quantum-algos/issues/118). Writer evidence for a new lesson. Audited 2026-12-24 at commit 3733f81eed56899673b553849b5c2382c2b5e17f. Line numbers refer to `src/content/stops/entanglement-swapping.mdx` at that commit. Sim `src/lib/sims/entanglement-swapping.ts`, tests `entanglement-swapping.test.ts`.

**Scope:** entangle two qubits that never met by doing a Bell measurement on their partners. **Needs:** teleportation (built).

**Model:** ideal local gates and measurement; q0 Alice, q1 and q2 Charlie, q3 Bob, q0 leftmost; pairs (q0,q1) and (q2,q3). A pair of quality p is p Φ+ + (1−p) I/4.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| swap-01 | Bell measurement on q1,q2 leaves q0,q3 in a Bell state named by the result; each result 1/4 (2, 3, 16-18, 28-30, 42-48) | Ideal circuit | PROVEN | P1; test "joint state is the sum" and "each result" | none |
| swap-02 | Z if a = 1, then X if b = 1, gives Φ+ up to a global sign (30, 48) | Ideal circuit | PROVEN | P1; fidelity 1 for all four in tests | none |
| swap-03 | Before the bits arrive q0,q3 are I/4, the same as before the measurement; no signal (3, 6, 18, 32, 50) | No-signalling | PROVEN | P2 | none |
| swap-04 | Worked example: result 10 leaves (\|00⟩−\|11⟩)/√2, fix Z; unsorted 0/1 results agree half the time, always in groups 00 and 10, never in 01 and 11 (32) | Example | PROVEN | P1; agreement test | none |
| swap-05 | Reading q1 and q2 one at a time leaves no entanglement, and no gate by Bob can make any (34, 50) | Ideal circuit | PROVEN | P3 | none |
| swap-06 | Two pairs are used up to make one (20, 36) | Resource | PROVEN | P1: q1 and q2 end in a product basis state | none |
| swap-07 | Quality p and p give p²; p1, p2 give p1 p2; fidelity (1+3 p1 p2)/4; 0.9 gives 0.81, 0.5 gives 0.25 (36, 54) | Noise model above | PROVEN | P4; noisy test with a separate Pauli-mixture calculation | none |
| swap-08 | Entangled exactly when p1 p2 > 1/3 (36, 54) | Two qubits | PROVEN | P5 | none |
| swap-09 | Swapping is teleportation of one half of a pair (52) | Identity | PROVEN and SOURCE-VERIFIED | P1; Horodecki et al. III.D, PDF p. 12: "equivalent to teleporting one of the EPR pair through the second one" | none |
| swap-10 | Used in quantum repeaters; noise builds up along a chain (54) | Attributed, and P4 | SOURCE-VERIFIED | Horodecki et al. III.D, PDF p. 12, repeaters; P4 applied n times | Repeater design is not proved here |
| swap-11 | A 1993 paper named entanglement swapping (56) | History | SOURCE-VERIFIED | Żukowski et al. p. 4287: "This technique, which we call entanglement swapping" | No claim of first invention |
| swap-12 | 1998 photon experiment: one Bell state of four, about one case in four; seen in fourfold coincidences; visibility 0.65 ± 0.02, below 0.71 (56) | Experiment | SOURCE-VERIFIED | Pan et al. pp. 3892-3893 | See Source errors |
| swap-13 | Later experiment: S = 2.421 ± 0.091 above 2, fair sampling assumed (56) | Experiment | SOURCE-VERIFIED | Jennewein et al. arXiv v1, PDF pp. 4-5 | See Source errors |
| swap-14 | Kid level: nothing is done at Alice's or Bob's end; a quantum link is not a plan written beforehand (20) | Picture and its limit | PROVEN | P2 (local operation on q1,q2 only); a fixed classical plan cannot violate a Bell inequality, proved in the bell-test lesson | none |
| swap-15 | Lab rows, 24 settings; Guess answer "fully random"; "Exact simulation"; not shown list (60-62) | Model output | PROVEN | Tests run all 24 settings; Guess is computed from the unread state | none |

## Proofs

**P1.** Put |β_ab⟩ = (I⊗X^b Z^a)Φ+ = (|0 b⟩ + (−1)^a |1 1⊕b⟩)/√2. Expanding both sides gives Φ+_01 Φ+_23 = ½ Σ_ab |β_ab⟩_12 |β_ab⟩_03. CNOT 1→2 sends |β_ab⟩ to (|0⟩ + (−1)^a |1⟩)|b⟩/√2, and H on q1 sends it to |ab⟩. So result ab has squared norm 1/4 and leaves |β_ab⟩ on q0,q3. Z^a then X^b on q3 gives X^b Z^a X^b Z^a = ±I on Φ+.

**P2.** Any operation on q1,q2 whose outcome is not told is trace preserving on q1,q2, so it leaves tr_12 of the joint state unchanged. Before it, that reduced state is (I/2)⊗(I/2) = I/4. Equally, ¼ Σ_ab |β_ab⟩⟨β_ab| = I/4.

**P3.** Reading q1 = a and q2 = b in 0/1 leaves q0 in the state of the first pair conditioned on a, and q3 that of the second conditioned on b: a product state for every p. Local gates and classical messages cannot make entanglement from a product state.

**P4.** ρ_p is (I⊗E)Φ+(I⊗E) with E = I with chance (1+3p)/4 and X, Y, Z with chance (1−p)/4 each. Let E sit on q1 and F on q3. (I⊗E)Φ+ = (E^T⊗I)Φ+, so E can be moved to q0, which the protocol never touches. F on q3 commutes with Bob's Pauli fix up to a sign. The output is E^T on q0 and F on q3 applied to Φ+, which is (I⊗FE)Φ+ up to a phase. The product of the two independent errors is again of the same form with p1 p2, because a Pauli error with parameter p keeps each non-identity Pauli's Bloch component with factor p, and the factors multiply. The fidelity of ρ_w with Φ+ is w + (1−w)/4 = (1+3w)/4.

**P5.** The partial transpose of ρ_w has smallest eigenvalue (1−3w)/4, so ρ_w is entangled for w > 1/3. At w = 1/3 it equals (1/6) Σ_s |s⟩⟨s| ⊗ |s*⟩⟨s*| over the six Pauli eigenstates s: each term is (I + n·σ)/2 ⊗ (I + n*·σ)/2 with n* = (n_x, −n_y, n_z), and the average is ¼(II + ⅓(XX − YY + ZZ)). So it is separable; smaller w mixes in I/4, which is separable.

## Source errors and errata

- Pan et al. Eq. (3), p. 3892, prints four plus signs. For the source state Ψ−Ψ− of their Eq. (1) the expansion in the Bell basis has signs +, −, −, + (computed independently and checked on the page image). The lesson does not use Eq. (3).
- Jennewein et al.: the abstract says the value is above the limit by 4.5 standard deviations, the text (PDF p. 5) says 4.6. The lesson quotes only S.
- Comment: Kok and Braunstein, [quant-ph/9907016v1](https://arxiv.org/abs/quant-ph/9907016v1), argue that the state leaving the Pan setup is a mixture that includes photon-pair terms from one source, so it does not give event-ready pairs. The lesson claims only what was seen in fourfold coincidences.
- Errata search, 2026-12-24: Crossref `updated-by`, `relation`, `update-to` and `filter=updates:` for DOIs 10.1103/PhysRevLett.71.4287, .80.3891 and .88.017903 returned none; the APS abstract pages of the first two show no erratum link. The APS page of the third gave no usable text to the script, so that one rests on Crossref. No erratum was found. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git (no license to redistribute); re-fetch from the URL. Text read with `pdftotext`.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | License | Identity | Locations checked |
|---|---|---|---|---|---|---|---|
| zukowski-1993-swapping | https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.71.4287 | PRL 71, 4287 (1993) | 200, 180400 | `634eab8939eed3d0d64d1240ad0609db7c55541793d53f9c20b064246fb8abe1` | © APS, Free to Read | Title and authors, PDF p. 1 | p. 4287 |
| pan-1998-swapping | https://journals.aps.org/prl/pdf/10.1103/PhysRevLett.80.3891 | PRL 80, 3891 (1998) | 200, 146306 | `c881945f55d8e1d03a79f3740681f010ad96ce3edc95b86e64ee17586f65dacb` | © APS, Free to Read | Title and authors, PDF p. 1 | pp. 3892-3893, Eq. (1) and (3) |
| jennewein-2001-swapping | https://arxiv.org/pdf/quant-ph/0201134v1 | arXiv v1 | 200, 206372 | `b17c98373e456aed8329e927cad7a6f94dc1913c1103841748a120b964644212` | arXiv distribution license | Title and authors, PDF p. 1 | PDF pp. 1, 4, 5 |
| horodecki-2009-entanglement | https://arxiv.org/pdf/quant-ph/0702225v2 | arXiv v2 | 200, 2438489 | `b2fd1c1dde109b7b33a8a93105064d20ec911e59e97752f9a572aa3b83975080` | arXiv distribution license | Title "Quantum entanglement", authors | Section III.D, PDF p. 12 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | Author's lecture notes | 200, 7190602 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | Author's free copy | Title page | Section 10.1.1, PDF pp. 71-73: swapping from three pairs and two teleportations |
| none (errata search) | https://arxiv.org/pdf/quant-ph/9907016v1 | arXiv v1 | 200, 57957 | `69cc8dee8f060d49823d19cbc8bc9e64c9815da393fbba028d3d1dd97e1d36f7` | arXiv distribution license | Title of the comment, authors | Whole, 1 page |

APS Letters pages are not reader links: `scripts/check-ref.py` rejects them, so the lesson cites the two papers by journal and page. No free arXiv copy of either was found.

## Independent review, 2026-12-24, revision 841060763b5740dffc2a935d344359bbbd7feb42

PASS. The review is the `Review:` line for this revision on [#118](https://github.com/alinademi/quantum-algos/issues/118).

## Scoped refresh for #644, 2026-12-25, revision 57606578db8407ce165a4a29c690c90b43decbf4

- **Changed input:** only `src/lib/sims/separability.ts`, between `24b414a78cde33798e5032f390fc77b11a477d98` and this revision (checker inputs compared, this report apart). The changes are in `estimate`, `val`, `entry` and `witnessText`, which write the separability lab's readouts.
- **What this lesson uses:** outer, combine and isPpt. Their code is the same.
- **Before and after:** [385-reviewed-labs.mjs](../repairs/385-reviewed-labs.mjs) on both revisions gives the same output for all 24 settings, 7 invalid inputs and the Guess. The output for the seven refreshed lessons has SHA-256 `06fdc89f4507018368a0af4965b7586b04d65a506f7c18854fc458f9d3d8b7c4` on both.
- **Tests:** 9 of 9 pass in `entanglement-swapping.test.ts`. The page loads with no problem at 320, 390, 768 and 1280 px.
- **Layout:** the only layout change since the last record is commit `1b11dce55e54ba242d6e7b7cc0901bbe2534316c`: in `Lab.astro` the link label "Experimental source" became "Data source". It shows only when a lab has a `source`, and this lab has none.
- **Claims:** none changed. The lesson was not read again.
