# toffoli: adversarial audit (#658)

[Issue #658](https://github.com/alinademi/quantum-computing-central/issues/658). Audited 2026-12-25 at commit b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e. Line numbers in the first table refer to `src/content/stops/toffoli.mdx` at that commit. Earlier audit: [batch-06](../batch-06.md), stop 4, read only after the attack below.

**Verdict:** every formula and lab number held. Four P2, all fixed: the answer named neither AND nor SWAP (F1), XOR was not defined (F2), the text above the lab answered the Guess (F5), and the universality theorems were named but not stated, with a link into the middle of a proof (F3).

**Scope (curriculum):** swap two qubits with three CNOTs, and use Toffoli (CCNOT) as a reversible AND.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| to-01 | Flips the target if both controls are 1; \|a,b,t⟩ to \|a,b,t⊕ab⟩; its own inverse (3, 16, 24, 32) | Definition | PROVEN, SOURCE-VERIFIED | All 8 inputs | P1; Watrous PDF pp. 68, 183 (printed 62, 177) | F1 |
| to-02 | Target 0 stores AND, target 1 NAND; inputs remain (16, 24, 32) | Bits | PROVEN, SOURCE-VERIFIED | On a superposed control the inputs do not stay as they were: \|++0⟩ becomes entangled. The text now limits this to bits | P1; Watrous PDF p. 185 (printed 179); Aaronson p. 127 | none |
| to-03 | One control at 1 gives CNOT, both give NOT; reversible classical computation with constants and workspace (6, 32) | Supplied 0s and 1s | PROVEN, SOURCE-VERIFIED | Without constants: 000 stays 000 for ever, so the condition is needed and is there | P2; Preskill pp. 15, 17 | none |
| to-04 | Toffoli alone makes no superposition from a basis state (6, 32) | - | PROVEN | Extra qubits in basis states do not help | P2 | none |
| to-05 | With Hadamard it approximates general quantum computation, real encoding, one extra qubit; not strict universality (6, 32) | Reported theorem | SOURCE-VERIFIED | Shi's universality for real gates means every real gate; the extra qubit is Aharonov's, not Shi's | P3; Shi PDF p. 2 (printed 85), Theorem 1; Aharonov p. 3, Theorem 2 | F3 |
| to-06 | CX01 CX10 CX01 = SWAP; 10, 11, 01, 01 (18, 26, 34 to 36) | - | PROVEN, SOURCE-VERIFIED | All 4 inputs, full matrix | P1; Watrous PDF p. 187 (printed 181), Figure 6.11 | none |
| to-07 | Lab: both gates, 8 inputs, each step (40 to 43) | Exact simulation, samples | PROVEN against own numbers | See Lab | Lab | F4 |
| to-08 | Guess: 110 gives 111 (`toffoli.ts:10`) | Example | PROVEN | Start screen shows 110 before the gate | P1 | F4 |

## Proofs

**P1.** t⊕ab⊕ab = t. The map is a permutation of basis states, so unitary. (a, b) to (a, a⊕b) to (a⊕a⊕b, a⊕b) = (b, a⊕b) to (b, a⊕b⊕b) = (b, a). Linear maps that agree on a basis are equal.

**P2.** t = 1 gives 1⊕ab, NAND. NOT x = NAND(x, x), AND is NOT of NAND, OR(x, y) = NAND(NOT x, NOT y), so NAND and copies give every Boolean function. With a = 1, (b, t) goes to (b, t⊕b): CNOT, and t = 0 gives a copy of a bit. With a = b = 1 the target is flipped. A product of permutations, also on more wires, is a permutation, so it sends one basis state to one basis state.

**P3.** Source statements. Shi, Theorem 1: "The Toffoli gate and any basis-changing single-qubit real gate are universal for quantum computing." By the definition of "universal" after his Definition 1 (PDF p. 3, printed 86) this means, for real gates, that every real gate can be approximated with extra qubits. Aharonov, Theorem 2: Toffoli and Hadamard are computationally universal; Definition 3 on the same page gives n, t, ε, circuits "from a strictly universal set" and the polylogarithmic overhead; Definition 1 (p. 2) gives the extra qubit. This is reported as her result (preprint). Its short step was checked: the real version of controlled-S is H, T, H, T on the third qubit, exact as a matrix; it rests on Kitaev's theorem that controlled-S and H are strictly universal, which is not proved here. S cannot be approached by a real matrix even up to a phase: the ratio of its two entries is i.

## Lab

All 16 settings were set in Chromium on the new build and each step was compared in the unit tests with bit arithmetic. The built page was opened at 320, 390, 768 and 1280 px, light and dark, text at 100% and 200%, all three levels: no console error, no overflow, no axe finding, no math error.

The change-by-change script made 28 changes on the final files; the tests see all 28.

On the joined build every step of all 16 settings (56 steps) was opened in Chromium at 390 px: title, note and rows are those of the lab file, each Guess choice gives the right verdict, and there is no console error.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `toffoli.mdx:3` | The answer left out both halves of the Scope: reversible AND, and SWAP from three CNOTs | 1cb63bee2f703ab7d176b6cddf5032e2434faf42 |
| F2 | P2 | `toffoli.mdx:24` | XOR used and not defined; no reason why the plain AND is not reversible | 1cb63bee2f703ab7d176b6cddf5032e2434faf42 |
| F3 | P2 | `toffoli.mdx:32`, `docs/references.md` | Theorems named, not stated; the link opened page 5, inside the proof, and the theorem is on page 2; "Section 3, Theorem 1.1" (it stands in Section 1); preprint not marked | 1cb63bee2f703ab7d176b6cddf5032e2434faf42 |
| F4 | P3 | `toffoli.mdx:18, 40`, `toffoli.ts:6, 10` | Gate names missing at the kid level, no example there; Guess reason names no control; "ideal probability 1" for a result that comes every time | 1cb63bee2f703ab7d176b6cddf5032e2434faf42 |
| F5 | P2 | `toffoli.ts:10` | The kid text says that a target started at 0 ends at 1 if both controls are on. That is the answer to the Guess on 110. It now asks about 111 | d882daa3ace66647c57f820c34c0a5b91a4a77b8 |
| F6 | P3 | `toffoli.mdx`, kid level | q0, q1, q2 and the matrix rows were not explained | d882daa3ace66647c57f820c34c0a5b91a4a77b8 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git; the same URLs return them. Each page below was opened again before this ledger was closed. No erratum or withdrawal is noted on the arXiv pages.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| watrous-2025-understanding | https://arxiv.org/pdf/2507.11536v1 | v1 | `152c46edc5b04d7d5c166dbd4b2a58a20c8df33faffcf5f26bfafa16c0330344` | PDF pp. 68, 183, 185, 187 (printed 62, 177, 179, 181) |
| watrous-2025-understanding (reader link) | https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information | page of 2026-12-25; the bytes change per visit | `c11793c83c736e35aa796ed34672f2198b7b7a32c809013187b43de8ac1c440e` | section the-swap-operation |
| watrous-2025-understanding (reader link) | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations | page of 2026-12-25; the bytes change per visit | `16cea4e73a4630ea553b9ddecf9c676f7c1d092da70148b3d35ad57c3fd53459` | section toffoli-gates |
| shi-2003-universality | https://www.rintonpress.com/xqic3/qic-3-1/084-092.pdf | journal version, publisher file, read as page images | `a70ab29ff7b096cf87ac455a9d94bcfc007f31b96613c99b7e7a7bda75c4308c` | PDF pp. 1 to 5 (printed 84 to 88) |
| shi-2003-universality | https://arxiv.org/pdf/quant-ph/0205115 | v2 | `99d6536a470603889442c51daf0bebeebf2d8487462e41910c8d8a0cfaf07399` | pp. 2 to 6 (PDF = printed) |
| aharonov-2003-toffoli | https://arxiv.org/pdf/quant-ph/0301040 | v1, the only version; preprint | `377bac7435aee33c7a468e38c2215b57f3f37ccb3bc090b7b130ae77da0ba900` | pp. 2 and 3 (PDF = printed) |
| preskill-1998-ph229-ch6 | https://www.preskill.caltech.edu/ph229/notes/chap6.pdf | author file | `6bade292d99701c8254a7af54f6f713e927c6fb3efb086f8c5beb9d84795df53` | pp. 15 and 17 (PDF = printed) |
| aaronson-2018-qclec | https://www.scottaaronson.com/qclec.pdf | file of 260 PDF pages | `81ac13def489a9775e2d84082b0dcd6a91396527d119addac6001424f8ad4c3f` | p. 127 (PDF = printed) |

## Not checked

- Native screen readers (#587).
- CNOT and T counts of Toffoli: the page makes no claim about them, and they are outside the Scope.
- The proof of Shi's theorem and Kitaev's theorem were read or cited, not rebuilt (reported theorems). Batch-06 records a density proof of its own; it was not run again here.

## Changed claims, 2026-12-25, revision 05e7b44330ecd9b4deeb01a18e17986ab64f0b8d

| ID | New claim | Status | Evidence |
|---|---|---|---|
| to-01b | Answer: flips exactly when both controls are 1; reversible AND with target 0; three CNOTs swap | PROVEN; tested | P1 |
| to-02b | From an AND output of 0 you cannot tell which of three inputs it had; writing the AND can entangle the three qubits (student) | PROVEN | 00, 01, 10 all give 0; \|++0⟩ gives (\|000⟩ + \|010⟩ + \|100⟩ + \|111⟩)/2, where the target 1 goes only with 11 |
| to-05b | Shi, Theorem 1 and Aharonov, Theorem 2, stated with their conditions; real gates cannot approach S | SOURCE-VERIFIED; PROVEN | P3 |
| to-06b | On, off becomes on, on, then off, on (kid) | PROVEN | P1 |
| to-08b | Guess: 111 gives 110; the target holds AND only if it starts at 0, and from 1 it ends as NAND | PROVEN; tested | P1, P2: 1⊕ab |
| to-09 | In the lab, q0 and q1 are the controls and q2 the target; SWAP uses only q0 and q1 (kid) | PROVEN; tested | The gate list of the lab |

## Independent review, 2026-12-25, revision 0021d6c266ca9e886835b742b90136a42121c074

PASS. The review is the `Review:` line for this revision on [#658](https://github.com/alinademi/quantum-computing-central/issues/658). The review worked out all 16 settings of the lab again with separate code and found no wrong value. It opened Shi, Theorem 1, and Aharonov, Theorem 2, and compared them with the page.
