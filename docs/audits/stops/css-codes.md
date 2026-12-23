# CSS codes (#100): Batch 21 proof and audit

Pinned original: `9900a05529e32cf134fd66b57f45181ec5eb1f60`. Checked 2026-12-04 (Pacific). Candidate repair #522, branch `issue-522-batch-21-repairs`. Scope/Needs: curriculum row 494, stabilizers and Steane (built); classical pair, both Pauli types, compatibility; all three readings, seven pairs and prediction. Original line numbers below refer to `src/content/stops/css-codes.mdx`. Common evidence, commands, source manifests and release gates: [Batch 21](https://github.com/alinademi/quantum-algos/blob/issue-417-batch-21-audit/docs/audits/batch-21.md).

## Claim ledger and derivations

- **C1 PROVEN (2–3, 16–20, 28–34, 46).** Binary code C_i = ker H_i with independent parity rows. For binary vectors, Z^u X^v = (-1)^(u·v) X^v Z^u, by multiplying XZ=-ZX at overlapping sites. Therefore every pair commutes iff H1 H2^T=0 iff row(H2)=C2^perp⊆C1. Same-type checks commute. If one pair anticommutes there is no nonzero common +1 vector: ABv=v and ABv=-BAv=-v. On three bits 110·011=1, proving the myth counterexample (5–6, 36, Guess). For Hamming columns the labels are the seven nonzero 3-bit vectors: each row weight 4, each distinct pair shares two; 1010101 and 0110011 share 3,7.
- **C2 PROVEN, original student condition incomplete (20, 38, 46).** Pure X and Z support spans are independent, rank r1+r2, and an identity-support product must have empty selections of each independent family, so never -I. The joint projector is 2^(-r1-r2) times sum over all stabilizers; only I has nonzero trace. Rank 2^(n-r1-r2). Hence k=k1+k2-n. Original L38 counted checks without stipulating independent rows (duplicates do not halve the space); corrected in #522. Steane 7−3−3=1; 4-bit even-weight 4−1−1=2; Shor 9−6−2=1. The impossible pair has negative formal rank count, not a negative number of encoded qubits.
- **C3 PROVEN with precision repair (3, 22, 40, 48–56).** For each coset u+V of V=C2^perp in C1, normalize its uniform superposition by |V|^(-1/2). Distinct cosets disjoint, X^v permutes each, Z^h gives +1. These 2^k kets exhaust the projector rank. X^a Z^b commutes with all checks iff a∈C1 and b∈C2. It is a stabilizer modulo scalar iff **both** a∈V and b∈C1^perp. For pure X or pure Z use the respective condition. The original L48 “or” risked misclassifying a mixed logical, e.g. logical Z times X stabilizer; repaired. Nontrivial mixed string has at least one nontrivial pure component whose weight is ≤ the union weight. Conversely either pure component can be used by itself. Thus d=min(min wt(C1∖V), min wt(C2∖C1^perp))≥min(d1,d2), k>0. For Shor C1 words constant in each triple (min 3); C2 has equal parities of its three triples (min 2); C2's wt2 words lie in one triple so belong to Z stabilizer span. Nontrivial Z needs odd parity in each triple (wt≥3), and a full triple of X has weight 3 and is not in the X-check span. d=3. Degeneracy follows: a nonidentity check has weight smaller than d.
- **C4 PROVEN (56, 58).** If two X errors of weight≤floor((d1−1)/2) share H1 syndrome their difference is a C1 word of weight<d1, hence zero. Same argument Z with C2. Decode separately; residual phase irrelevant. For arbitrary errors of bounded support expand in Pauli basis; the same syndrome/recovery map acts only on the error environment, not the encoded amplitudes (orthogonal syndromes or stabilizer equivalence). d_i=1 permits only zero errors in its component. For Hamming length 2^r−1, columns distinct and nonzero give distance≥3, and i,j,i⊕j give weight 3; row span nonzero weights 2^(r−1), self-orthogonal for r≥3. Thus [[7,1,3]], [[15,7,3]]. Even-weight [[4,2,2]], repetition plus full code [[3,1,1]]. Punctured RM(1,4) consists of linear functions on nonzero points plus constant 1: 0,15,8,7 weights; its dual has rank 10, the even Hamming word space. X logical coset is the complement of simplex words, minimum 7; odd Hamming word min 3 gives Z logical. Seven lab outputs compared to these parameters.
- **C5 PROVEN, original rate claim corrected (58).** For rate existence choose uniformly a rank-r binary check space U, then rank-r V uniformly within U^perp (2r≤n). Both U and V marginals are uniform because GL(n,2) acts transitively with dual action on V. A fixed nonzero w lies in U^perp with probability (2^(n-r)−1)/(2^n−1)<2^(-r); similarly V^perp. Union bound over 2 sum_{i=1}^{2t} binom(n,i): with fixed relative δ=2t/n<1/2, this volume is at most 2^(n H2(δ)) (bound from Bernoulli binomial expansion), so r>nH2(δ)+1 suffices. In positive-rate regime H2(δ)<1/2 choose r/n→H2(δ) from above, obtaining d≥2t+1 and asymptotic achievable lower bound 1−2H2(δ). Not equality for all codes or negative rates at arbitrary δ. No promise of efficient decoding or FT circuits. Original L58 rate without domain/guarantee corrected.
- **C6 PROVEN (22, 40, 60).** Matching-block CNOT conjugates X on control to XX, Z on target to ZZ, other two unchanged. Any pure stabilizer maps to product of stabilizers; logical X,Z pairs transform exactly likewise. This establishes simultaneous encoded CNOT on matched logical bases. Surface example is CSS by its pure supports. Nonexistence CSS [[5,1,3]]: enumerate all U,V subspaces of F2^5 with dim U+dim V=4 and U⊥V. Every dimension-r space is generated by extension of a dimension-(r−1) space by one vector not in it, deduplicating the full sets. Census sizes [1,31,155,155,31,1]; 2077 admissible pairs. Compute CSS quotient minima by enumerating all 31 nonzero words. Distance histogram 1907 at 1 and 170 at 2; none at 3 or above. This exhaustive finite proof checks **every** binary CSS stabilizer support space up to signs (distance independent of signs).

## Sources and lab

Read Calderbank–Shor 1996 arXiv:quant-ph/9512032v2 PDF pages 11 (Thm 1), 13–15 (rate), and IV (decoding); Steane quant-ph/9601029v3 pp20–21 Thm 5. Gottesman 0904.2557v1 pp11–13 CSS/5-qubit discussion and pp22–23 CNOT. Dennis et al. quant-ph/0110143v1 §IV.F p17 local code. Watrous 2507.11536v1 p443 CSS definition; Error Correction Zoo qubit CSS description. Titles/IDs and full local downloads recorded in batch source manifest. The original Watrous IBM reader link 403; replacement same-author book page verified.

Exact finite check and complete no-5-qubit enumeration in batch-21-check.mjs. Guess = invalid pair. No noise/decoder included, as disclosed. Math and prose scope covered at all levels, kid relative-optimality claim proved by finite census. Independent browser checks and full suite in batch report. No approval: required native/access and remaining source/metadata gates listed there; original findings require reviewed repair #522.

**Observer correction:** k1,k2 are dimensions (code cardinalities 2^k1,2^k2). The finite five-qubit impossibility extends to smaller n by appending fixed |0⟩ CSS ancillas, which preserves the encoded qubit and distance.

## Re-verification, 2026-12-22, revision 68a25e542b2ee9f94699f630f20fa1272588b980

By Claude Sonnet writer for [#417](https://github.com/alinademi/quantum-computing-central/issues/417). The text above is the old ledger, copied unchanged from `93d7c4f0`; its "no approval" notes describe that date. This section is a full claim table on the current lesson, sim and tests. Review pending.

**Changed since the audit pin `9900a055`.** Three lines of the MDX (#522): line 38 (independent rows, "dimensions"), line 48 (pure and mixed stabilizer conditions), line 58 (rate is a lower bound in the positive-rate regime). Sim and tests unchanged.

### Claim ledger

Line numbers are `src/content/stops/css-codes.mdx` unless stated. Old bullet names (for example "old C1") point to the derivations above. "Recomputed" means the script described under Method.

| Claim ID | Claim / location | Status | Proof or source | Finding |
|---|---|---|---|---|
| css-codes-01 | Description: pair two classical codes, check validity and parameters (2) | PROVEN | Old C1, C2 | - |
| css-codes-02 | Answer: valid when C2⊥ ⊆ C1; k = k1 + k2 − n; d ≥ min(d1, d2) when k > 0 (3) | PROVEN | Old C1, C2, C3 | P3: d1 and d2 are not defined in the answer |
| css-codes-03 | Myth and truth: not every pair works; repetition with itself gives ZZI, IXX anticommuting and k = −1 (5–6, 36) | PROVEN | 110·011 = 1 (old C1); recomputed | - |
| css-codes-04 | Kid: two teams, questions must not disturb each other; not every good pair fits (16, 18) | PROVEN | Old C1 | - |
| css-codes-05 | Kid: seven lamps, three questions per team, one secret qubit (20) | PROVEN | 7 − 3 − 3 = 1 (old C2) | - |
| css-codes-06 | Kid: analogy limit; five-qubit code is smaller than any CSS code that fixes any one error (22) | PROVEN | Recomputed: every CSS pair of spaces for n ≤ 6 with k ≥ 1 has d < 3; Steane has n = 7 | - |
| css-codes-07 | Parity checks define a code; rows of H1 give Z checks (flag X), rows of H2 give X checks (flag Z) (28, 30) | PROVEN | Old C1; Z^h anticommutes with X^a iff h·a = 1 | - |
| css-codes-08 | Commute iff even overlap; same as C2⊥ ⊆ C1; named for Calderbank, Shor, Steane 1996 (32) | PROVEN | Old C1; names and year: Gottesman p. 11 | - |
| css-codes-09 | Steane: rows 1010101 and 0110011 overlap in positions 3, 7; Hamming with itself works (34) | PROVEN | Old C1; recomputed | - |
| css-codes-10 | After dropping dependent rows k = n − r1 − r2 = k1 + k2 − n; 4+4−7 = 1, 3+3−4 = 2 with ZZZZ, XXXX; Shor 3+7−9 = 1 (38) | PROVEN | Old C2; recomputed (changed line) | - |
| css-codes-11 | d ≥ min(d1, d2); Steane 3; Shor d1 = 3, d2 = 2, d = 3 (a Z pair in a block does no harm) (40) | PROVEN | Old C3; recomputed | P3: the harmless pair Z0Z2 is a product of checks, not one listed check |
| css-codes-12 | No CSS code has parameters [[5,1,3]] (40, 60) | PROVEN | Old C6 census; recomputed; also Gottesman §3.2, p. 13 | - |
| css-codes-13 | H1, H2 with independent rows; commutation iff H1 H2^T = 0 iff C2⊥ ⊆ C1; k = k1+k2−n; −I not in the group (46) | PROVEN | Old C1, C2 | - |
| css-codes-14 | Attribution: Calderbank–Shor Theorem 1 (second code named by its dual), Steane Theorem 5, labels as Gottesman §3.1 (46) | SOURCE-VERIFIED | CS p. 11; Steane p. 20; Gottesman p. 11 | - |
| css-codes-15 | Codewords are cosets of C2⊥ in C1; X^a commutes iff a ∈ C1, Z^b iff b ∈ C2; stabilizer conditions for pure X, pure Z, mixed; logicals C1/C2⊥ and C2/C1⊥ (48) | PROVEN | Old C3 (changed line) | - |
| css-codes-16 | d = minimum over the two quotients ≥ min(d1, d2); mixed strings never lower it (50–54) | PROVEN | Old C3 | - |
| css-codes-17 | Shor: C1 = [9,3,3], C2 = [9,7,2]; weight-2 words of C2 lie in C1⊥; d = 3; degenerate (54) | PROVEN | Old C3; recomputed | P3: "they are ZZ checks": 6 of the 9 are checks, 3 are products |
| css-codes-18 | Separate decoding repairs X parts ≤ ⌊(d1−1)/2⌋ with Z parts ≤ ⌊(d2−1)/2⌋; any error on ≤ the smaller number (56) | PROVEN | Old C4 | - |
| css-codes-19 | Examples [[7,1,3]], [[15,7,3]], [[4,2,2]], [[15,1,3]] with X distance 7 and Z distance 3, [[3,1,1]] (58) | PROVEN | Old C4; recomputed for all seven lab pairs | - |
| css-codes-20 | CS 1996 abstract and §V: rate at least 1 − 2H2(2t/n) in the positive-rate regime; existence; §IV decoding uses the two classical decoders; no efficient decoder or fault-tolerance claim (58) | SOURCE-VERIFIED | CS p. 1, p. 2, §IV pp. 9–13, §V pp. 13–15 (Eq. 30); old C5 also proves the bound (changed line) | - |
| css-codes-21 | Transversal CNOT is a logical CNOT for every CSS code (60) | PROVEN | Old C6; Gottesman §4.3, p. 23 | - |
| css-codes-22 | Surface code is CSS (Dennis et al. §IV.F) (60) | SOURCE-VERIFIED | Dennis p. 17 | - |
| css-codes-23 | Lab intro, badge "Math calculation", notShown: seven fixed pairs, exact mod-2 arithmetic (64) | PROVEN | All seven outputs equal the recomputed values | - |
| css-codes-24 | Lab readouts and labels (css-codes.ts, mathLab) | PROVEN | Recomputed every row value for k, d1, d2, commutation and [[n,k,d]]; tests 6/6 | - |
| css-codes-25 | Guess: repetition code for both is not a code; why names ZZI and IXX (css-codes.ts, guess) | PROVEN | Recomputed | - |
| css-codes-26 | Scope: two classical codes, one per error type, at all three levels; Needs stabilizers, steane-code | PROVEN | curriculum.md:494; lines 16, 30, 46 | - |
| css-codes-27 | Reading rows: Watrous CSS definition p. 443; EC Zoo qubit CSS description; Gottesman §3.1 (references.md:2150–2152) | SOURCE-VERIFIED | Bodies read; Zoo anchor #description exists | - |

### Method and recomputed numbers

Own Python script (python3.12 -I): build C1, C2 as kernels of the parity rows, check every row overlap mod 2, rank over F2, minimum weights of C1, C2, C1 minus C2⊥ and C2 minus C1⊥. Results (n, k, d1, d2, dX, dZ): Steane 7,1,3,3,3,3; Hamming15 15,7,3,3,3,3; RM pair 15,1,7,3,7,3; Shor 9,1,3,2,3,3; even-weight 4,2,2,2,2,2; bit-flip 3,1,3,1,3,1; repetition both: k = −1, checks do not commute. All equal the text and the lab. The [[5,1,3]] and kid claims: enumerate every pair of orthogonal subspaces of F2^n for n ≤ 6 (1, 7, 50, 446, 5395, 92881 codes with k ≥ 1); none has d ≥ 3.

`node --test src/lib/sims/css-codes.test.ts` (Node v24.18.0) on 68a25e54: 6/6 pass.

### Sources (scoped)

Downloaded once, logged out, on 2026-12-22 into scratch; bodies are not committed. Re-fetch from the URL and compare the SHA-256. For arXiv ids the reader link may be the abstract page; the body read is the PDF of that version. Text read with `pdftotext -layout`; page numbers are PDF pages.

| Key | Body URL | Version | Date | SHA-256 | Licence | HTTP | Places checked |
|---|---|---|---|---|---|---|---|
| gottesman-2009-intro | https://arxiv.org/pdf/0904.2557v1 | v1 | 2026-12-22 | `2d53b60b7616defa1af51a1ad623c0febec565e583b7c1584212436226b3be29` | http://arxiv.org/licenses/nonexclusive-distrib/1.0/ | 200 | p. 11 (§3.1), p. 13 (no [[5,1,3]] CSS), p. 23 (CNOT) |
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | 2026-12-22 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | http://creativecommons.org/licenses/by-sa/4.0/ | 200 | p. 443 CSS definition |
| eczoo | https://errorcorrectionzoo.org/c/qubit_css | - | 2026-12-22 | `0f5f81c88b1408a45106339e44abc2843f2ccaaa15e2f643861eca729ee1f851` | not established | 200 | Description |
| calderbank-1996-good | https://arxiv.org/pdf/quant-ph/9512032v2 | v2 | 2026-12-22 | `9b7572a561522b9937ce281e64da960af3d83a35f1053318744dcfc4ef4fa7f4` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 1–2 abstract and intro; p. 11 Theorem 1; §IV pp. 9–13; §V pp. 13–15 |
| steane-1996-multiple | https://arxiv.org/pdf/quant-ph/9601029v3 | v3 | 2026-12-22 | `f82b8d09cb628d24b436bdb2ef2d947bbf4062395af9115c79257b74aeda2415` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 20–21 Theorem 5 |
| dennis-2002-memory | https://arxiv.org/pdf/quant-ph/0110143v1 | v1 | 2026-12-22 | `1be59bbc46ec6abd33b1e9bf0ad2e2a5ed905e03337a3f46d89ceaa4e984db59` | http://arxiv.org/licenses/assumed-1991-2003/ | 200 | p. 17 §IV.F |

Reader links of this lesson (inline and reading rows) resolve to these bodies or their abstract pages: all HTTP 200; every `#page=` is inside the page count and no other anchor is used except as listed.

**Disposition.** No P1 or P2. Three P3 wording points (rows 02, 11, 17). No open claim. Not run here: build, browser check of the page, full `npm test`, full registry `--links` replay (#9). Screen-reader and manual contrast: not run, see #587.

## Repair results, 2026-12-22, revision 9c540cc6b63d38e152c7361d39e58190f5e5ea63

Ticket #611. The rows above stay as they were found. Each finding below was checked at its source and repaired in the lesson. Line numbers are `src/content/stops/css-codes.mdx` at this revision. Review pending.

| Row | Words now in the lesson | Commit | Proof or source | Status now |
|---|---|---|---|---|
| css-codes-02 | "If C1 and C2 have dimensions k1, k2 and distances d1, d2, the code stores k = k1 + k2 − n qubits" (line 3) | `f3a647be` | Old C1 to C3 above (same definitions) | PROVEN |
| css-codes-11 | "check or a product of checks," (line 40) | `f3a647be` | The pair Z0Z2 = (Z0Z1)(Z1Z2); old C3 | PROVEN |
| css-codes-17 | "(they are ZZ checks or products of them)," (line 54) | `f3a647be` | 6 of the 9 pairs are checks and 3 are products (row 17 recount) | PROVEN |
