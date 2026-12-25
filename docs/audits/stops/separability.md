# separability: adversarial audit (#644)

[Issue #644](https://github.com/alinademi/quantum-computing-central/issues/644). Audited 2026-12-25 at commit 24b414a78cde33798e5032f390fc77b11a477d98. The aim was to prove the math wrong. The earlier audit ([batch 5](../batch-05.md), proofs A8 to A15) was opened only after the attacks below. Line numbers refer to `src/content/stops/separability.mdx` at that commit; "tool" is `src/components/tools/PptLab.astro` and "sim" is `src/lib/sims/separability.ts`.

**Scope:** PPT is necessary in finite dimensions, sufficient in 2x2 and 2x3 (and trivial 1xn), but not in general; use entanglement witnesses.

## Claim ledger

| ID | Claim (lines) | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| sp-01 | Separable = a mix of product states; entangled = no such mix (3, 16, 30, 42) | Definition | SOURCE-VERIFIED | Finite sum or limit: same set in finite dimension (A14 of batch 5) | Peres eq. 1 |
| sp-02 | A negative eigenvalue after the partial transpose means entangled (3, 18, 32, 44) | Theorem, any finite sizes | PROVEN | 60 random complex product mixes: lowest eigenvalue -4e-17, that is 0 | S1 |
| sp-03 | For 2x2 and 2x3, no negative eigenvalue means separable (3, 24, 34, 44; tool) | Reported research theorem | SOURCE-VERIFIED | 6000 random two-qubit states against the concurrence rule, a separate exact test: 1365 entangled, 0 disagree | S2 |
| sp-04 | The index rule; flipping each 2 by 2 block; valid states never have a negative eigenvalue (18, 32, 44) | Definition | PROVEN | B is the fast index, so B's flip is inside the blocks | S1 |
| sp-05 | U ox V leaves the eigenvalues alone (36, 44, 60) | Theorem | PROVEN | 40 random complex pairs: change below 3e-16. A gate on both qubits together does change them; the lesson does not claim more | S1 |
| sp-06 | Some 3x3 and 2x4 entangled states pass the test (24, 34, 44) | Reported result | PROVEN for 3x3; SOURCE-VERIFIED for 2x4 | Exact integers: five orthogonal product vectors, any three span on each side | S3 |
| sp-07 | Those states are bound entangled: no Bell pair by LOCC with vanishing error (44) | Theorem | PROVEN | Tried lucky branches (postselection): still PPT | S4 |
| sp-08 | White noise: eigenvalues (1+x)/4 three times and (1-3x)/4; entangled exactly when x > 1/3 (20, 34, 46-52) | Theorem, 0 <= x <= 1 | PROVEN | Exact fractions at 102 values of x, x = 1/3 included | S5 |
| sp-09 | At x = 1/3 an equal mix of six pairs a, a*; smaller x adds I/4 (52) | Theorem | PROVEN | Exact fractions: equal. Without the conjugate it fails, so the star is needed | S5 |
| sp-10 | Coin noise: -x/2, x/2, 1/2, 1/2, so any x > 0 is entangled (60) | Theorem | PROVEN | Exact fractions at 102 values of x | S5 |
| sp-11 | The mix of the four Bell pairs equals the mix of 00, 01, 10, 11 and is separable (5-6) | Counterexample | PROVEN | Exact: both are I/4 | S5 |
| sp-12 | Witness definition; W = I/2 - Phi+ works, product overlap at most 1/2 (54) | Definition, theorem | PROVEN | Random products reach 0.49985, never above 1/2 | S6 |
| sp-13 | Phi+ = (II + XX - YY + ZZ)/4, three local settings (22, 36, 54) | Theorem | PROVEN | Signs checked on matrices | S6 |
| sp-14 | Every entangled state has a witness, none fits all; a value of 0 or more tells nothing (22, 36, 54) | Theorem | PROVEN | Tried a very strong W: a turned Bell pair always escapes | S7 |
| sp-15 | After RY(beta): (1 - x(1 + 2 cos beta))/4, never negative for cos beta <= 0; coin noise 1/2 - (1+x)cos^2(beta/2)/2 (54-60) | Theorem | PROVEN | All 36,562 lab settings, gap 7e-16 | S8 |
| sp-16 | A negative sample estimate is not a proof (24, 36; tool) | Statistics | PROVEN | At x = 1/3 the true value is 0, yet 30 pairs read below 0 with chance 43% (exact binomial sum) | S9 |
| sp-17 | Lab: matrices, eigenvalues, verdicts, recipe, error bar (64; tool) | Model output | PROVEN; run | See Lab comparison | S5, S8, S9 |
| sp-18 | Lab, after shots: "the witness reads 0 [...] That is below 0" (sim `measuredText`) | Readout | FALSE, fixed | 3, 0 and 7 agreements out of 10: (1 + 0.4 - 1 - 0.4)/4 = 0, but the floats gave -3e-17 | 05f9c605 |
| sp-19 | Lab: "has the exact value -0.000 here, below 0" (sim `val`; white noise, x = 36%, 27 degrees) | Readout | FALSE, fixed | The value is -0.00038. 34 settings showed only zero digits for a value that is not 0 | 9e10917b |
| sp-20 | Guess: only PPT | Model output | PROVEN | -0.05 and 0.35 | S5, S8 |
| sp-21 | Reading links: Horodecki Theorem 3 p. 8, Peres eqs. 1-7 pp. 2-3, TQI Section 6.2.3 PDF p. 360 (printed 352) | Links | SOURCE-VERIFIED | Opened at each place | manifest |

## Proofs

G marks the partial transpose on B, F = |Phi+><Phi+|.

**S1.** (P ox Q)^G = P ox Q^T, and Q^T has the eigenvalues of Q. So a product mix goes to a sum of positive matrices. Next, [(U ox V) rho (U ox V)^dag]^G = (U ox V*) rho^G (U ox V*)^dag, a unitary change, for product rho and so, by linearity, for all rho.

**S2, reported.** M., P. and R. Horodecki 1996, Theorem 3 (arXiv v2 p. 8): a state on C2 ox C2 or C2 ox C3 is separable iff its partial transposition is a positive operator. Same sizes, same conditions, no bound on rank. It leans on theorems of Stormer and Woronowicz, so the exception for deep published theorems applies. Batch 5 (A9) also gives an own proof; it was read here, not redone. The numbers in sp-03 are a check, not a proof.

**S3.** Watrous Example 6.40: u = e1, e3, e1-e2, e2-e3, e1+e2+e3 and v = e1-e2, e2-e3, e3, e1, e1+e2+e3. The five products are orthogonal. If x ox y is orthogonal to all five, then x is orthogonal to three of the u or y to three of the v; any three span C3, so x ox y = 0. Let R = (I - sum of the five normalized projectors)/4. The vectors are real, so R^G = R >= 0. If R were separable, each product vector in its mix would lie in its range, orthogonal to all five: impossible. For 2x4, P. Horodecki 1997, Section IV.B, eqs. 31-42 (pp. 10-12) builds the states for 0 < b < 1.

**S4.** Every branch of an LOCC protocol acts as sum_i (A_i ox B_i) . (A_i ox B_i)^dag. By S1's index rule its output has partial transpose sum_i (A_i ox B_i*) (rho^G on n copies) (A_i ox B_i*)^dag >= 0. So each output pair s is PPT. Then tr(F s) = tr(F^G s^G) = tr(SWAP s^G)/2 <= 1/2. The fidelity with a Bell pair never passes 1/2, for any number of copies.

**S5.** F^G = SWAP/2, with eigenvalues 1/2 three times and -1/2. So x F^G + (1-x)I/4 has (1+x)/4 three times and (1-3x)/4. For the coin mix, the off-diagonal x/2 moves from the 00,11 block to the 01,10 block, which is 0 on its diagonal: eigenvalues x/2 and -x/2; 00 and 11 keep 1/2. Six pairs: the mean of |a><a| ox |a*><a*| over the six states is the partial transpose of the mean of |a><a| ox |a><a|, which is (II + (XX + YY + ZZ)/3)/4. Y^T = -Y, so it becomes (II + (XX - YY + ZZ)/3)/4 = F/3 + (2/3)I/4. For x < 1/3, rho_x = 3x rho_(1/3) + (1-3x) I/4. The four Bell projectors add to I.

**S6.** <Phi+|a b> = (a0 b0 + a1 b1)/sqrt 2, so its square is at most 1/2 by Cauchy-Schwarz, with equality for b = a*. A mix keeps the bound. II + ZZ = 2(|00><00| + |11><11|) and XX - YY = 2(|00><11| + |11><00|), which gives the Pauli form.

**S7.** Existence: the separable states are a compact convex set, so a plane splits off any entangled state; the plane, moved by a multiple of I, is W. For two qubits there is a direct one: if rho^G has the eigenvector n with a negative eigenvalue, W = (|n><n|)^G, since tr(W s) = <n|s^G|n> >= 0 for separable s. None fits all: the mean of (U ox V)^dag W (U ox V) over all local gates is tr(W) I/4, and tr W = 4 tr(W I/4) >= 0 because I/4 is separable. So the mean of <Phi+|(U ox V)^dag W (U ox V)|Phi+> is not negative, and some turned Bell pair is not caught.

**S8.** <Phi+|(I ox RY)|Phi+> = tr(RY)/2 = cos(beta/2). So the fidelity is x cos^2(beta/2) + (1-x)/4 for white noise, and W = (1 - x(1 + 2 cos beta))/4. If cos beta <= 0 this is at least (1-x)/4 >= 0. In the coin mix |00> and |11> each have overlap squared cos^2(beta/2)/2, which gives (1+x)cos^2(beta/2)/2.

**S9.** A mean of n results of +1 or -1 with mean c has variance (1-c^2)/n. The three settings are independent and W has the factor 1/4: the tool's error bar. The shot value is a multiple of 1/(2n) for n pairs per setting, so it can be exactly 0.

## Lab comparison

- Own closed forms against the sim on every setting: 2 noises, 101 values of x, 181 angles = 36,562. Largest gap: eigenvalues 1.9e-15, witness 6.7e-16, correlations 1.1e-15. No wrong PPT or witness verdict. The smallest witness value that is not 0 is 3.5e-5, far above the tool's zero limit of 1.4e-14.
- Recipes at 7 angles: 245 checked, each rebuilds the state to 1e-12, and one is shown exactly when the state is separable.
- Shot sentence: of 20,085 tallies (10, 20, ..., 100 pairs per setting) whose witness is exactly 0, 4,859 came out below 0 in floats before the fix.
- The page in Chromium: 264 settings by the real controls, both matrices against an own density matrix; 240 batches of 30 pairs. Before the fixes: 4 batches with the wrong sentence and 3 settings with only zero digits. After: 0 and 0. The cap holds at 100 pairs per setting. The Guess marks "Only PPT" as right.
- Hostile slider values (empty, -5, 1e9, abc): clamped or set to the middle; no NaN shown.

## Findings

| Severity | Where | What | Fix |
|---|---|---|---|
| P1 | sim line 199 | sp-18: a shot witness of exactly 0 was called "below 0", next to "reads 0" | 05f9c605, test over all 1331 tallies of 10 pairs per setting |
| P2 | sim line 250 | sp-19: a small witness value was shown as 0.000 or -0.000 beside "exact value" | 9e10917b, test over every setting |
| P2 | tool lines 51-75, 361 | At 200% text the two matrices scroll but could not take keyboard focus (WCAG 2.1.1) | 02e52968, the shared scroll wrapper; axe clean at 320, 390, 768 and 1280 px, light and dark |
| P3 | lesson line 22 | "A certain negative ideal score" can be read as "some negative score". "A truly negative ideal score" is clearer | 545a4bb9 |
| P3 | lesson line 60 | "the lab uses 90 to 180 degrees" names the blind part; the slider runs from 0 to 180 | 545a4bb9 |
| P3 | sim `entry` | A small matrix entry can show as "0.00" or "-0.00" (for example at 1 degree) | 545a4bb9 |

The math of the lesson text was not broken. The strongest attack was a search for a two-qubit state on which PPT and the concurrence rule disagree.

Earlier audit: its repairs still hold. It checked the shot estimate as a formula, not the sentence built from its sign, so it did not see sp-18.

## Source manifest

Retrieved 2026-12-25, logged out, HTTP 200. Copies are kept outside Git; fetch them again from the URLs. None is redistributed.

| Key | URL and version | SHA-256 | Places checked |
|---|---|---|---|
| peres-1996-separability | https://arxiv.org/pdf/quant-ph/9604005 (v2, 17 June 1996) | 6574d1af38e331a5ed4f7c58673855e1e580eb96d79fa52338f18cdc22d43998 | whole; eqs. 1-8 pp. 2-3. He transposes the first system and uses the singlet; the eigenvalues are the same |
| horodecki-1996-ppt | https://arxiv.org/pdf/quant-ph/9605038v2 | 399e3bfe9d02e9279d1931968487bfd5312e0a7cc76e19b8b63b4b820acdde70 | Theorem 3 and its proof, p. 8 |
| horodecki-1997-ppt-entangled | https://arxiv.org/pdf/quant-ph/9703004v2 | 497d2a4bc7d9a5045f7b60db7172c971d70ed01907142b716d3682d905bc06a2 | Section IV.A pp. 6-7, IV.B pp. 10-12 |
| horodecki-1998-bound | https://arxiv.org/pdf/quant-ph/9801069v1 | 74f6ecd9cc663274432f1a94075537048d84b93cb8c52344ce2b2924e84cac55 | pp. 1-2, eqs. 4-10 |
| watrous-tqi | https://cs.uwaterloo.ca/~watrous/TQI/TQI.pdf | c8f30116586435fc265273b09ca2d63f4912a5d4b8901db1ada84b03373c6325 | PDF pp. 360-366: Def. 6.39, Example 6.40, Thm. 6.41, Prop. 6.42, Prop. 6.44, Thm. 6.45 |
| TQI errata | https://cs.uwaterloo.ca/~watrous/TQI/TQI.errata.pdf, 21 June 2021 | 53282f3158301a27ee5dde87cf12ea6c463cf308920ff52a47c4b9b5bdbb8054 | whole; no entry for Section 6.2.3 |

One web search for an erratum to the 1996 theorem found none.

The cited pages of the rows marked SOURCE-VERIFIED were opened again on 2026-12-25. No row needed a correction.

## Changed claims, 2026-12-25, revision 02e52968ab58b9e98c2999a47c5e7980668b6329

- sp-18: a shot witness of exactly 0 is called "not below 0". Evidence: S9 and the test "shots whose correlations make the witness exactly 0", which failed before the fix.
- sp-19: a witness value below 0.0005 in size shows five decimals. Evidence: S8 and the test "the exact witness never reads as zero digits unless it is 0", which failed before the fix.
- The two matrices use the shared scroll wrapper.
- No lesson text, formula or source changed.

## Not checked

- Native screen readers: not run (#587).
- The theorems of Stormer and Woronowicz were not opened; S2 rests on the Horodecki paper.
- The journal versions were not compared with the arXiv versions.

## Changed claims, 2026-12-25, revision 545a4bb9d0b8de9074123bfbd08c9dd20db386dc

- Lab: the rounded witness is called "ideal value ... rounded", not "exact value". A matrix entry that is not 0 but is below 0.005 in size reads "≈0", not "0.00" or "-0.00". Tests changed or added, one over every lab setting; they failed before.
- Lesson lines 22 and 60: wording only.

## Independent review, 2026-12-25, revision f1367954fc2d6f35889dcce989078b36a8676eaa

PASS. The review is the `Review:` line for this revision on [#644](https://github.com/alinademi/quantum-computing-central/issues/644). Both closed forms were derived by hand, and all zero settings were found by proof. Small open points are listed above.

## Changed claims, 2026-12-25, revision f5566ecc5eb8a785a037bb31315d2a575997ab96

Tests only. The lesson and the lab did not change ([#652](https://github.com/alinademi/quantum-computing-central/issues/652)).

| ID | Claim | Status | Evidence |
|---|---|---|---|
| lab-tests | The lab tests notice every change tried by the script that alters a number, a verdict or an answer | PROVEN | Tests run, all in `src/lib/sims/`: `separability.test.ts` only. A script changed the lab code in 385 places, one at a time: a condition, a comparison, a sign, an index, a part, an argument order or a text. Before the new tests 99 changes passed, now 56 do. Of those left, 6 are fixed texts that no input changes (labels, hints, the question and its answers) or messages that only a direct call can reach; 15 swap two arguments whose order does not matter; 35 are guards that a check before them already makes, comparisons where both forms give the same result, or loop limits. Each change left was also run over both noises, every strength from 0 to 100%, turns in steps of 15 degrees and of 1 degree at every tenth strength, with 1 to 300 simulated pairs: the numbers, verdicts and texts stayed the same. The private function `trProduct` is called by nothing, and `trace` only by tests; both are left as they are. Expected values come from a separate calculation. |
