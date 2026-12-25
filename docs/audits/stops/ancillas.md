# ancillas: adversarial audit

Ticket [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Audited commit `b111bcd636ddf0db43a858ec0d0ceebf51ec9a4e`, 2026-12-25. Line numbers in the first table are at that commit. The earlier audit is [batch 06](../batch-06.md). Its text was read only after the attack on the math and the first run of the lab file.

L = `src/content/stops/ancillas.mdx`, S = `src/lib/sims/ancillas.ts`.

| ID | Exact claim and place | Type, hypotheses | Status | Attack and result | Evidence |
|---|---|---|---|---|---|
| an-01 | "Helper qubits ... with specified initial and final state requirements" (L3) | Definition | True but empty: it does not say which | None needed | F1 |
| an-02 | Myth: a borrowed qubit can be unknown or correlated and must be restored (L5, L6) | Statement | PROVEN | None found | Proof 1 |
| an-03 | "A clean helper has a known starting state, commonly \|0⟩" (L22) | Definition | Not the use in the other lessons: clean also means returned to 0 | Compared with multi-controlled | F1 |
| an-04 | Four Toffolis give the three-controlled X and restore d and its links (L16, L22, L28) | Theorem | PROVEN | 100 random complex 6-qubit states, error 0 | Proof 2 |
| an-05 | With d = 0 the first three are enough; the fourth is needed in this sequence for a dirty helper (L22, L28) | Theorem | PROVEN | On all 32 basis states the first three fail on 8 | Proof 2 |
| an-06 | U = V ⊗ I, up to a global phase; basis columns prove it (L28) | Theorem | PROVEN; when a check on helper states is enough was not said | CZ returns 0 and 1 but changes \|+⟩ | Proof 1; F2 |
| an-07 | Without the last gate the 0/1 odds of the helper look fine but its links are damaged (L22, L28) | Example | PROVEN | Bell pair: 1/2 and 1/4 | Proof 3 |
| an-08 | Why a leftover record matters, measuring and reuse of a helper (nowhere) | Omission | Missing: the page gave no reason to clean up | \|+⟩, a copy, then H: 1/2 | Proof 4; F2 |
| an-09 | Lab, Guess "All" (S) | Amplitudes, overlaps | PROVEN | See Lab | F3 |
| an-10 | Learn more: Aaronson, Section 4.2, PDF page 29 | Pointer | FALSE: the word ancilla is on page 30 | Opened both pages | F4 |

## Proofs

1. If U returns |0⟩ and |1⟩ on the helper, linearity gives U|ψ⟩|h⟩ = h₀(V₀|ψ⟩)|0⟩ + h₁(V₁|ψ⟩)|1⟩, with V₀ and V₁ linear. For |h⟩ = |+⟩ this is a multiple of |+⟩ on the helper only if V₀|ψ⟩ = V₁|ψ⟩. If this holds for every |ψ⟩, U = V ⊗ I. V ⊗ I then acts as the identity on the helper and on everything it is linked to. CZ has V₀ = I and V₁ = Z, so it returns |0⟩ and |1⟩ but is not of this form.
2. After the gates, t changes by (h ⊕ ab)c ⊕ hc = abc, and h by ab ⊕ ab = 0, on every basis state with factor 1. For h = 0 the last term is 0. For m controls: let P be the palindrome of Toffolis that adds x₁...x_(m−1) to the top helper, 2m − 5 gates. P is its own inverse. G adds (top helper)·x_m to t. Then G, P, G, P changes t by x₁...x_m and restores all helpers: 2 + 2(2m − 5) = 4(m − 2) gates. Checked on all basis states for m = 3 to 7. The clean ladder has 2(m − 2) + 1 = 2m − 3 gates.
3. After three gates the state is the ideal one with an extra flip of t by hc. For a basis value of t the flipped part is orthogonal, so the overlap with the ideal is 1 − P(h = 1, c = 1) = 1 − p_c p_h, to be squared. The helper loses its coherence in the part with c = 1: 1 − p_c + p_c(p_h² + (1 − p_h)²) = 1 − 2p_c p_h(1 − p_h). The Bell pair has the same formula with p_h = 1/2. 200 random data and helper states with a random basis target agree to 2e-15.
4. H on the data of (|0⟩|g₀⟩ + |1⟩|g₁⟩)/√2 gives the part |0⟩(|g₀⟩ + |g₁⟩)/2, so p(0) = (1 + Re⟨g₀|g₁⟩)/2. An operation on the helper alone does not change the averaged data state. If g_x = |x⟩ is measured in the |±⟩ basis, the data is (|0⟩ ± |1⟩)/√2, and Z on the result − gives |+⟩ again.
5. For k = 2^r controls a tree makes k/2 + k/4 + ... + 2 = k − 2 ANDs in r − 1 layers, one Toffoli flips t, and r − 1 layers undo the ANDs: 2(k − 2) + 1 = 2k − 3 gates in 2r − 1 layers. In the ladder each gate shares a helper with the next one, so no two run together: 2k − 3 layers. For k = 8: 5 and 13.

## Source manifest

All opened logged out on 2026-12-25, HTTP 200. Title and authors on each body match the registry. No copy is in Git, because no license to redistribute was checked. Fetch them again from the URLs.

| Key | URL | Version | SHA-256 | Places checked |
|---|---|---|---|---|
| childs-notes | https://www.cs.umd.edu/~amchilds/qa/qa.pdf#page=10 | 17 April 2025 | `6e3a32f0aede35e954d665c909fec41f716b955f041957e723e2724ae3efabd1` | PDF p. 10, printed 2: ancilla qubits start and end in \|0⟩ |
| barenco-1995-elementary | https://arxiv.org/pdf/quant-ph/9503016v1#page=18 | v1 | `e329e6e56e234a4c572f8eb2d493b07864e308027fe142985fb76e62229e154d` | PDF = printed: p. 18 Lemma 7.2, 4(m − 2) Toffolis for m ≥ 3; p. 19 circuit, proof, and the note that the extra bits may start in any state and are reset |
| watrous-2025-understanding | https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations#cleaning-up-the-garbage | page of that day | `16cea4e73a4630ea553b9ddecf9c676f7c1d092da70148b3d35ad57c3fd53459` | garbage stops interference; workspace returned to its initial state can be used again |

## Lab

A separate script with its own closed forms drove the page in Chromium: all 540 settings, every step, with both overlap rows at the end and every seventh setting also sampled. Amplitudes agree within 1e-5 (the page shows six digits), odds within the rounding to whole percents, and a real 0 is shown as 0%. There was no console error. The controls are selects, so there is no text field to attack.

One script changed each condition, comparison, + − × ÷, index, real or imaginary part, order of two arguments and text of the lab file, one at a time, in a copy, and ran the lab's own test file: 113 changes, 10 not seen. Each unseen change was then run over every setting of the lab, with the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, with numbers compared to 1e-9 and every text compared. None changed a number, a text, the Guess or a draw. They are the order of the two factors of a product or an overlap, a name that is never shown, the setting text for "not all four", and a sum and a comparison in the Guess that no value here can split.

## Findings

- F1, P2, L3, L22: the answer named no requirement, and "clean" had another meaning than in the other lessons. Clean now means: starts at 0 and is returned to 0. The word is helper, with ancilla named once. Fixed in 7e9577f1a1212d815f074fb8ab4af6597cea9f1a.
- F2, P2, L22, L28: no reason why a helper must be cleaned, no number, nothing on measuring, resetting and reuse, and no condition that a check must meet. Fixed in 7e9577f1a1212d815f074fb8ab4af6597cea9f1a.
- F3, P2, L28: the text above the lab gave the answer to the Guess. New Guess: a helper at 1 with only three gates. Fixed in 7e9577f1a1212d815f074fb8ab4af6597cea9f1a.
- F4, P3, `docs/references.md`: an-10. Replaced by the page of Barenco et al. on borrowed qubits, which the Scope needs. Fixed in ac77a7b70c826e001252298f4fc7dcad99e671f5.
- F5, P2, L16: the overlap rows, the start states and the controls were not explained for the kid. Fixed in 7e9577f1a1212d815f074fb8ab4af6597cea9f1a.
- F6, P3, S and tests: start values that no menu could reach were removed, and the tests now use the key of each menu. Fixed in e3336b4397471b9375adc8f48087f6ae8b6df299. The answer to the myth is in plain words since c18c460c6646453f0481101ff5df12b1d1bd15f5.

The strongest attack that failed: random complex states of all six qubits, with the helper entangled with everything, to find a link that the four gates change. The error was 0.

## After the ten lessons were joined

The helper bit is h, as in uncomputation, in place of d. CCCX and the menu "Protocol", which the lab uses, are explained. Changed in 9e1a0ca46f464bc7c0baeda802dd49ab6cb550f0.

The shared lab display changed with #657, so the page was run again in Chromium with another script, which has its own state vectors: 540 settings, 2430 steps, 93312 amplitudes and chances, 4860 detail rows, 0 differences. Rounded details carry "≈", and minus signs and powers of ten are printed as such. The one-change-at-a-time run was repeated on the lab file with the new display: 113 changes, 10 not seen. Over all settings and the draws 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, none of the 10 changed a number, a text, the Guess or a draw.

Another script changed each number written in the lab file, one at a time: plus 1, and inside a list also to 0. 50 changes, 6 not seen by the tests. They were run over all settings and the same draws, 0, 0.1, 0.25, 0.5, 0.7, 0.9 and 1 − 2⁻⁵³, and none changed a number, a text, the Guess or a draw.

## Not checked

- Screen reader (#587). Browsers other than Chromium.
- `src/lib/draw.ts`, `gate-lab.ts` and `GateLab.astro` were run, not changed. The shared lab shows ideal odds as whole percents (12.5% reads 13%), under the heading "ideal probability (rounded)".
- Nielsen and Chuang, named in the curriculum row, is a paid book and was not opened. No claim rests on it.
- `multi-controlled` on its own branch (#658) was read, not changed. This page says "clean" and "helper" as it does there.

## Changed claims, 2026-12-25, revision 512084a6f69da0ae0738a66d2544f7d71217c93b

| ID | New or changed claim | Status | Evidence |
|---|---|---|---|
| an-11 | Returning every pure helper state for every data state forces U = V ⊗ I; returning 0 and 1 is not enough | PROVEN | Proof 1 |
| an-12 | 4(m − 2) Toffolis with m − 2 borrowed qubits, m ≥ 3, against 2m − 3 with clean ones | PROVEN; SOURCE-VERIFIED | Proof 2; Barenco et al., Lemma 7.2 |
| an-13 | 1 − 2p_c p_h(1 − p_h) and (1 − p_c p_h)²; 1/2 and 1/4 for the Bell pair | PROVEN | Proof 3 |
| an-14 | A copy in a helper makes H read 0 half of the time; undoing it first gives 0 every time; p(0) = (1 + Re⟨g₀\|g₁⟩)/2 | PROVEN | Proof 4 |
| an-15 | A helper back at 0 can be measured and used again; reading, resetting or dropping a record does not repair the data; using a \|±⟩ result can | PROVEN; SOURCE-VERIFIED for reuse | Proof 4; Watrous |
| an-16 | Tree against ladder: 2r − 1 and 2k − 3 layers, 5 and 13 for 8 controls | PROVEN | Proof 5 |
| an-17 | Guess: 0 every time | PROVEN | h = 1, a = b = c = 1: (1 ⊕ 1)·1 = 0 |

## Independent review, 2026-12-25, revision 6c7aaf27cea527af1e1fd42b109e054b74216acf

PASS. The review is the `Review:` line for this revision on [#659](https://github.com/alinademi/quantum-computing-central/issues/659). Tried with separate code: all 540 settings of the lab at every step, and the two chance formulas. The counts were checked at the source page.
