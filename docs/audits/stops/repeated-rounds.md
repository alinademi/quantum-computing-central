# repeated-rounds: lesson build (#149)

[Issue #149](https://github.com/alinademi/quantum-algos/issues/149). Writer evidence for a new lesson. Audited 2026-12-24 at commit f29f3e6b7f0e1a46ee398403db22d8eb52d464cd. Line numbers refer to `src/content/stops/repeated-rounds.mdx` at that commit. Sim `src/lib/sims/repeated-rounds.ts`, tests `repeated-rounds.test.ts`.

**Scope:** the checks can be wrong too, so they repeat and are decoded in space and time together. **Needs:** surface-code, readout (built).

**Model:** three data bits, check A on bits 1 and 2, check B on bits 2 and 3, four rounds, then a data readout taken as correct. Checks start at 0. At most one fault: a data bit flips just before a round, or one check reports the wrong value in a round. Bit flips only.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| rr-01 | Checks are imperfect, so they are read again; correcting from one round can add errors (3, 26, 46) | Theorem and method | SOURCE-VERIFIED | Dennis and others, Section III.C, PDF p. 8 | none |
| rr-02 | A detector compares a check with the round before; between two checks a flipped bit fires both at once, an end bit fires one; a wrong reading fires the same detector twice (3, 28-32) | Theorem | PROVEN | P1, P2; tests for every bit and round, first and last round apart | Repetition code |
| rr-03 | The last round needs the final data readout for its second detector (34) | Theorem | PROVEN | P2; test "wrong in the last round" | none |
| rr-04 | Worked example 0,1,0,0 and 0,1,1,1 (36) | Calculation | PROVEN | P2 | Holds with at most one fault, said on the page |
| rr-05 | A decoder explains all detectors in space and time; the lab only looks up single faults; flips of bits 1 and 2 look like a flip of bit 3, and correcting it leaves all three flipped (3, 38) | Theorem and model | PROVEN | P3; test "can be fooled" | none |
| rr-06 | Detector and detection event (44) | Definition | SOURCE-VERIFIED | Gidney, Stim, Section 5.6, PDF p. 15 | none |
| rr-07 | Surface code: data errors are links within a time slice, wrong readings links along time, only chain ends show (46) | Theorem | SOURCE-VERIFIED | Dennis and others, Section IV.B (PDF p. 11) and IV.C (PDF p. 12) | Said of the surface code |
| rr-08 | A single wrong reading is typically two changes in a row on one check (46) | Mechanism | SOURCE-VERIFIED | Fowler and others, Section V, PDF p. 7 | "Typically" kept |
| rr-09 | Google 2021, Sycamore: 21-qubit phase-flip code, 50 rounds, roughly 11% of measurements a detection event apart from first and last rounds, leakage removed by reset (50) | Experiment | SOURCE-VERIFIED | arXiv:2102.06132v1, PDF p. 2 | Published Nature text not read |
| rr-10 | Google 2024, 105-qubit chip: surface code distance 3, 5, 7, detection probabilities 7.7%, 8.5%, 8.7% (51) | Experiment | SOURCE-VERIFIED | arXiv:2408.13687v1, detection section and supplement | Page says it is not a trend with rr-09. Published Nature text not read |
| rr-11 | Kid picture and its break; myth (5, 6, 16-20) | Picture | PROVEN | P2, P3 | none |
| rr-12 | Lab rows, Guess, badges and not-shown list (55-57) | Model output | PROVEN | P1 to P3; tests `repeated-rounds.test.ts` | none |

## Proofs

**P1.** A flip of bit i before round r changes every check that contains i from round r on, the final values too. So each such check differs from the round before exactly once, at r. Bit 1 is only in A, bit 3 only in B, bit 2 in both.

**P2.** A wrong reading of check c in round r changes that one value. c differs from the round before at r and again at r + 1, where the true value is back. For r = 4 the value at r + 1 is the one worked out from the data readout; without it only one detector fires.

**P3.** Detectors add modulo 2 across faults. Flips of bits 1 and 2 before round r give {A at r} plus {A at r, B at r}, which is {B at r}: the pattern of a flip of bit 3. Flipping bit 3 then leaves all three bits flipped, which changes the encoded bit. The 21 cases with at most one fault give 21 different patterns, so the lookup finds each of them.

## Source errors and errata

- The reading row for Fowler and others said "Section XI, Errors during stabilizer measurement". Section XI is about initialization and measurement of logical qubits. Repeated measurement errors are in Section V. The row is changed.
- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1038/s41586-021-03588-y returned none. The other DOIs were not searched. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. The published texts were not read, only the arXiv versions.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| dennis-2002-memory | https://arxiv.org/pdf/quant-ph/0110143 | arXiv v1 | 200, 560644 | `1be59bbc46ec6abd33b1e9bf0ad2e2a5ed905e03337a3f46d89ceaa4e984db59` | Title and authors | PDF pp. 8, 11, 12 |
| fowler-2012-surface | https://arxiv.org/pdf/1208.0928 | arXiv v2 | 200, 2552441 | `eaeb6b9d1283fc0fe1040aebb8248a6ea2e7f514ed3981cd8bbfa9e1fb4d4000` | Title and authors | Section V, PDF p. 7; start of Section XI |
| gidney-2021-stim | https://arxiv.org/pdf/2103.02202 | arXiv v3 | 200, 980894 | `789820e870a064974449cd2a3dcaa2e47062f9e34fcb5d7bfe8f958308162bc9` | Title and author | Section 5.6, PDF p. 15 |
| google-2021-repetition | https://arxiv.org/pdf/2102.06132 | arXiv v1 | 200, 10700330 | `d296436979f11006368a4846ca0e5269be9771f4964f137ebd80d39e1318eb76` | Title | PDF p. 2 |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687 | arXiv v1 | 200, 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | Title | Detection probabilities, main text and supplement |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#149](https://github.com/alinademi/quantum-algos/issues/149).
