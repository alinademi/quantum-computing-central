# interference: adversarial audit (#651)

[Issue #651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited 2026-12-25 at commit 3b790ae0b47b85df68274a613571dbe073d9abd7. Line numbers refer to `src/content/stops/interference.mdx` at that commit. Earlier audit: [batch-03](../batch-03.md), read only after the attack below.

**Verdict:** no wrong formula or number. Three P2 (conditions missing in the description, two terms never explained, a sentence on partial records that is false at a fixed phase) and P3s, all fixed on the issue branch.

**Scope (curriculum):** amplitudes add or cancel, so two ways to one outcome can wipe it out. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| in-01 | Two ways to a result: amplitudes add and can cancel (2) | Stated with no condition | FALSE | Two ways with orthogonal records: chances add, 1/2 at every phase | P2 | F1 |
| in-02 | Coherent, indistinguishable ways: amplitudes add, chance is the squared size of the sum, the phase decides (3, 6, 19, 31, 33) | Discrete outcome, no record, fixed phase | SOURCE-VERIFIED for the sum rule and the squared size; the conditions and the consequences PROVEN | Looked for a record or random phase that keeps the claim: none; the conditions are needed | Aaronson p. 23 (PDF p. 23); Vazirani 0.1, p. 2 (PDF p. 2); P1, P2, P3 | F2 (terms) |
| in-03 | Two ways can make a result impossible though each alone gives it (6, 19) | φ = 180° for result 0 | PROVEN | Exact values 1/2 and −1/2; each alone 1/4 | P1 | none |
| in-04 | Pond picture and its two breaks (17, 21) | Analogy | PROVEN for equal heights | A bump of 2 and a dip of 1 do not go flat | 2 − 1 = 1 | F5 |
| in-05 | Amplitudes 0.71; each way 0.5; alone 25% with half lost; 50% if chances add (27, 29) | Blocked way: amplitude set to 0, not renormalized | PROVEN | Renormalizing would give 50%; the text says the qubit is lost | P1 | none |
| in-06 | φ = 0: always 0; φ = 180°: swapped (31) | Ideal | PROVEN | 360 other degrees tried: no other certain setting | P1 | none |
| in-07 | A perfect record gives 50% at every φ; nobody has to read it (33, 55) | Orthogonal record states | PROVEN | 20,000 random pairs of record states and phases | P2 | none |
| in-08 | A global phase changes nothing (33, 53) | Any φ | PROVEN | Random phases | Common factor of modulus 1 | none |
| in-09 | ⟨x\|HP(φ)H\|0⟩ = ½(1 + (−1)^x e^(iφ)) as a sum over two paths (39-43) | Exact | PROVEN; SOURCE-VERIFIED path rule | 20,000 random φ | P1; Aaronson p. 23 (PDF p. 23) | none |
| in-10 | P(x) = ½(1 + (−1)^x cos φ), cos² and sin² forms (45-51) | Exact | PROVEN | As in-09 | P1 | none |
| in-11 | \|a + b\|² = \|a\|² + \|b\|² + 2Re(āb); the two interference terms are opposite (51) | a, b complex; unitary circuit | PROVEN | Dropping the bar fails for a = b = i: 2Re(ab) = −2, not 2 | P1 | none |
| in-12 | HP(φ)H = e^(iφ/2) R_X(φ); final state (53) | R_X(φ) = e^(−iφX/2) | PROVEN | Entrywise on 20,000 φ | P4. R_X was not defined on the page | F4 |
| in-13 | "Partial distinguishability reduces the interference instead" (55) | Any overlap c | FALSE at a fixed phase | c = i/2, φ = −90°: chance of 0 is 0.75 with the partial record, 0.5 with none. The interference term grew from 0 to 0.25 | P2 | F3 |
| in-14 | Lack of a readable record alone does not guarantee coherence (55) | Random φ | PROVEN | Uniform φ: mean of cos φ is 0 | P3 | none |
| in-15 | Lab: arrows, lengths, chances, shots, sentences, Try this steps, Guess (59-66) | Sampled from the ideal model | PROVEN against own numbers | See Lab | Lab | F6 |

## Proofs

**P1.** H has entries ⟨x\|H\|m⟩ = (−1)^(xm)/√2. The path through m has amplitude (−1)^(xm) e^(iφm)/2, size 1/2, alone 1/4. The sum is ½(1 + (−1)^x e^(iφ)), and ¼\|1 ± e^(iφ)\|² = ¼(2 ± 2cos φ). For any a, b: \|a+b\|² = (ā + b̄)(a + b) = \|a\|² + \|b\|² + āb + (āb)̄. The two results sum to 1 and the plain terms sum to 1, so the interference terms sum to 0.

**P2.** Let path m leave a record in the unit state r_m, c = ⟨r_0\|r_1⟩. For result x the record vector is ½(r_0 + (−1)^x e^(iφ) r_1). Its squared norm is ½ + (−1)^x ½Re(e^(iφ)c). The last term has size at most ½\|c\|, reached when e^(iφ)c is real. For c = 0 it is 0 at every φ. No step reads the record.

**P3.** If φ is uniform on the circle and independent of the rest, the mean of cos φ is 0, so the mean of P(x) is ½, with no record.

**P4.** P(φ) = e^(iφ/2) e^(−iφZ/2) and HZH = X, so HP(φ)H = e^(iφ/2) e^(−iφX/2). Since X² = I, e^(−iφX/2) = cos(φ/2) I − i sin(φ/2) X, and on \|0⟩ this is cos(φ/2)\|0⟩ − i sin(φ/2)\|1⟩.

## Lab

The page was driven in Chromium at all 361 phases: both chances, both arrow lengths, the spoken text and the shot counts (within 5.5 deviations) agree with own formulas. On the audited build and on the build of the fixes: no difference. No console error.

A script then changed each condition, comparison, + - * /, index, real or imaginary part, order of two arguments and text of the sim, one at a time, and ran the unit tests (this lab, and batch-03-regressions in the second run). 157 changes: 30 were seen by no test at first, 23 at the end. One of the closed ones would let a random draw of exactly 0 land on an impossible result. The 23 left cannot change what the page shows: two cleaning steps that do the same work twice, products in the other order, the conjugate of a real number, edges that no whole degree reaches (0.5% and 99.5% exactly), the first guess of a layout search, and the fixed key of the Guess. The page check in Chromium (320, 390, 768 and 1280px, light and dark, text at 100% and 200%, all three levels, axe WCAG 2.2 AA tags) found no problem on the build of the fixes.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | line 2 | in-01. The myth of the same page needs the condition. | d76898f74ddad2f08c0897f3751800245dede56d |
| F2 | P2 | lines 3, 19, 31 | "Coherent" and "indistinguishable" were used at every level, also for kids, and explained nowhere; "cross term" stood in the answer unexplained. | d76898f74ddad2f08c0897f3751800245dede56d: plain words for kids, both terms defined for students, the answer without "cross term". |
| F3 | P2 | line 55 | in-13. | d76898f74ddad2f08c0897f3751800245dede56d: the exact bound ½\|⟨r_0\|r_1⟩\|. |
| F4 | P3 | line 53 | R_X was not defined on the page or in Needs. | d76898f74ddad2f08c0897f3751800245dede56d |
| F5 | P3 | line 17 | in-04. | d76898f74ddad2f08c0897f3751800245dede56d: "an equally deep dip". |
| F6 | P3 | `interference.test.ts` | See Lab. | a963df5e35f35ef9d5bcf89b545f70bf003fdfe1 |
| F7 | P3 | `docs/references.md` | The Vazirani link named section 0.3 (superposition). The two-ways argument is section 0.1, pages 1 and 2. | d76898f74ddad2f08c0897f3751800245dede56d |

## Changed claims, 2026-12-25, revision a963df5e35f35ef9d5bcf89b545f70bf003fdfe1

| ID | New claim | Status | Evidence |
|---|---|---|---|
| in-01b | When nothing tells two ways to a result apart, their amplitudes add, and can cancel (2) | PROVEN from the rule in in-02 | P1, P2 |
| in-02b | Ways in step (coherent), nothing records which: amplitudes add; the phases decide if the chance is above, below or equal to the sum of the separate chances (3) | PROVEN | P1: ½cos φ is positive, negative or 0 |
| in-02c | Indistinguishable: nothing anywhere records which one it was. Coherent: the angle between the ways is the same in every run (31) | Definitions; both needed | P2 (record), P3 (angle) |
| in-13b | A partial record keeps an interference term of size at most ½\|⟨r_0\|r_1⟩\| (55) | PROVEN | P2; 20,000 random cases |
| in-14b | φ random from run to run, spread evenly: the term averages to zero (55) | PROVEN | P3 |
| in-12b | R_X(φ) = cos(φ/2) I − i sin(φ/2) X, X swaps \|0⟩ and \|1⟩ (53) | PROVEN | P4 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Title and authors were read in each body. Copies are kept outside git; the same URLs return them.

| Key | URL | SHA-256 | Places checked |
|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | PDF p. 22, 23, section 3.3: product along a path, sum over paths, cancelling; 3.3.1 global and relative phase |
| vazirani-2009-cs294 | https://people.eecs.berkeley.edu/~vazirani/s09quantum/notes/lecture1.pdf | `7aad17d5a269dd498197df26ded513d59126afcf50348fd45d01f232bfa555e8` | PDF p. 1, 2, section 0.1: more ways, less chance; amplitudes add |

## Not checked

Native screen readers (#587). No errata search: textbook facts, the same in two sources.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the kid text let a bump and any dip cancel (P2, a condition dropped); the myth used two terms before they are explained (P2); "ideal" was missing at two levels (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| in-01c | When two ways to a result stay in step and nothing tells them apart, their amplitudes add, and can cancel (description, myth) | PROVEN from the rule in in-02 | P1, P2, P3 |
| in-04b | A bump and an equally deep dip cancel, for the pond and for the amplitudes (kid) | PROVEN | a + b = 0 only when b = −a |
| in-02d | Coherent means that the ways stay in step: the angle between them is the same in every run (student) | Definition | P3 shows why it is needed |

Lab unchanged. Script, with `batch-03-regressions.test.ts`: 157 changes, 23 not seen, the same as above. A second script put a mark at the end of every text piece of the sim, one at a time. 50 pieces, all seen.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| in-20 | In the lab one Hadamard gate opens the two ways and a second one joins them; the turn of the way through 1 is the phase φ (kid) | PROVEN | in-09: HP(φ)H |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 157 changes, 22 not seen. A new script then ran each unseen change at all 361 phases and for boxes 60 to 600 px wide, and compared all chances, texts, draws and dot places with those of the real lab. None differed. The case where several column counts give dots of the same size has a test now (`cedbfb387f152d04418fc69645631216d338e105`). So these changes were tried, not only read.

The cited page of every source row above was opened again on 2026-12-25. Corrected: in-02. The sources hold the sum of the amplitudes and the squared size, not the conditions "in step" and "no record", which P2 and P3 prove. In both notes the printed page is the PDF page.

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The cited pages whose rows had been corrected were opened again. Small errors were planted in the lab code, one at a time, to see if its tests fail.
