# stabilizer-sim: lesson build (#230)

[Issue #230](https://github.com/alinademi/quantum-computing-central/issues/230). Writer evidence for a new lesson. Audited 2026-12-24 at commit d1214120de8e23bbc729c7e62b3cf776573ff062. Line numbers refer to `src/content/stops/stabilizer-sim.mdx` at that commit.

**Scope:** simulate Clifford circuits on thousands of qubits; Stim was built for error-correction circuits. The curriculum row was changed to these words: the old line called Stim the engine of most error-correction studies, and no source for "most" was found. This lesson covers the tableau simulator's cost, Stim's three changes and Pauli frames. The theorem is in [gottesman-knill](gottesman-knill.md) and the rule updates in the stabilizer-states lesson (batch record [batch-05](../batch-05.md)).

**Model:** one Pauli error in the 3-qubit circuit H(0), CNOT(0,1), CNOT(1,2), followed as a Pauli frame to the end, all qubits then measured. No measurement in the middle, reset, random noise, tableau or timing.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ss-01 | A stabilizer state on n qubits is fixed by n signed rows of Paulis, so thousands of qubits stay cheap (3, 16, 28) | Theorem | PROVEN and SOURCE-VERIFIED | Aaronson and Gottesman pp. 3-4; P1 | none |
| ss-02 | A Clifford gate changes only the columns of its qubits (28) | Theorem | PROVEN | P2 | Signs may change too |
| ss-03 | Worked example: ZII, IZI, IIZ to XXX, ZZI, IZZ (30) | Exact | PROVEN | P2 | none |
| ss-04 | A Pauli error can be followed to the end; flipping its X-marked bits in a run without the error gives an equally likely run with it (22, 32) | Theorem | PROVEN | P3; tests | A pairing of runs, not the only one |
| ss-05 | For X on qubit 1 after the first CNOT the frame marks qubits 1 and 2 (32, guess) | Exact | PROVEN | P3; tests | Only for this circuit, stated in the question |
| ss-06 | X on qubit 0 after H leaves the state unchanged; the frame still marks all three bits, and no chance changes (22, 34) | Exact | PROVEN | P3; tests | none |
| ss-07 | A T gate can turn a Pauli row into a mix of rows (36) | Theorem | PROVEN | P4 | none |
| ss-08 | Tableau of n stabilizers and n destabilizers, 2n(2n+1) bits; gate time of order n, measurement at most order n^2 (42) | Algorithm | PROVEN (gate) and SOURCE-VERIFIED | Aaronson and Gottesman p. 4; P2 | none |
| ss-09 | CHP was built to handle thousands of qubits (42) | Source statement | SOURCE-VERIFIED | Aaronson and Gottesman p. 5 | none |
| ss-10 | Stim: built for error-correction circuits (3, 44) | Source statement | SOURCE-VERIFIED | Gidney p. 3; README | none |
| ss-11 | Inverse tableau: fixed measurements in order n, not n^2 (46) | Source statement | SOURCE-VERIFIED | Gidney pp. 3, 10 | His claim, worst case |
| ss-12 | 256 bits at a time, data laid out for memory (47) | Source statement | SOURCE-VERIFIED | Gidney pp. 1, 3, 11 | none |
| ss-13 | One reference sample, then frames; order n bits, constant time per gate; random Z's give fresh results (48) | Source statement | SOURCE-VERIFIED | Gidney p. 8 | none |
| ss-14 | Frames say which results to flip and need Pauli noise; relaxation is not Pauli noise (50) | Source statement | SOURCE-VERIFIED | Gidney p. 8 | none |
| ss-15 | Stim takes Clifford gates, single and joint Pauli measurements, resets, Pauli noise and single-control Pauli feedback; no T or Toffoli (6, 52) | Product limit | SOURCE-VERIFIED | Gate list; README, "main limitations" | Stated for the pinned version |
| ss-16 | Distance-100 surface code: analysis in 15 s, shots at 1 kHz; machine not named in that sentence; comparisons on an i7-8650U laptop (54) | Reported speed | SOURCE-VERIFIED | Gidney pp. 1, 18 | Author's report, not repeated |
| ss-17 | Lab: frame, marked bits, both paired outcomes, whether chances change (58-61) | Model output | PROVEN | P3; tests; browser pass | none |

## Proofs

**P1. Size.** n rows of n letters, two bits a letter, plus a sign: n(2n+1) bits. That n independent commuting signed Paulis fix one state is the stabilizer-states lesson's result, cited there.

**P2. Gates.** A gate U on some qubits sends a row P to U P U†. U is the identity elsewhere, so letters elsewhere are unchanged. H swaps X and Z. CNOT with control c and target t sends X_c to X_c X_t, Z_t to Z_c Z_t, and keeps X_t and Z_c. Applied to ZII, IZI, IIZ in turn this gives XII, IZI, IIZ, then XXI, ZZI, IIZ, then XXX, ZZI, IZZ. In a tableau each of 2n rows changes in one or two columns: time of order n.

**P3. Flips.** Let E be the error and C the rest of the circuit. C E |a> = (C E C†) C |a> with |a> the state before the error, so the error moves to the end by the rules in P2. There E' = X^x Z^z up to a phase. Z^z changes only phases of amplitudes in the measured basis and X^x moves the amplitude of outcome y to y XOR x. So the chance of outcome y XOR x with the error equals the chance of y without it: flipping the bits in x pairs each run without the error with an equally likely run with it. The pairing is not the only one: if S stabilizes the final state, E' and E'S do the same to it. X on qubit 0 just after H leaves |+> unchanged, yet its frame is E' = XXX, a stabilizer of the GHZ state, which pairs 000 with 111.

**P4. T gate.** T X T† = (X + Y)/sqrt 2, which is not a Pauli.

## Reported results

Speeds and the cost improvements are the author's. Stim and CHP were not run.

## Source errors and errata

None found in the parts used.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, generic client name, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| aaronson-2004-stabilizer | https://arxiv.org/pdf/quant-ph/0406196v5 | v5 | 200, 314174 | `ef9e472536b380b60c365ca6a03b92680a43d725cfe5f8189a8325fc16bc11ef` | Title and authors | PDF pp. 1, 3-5 |
| gidney-2021-stim | https://quantum-journal.org/papers/q-2021-07-06-497/pdf/ | published | 200, 985271 | `f4958c4da952d24548d6c12f262bf69c755b921f39bb53d9a8e99ee6ede68475` | Title and author | PDF pp. 1, 3, 7-11, 17-19 |
| stim-readme | https://github.com/quantumlib/Stim/blob/ffe0d043598ed5df0851a3e6b4920359a23fafbd/README.md | commit ffe0d043598e | 200, 7901 (raw file) | `55af3b2b95cc654cc7b7b37e2a2c4b344c6b1619718e57f052ea06fce4c88199` | Repository | Whole file |
| stim-gates | https://github.com/quantumlib/Stim/blob/ffe0d043598ed5df0851a3e6b4920359a23fafbd/doc/gates.md | commit ffe0d043598e | 200, 118471 (raw file) | `706761aa1cd142489596cd62a7dedfb01db754b3edfb61a1edf6a17d58544dec` | Repository | Table of contents and the instruction names |

## Checks

Given/When/Then tests in `src/lib/sims/stabilizer-sim.test.ts`: for every error (X, Y, Z), qubit and place, the frame applied to the ideal state equals a state-vector run with the error, up to phase, and the outcome chances are the ideal ones with the X bits flipped; the named cases; for the seven settings where the error leaves the state unchanged, that the frame leaves the final state unchanged and the lab says the chances stay; the lab rows; bad input; the guess. Writing the CNOT phase-flip rule the wrong way round made a test fail, and it was restored.

Not checked: Stim itself, any timing, noise sampling, measurements in the middle.

## Independent review, 2026-12-24, revision bc784b087ddd1df0045c55417fc1949f8e5cf328

PASS. The review is the `Review:` line for this revision on [#230](https://github.com/alinademi/quantum-computing-central/issues/230).

Lesson read in full. Formulas and lab values recomputed, main numbers and quotes checked in the cited sources, page opened at 320, 390, 768 and 1280 px, light and dark. Not run: full browser suite, screen reader (#587).
