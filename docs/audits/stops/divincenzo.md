# divincenzo: lesson build (#137)

[Issue #137](https://github.com/alinademi/quantum-algos/issues/137). Writer evidence for a new lesson. Audited 2026-12-24 at commit 83c4a0d6354439c701a59b2d524971b2bc76dd96. Line numbers refer to `src/content/stops/divincenzo.mdx` at that commit. Sim `src/lib/sims/divincenzo.ts`, tests `divincenzo.test.ts`.

**Scope:** the DiVincenzo checklist every qubit type must pass: make, start, keep, compute, read. **Needs:** qubit, measurement (built).

**Model:** a made-up qubit is checked against the requirements the job needs. All are yes or no except "keeps its state long enough": gates per lifetime is at least 10,000, the low end of DiVincenzo's rule of thumb. No device, error rate or company.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| dv-01 | 2000: five requirements for computation plus two for communication; discussed for some years before (3, 32) | History | SOURCE-VERIFIED | DiVincenzo PDF pp. 1-2 | none |
| dv-02 | The seven headings, word for word and in order (34-43) | Quotation | SOURCE-VERIFIED | DiVincenzo pp. 2, 3, 3, 4, 6, 7, 7 | Each quoted once |
| dv-03 | The plain readings of the seven and the make, start, keep, compute, read questions (16-24, 34-43) | Explanation | SOURCE-VERIFIED | Same pages | Writer's words |
| dv-04 | Reading gives only 0 or 1 and can change the qubit (26) | Exact | PROVEN | Measurement in the standard basis, taught in the measurement lesson | none |
| dv-05 | The first five are enough for computing alone; key sharing involves only the seventh, with the light qubits still made and detected (45, lab, Guess) | Source statement | SOURCE-VERIFIED | DiVincenzo pp. 6-7 | none |
| dv-06 | 1 s over 100 microseconds is 10,000; 100 microseconds over 20 ns is 5,000; lifetimes differ 10,000 times, gates twice (47-52) | Arithmetic, made-up qubits | PROVEN | P1; tests | Said to be a rough count |
| dv-07 | 2000 rule of thumb: decoherence time 10^4 to 10^5 gate times; random errors about 10^-4 to 10^-5 per gate (58) | Dated estimate | SOURCE-VERIFIED | DiVincenzo pp. 4 and 5 | Dated, "not the limits of today" |
| dv-08 | A 2012 surface code analysis: threshold 0.57% per step, each step failing at random with the same chance, independently (58, lab) | Numerical result | SOURCE-VERIFIED (not rerun) | Fowler et al. p. 11 | Model stated next to the number |
| dv-09 | Knowing a qubit includes its leakage levels; fresh zeros for error correction; 90% readout can be made more reliable (62-64) | Source statements | SOURCE-VERIFIED | DiVincenzo pp. 2-3, 3, 6 | none |
| dv-10 | Not a score and names no winner; in 2000 he wrote nobody could answer that (66) | Source statement | SOURCE-VERIFIED | DiVincenzo p. 7 | Dated |
| dv-11 | Written for the circuit model; restated for other models in 2011 (66) | Source statement | SOURCE-VERIFIED | Pérez-Delgado and Kok p. 1 | none |
| dv-12 | The longest-lived qubit is not thereby the best (5-6) | Consequence | PROVEN | P1 and dv-02 | none |
| dv-13 | Lab: job, lifetime, gate time, six yes or no abilities, "Classical demo" (70-72) | Model output | PROVEN | Tests run all 1728 settings | none |

## Proofs

**P1. The two made-up qubits.** 1 s / 100 µs = 10^6 µs / 10^2 µs = 10^4. 100 µs / 20 ns = 10^5 ns / 20 ns = 5 x 10^3. Lifetimes: 1 s / 100 µs = 10^4. Gates per lifetime: 10^4 / (5 x 10^3) = 2. So a lifetime 10^4 times longer gives only twice as many gate times.

## Search for newer results

The lesson states no newest result and no record. It dates its two numbers (2000 and 2012) and says they are not today's limits. A search of arXiv on 2026-12-24 for work that uses or extends the list (queries "DiVincenzo criteria", from 2020, and with "beyond", "generalized" or "models") found reviews and platform papers, and the 2009 preprint of Pérez-Delgado and Kok. The search read titles only, except for the two cited works, and cannot show that no newer restatement exists.

## Reported theorems

None used. The threshold is a numerical result of the cited analysis.

## Source errors and errata

Crossref showed no correction on 2026-12-24 for DiVincenzo's article or for Pérez-Delgado and Kok. Crossref listed no update for Fowler et al. either. Nielsen and Chuang chapter 7, named in the curriculum, is not free to read and was not used. Journal texts were not compared with the arXiv versions.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Source bodies are kept outside Git.

| Key | URL | Version | HTTP, bytes | SHA-256 | Identity check | Read |
|---|---|---|---|---|---|---|
| divincenzo-2000-physical | https://arxiv.org/pdf/quant-ph/0002077v3 | arXiv v3 | 200, 157653 | `986fd195d8d4b9605375c3c05eccdc6e970f267df188dd1b226261abe8f76119` | Title and author | PDF pp. 1-7 |
| fowler-2012-surface | https://arxiv.org/pdf/1208.0928v2 | arXiv v2 | 200, 2552441 | `eaeb6b9d1283fc0fe1040aebb8248a6ea2e7f514ed3981cd8bbfa9e1fb4d4000` | Title and authors | PDF pp. 10-11 |
| perez-delgado-2011-computers | https://arxiv.org/pdf/0906.4344v2 | arXiv v2 | 200, 291622 | `fab6d96d8abd68dfeb9921eaa3a75c0e927a8463e9b0bf14be208590524a9638` | Title and authors | PDF pp. 1-2 |

## Independent review, 2026-12-24, revision 3e55d3e3b109cff7a5b495e3d1a4b73175f8593f

PASS. The review is the `Review:` line for this revision on [#137](https://github.com/alinademi/quantum-algos/issues/137).
