# partial-measurement: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers in the first table refer to `src/content/stops/partial-measurement.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), section "Partial measurement", read only after the attack below.

**Verdict:** FIX. No wrong number. Two P2, both fixed: the kid level said that the odds of the kept strings grow while they "keep their amplitudes", and the Guess named a setting that the lab does not have.

**Scope (curriculum):** measure one qubit of many and work out the odds and the state left behind. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| pm-01 | The chance of a result is the sum of abs(amplitude)^2 over the strings that match it (2, 3, 30, 38 to 42) | Theorem; ideal standard measurement, unit pure state | PROVEN, SOURCE-VERIFIED | 500 random complex states, n = 2 to 5, any qubit: gap below 1e-15 | P1; Watrous p. 50 (PDF p. 56); Aaronson p. 38 | none |
| pm-02 | After it only those strings are left, divided by the square root of the chance (3, 6, 32, 44) | Ideal projective update, chance above 0 | PROVEN, SOURCE-VERIFIED | A result with chance 0: the page excludes it at the engineer level, and the answer says "possible result" | P1; Watrous pp. 50, 51 (PDF pp. 56, 57) | none |
| pm-03 | "Strings that do not match are dropped; the odds of the others grow"; "the strings left keep their amplitudes" (18, 22) | Same rule in plain words | FALSE together | The odds are the squared amplitudes: 0.36 becomes 0.6, not 0.36 | P1 | F1 |
| pm-04 | Equal 00 and 11: 0 or 1 with equal chance; 0 leaves only 00 (20) | Worked example | PROVEN | none broke | P1 | none |
| pm-05 | The other qubits can stay in superposition (6, 32) | Existence | PROVEN | "Can" is needed: with 00 and 11 the other qubit does end in one string | P1, pm-04 | none |
| pm-06 | No string is picked until you measure, in standard quantum theory (22) | Interpretation, named as such | FALSE for a lone string | The state 000 always gives 000 | P1 | F3 |
| pm-07 | 0.36, 0.48, 0.48, -0.64: q0 gives 0 with 36%, 1 with 64%; 0.6, 0.8 and 0.6, -0.8 are left (30, 32) | Worked example | PROVEN | Exact fractions: 9/25 and 16/25; the signs hold. The total 0.36 equals the first amplitude, so a reader with the wrong rule gets the right number | P1 | F3 |
| pm-08 | Qubits set up on their own: the rest is left as it was, whatever q0 gives (32) | Product state | PROVEN | Complex phases, a certain qubit | P2 | none |
| pm-09 | P_r is a projector on qubit k; the odds are the squared length of P_r psi; with qubit k first, the rest is left in phi_r over its length (38 to 44) | Theorem | PROVEN, SOURCE-VERIFIED | Middle qubit, not only the first | P1; Watrous p. 50 (PDF p. 56) for the state left, p. 82 (PDF p. 88) for the projector on one system | none |
| pm-10 | The example with sqrt 3, -1, i, 1 over sqrt 6: 2/3 and 1/3, and the two states left (46) | Worked example | PROVEN, SOURCE-VERIFIED | Own complex numbers: 0.6667, (0.8660, -0.5) and 0.3333, (0.7071 i, 0.7071) | Watrous p. 51 (PDF p. 57) | none |
| pm-11 | Relative phases survive (48) | Theorem | PROVEN | The factor is real and positive | P1 | none |
| pm-12 | Qubit k first, then the rest, gives x with chance abs(alpha_x)^2 (49) | Theorem, chance of x_k above 0 | PROVEN | Zero branches; any order | P1 | none |
| pm-13 | The rest is left the same for all possible results, up to a phase, exactly when the state is a product across the cut; else it is entangled (50) | Theorem, both directions | PROVEN | 500 states, 323 of them products, some with a certain qubit: no mismatch with the 2 by 2 minors | P2 | none |
| pm-14 | Averaged over the result, any measurement on the rest has the same statistics; no message (51) | Theorem | PROVEN | Off-diagonal entries too, not only the odds: gap below 1e-15 | P3 | none |
| pm-15 | An entangled part has no state vector of its own (52) | Theorem, pure whole | PROVEN | A product part does have one; the page says "entangled" | P3; Watrous pp. 52, 53 (PDF pp. 58, 59) says only that state vectors give no general way to describe one part | none |
| pm-16 | Lab text, cards, dots, Guess (56 to 59) | Samples of the ideal model | PROVEN; tested | See Lab | Lab | F2 |

## Proofs

**P1.** P_r keeps the strings with bit k = r. P_0 and P_1 are projectors, orthogonal to each other, and add up to the identity. The kets are orthonormal, so the squared length of P_r psi is the sum of abs(alpha_x)^2 over x_k = r; the two add up to 1. If it is p > 0, P_r psi / sqrt p has length 1, and every kept amplitude is divided by the same positive number. A later full measurement gives x with chance p abs(alpha_x)^2 / p. If p = 0, every alpha_x in the sum is 0. For several qubits, use the product of their projectors: it keeps the strings that match all the results, and the same lines hold.

**P2.** Write psi = 0 phi_0 + 1 phi_1 with qubit k first. If psi = (a_0 0 + a_1 1) b, then phi_r = a_r b, so each possible result leaves b up to a phase. Other way: if one phi_r is 0, psi is a product. If both are not 0 and phi_1/abs(phi_1) = e^(ig) phi_0/abs(phi_0), then phi_1 = c phi_0 and psi = (0 + c 1) phi_0, a product. A pure state that is no product across the cut is entangled across it, by definition.

**P3.** The state of the rest is rho = sum over r of phi_r phi_r*. After the measurement, not told the result, it is the sum of p_r times (phi_r/sqrt p_r)(phi_r/sqrt p_r)*, the same matrix, and rho fixes the odds of every measurement on the rest. If rho were one ket, phi_0 and phi_1 would be along one line, and by P2 psi would be a product.

## Lab

Old page, in Chromium: the 3 states and 3 qubits (9 cases, 18 cards). State line, each row (string, amplitude, chance, after), sum, state left, predicted counts and the full plot of 200 copies were compared with a separate script. No difference. The sums of the rounded chances match the rounded totals in all 18 cards. In 1,800 copies no string with chance 0 came up. The same on the new build: no difference.

Mutation script: 249 changes, 62 not seen. After the new tests 29 of 247 are left, and none can change a number on the page: tests against a limit with "below" changed to "at most" or the like, where no value sits on the limit or both sides give the same (19); an inner product or a minimum with its two sides swapped, where only the size or the real part is used (3); special cases for chance 0 that the general line also gets right (2); the test for "=" or "≈" before a root, where one half is enough for every root on the page (2); and the branch with the words "a phase", which real amplitudes cannot reach (3). The texts of the cards, the plot labels and the "full" line were built in the page, where no unit test saw them. They are now in the lab file, wording unchanged, and tested.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `partial-measurement.mdx:22` | "Keep their amplitudes" against "the odds of the others grow" | 409d45eb71a037271ef560720de60ba097a32ae7 |
| F2 | P2 | `src/lib/sims/partial-measurement.ts:282` | "The uneven signed preset" is no label in the lab (it is "Uneven, with a minus sign"); "Square and add 0.36 and 0.48" can be read as the square of the sum, and "amplitudes whose first bit is zero" is about strings. Texts and edges without tests | e851195e67d0e5ca7f7e97fb7d3d466004f1ac39, 4f9821142aa5fba73aca094abfe092962612ad6d |
| F3 | P3 | `partial-measurement.mdx:22, 30, 44` | The lone string; the total that equals the first amplitude; the answer speaks of "some qubits" but the engineer level only did one | 409d45eb71a037271ef560720de60ba097a32ae7, fd9c9055be0acf6d70583ed84438ca38e527c491 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for both. Copies are kept outside git; the same URLs return them.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1, 498 pages | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 55 to 58 |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | 260 pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 38, section 5.3, eq. (5.1) |

## Not checked

- The MS Katas page named in the curriculum (the lesson does not link to it). Native screen readers (#587).

## Changed claims, 2026-12-25, revision 4f9821142aa5fba73aca094abfe092962612ad6d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| pm-03b | The strings left still have amplitudes, all scaled up by the same factor (kid) | PROVEN | P1: the factor is 1/sqrt p, at least 1 |
| pm-06b | When several strings have an amplitude, none is picked until you measure, in standard quantum theory (kid) | Interpretation, named as such | Watrous PDF p. 55: the vector gives chances, not a string |
| pm-07b | It is only by chance that the total 0.36 equals the first amplitude (student) | PROVEN | 0.48 and 0.64 in place of these give 0.64, not 0.48 |
| pm-02b | For several measured qubits: keep the strings that match all the results (engineer) | PROVEN | P1, last line |
| pm-16b | Guess: in "Uneven, with a minus sign", q0 gives 0 with 36%: 0.1296 + 0.2304 = 0.36 | PROVEN | P1, exact fractions 9/25 |

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the answer needed "projective", "normalized" and "register", explained nowhere before the engineer level (P2); "superposition" was used with no basis (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| pm-01b | An ideal 0 or 1 measurement of some qubits of a group in a pure state: a possible result has the sum of \|amplitude\|² of the strings that match, and only those are left, rescaled (answer, description) | PROVEN | P1. A pure state has length 1, so "normalized" is not lost |
| pm-17 | The other qubits can stay in a superposition of several strings; in the example, of 00 and 11 (myth, student) | PROVEN | 0.6 and 0.8 are both not 0 |

Lab unchanged; one test now holds a whole text (`bfdcd2a14c026082c772aa1b7a7c617394f2ddd8`). Script: 247 changes, 29 not seen, the same as above. A second script put a mark at the end of every text piece of the sim, one at a time. 90 pieces, 2 not seen at first: the global phase text is now tested whole; "a phase" is for complex states, and the lab has only real ones.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `b209d91bba50982627c79101751e455771d0ba47`. "All scaled up by the same factor" was not true for a sure result, whose factor is 1 (P3).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| pm-20 | The strings left have amplitudes all scaled up by the same factor (kid) | FALSE | A result with chance 1 leaves them as they were |
| pm-20b | They are all scaled by the same factor, the normalization factor (kid) | PROVEN | P1: 1/√(chance) |
| pm-21 | Lab names: q0, q1 and q2 are the three qubits, \|ψ⟩ is the state of all three (kid) | Definition | The lab |

Lab unchanged. `mutall.mjs`, with `batch-03-regressions.test.ts`: 247 changes, 29 not seen. A new script then ran each unseen change for each start state and each measured qubit, with up to 200 copies, and compared all chances, texts, draws and dot places with those of the real lab. None differed. So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: pm-15 (the source says only that state vectors give no general way to describe one part; the theorem is P3, so the status is PROVEN), pm-09 (the projector is on printed p. 82), and printed pages for pm-01, pm-02 and pm-10. Watrous: the printed page is the PDF page minus 6. Aaronson: the same page.

## Changed claims, 2026-12-25, revision 9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf

Fixed in `9c1efdcf72dbddb7f1bf2c5404d13b54964ff7cf`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| pm-20c | The strings left are all divided by the same number, the normalization factor (kid) | PROVEN | P1: the number is √(chance), as the lab shows it, for example √0.36 = 0.6. pm-20b gave the inverse, 1/√(chance), which the lab does not show |

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The cited pages whose rows had been corrected were opened again. Small errors were planted in the lab code, one at a time, to see if its tests fail.
