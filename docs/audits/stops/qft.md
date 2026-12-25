# qft: adversarial audit

Ticket [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Audited commit `55a30b23f5e03b7efdf071b747318c197ed5571b`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 08](../batch-08.md). Its text was read only after the attack on the math and the new lab checks.

L = `src/content/stops/qft.mdx`, S = `src/lib/sims/qft.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| qf-01 | Unitary Fourier transform with exponent +2πixy/N, inverse is the adjoint (L3, L31) | Definition, theorem | PROVEN | Direct sum against the circuit, n = 1 to 5: gap below 2e-16 | Proof 1 |
| qf-02 | Circuit: H, controlled phases 2π/2^(j−i+1), reversal; n, n(n−1)/2 and ⌊n/2⌋ gates (L31) | Theorem, N = 2^n, q0 leftmost | PROVEN; the reason why it works was missing | Wires in the opposite order, no swaps and opposite signs: each gives a gap of 1 or more (n = 2, 3, 4) | Proof 2; F1 |
| qf-03 | O(n²), not a lower bound (L31); "about n squared gates" (L17) | Count | PROVEN; the total is n(n+1)/2 + ⌊n/2⌋, so it grows like n². The approximate and the smaller exact circuit were not named | None found | Proof 3; Coppersmith; Cleve and Watrous; F1 |
| qf-04 | Period r dividing N: only multiples of N/r (L31) | Theorem | PROVEN; nothing was said for r that does not divide N, on the start of the pattern, or on how r is found from the readings | Every third of 16 places: 0, 5 and 11 have 84.2% together, the rest is not 0 | Proof 4; F1 |
| qf-05 | (\|00⟩ + \|10⟩)/√2 gives 00 and 10 with chance 1/2 each; a basis input gives equal chances (L25) | Examples | PROVEN | None found | Lab |
| qf-06 | FFT: O(N log N), all N coefficients, another task (L5, L6, L31) | Comparison | PROVEN; the reason why loading a list is slow was missing | None found | Proof 5; de Wolf, printed p. 32 |
| qf-07 | Lab note "Output bits are in numerical order after the swaps" (S line 8) | Statement about the circuit | FALSE for "Inverse QFT": there the swaps come first and the last gate is H† | Read the last step with "Inverse QFT" | F2 |
| qf-08 | Lab numbers and gate counts (S) | Exact circuit | PROVEN | See Lab | Lab |
| qf-09 | Guess: two qubits, Even positions, where are the peaks (S line 12) | Computed answer | PROVEN, but the page gives the answer in L25 | Read the page first | F3 |

## Proofs

1. The inner product of the columns x and x' is N^(−1) Σ_y e^(2πi(x'−x)y/N). This is 1 for x = x' and a full geometric sum, 0, for all others.
2. y/2^n = Σ_j y_j 2^(−(j+1)), so the sum over y is a product over the bits, with e^(2πix/2^(j+1)) on |1⟩ of the output wire j. In the circuit, wire i gets 2πx_i/2 from H and 2πx_j/2^(j−i+1) from each later j. Now x/2^(n−i) = Σ_j x_j 2^(i−j−1), and the terms with j < i are integers. So wire i holds the factor for output wire n − 1 − i, and the reversal ends the circuit. The gates that control wire i use wires that still hold their input bits.
3. |e^(iθ) − 1| ≤ θ, so a controlled phase θ is within θ of the identity. The angle 2π/2^k occurs n − k + 1 times, which is less than n for k ≥ 2. Leaving out all k > m costs less than n Σ_(k>m) 2π/2^k = 2πn/2^m. Checked with the norm of the difference for n = 2 to 7 and every m < n: the largest gap was 0.33 of this bound.
4. If v is unchanged by a move by r (r divides N), each entry of its transform equals itself times e^(±2πiry/N), so it is 0 unless ry/N is an integer. For L equal amplitudes from x_0 in steps of r, the sum is geometric and x_0 gives only a phase. This is the formula on the page. A period that does not divide N gives no exact zeros in general.
5. A state of n qubits has 2^(n+1) − 2 free real parameters, and a gate on two qubits has at most 16. For each layout of g gates with 16g < 2^(n+1) − 2 the states that can be reached have measure 0, and there are countably many layouts.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure | page of that day | `bad99c60898c4210e669c6ef1ccf8dceab282cf26f890d83886650ba5895a4f8` | Section Quantum Fourier transform: definition with the plus sign, controlled phases, cost O(m²) |
| dewolf-notes | https://homepages.cwi.nl/~rdewolf/qcnotes.pdf | same bytes as arXiv:1907.09415v6 | `b797f4165555d28180438586412e7629fecadb94a7ea81c761de8bdfd37a1fc1` | Section 4.4, PDF pp. 43 and 44, printed 31 and 32; section 4.5, PDF pp. 44 and 45: product form, circuit, approximate version |
| cleve-1997-revisited | https://arxiv.org/pdf/quant-ph/9708016v1 | v1 | `2f4e608d20c79dc4e7997618a20601500ed6660cfd2f5232a27df6f786895a3f` | PDF = printed pp. 8 and 9: section 4 and Fig. 5 |
| coppersmith-1994-aqft | https://arxiv.org/pdf/quant-ph/0201067v1 | v1 | `cd66f085dc0e6995f0b3de1101fbe2dc7f7df10275351a1970400b0ca8f9bd66` | PDF pp. 3 to 5 and 7, printed page = PDF page − 1: angles left out, error, number of operations |
| cleve-2000-parallel | https://arxiv.org/pdf/quant-ph/0006004v1 | v1 | `4e4f310b31988770c0d3022434ace46e9406a97387338999c402d02cfd5e9172` | p. 3, Theorems 1 and 2 |

One web search on 2026-12-25 for smaller exact circuits found one later claim, arXiv:2501.12414, which its author withdrew ("Results were not novel"). The lesson says that Cleve and Watrous give a smaller circuit, not that it is the best known.

## Lab

A separate script with its own state vectors drove the page in Chromium. New page: 30 settings, every step, every amplitude and chance against a gate list written for this check, and the last step also against the direct sum. Audited page: its 24 settings. 0 differences, no console error.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file and `fourier-audit.test.ts`: 68 changes, 3 not seen. All 3 are in the line that computes the answer of the Guess, where the forward and the inverse transform have the same peaks and all amplitudes are real. The test compares the whole Guess, so none of the 3 changes what the page shows.

## Findings

- F1, P2, L17, L25, L31: Scope items without what a reader needs: why the circuit works, a period that does not divide N, one reading gives one multiple and how r follows, the start of the pattern, the approximate version with its error, why loading is slow, and the lab words for the kid. A new input "Every third position" shows a period that does not fit. Fixed in 07eaf60e940e93c32130bdc86c974301e0b6b402, 871e38b867cff7923ee065dc93970b103d86031b and c07e1d9faf2b0d7be84419bfd5e6e6a172ec001c. The kid and student texts were then cut to the 80 to 150 words that `algorithms-coverage.test.ts` asks for: details moved to the engineer text, and the lab words to a paragraph above the lab, in 1e4310e55609313bb7a83e82bb0e68d45339d91f.
- F2, P2, S: qf-07. The note now says when the swaps came, for each direction. A test reads the whole note for all 30 settings. Fixed in 07eaf60e940e93c32130bdc86c974301e0b6b402.
- F3, P2, S: qf-09. New Guess: three qubits, the input 000 and 100. Fixed in 07eaf60e940e93c32130bdc86c974301e0b6b402.
- F4, P3, L17: "about n squared gates" now says that the number grows like n². Fixed in ced54e4ad770d11267641459d097f77bba40105a.

The strongest attack that failed: leaving out small angles, to break the bound 2πn/2^m on the page.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- No own proof of the exact circuit with O(n(log n)² log log n) gates. It is a deep published theorem. The page reports it with authors, theorem and place, so its status is SOURCE-VERIFIED (science rules, Science).
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.

## Changed claims, 2026-12-25, revision 53593a6ff830250d71655c5936909c0ce2d4e38a

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| qf-10 | Product form and the phase on each wire | PROVEN | Proof 2 |
| qf-11 | Error below 2πn/2^m; m = ⌈log₂(2πn/ε)⌉ and fewer than nm controlled phases | PROVEN; SOURCE-VERIFIED | Proof 3; Coppersmith, PDF p. 7 |
| qf-12 | Exact circuit with O(n(log n)² log log n) gates | SOURCE-VERIFIED | Cleve and Watrous, Theorem 2 |
| qf-13 | Formula for L equal amplitudes; N = 16, every third place: about 84% at 0, 5 and 11 | PROVEN | Proof 4; test |
| qf-14 | Almost every list needs Ω(2^n) gates on two qubits to load exactly | PROVEN | Proof 5 |
| qf-15 | Guess: 000, 010, 100, 110 | PROVEN | Proof 4 with r = 4, N = 8 |

### After the ten lessons were joined

Checked again with another script: the circuit against the definition for every basis state with 1 to 5 qubits; the error without the gates k > m for 3 to 7 qubits, every m and 12 random states each, at most 0.15 of the bound 2πn/2^m; and the readings 0, 5 and 11 of the example, 0.842216 together. Cleve and Watrous p. 3 and Coppersmith PDF p. 7 were opened again and hold their claims.

The lab paragraph now says what the inverse transform is. Changed in 9335d76e3a836e3a51c6643394c55157d46c2d43.

Another script changed each number in the lab file by +1 and by −1, 8 of the 32 changes inside lists, and ran each one over all settings, 260 steps and 261560 draws (0, 1/2 and 1 − 2^−53 among them). 29 changed a text, number, Guess or draw, and the tests saw all 29. The other 3 changed none.

## Independent review, 2026-12-25, revision f90d329971abd3b5721e6d1e218a47673e92888d

PASS. The review is the `Review:` line for this revision on [#662](https://github.com/alinademi/quantum-computing-central/issues/662). Tried with separate code: all 30 settings of the lab, the product form and the bit order, the error of left-out phases, and the peaks when r does not divide N.
