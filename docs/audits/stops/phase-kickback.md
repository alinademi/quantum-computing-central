# phase-kickback: claim records for changed claims

The lesson's audit of record is [batch 06](../batch-06.md). This file holds only the claims added later. It is not a new whole-lesson audit.

## Changed claims, 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719

Ticket #629. Added "Find the first wrong line": `src/components/tools/FindWrongStep.astro`, `src/lib/learn/phase-kickback.ts`, and one tag in `src/content/stops/phase-kickback.mdx`. Independent review passed on 2026-12-24, revision db67011f44db58617558ba1acceddd863da62719. No new source and no new reader link.

| ID | Claim (in the tool) | Status | Proof |
|---|---|---|---|
| phase-kickback-r01 | Lines 1, 2, 3 and 5 follow from the line above | PROVEN | Line 1: \|+⟩ = (\|0⟩ + \|1⟩)/√2 and the tensor product is linear. Line 2: CNOT is \|0⟩⟨0\| ⊗ I + \|1⟩⟨1\| ⊗ X. Line 3: X\|0⟩ = \|1⟩ and X\|1⟩ = \|0⟩, so X\|−⟩ = −\|−⟩. Line 5: line 4 is \|+⟩ ⊗ \|−⟩ by line 1 |
| phase-kickback-r02 | Line 4 does not follow: the −1 is not a global phase | PROVEN | Line 3 is (\|0⟩ − \|1⟩)\|−⟩/√2 = \|−⟩\|−⟩. Line 4 is \|+⟩\|−⟩. ⟨−\|+⟩ = 0, so no phase turns one into the other |
| phase-kickback-r03 | "A CNOT does nothing to \|+⟩\|−⟩" is false | PROVEN | The result is \|−⟩\|−⟩, orthogonal to \|+⟩\|−⟩ |

`src/lib/learn/phase-kickback.test.ts` builds each line as a real vector on two qubits, apart from the data file.

## Why this kind of practice

This is evidence for the choice of the tool, not a claim in the lesson.

McLaren, Adams, Mayer 2015, [IJAIED 25, p. 533 and Limitations p. 538](http://www.cs.cmu.edu/~bmclaren/pubs/McLarenAdamsMayer-DelayedLearningWithErrEx-IJAIED2015.pdf#page=14): 390 pupils, decimals. Explaining and fixing wrong worked examples did better one week later (d = .33). It does not show a clear gain right away (p = .055), or anything about proofs or adults. That group also explained with menus and took more time. Body read on 2026-12-24, SHA-256 `cea12e207a2fea70388ab33f75ec5a04e4ed6df4e3f76e92faf446c3b6305d91`, not committed.
