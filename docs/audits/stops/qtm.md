# qtm: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/qtm.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below.

**Verdict:** the walk held at every setting. Six P2, all fixed: earlier models missing (F1), Deutsch's universal machine read as if it were efficient (F2), conditions for a unitary rule not stated (F3), claims on error and amplitudes not at the cited pages (F4), the rule of the walk not given to students (F5), a Guess whose answer stood in the text plus untested texts (F6).

**Scope (curriculum):** context: early quantum computation models and Deutsch's universal QTM; polynomial equivalence with uniform circuit families under uniform bounded-error and efficiently approximable transition and gate assumptions.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| qt-01 | Configurations are state, head position and tape; the rule is local and the whole evolution unitary (3, 23, 29) | Definition | SOURCE-VERIFIED |  | Deutsch section 2; Bernstein and Vazirani p. 11 | none |
| qt-02 | Normalized outgoing amplitudes alone are not enough (29) | Theorem | PROVEN | Counterexample built; also one that meets the first two conditions and fails the third | P1 | F3 (conditions were not stated) |
| qt-03 | Deutsch introduced a universal QTM in 1985 (17, 23, 29) | Fact | SOURCE-VERIFIED; misleading beside "polynomial overhead" | Bernstein and Vazirani p. 3: his simulation overhead is exponential in T | BV PDF p. 3 | F2 |
| qt-04 | Early models | Scope | FALSE (P2): not on the page | Benioff was not named. His model showed no quantum effect at the end of a step | Deutsch PDF p. 5 | F1 |
| qt-05 | T steps reach O(T) cells beyond the input; uniform circuits of polynomial size simulate them (29) | Theorem, T at least the input length | PROVEN (reach); SOURCE-VERIFIED (size) | Quadratic in T | Molina and Watrous pp. 1 and 2 | none |
| qt-06 | Equal power for uniform, polynomial-time, bounded-error computation with easy entries (23, 29) | Theorem | SOURCE-VERIFIED | The cited pages 1 and 2 did not state the error and amplitude conditions. Arbitrary amplitudes would be too strong. For zero error the equality is open, so the condition is needed | Nishimura and Ozawa Theorem 5.2, Remark 1; Molina and Watrous p. 8 | F4 |
| qt-07 | Walk from site 0 and coin 0: 1/2 each at 1 and 3 after one step; site 3 for sure after three (23, 29) | Example | PROVEN | All 48 settings by path sums | P2 | none |
| qt-08 | Measuring yields one position (6, 23) | Born rule | PROVEN |  | P2 | none |
| qt-09 | Lab readout (33) | Simulation | PROVEN and tested | Own numbers for 48 settings | Lab | F5, F6 |

arXiv abstract pages opened on 2026-12-25: v3 is the last version of Nishimura and Ozawa, v1 of Molina and Watrous; no erratum is noted there. Journal errata were not searched. When a QTM may be observed is debated (Myers 1997; Ozawa; Linden and Popescu, quant-ph/9806054). The page avoids the debate: it fixes the number of steps in advance.

A QTM computes no more functions than a classical machine (Deutsch PDF p. 1); the page says nothing against it.

## Proofs

**P1.** "Write 0, move right, keep the state" sends two configurations that differ only in the scanned symbol to the same configuration. So the map is not injective, though each vector has norm 1. The rule "keep the symbol, enter state 0, move left and right with amplitudes 1/√2 and ±1/√2 by the old state" has norm 1 and orthogonal vectors. But heads two cells apart meet in the same configuration, so two columns overlap. The full matrices on a ring of 5 cells confirm all three cases in the unit tests, together with a rule that meets the three conditions and is an isometry. The general statement is Theorem 5.2.2 of Bernstein and Vazirani.

**P2.** One step is U = shift · (H ⊗ I). The shift permutes basis states and H is unitary. From coin 0 at 0: step 1 (|0,3⟩ + |1,1⟩)/√2; step 2 (|0,2⟩ + |1,0⟩ + |0,0⟩ − |1,2⟩)/2; step 3 (|0,3⟩ + |1,3⟩)/√2, since both terms at site 1 cancel. From coin plus: H gives coin 0, so step 1 is |0,3⟩ for sure. Coin 1 and the later steps in the same way. Other start sites are shifts of these.

## Lab

All 48 settings were run in Chromium before and after the fixes. A script compared the ideal chance of each site with own path sums, and checked that counts add to 100 and that sites with chance 0 never occur. No difference. All Guess choices were clicked: only the right one is accepted. Every control works, takes keyboard focus and is 44 px high. The page check at four widths in light and dark found 0 problems, no console errors.

Planted changes by script: 40; before the fixes 19 were not seen. The lab now has 60, and 6 are not seen. Two touch the search for the right Guess index. Four change names in the step list of the sim, which this page never shows. Run again over these 48 settings and 16128 draws, none changed a text, number or draw that the page shows.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `qtm.mdx:17, 23, 29` | Scope asks for early models; Benioff was missing at all three levels | c4e1f0757515e074f2bbea5502e28ab4041074d8 |
| F2 | P2 | `qtm.mdx:23, 29` | The text put Deutsch's universal machine beside "polynomial overhead". His needs exponentially many extra steps; the efficient one is from Bernstein and Vazirani | c4e1f0757515e074f2bbea5502e28ab4041074d8 |
| F3 | P2 | `qtm.mdx:29` | Said that norm 1 is not enough, but not what is. Now the three conditions and a counterexample; also when a QTM may be observed | c4e1f0757515e074f2bbea5502e28ab4041074d8 |
| F4 | P2 | `qtm.mdx:29` | The bounded-error equivalence was not at the cited pages. New source with the theorem | c4e1f0757515e074f2bbea5502e28ab4041074d8, af2b58965e90d6dbb01a6a1bbf90786892c92c73 |
| F5 | P2 | `qtm.mdx:23, 33` | Students were not told which coin side moves the head where, so the example could not be followed. "Internal direction" is now "Direction (coin)" | c4e1f0757515e074f2bbea5502e28ab4041074d8 |
| F6 | P2 | `qtm.ts:12`, `QuantumHead.astro:34`, `qtm.test.ts` | The text gave the Guess answer; its reason did not use the names of the controls; the readout text had no test | c4e1f0757515e074f2bbea5502e28ab4041074d8 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| deutsch-1985-universal | https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf | author copy, 19 pages | `18b422fdcbfa29098c65ecbe90797883d38ba8b065064b0234cbae0f48c26e43` | PDF p. 5: section 2 and Benioff; p. 6: the universal machine and its accuracy; p. 7: not observed before the end, halt bit |
| bernstein-1997-complexity | https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf | author copy, 64 pages | `8a0521426e01f0ab064729afeb36336fafc862f97c6243866fc462028cbed57b` | PDF p. 3: polynomial overhead, and exponential for Deutsch; p. 24: Theorem 5.2.2 with the three conditions |
| molina-2019-qtm | https://arxiv.org/pdf/1808.01701v1 | v1, August 2018 | `1a5938915012fbbfc6072285f1d96f60c5f2ce5a8fc05724de8ad94d175295b7` | PDF pp. 1 and 2: both directions, size quadratic in t; p. 8: amplitudes with easy rational approximations |
| nishimura-2002-uniform | https://arxiv.org/pdf/quant-ph/9906095v3 | v3 | `0744f5d649dedbfd72eab75d7c034c26f22ed3e4384ed4c3d4fd2a1eb1a5c7b6` | PDF p. 25: Theorem 5.2 and Remark 1; p. 5: computable amplitudes |

## Not checked

- Benioff's own papers; the page reports what Deutsch says about them.
- The original text of Yao 1993; his result is cited through Molina and Watrous.
- The proofs of the equivalence theorems; they are reported as results of their authors.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 2b4d02d066a5daae988c6fb767f63ff1b1ecff68

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qt-02b | The three local conditions decide if a rule is unitary; "write 0, move right" fails | SOURCE-VERIFIED; examples PROVEN and tested | P1; Theorem 5.2.2 |
| qt-03b | Deutsch's universal QTM works to any wanted accuracy with exponential overhead; Bernstein and Vazirani found one with polynomial overhead | SOURCE-VERIFIED | BV PDF p. 3; Deutsch PDF p. 6 |
| qt-04b | Benioff: runs by quantum laws, but no quantum effect at the end of each step, so a classical machine can copy it | SOURCE-VERIFIED | Deutsch PDF p. 5 |
| qt-06b | One polynomial-time universal QTM simulates every such circuit family to any accuracy; both models solve the same decision problems in polynomial time with bounded error | SOURCE-VERIFIED | Nishimura and Ozawa PDF p. 25 |
| qt-10 | A QTM must not be observed before the end; so fix the number of steps | SOURCE-VERIFIED | Deutsch PDF p. 7 |
| qt-11 | Guess: coin plus, site 0, one step: always site 3 | PROVEN; tested | P2 |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all 48 settings of the lab. The claims on overhead were read at the source pages.
