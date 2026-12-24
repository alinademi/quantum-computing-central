# circuit-optimization: lesson build (#158)

[Issue #158](https://github.com/alinademi/quantum-computing-central/issues/158). Writer evidence for a new lesson. Audited 2026-12-24 at commit a015c84f6a722649ecebb2ee6b53e663c3d15140. Line numbers refer to `src/content/stops/circuit-optimization.mdx`.

**Scope:** cancel, merge and reorder gates to cut depth and the count of two-qubit gates. **Needs:** transpilation (built).

**Model (lab):** four fixed circuits of CNOT, RZ and RX. The rewrite cancels equal CNOTs and adds turns about one axis when a rule lets the two meet, then packs layers greedily. Both circuits are built as full matrices and compared.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| circuit-optimization-01 | Cancel inverse gates that are side by side, merge turns about one axis, reorder gates that commute; fewer gates or layers (3, 16, 28-32) | Method | PROVEN | P1; tests | none |
| circuit-optimization-02 | CNOT(c,t), RZ, RX; the commutation rules listed (26, 32) | Theorem | PROVEN | P1; test of all ordered gate pairs on 3 qubits | none |
| circuit-optimization-03 | CNOT(0,1) and CNOT(1,2) do not commute; \|100⟩ goes to \|111⟩ or \|110⟩ (32, 46) | Counterexample | PROVEN | P2; test | none |
| circuit-optimization-04 | Worked example: 4 gates, 2 CNOTs, 3 layers to 2 gates, no CNOT, 1 layer (34) | Worked value | PROVEN | P1; test by basis matrix | none |
| circuit-optimization-05 | Four commuting CNOTs: 4 layers as listed, 2 reordered, and 2 is least for these four gates (36) | Worked value | PROVEN | P3; test | It does not speak of other circuits with the same action |
| circuit-optimization-06 | CNOT(0,1), CNOT(1,2), CNOT(0,1) = CNOT(0,2), CNOT(1,2); cancel and reorder alone do not find it (38; myth, 6) | Counterexample | PROVEN | P4; test | none |
| circuit-optimization-07 | A global phase cannot be seen, but can once the block is controlled (3, 44) | Fact | PROVEN | P5 | none |
| circuit-optimization-08 | A rule that allows a swap is enough, not needed; a 360° turn is −I; R(α)R(β) = R(α+β) (46) | Algebra | PROVEN | P1 | none |
| circuit-optimization-09 | ε = operator distance after the best phase: each set of outcomes changes by at most ε, the sum of changes by at most 2ε (48-54) | Theorem | PROVEN | P6; test | none |
| circuit-optimization-10 | Errors add at most; dropping one turn with \|θ\| ≤ π gives ε = 2 sin(\|θ\|/4), 0.0245 at π/64 (54) | Theorem and value | PROVEN | P7; test | none |
| circuit-optimization-11 | A full comparison has 4^n entries: 256 at 4 qubits, over 10^60 at 100 (56) | Arithmetic | PROVEN | 4^4 = 256; 4^100 = 1.6 x 10^60 | none |
| circuit-optimization-12 | Deciding whether at most k CNOTs suffice is NP-hard under Turing reductions; a worst-case statement (3, 20, 58) | Theorem | PROVEN | P8; reported by van de Wetering and Amy, Theorem 5 (preprint) | none |
| circuit-optimization-13 | Tools for large circuits rely on rules of thumb (3) | Practice | SOURCE-VERIFIED | Nam p. 2 (heuristics) | "rely" describes practice, not a theorem |
| circuit-optimization-14 | Nam and others use commutation patterns that are sufficient, not necessary (60) | Published method | SOURCE-VERIFIED | Nam p. 13, subroutine 2 and Figure 5 | none |
| circuit-optimization-15 | Largest Quipper adder, n = 2,048: 28,654 CNOTs with the Heavy setting against 77,763 before (60) | Published benchmark | SOURCE-VERIFIED | Nam p. 6, Table 2; p. 4 ("factor of 2.7") | One benchmark; not reproduced |
| circuit-optimization-16 | Two-qubit steps tend to make more mistakes on today's hardware (18) | Hardware fact, hedged | SOURCE-VERIFIED | van de Wetering and Amy p. 1 ("tend to be much more noisy"); Nam p. 10 ("typically more expensive") | none |
| circuit-optimization-17 | No quick method is known that always finds the shortest list (20) | State of knowledge | PROVEN from 12 | A polynomial-time method would give P = NP | none |
| circuit-optimization-18 | A list of directions as the everyday picture, and where it breaks (16, 20) | Analogy | SOURCE-VERIFIED (as an analogy) | No claim beyond rows 01, 02, 17 | none |
| circuit-optimization-19 | Lab rows, verdicts, limit, badge "Exact simulation", not shown (64) | Model output | PROVEN | Tests: all 16 settings; 400 mixed circuits | "packs layers ... without searching": least depth is not claimed |
| circuit-optimization-20 | Guess: both CNOTs can be removed (lab) | Model output | PROVEN | P1; test | none |

## Proofs

Write CNOT = P0 ⊗ I + P1 ⊗ X with P0 = |0⟩⟨0| and P1 = |1⟩⟨1| on the control.

**P1.** Gates on different qubits act on different tensor factors and commute. RZ is diagonal, so it commutes with P0 and P1: it passes the control. RX(θ) = cos(θ/2) I − i sin(θ/2) X commutes with I and X: it passes the target. Two CNOTs with a shared control or a shared target, where neither control is the other's target: fix the basis state of the control qubits, which neither gate changes; each gate then applies I or X to its target, and these commute. So the two commute on every block, hence everywhere. CNOT is its own inverse. R(α)R(β) = exp(−i(α+β)P/2) = R(α+β), and R(2π) = −I for P = X or Z. In the worked example RZ passes the control and RX the target, so CNOT · (RZ ⊗ RX) · CNOT = RZ ⊗ RX.

**P2.** Order CNOT(0,1) then CNOT(1,2): |100⟩ to |110⟩ to |111⟩. Other order: |100⟩ to |100⟩ to |110⟩.

**P3.** All four pairs commute by P1. Listed order: each gate shares a qubit with the one before (q0, then q2, then q3), so 4 layers. Order (0,1), (3,2), (0,2), (3,1): the first two are disjoint and so are the last two, so 2 layers. Qubit 0 is in two of these gates, which cannot share a layer.

**P4.** On bits (a,b,c): CNOT(0,1), CNOT(1,2), CNOT(0,1) gives b ← a⊕b, c ← c⊕a⊕b, b ← b. CNOT(0,2), CNOT(1,2) gives c ← c⊕a⊕b. Same map. The only equal pair is the two CNOT(0,1); CNOT(1,2) between them commutes with neither, so no allowed swap brings them together.

**P5.** |⟨x|e^{iφ}Uψ⟩|² = |⟨x|Uψ⟩|². Controlled on a qubit, e^{iφ}U acts as P0 ⊗ I + P1 ⊗ e^{iφ}U, so φ becomes a relative phase, which interference shows.

**P6.** Put a = Uψ, b = e^{iφ}Vψ with the best φ, so ‖a − b‖ ≤ ε. Then ‖a − b‖² = 2 − 2 Re⟨a|b⟩ ≥ 2 − 2|⟨a|b⟩| ≥ (1 − |⟨a|b⟩|)(1 + |⟨a|b⟩|) = 1 − |⟨a|b⟩|². For a projector E, p(E) − q(E) = tr(E(|a⟩⟨a| − |b⟩⟨b|)). The difference has eigenvalues ±√(1 − |⟨a|b⟩|²) and zeros, so |p(E) − q(E)| ≤ √(1 − |⟨a|b⟩|²) ≤ ε. Take E as the outcomes where p > q, and then those where q > p: the sum of |p(x) − q(x)| is at most 2ε. The same holds when only some qubits are measured.

**P7.** U2U1 − V2V1 = (U2 − V2)U1 + V2(U1 − V1), and unitaries have norm 1. Phases add, so the best phase of the product does at least as well. For RZ(θ) the eigenvalues are e^{∓iθ/2}, and the same for RX. For |θ| ≤ π, any point e^{iφ} is at angle at least |θ|/2 from one of them, and at φ = 0 it is |θ|/2 from both. The chord of angle |θ|/2 is 2 sin(|θ|/4).

**P8.** Reduction from 3-SAT. Let φ have clauses of three different variables, repeated as needed so that there are 2^L of them. Write O[t, a, F] for the map t ← t ⊕ a·F(x) that leaves every other qubit as it was, whatever its value (a may be left out, meaning 1). For F = F1·F2 and a spare qubit e used nowhere inside, apply in turn O[t,e,F2], O[e,a,F1], O[t,e,F2], O[e,a,F1]: t gains eF2 ⊕ (e ⊕ aF1)F2 = aF1F2, and e is restored. So F = the AND of all clauses needs one spare qubit per level and S(m) = 4 S(m/2) steps, which is O(m²). A single clause is 1 ⊕ n1·n2·n3, where n_i is the negation of literal i, so it needs NOT gates and a controlled NOT with at most four controls, built by the same identity from Toffoli gates and two spare qubits. NOT = H S S H, and Toffoli is exact over H, S, T and CNOT (Nielsen and Chuang, Figure 4.9). So a circuit V of polynomial size does y ← y ⊕ φ(x) for every value of the spare qubits.

Let C be: V, then T on y, then V, then T† on y (T† = T^7). On a basis state it gives the phase exp(iπ((y⊕φ) − y)/4) = exp(iπφ(x)(1 − 2y)/4). If φ is never true, C = I. If φ is always true, C = e^{iπ/4} S† on y, and e^{iπ/4}I = (HS)³, so no CNOT is needed. Otherwise C is not a product of one-qubit unitaries: it is diagonal, so such factors would be diagonal and the ratio of its entries at y = 1 and y = 0 could not depend on x; but that ratio is e^{−iπφ(x)/2}. A circuit without CNOT is a product of one-qubit unitaries.

So: ask whether C can be done with at most 0 CNOTs. If no, φ is satisfiable. If yes, φ is constant, so evaluate it once at x = 0. One question and polynomial work decide 3-SAT. Hence the problem (with number k) is NP-hard under polynomial-time Turing reductions.

## Source errors and errata

- van de Wetering and Amy v3, p. 3: the line for C_f on |z1, 1⟩ sends it to |z2, 1⟩, which cannot be; C_f is diagonal. The lesson rests on its own proof (P8).
- Nam v2, p. 1, says global optimization of arbitrary circuits is QMA-hard, with a citation. The lesson does not repeat it.
- Full errata searches were not made.

## Source manifest

Fetched on 2026-12-24 with `curl` and a generic client name, no cookies, logged out, HTTP 200. Bodies kept outside Git; licenses not checked, so nothing is redistributed.

| Registry key | URL opened | Version | Bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| nam-2018-optimization | https://arxiv.org/pdf/1710.07345v2 | arXiv v2; npj Quantum Information 4, 23 | 584441 | `3f14ed5f4792a1ee4cf78323d66ee19cecad35517b8f074bc9c3b1f906922c97` | Title, authors, arXiv stamp, journal reference on arXiv | pp. 1-6, 10, 13 |
| vandewetering-amy-2023-hard | https://arxiv.org/pdf/2310.05958v3 | arXiv v3, 12 August 2024; no journal reference on arXiv | 457719 | `78c1da38615121bb1eee284489b12d8eb6e4aba05c893ddbe328aa788c65ecea` | Title, authors, arXiv stamp | pp. 1-3 |
| ibm-course-utilityscale | https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/quantum-circuit-optimization | web page | 1030693 | `2bb922a6ad2d4da48bc17be7efdd8adebb6f4652417f99520856a476266c5e38` | Page title; anchor `2-circuit-optimization-matters` present | Heading only; a reading link, no claim rests on it |

## Not checked

The journal version of Nam and others (arXiv v2 was read); their benchmarks were not rerun; the IBM course section was not read in full; native screen-reader checks (#587).

## Independent review, 2026-12-24, revision 81c07d27c49864a7eaaaf9c41efc0ff7a65beb85

PASS. The review is the `Review:` line for this revision on [#158](https://github.com/alinademi/quantum-computing-central/issues/158).
