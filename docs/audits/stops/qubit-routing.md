# qubit-routing: adversarial audit (#661)

[Issue #661](https://github.com/alinademi/quantum-computing-central/issues/661). Audited 2026-12-25 at commit 55a30b23f5e03b7efdf071b747318c197ed5571b. Line numbers refer to `src/content/stops/qubit-routing.mdx` at that commit. Earlier audit: [batch-07](../batch-07.md), read only after the attack below; nothing in it was refuted.

**Verdict:** the science held. Three P2, all fixed: the start screen of the lab showed the answer of the Guess (F1), "bridge circuits" was not explained (F2), tests did not check the texts (F3). P3 fixed.

**Scope (curriculum):** place qubits on the map of a chip and add SWAPs when a gate needs qubits that are not neighbors. Present at all three levels.

## Claim ledger

| ID | Exact claim (lines) | Type, hypotheses | Status | Attack tried and result | Evidence | Finding |
|---|---|---|---|---|---|---|
| qr-01 | Routing changes a circuit to use only allowed interactions and tracks which logical qubit is where (3) | Definition | PROVEN; SOURCE-VERIFIED | Fits both keeping and restoring the layout | IBM page, Routing stage; SABRE section IV | none |
| qr-02 | A SWAP exchanges complete states, entanglement included; an unknown state cannot be copied (5, 6, 16) | Theorem | PROVEN | SWAP is linear and only relabels the factors, also when they are entangled with others | P1 | none |
| qr-03 | On the line 0–1–2–3, CNOT 0→3: two SWAPs, CNOT, two SWAPs back (22) | Example | PROVEN; tested | Full matrix on 4 wires | P2 | none |
| qr-04 | Distance d: 2(d−1) SWAPs plus one CNOT for the restoring method (28) | Identity; undirected line, one gate | PROVEN | All pairs on lines of up to 7 sites. Tried to read it as a lower bound: the text says "displayed method", and it is not one (a bridge needs 4 CNOTs at d = 2, this route 7) | P2, P3 | none |
| qr-05 | A SWAP is three CNOTs if both directions are allowed (22) | Identity | PROVEN | With one direction, H on both wires before and after reverses a CNOT | P2 | none |
| qr-06 | Retaining the layout or bridge circuits may reduce cost (28) | Existence | PROVEN | 4 against 7 CNOTs at d = 2 | P3 | F2 |
| qr-07 | A directed graph may constrain the CNOT direction (28) | Fact on devices | PROVEN | It is a condition, not a claim on all chips | Definition | none |
| qr-08 | SABRE scores SWAPs by distance for the ready gates and a look-ahead set; forward and backward passes seek a better first map, no guarantee (28) | Statement on a method | SOURCE-VERIFIED | The paper assumes symmetric coupling. It calls the method heuristic | SABRE PDF p. 6 to 8 | F5: the link gave no place |
| qr-09 | "Compare distances and costs in the lab" (22) | Lab text | FALSE | The lab shows no distance | Page | F4 |
| qr-10 | Lab: route, layout, P(1), SWAPs, CNOTs, matrix gap (32) | Matrix products | PROVEN; tested | See Lab | Lab | F3 |
| qr-11 | Guess: 0→3 uses 4 SWAPs (sim line 27) | Example | PROVEN | The start screen says "SWAPs: 4" under the question | P2 | F1 |

The lesson does not say that finding the best routing is hard, so no such claim was checked.

## Proofs

**P1.** SWAP sends |x⟩|y⟩ to |y⟩|x⟩ and is linear, so it maps every state, also an entangled one, to the same state with the two factors renamed. Copying is excluded by the no-cloning theorem (lesson no-cloning).

**P2.** Conjugation with SWAP on (i, j) renames i and j in the gate between them. After d − 1 SWAPs the control stands next to the target; the same SWAPs in reverse order undo the renaming. So the product is the CNOT between the two far sites, exactly, and the other sites get their states back. The count is (d − 1) + 1 + (d − 1). SWAP = CNOT(a,b) CNOT(b,a) CNOT(a,b) on bits: (a, b) → (a, a⊕b) → (b, a⊕b) → (b, a).

**P3, bridge.** On bits (x, y, z): CNOT 1→2 gives (x, y, z⊕y); 0→1 gives (x, y⊕x, z⊕y); 1→2 gives (x, y⊕x, z⊕x); 0→1 gives (x, y, z⊕x). This is CNOT 0→2 on every basis state, so also on every state.

## Lab

All 240 settings, 768 screens (every step), were read from the page in Chromium before and after the fixes. A script compared them with own numbers (own Python matrices and Pauli rules, no code shared with the site). Site texts, chances, SWAP and CNOT counts, the gap and the step counter were all checked. No wrong value, before or after. All Guess choices were clicked after the fix. No console error, no sideways overflow at 320, 390, 768 and 1280 px.

Planted changes by script, after the fixes: 107; 5 not seen by the tests. They set the matrix gap to 0 or swap its sides (the gap is 0 for each setting; own tests multiply the route out), or change a wrong choice inside the search for the right index. The unseen changes were run again over all 240 settings, with shots at the draws 0, 1/2 and 1 − 2^-53: over these settings and draws none changed a text, a number, a draw, a menu or the Guess. The old lab and old tests, in a scratch copy: 107 changes, 35 not seen. 4 more ran into the time limit. The new tests on the old lab file: 10 run, 1 fails, 9 pass. The one that fails is the one that reads every text, menu and Guess word; the others test numbers that were already right.

## Findings

| ID | Severity | Where | Why | Fix |
|---|---|---|---|---|
| F1 | P2 | `qubit-routing.ts:27` | The start screen shows "SWAPs: 4", the answer. New Guess: 0→2 on the straight line, 7 CNOTs in total | 03c4e7034c60a234ab36df62a86ae42718466743 |
| F2 | P2 | `qubit-routing.mdx:28` | "Bridge circuits" was used and explained nowhere. Now with the four CNOTs | 03c4e7034c60a234ab36df62a86ae42718466743 |
| F3 | P2 | `qubit-routing.test.ts` | No own test read a note, a label or a title | 03c4e7034c60a234ab36df62a86ae42718466743 |
| F4 | P3 | `qubit-routing.mdx:22, 32` | "Compare distances", and the list in "Straight [0,1,2,3]" was not explained | 03c4e7034c60a234ab36df62a86ae42718466743 |
| F5 | P3 | `qubit-routing.mdx:28`, `docs/references.md` | The SABRE link gave no section; the IBM link was an old address that redirects | 03c4e7034c60a234ab36df62a86ae42718466743, c77c022705125fd88acc1c17a7466e82ac57fad8 |
| F6 | P3 | student and engineer level | "Logical qubits" not explained at the student level; long paragraphs | 52f34b2c3319247e0b1807a0a93964f2bd243abe |
| F7 | P3 | engineer level, `docs/references.md` | The link said "section IV" and opened PDF p. 7; the section starts on p. 4 | 0e883bddf9e097ee952d55052fde5d2404c59536 |

## Source manifest

Fetched 2026-12-25 with `curl`, logged out, HTTP 200. Copies are kept outside git. The place was opened in the text itself.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| li-2019-sabre | https://arxiv.org/pdf/1809.02573v2 | v2, 13 pages | `c19502a06c680ceb4fa56bded6065596e4a49ec439c84aebfb3256e0490f9baa` | Section IV starts on PDF p. 4; IV-B from p. 5, Algorithm 1 on p. 6; reverse traversal p. 7 (IV-C2); cost function, extended set and decay p. 8 (IV-D) |
| qiskit-docs | https://quantum.cloud.ibm.com/docs/en/qiskit/transpiler-stages | web page | `519f583a67aee955dba7bbb0e58234f78fa6d919acef0abeb61ba622e346e752` | Section "Routing stage" |

## Not checked

- Speed and quality of SABRE on real circuits: the lesson claims neither.
- Native screen readers (#587).
- The full live replay of all reference links.

## Changed claims, 2026-12-25, revision 0e883bddf9e097ee952d55052fde5d2404c59536

| ID | New claim | Status | Evidence |
|---|---|---|---|
| qr-06b | Keep the new layout: the d − 1 SWAPs back are not needed. Bridge: 1→2, 0→1, 1→2, 0→1 equals CNOT 0→2 | PROVEN; tested | P2, P3 |
| qr-09b | Lab intro: the list says which logical qubit stands at sites 0 to 3 | PROVEN; tested | Page and code |
| qr-11b | Guess: 0→2 with restoring costs 7 CNOTs | PROVEN; tested | P2: 2 × 3 + 1 |
| wording | Logical qubits are "the ones in your circuit"; paragraphs split at sentence ends | none new | reading |
| link | Text and link for SABRE: section IV, PDF pp. 4 to 8, opened at p. 4 | none new | PDF p. 4 read again: heading of section IV |

## Independent review, 2026-12-25, revision a54d69db1f18e2d3e28495b2058202909f43e0db

PASS. The review is the `Review:` line for this revision on [#661](https://github.com/alinademi/quantum-computing-central/issues/661). Tried with separate code: all 240 settings of the lab, and the bridge circuit.
