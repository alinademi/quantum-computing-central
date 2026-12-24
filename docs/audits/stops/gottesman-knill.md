# gottesman-knill: claim records for changed claims

The lesson's audit of record is [batch 07](../batch-07.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Sort the cases": `src/components/tools/SortCases.astro`, `src/lib/learn/gottesman-knill.ts`, and one tag in `src/content/stops/gottesman-knill.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| gottesman-knill-r01 | "The theorem says when a fast classical simulation is sure. It says nothing about the other circuits." | PROVEN | The theorem is a sufficient condition: stabilizer start, Clifford gates, Pauli measurements and polynomial-time feed-forward, as the lesson states it (audited in batch 07) |
| gottesman-knill-r02 | H, S, X, CNOT and CZ are Clifford gates; T and Toffoli are not | PROVEN | Each gate is checked on every Pauli string: U P U† must be a Pauli string with a sign |
| gottesman-knill-r03 | Cases 1 and 3 are covered | PROVEN | They meet all the conditions above |
| gottesman-knill-r04 | Case 2: not covered, and still easy | PROVEN | T is not Clifford. One qubit has 2 amplitudes |
| gottesman-knill-r05 | Case 4: not covered | PROVEN | T\|+⟩ = (\|0⟩ + e^(iπ/4)\|1⟩)/√2 is left unchanged by no ±X, ±Y or ±Z |
| gottesman-knill-r06 | Case 5: not covered, and still easy | PROVEN | (X + Z)/√2 is not a Pauli string. Its square is I and its expectation is (⟨X⟩ + ⟨Z⟩)/√2, so the odds are (1 ± E)/2, and the theorem gives ⟨X⟩ and ⟨Z⟩ |
| gottesman-knill-r07 | Case 6: not covered, and still easy | PROVEN | X, CNOT and Toffoli map each basis string to a basis string, so from \|0⟩ the bits are tracked one gate at a time |

`src/lib/learn/gottesman-knill.test.ts` checks which gates are Clifford and the six picks. The data file computes the start, gate and measurement conditions from matrices.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

Alfieri, Nokes, Schunn 2011, [SREE abstract, Findings](https://files.eric.ed.gov/fulltext/ED528947.pdf): in 57 experiments, comparing cases helped (d = .60). It does not show anything about sorting cases into bins. Body read on 2026-12-24, SHA-256 `abb72af15fc9eed59cba92ed3e69d4c46a0b6153e780fe64ab6979f896a2a01a`, not committed.
