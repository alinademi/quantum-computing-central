# no-signaling: adversarial audit (#653)

[Issue #653](https://github.com/alinademi/quantum-computing-central/issues/653). Audited 2026-12-25 at commit 8408b96ce9343b4fce96b9fb42055488754c00fa. Line numbers refer to `src/content/stops/no-signaling.mdx` at that commit. Earlier audit: [batch-04](../batch-04.md), read only after the attack below.

**Verdict:** the theorem holds for every shared state and every action on one side, and all numbers hold. Three sentences said that the link shows only if Alice sends, which is too strong; the student level proved one case and never gave the general rule. Both are fixed.

**Scope (curriculum):** an unread local measurement or any local trace-preserving operation leaves the other side unchanged; a selected result can change its odds. Present at all three levels after the fix.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| ns-01 | Any physical action by Alice alone, averaged over its results, leaves every measurement of Bob unchanged (2, 3, 6, 18, 28, 36-52) | Theorem; any state of A and B, any CPTP map on A, nothing sent | PROVEN; SOURCE-VERIFIED | 500 random mixed states with sizes 1 to 3, random maps that also change the size of A, 1 to 4 results: largest change 7e-16 | P1; Aaronson 6.1.3, PDF p. 49, for a shared entangled pure state, proof left as homework; Watrous 9.4, PDF p. 286 (280), the remark; the general claim rests on P1 | F1 |
| ns-02 | So entanglement alone sends no message, at any speed (3, 18) | Consequence | PROVEN | Tried actions that depend on Alice's result, and extra systems on her side: both are maps on her side | P1 | none |
| ns-03 | Every such action has Kraus operators with ΣK†K = I (42) | Standard theorem | SOURCE-VERIFIED | none needed | Watrous 10.3, statements 1 and 3, PDF p. 317 (311) | none |
| ns-04 | Keeping one of her results can change Bob's conditional state (52) | Theorem | PROVEN | Largest change seen in ns-01 for one kept result: 0.38 | P2 | none |
| ns-05 | Bell pair: matching 0/1 results, each side a fair coin (16, 26) | Born rule | PROVEN | By hand | P2 | none |
| ns-06 | 0/1 or +/− by Alice leaves Bob the same mixed state I/2; without her measurement too (28, 54) | Theorem | PROVEN | By hand | P2 | none |
| ns-07 | Her basis u leaves Bob in the conjugate ket, chance 1/2 each (54, 56) | Theorem | PROVEN | 300 random complex bases; dropping the conjugate fails for the Y basis | P2 | none |
| ns-08 | Z with Z and X with X always match, Y with Y never; Z with X is 50/50 (56) | Example | PROVEN | By hand | P2 | none |
| ns-09 | The joint odds do not depend on who measures first (56) | Theorem | PROVEN | Operators on A and on B commute | P1 | none |
| ns-10 | "Shows only when Alice tells Bob her results", "needs her record" (18, 30, 56) | Physics | FALSE as written | Counterexample: Bob phones Alice, or both write to a third person. The link shows, and Alice never sent anything | The myth answer (6) has it right: both sides compare | F2 |
| ns-11 | "Correlations that break Bell inequalities still send no signal" (56) | Theorem | FALSE as written, true for quantum ones | Counterexample: Alice always answers 0 and Bob answers x AND y. This wins CHSH every time, and Bob learns x when y = 1 | P1 | F3 |
| ns-12 | Standard teleportation sends two classical bits (56) | Fact | PROVEN | Per qubit | [teleportation](teleportation.md) | none |
| ns-13 | The coin-list picture and where it breaks (20) | Picture | PROVEN | Copied lists always match; the qubits match always, never or half the time, by the two bases (ns-08) | P2 | none |
| ns-14 | Lab and Guess: still 50/50 (60) | Sampled from ideal model | Tested | See Lab | Lab | F4 |

## Proofs

**P1.** Let K_a act on A with ΣK_a†K_a = I, also from A to a system of another size. For every operator M on B, Σ tr((K_a⊗I)ρ(K_a†⊗I)(I⊗M)) = tr(ρ(ΣK_a†K_a⊗M)) = tr(ρ(I⊗M)), because K_a⊗I and I⊗M commute. So every chance of Bob stays, and his reduced state too. The chance of a and b, tr(ρ(E_a⊗M_b)), has no order in it. A local quantum measurement on one side of a quantum state can therefore never signal, whether or not a Bell inequality is broken.

**P2.** For Φ+ = (00 + 11)/√2, (⟨u|⊗I)Φ+ has entry conj(u_j)/√2, so it is the conjugate of u with chance 1/2. The conjugates of an orthonormal basis are an orthonormal basis, so the average is I/2. In Z and X the kets are real, so Bob has the same ket; in Y the conjugate is the other ket. For |0⟩ against ± the chance is 1/2. With her 0 kept, Bob has |0⟩ and not I/2.

## Lab

The joint odds of the four pairs of bases agree with a table made by hand (1/2 on the diagonal for equal bases, 1/4 everywhere for different ones). In the browser all 6 settings were filled to 300 pairs, with the phone on and off: counts and percents add up, "100%" rows had no exception, and Clear and a change of Bob's basis start over. The lab has no text input.

`mutall` made 194 one-place changes. Before the last tests 37 went unseen; now 29 do. They are: arguments that may be swapped; the branch for "Alice does nothing", which gives Bob the same odds as a measurement, and that is the theorem; his chance of 1 against his chance of 0, both 1/2; guards for chance 0; a start size in a loop that ends at the same grid. Each of them was then run over the settings of the lab (a wide sample where they are too many), with every number to 1e-9, every text, the layout and the draws compared with the unchanged lab. One did change the page, the heading "nothing" over a pile; a test now holds it (3519382361e2fa9df8cbfc42984bfadd6b398789). Of the rest: none changes a number, a text, a verdict, the picture or a draw.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | lines 18, 28 | Student level showed three choices of Alice on one state and never said that the rule holds for every action and every state (Scope). | 06ea6a2e8cd331426bd847a3df8233fce734748c, 8311c43f040b604f21452af3e74b400e47822489 |
| F2 | P2 | lines 18, 30, 56 | "Only" was false (ns-10). The student level now also shows how a kept result changes Bob's odds. | 186d2d9055b0ed12f7f4b194ed825b4cb4b13346 |
| F3 | P2 | line 56 | False without the word "quantum" (ns-11). | c7f64bb800b7a013fe2e6763b8927f7ddbe387ec |
| F4 | P2 | `NoSignal.astro` | The whole readout was built in the page file, where no test saw it. | 0b26a420f47f0ac2e8acae3fc6ff8a0677fa9258 |
| F5 | P3 | `docs/references.md` | The Watrous link opened at the equivalence proof for channels, not at reduced states. | d943db4b2daac8d03bd6af1be6aa1c2e1870e693 |
| F6 | P2 | kid | The kid level spoke of one state only. Scope: every shared state, and what a kept or told result can change. | 87ade13483c3fab4479a255df0ce3b1730711d29 |
| F7 | P3 | sim | The Guess reason did not use the labels on the page. | eace1c7d8a35c8fc6db1ec02079fdd6fd96b27e6 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200 for all. The copies are kept outside git; the same URLs return them. No withdrawal or erratum note is on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf#page=48 | file as served on 2026-12-25 | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | 6.1.3, PDF p. 48 (heading) and 49: the theorem, and the note on a kept result |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1#page=285 | v1, the only version | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | 9.4, PDF p. 285-286: reduced state of a Bell pair and the remark on faster-than-light communication; 10.3, PDF p. 317 |

**Pages opened again, 2026-12-25.** The cited page of every SOURCE-VERIFIED row was opened a second time. PDF page first, printed page in brackets where it differs. Corrected: Aaronson states the theorem on p. 49, only its heading is on p. 48, and gives no proof. Watrous has the example on p. 285 (279) and the remark on p. 286 (280).

## Changed claims, 2026-12-25, revision eace1c7d8a35c8fc6db1ec02079fdd6fd96b27e6

New: the general rule at kid and student level (P1), the comparison of both records, the example "only 0s where she read 0" (P2), and the word "quantum" (P1). The Watrous link moved to p. 285.

In the second pass over the ten lessons: other shared states can give Bob other odds, but nothing Alice does to her side alone changes them while he keeps every result (P1); and where both measured 0 or 1 and she read 0, he has only 0s (P2).

## Not checked

The page makes no claim about experiments, so none was checked. Native screen-reader checks: not run, see #587.

## Independent review, 2026-12-25, revision e77d23e9bbb850aae48f619d2aab17690df6700d

PASS. The review is the `Review:` line for this revision on [#653](https://github.com/alinademi/quantum-computing-central/issues/653). The step from the shared state to one side's odds was proved again for any local map.
