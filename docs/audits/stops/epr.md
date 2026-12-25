# epr: adversarial audit

Ticket [#651](https://github.com/alinademi/quantum-computing-central/issues/651). Audited commit `3b790ae0b47b85df68274a613571dbe073d9abd7`, 2026-12-25. Line numbers are at that commit; later fixes move lines. The earlier audit is [batch 03](../batch-03.md). It was read only after the attack below.

L = `src/content/stops/epr.mdx`, S = `src/lib/sims/epr.ts`, C = `src/components/tools/EprPairs.astro`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| ep-01 | The 1935 argument: a sure prediction without disturbance means a real value; the far particle is not changed; so both values are real; no state has both; so the theory is incomplete (L2, L3, L20, L32, L34, L48) | History and logic | SOURCE-VERIFIED | Looked for a premise that is told as a fact. The page says "they argued", "they assumed" and "by EPR's argument" each time | Fine, §1.2 and its list of key features |
| ep-02 | The two quoted premises and the quoted last sentence (L48, L58) | Quotation | SOURCE-VERIFIED | Fine quotes all three, from pp. 777 and 780. His copy of the last one has no commas | Fine §1.2 (premises), §1.3 (last sentence) |
| ep-03 | The separate real state of the far particle is "assumed but not stressed" (L48) | History | SOURCE-VERIFIED | "two critical assumptions, although they do not call special attention to them" | Fine §1.2 |
| ep-04 | They did not dispute the predictions and gave no new theory (L6, L34, L58) | History | SOURCE-VERIFIED | The paper says only that it believes such a theory is possible | Fine §1.2, §1.3; batch 03, full paper |
| ep-05 | h δ(x1 − x2 + x0) = ∫ e^{(2πi/h)(x1−x2+x0)p} dp; x1 − x2 = −x0, p1 + p2 = 0; these commute (L42 to L46) | Theorem; formal, distributions | PROVEN | Signs and the factor h worked out again | Proof 1. The page calls it idealized and not normalizable |
| ep-06 | They wrote it as this integral (L46) | History | SOURCE-VERIFIED | The 1935 paper was not read again. Batch 03 read eq. (9) in a scan. Reid et al., eq. (3), PDF p. 4, gives the same function with x0 of the other sign, which only renames the constant | [Batch 03](../batch-03.md), EPR rows |
| ep-07 | Bohm's spin version, 1951 (L18, L28, L50) | History | SOURCE-VERIFIED | Textbook of 1951, §§22.15 to 22.18; the 1957 paper with Aharonov came later | Fine §3.1 |
| ep-08 | H on qubit 0, then CNOT, on 11 gives the singlet; same form along every axis (L50 to L56) | Theorem | PROVEN | 5,000 random complex unitaries U: U ⊗ U keeps it up to a phase | (U ⊗ U) multiplies \|01⟩ − \|10⟩ by det U |
| ep-09 | Axes θ apart: both up, or both down, with ½ sin²(θ/2) each; same axis always opposite; each side alone 50/50 (L30, L56) | Theorem; ideal | PROVEN | 5,000 random pairs of axes | Proof 2 |
| ep-10 | ⟨σz⟩² + ⟨σx⟩² ≤ 1, so none is sure of both (L20, L34, L56) | Theorem; pure or mixed qubit | PROVEN | 5,000 random complex states | Bloch vector length ≤ 1 |
| ep-11 | Four equal cards give every joint chance for Z and X (L58; C note) | Theorem | PROVEN | All four settings, with fractions | Same axis [0, ½, ½, 0], other [¼, ¼, ¼, ¼] for both |
| ep-12 | Bell 1964: no local theory with independent settings matches the singlet at all angles (L22, L58; C note) | Theorem | PROVEN | Any three axes 120° apart: chance of opposite results 1/4, cards give at least 1/3 | Proof 3 |
| ep-13 | Kid and student levels cover "the idea of hidden variables" (curriculum) | Scope | FALSE | The kid level never said that the missing part could be hidden answers; it only ruled them out. The student level named hidden variables without a meaning or a limit | Findings F1 and F2 |
| ep-14 | Bell tests rule out preassigned answers "when the question choices are independent of those answers" (L22) | Condition | FALSE | Locality was missing. If Bob's particle learns Alice's question, preset answers for each question pair fit everything | Finding F1 |
| ep-15 | "No qubit state gives sure results for both" (L34), with no reason at that level | Reason | FALSE (P2) | The key step of the argument could not be followed there | Finding F2 |
| ep-16 | Lab: counts, chances, texts; Guess "Never" | Sampled and exact | PROVEN | See Lab | Lab |

## Proofs

1. Put q = p/h. Then ∫ e^{2πiuq} h dq = h δ(u), u = x1 − x2 + x0. Multiplying δ(u) by x1 − x2 gives −x0 δ(u). For each p the wave is e^{ip x1/ħ} e^{−ip x2/ħ} times a constant, with p1 = p and p2 = −p, so p1 + p2 = 0. [x1 − x2, p1 + p2] = iħ − iħ = 0. A state that is an eigenstate of both x2 and p2 would give [x2, p2]ψ = 0, against iħψ.
2. Turn both spins so that Alice's axis is Z; the singlet keeps its form. She gets up with chance 1/2, and Bob is then sure of down along her axis. Along an axis θ away, up has chance sin²(θ/2) for that state. So both up has chance ½ sin²(θ/2). The other cases follow by symmetry. The sum over Bob's results is 1/2 for every θ.
3. Take one shared card that fixes both sides' answers for three axes 120° apart. Same axis always opposite forces Bob's answers to be the opposite of Alice's. Among her three answers two are equal, so for at least 1 of the 3 pairs of different axes the results are opposite: chance at least 1/3 on average. The singlet gives cos² 60° = 1/4 for each. A mix of cards, with odds that do not depend on the axes, averages, so it cannot fit.

## Source manifest

| Key | URL | Version | Read | SHA-256 | HTTP | Places checked |
|---|---|---|---|---|---|---|
| fine-2017-epr | https://plato.stanford.edu/entries/qt-epr/ | page as served | 2026-12-25 | `ceae9cf2922bcc68ef4a5894a99140483769e67a6da9a736ad34d4de4240feca` | 200 | Reader link `#ArguText` opens §1.2; also §1.3 and §3.1 |
| not in the registry, used for ep-06 only | https://arxiv.org/pdf/0806.0270 | arXiv:0806.0270v2, 19 Dec 2008 (Reid et al., The Einstein-Podolsky-Rosen paradox) | 2026-12-25 | `70c6fd1b5ae4893e85eeee2dfd99579f41fdcb2268d394b15655c937cf68a003` | 200 | §II, eq. (3) |

Copies are not committed. Fetch them again from the URLs. The 1935 and 1964 papers were not read in this audit. The CERN copy of the 1964 paper answered with a robot check, and it was left alone; the scans that batch 03 links were not opened again.

## Lab

Chromium, before and after the fixes: all 8 settings (two sources, two axes for each side), filled to 600 pairs. Chances and texts matched the table above; same axes gave 0 equal results out of 600. No console errors.

The readout was built in C, where no test could see it. It is now built in S, wording unchanged (`cb1de84d6a551270e0fb46bb3b86df055817b8cb`), and compared with whole texts written by hand, on uneven counts.

`mutall.mjs` changed one condition, sign, index, call, argument order or text of the lab file at a time, in a copy. Before: 27 of 90 changes went unseen. After: 23 of 128. What is left was judged by reading: float dust limits, order in a product, `conj` on axis states that are real, the choice between two sources whose odds are equal (ep-11), and words inside the Guess text. The choice of source for the draws is now tested by the number of random draws.

## Findings

- **F1, P2, L20, L22, fixed in `c0ad8d834901934046e790820f35f84b2b8ff3b0`.** Scope item missing at kid level, and the no-signal condition missing.
- **F2, P2, L34, fixed in `77e224e62fedc5eed708377a94fbb7bdc69da93a`.** The step "no state is sure of both" had no reason, and hidden variables no meaning and no limit.
- **F3, P3, L6, S118, fixed in `fd55d7555ca803b0912e837115aebbac2ab3860a`.** "No quantum state includes them" read as if no state had even one of the values. The Guess reason now names the lab setting.

## Changed claims, 2026-12-25, revision dbeae183b0115fe3de5ef9bbc04eaab4cd371f53

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ep-17 | One idea for the missing part, not given in the 1935 paper: each particle carries hidden answers to both questions (kid) | SOURCE-VERIFIED | Fine §1.3: the paper says only that a complete theory is believed possible; batch 03 read the paper |
| ep-18 | Such answers cannot explain all Bell test results, if no signal passes and the questions are picked independently of them (kid, student) | PROVEN | Proof 3 for the theory; the tests are in [bell-test](bell-test.md) |
| ep-19 | If Bob's Z result is sure, his X result is up or down with chance half each (student) | PROVEN | ⟨σz⟩ = ±1 and ep-10 give ⟨σx⟩ = 0 |
| ep-20 | Hidden variables are values that the pair carries and the quantum state leaves out; for Z and X alone a pair with hidden answers copies the quantum results (student) | PROVEN | Definition; ep-11 |
| ep-21 | By their test two values are real at once, and no quantum state includes both (myth) | SOURCE-VERIFIED | Fine §1.2; Proof 1 |

## Not checked

No screen reader run (#587). The original papers of 1935, 1951, 1957 and 1964 were not read again.

## Changed claims, 2026-12-25, revision 8e16b140f3624347957f93c864295e8ed7c39890

The lessons from interference to bell-test were read again as one set, at each level, and against the ten lessons before them. Found: the student text said "local models" and "settings", not explained there (P2); kids never met the term "hidden variables" from the Scope (P3); "always opposite" was told with no "ideal" (P3). Text commit: `6e72e0be9935e894346fd9e88cb43f39c5f77717`.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ep-18b | The Bell test rules out such models, if no signal can pass between the two sides and the axes (questions) are picked independently of the hidden variables (answers) (kid, student) | PROVEN | Proof 3 for the theory; the tests are in [bell-test](bell-test.md) |
| ep-17b | The hidden answers that a particle carries are called hidden variables (kid) | Definition | ep-20 |
| ep-22 | Along the same axis the results are always opposite in the ideal case (kid, student) | PROVEN | ⟨Ψ⁻\|σ_n ⊗ σ_n\|Ψ⁻⟩ = −1 |

Lab unchanged; the Guess is now tested whole (`bfdcd2a14c026082c772aa1b7a7c617394f2ddd8`). `mutall.mjs`: 128 changes, 21 not seen, for the reasons above. A second script put a mark at the end of every text piece of the sim, one at a time. 42 pieces, 3 not seen at first; the one left is an inner key where both sources give the same odds.

## Changed claims, 2026-12-25, revision e4ba9eb3359f564047f492d4d2f90d2e663e1855

Found: the lab, the Guess or their note used names that the kid text did not give (P2). Text commit: `c9b457b07fd373a5a1ea628d50b14004b089a66b`. The note under the lab said "no local hidden-answer model with settings independent of the hidden variables"; it now says this in plain words, with both conditions.

| ID | Claim | Status | Evidence |
|---|---|---|---|
| ep-23 | Lab names: a quantum pair starts in the singlet state, a pair with hidden answers with a card of set answers; "up or down?" is Z, "east or west?" is X, and the lab writes the X answers as up and down too, along the arrow of the detector (kid) | PROVEN | The lab: up on X points right, here east |
| ep-24 | With more axes, no such cards can match quantum theory at every angle, if no signal can pass between the two sides and the axes are picked independently of the cards (note) | PROVEN | Proof 3 |

`mutall.mjs`, with `batch-03-regressions.test.ts`: 128 changes, 19 not seen. A new script then ran each unseen change at all 8 settings, and compared all chances, texts, draws and dot places with those of the real lab. None differed. Two cases have tests now: a result with chance 0 for a draw of exactly 0 (`cedbfb387f152d04418fc69645631216d338e105`), and "Every time", which is said only when no pair had equal results (`c14a03c282262004e6b5a0fce892c2b583a5a52c`). So these changes were tried, not only read. The sentence above, that what is left cannot change a page, was written after reading the list, not after trying it.

The cited page of every source row above was opened again on 2026-12-25. Corrected: ep-06 now names the page. ep-02 now says which section holds which quote. The two web pages of the Stanford Encyclopedia have sections, no pages.

## Independent review, 2026-12-25, revision 40243891e10e023d38a7cfa87237778251a8a3ea

PASS. The review is the `Review:` line for this revision on [#651](https://github.com/alinademi/quantum-computing-central/issues/651). The lab output was checked at every setting. Small errors were planted in the lab code, one at a time, to see if its tests fail.
