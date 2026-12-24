# correlated-errors: lesson build (#148)

[Issue #148](https://github.com/alinademi/quantum-algos/issues/148). Writer evidence for a new lesson. Audited 2026-12-24 at commit 0f153f3d63a5277b502d031f86aa954cf05b3423. Line numbers refer to `src/content/stops/correlated-errors.mdx` at that commit. Sim `src/lib/sims/correlated-errors.ts`, tests `correlated-errors.test.ts`.

**Scope:** bursts that hit many qubits at once break the "errors are independent" rule codes rely on. **Needs:** noise-sources, threshold (built).

**Model:** a repetition code with an odd number d of bits, one round. With chance b the round is a burst: every bit flips on its own with chance 1/2. Otherwise each flips on its own with chance p = 0.01 (made up). Bursts hit rounds independently. "Same average" means the same flip chance per bit per round.

## Claim ledger

| ID | Claim (lines) | Type | Status | Evidence | Finding |
|---|---|---|---|---|---|
| ce-01 | Simple arguments assume separate errors; a longer code then fails less often when errors are rare (3, 26) | Theorem | PROVEN | P1 with b = 0; the threshold lesson | none |
| ce-02 | A burst that makes all bits random fails a majority with chance 1/2 at any odd length, so failure stops at b/2; a big enough burst is not helped by a bigger code (3, 28, 38) | Theorem and model | PROVEN | P1; tests "exactly 1/2" and "stops at half" | The assumption is on the page |
| ce-03 | Radiation makes quasiparticles that cross junctions and take qubit energy; gap engineering makes crossing harder (30) | Mechanism | SOURCE-VERIFIED | McEwen and others 2024, abstract and PDF pp. 1-2 | none |
| ce-04 | A 25 ms time constant covers about 25,000 rounds of 1 µs (32) | Calculation | SOURCE-VERIFIED | McEwen and others 2021, PDF pp. 1-3 | Said as the time constant, not the whole event |
| ce-05 | Failure is (1 − b) F(d,p) + b/2, tends to b/2 for p < 1/2; independent flips at q = (1 − b)p + b/2 give F(d,q), which tends to 0 (38) | Theorem | PROVEN | P1, P2; test lists every pattern for d = 3, 7, 15 | none |
| ce-06 | Aharonov, Kitaev and Preskill: pairwise system and environment noise, summed strength per qubit times gate time below a constant at every time; z > D; faults at r places weigh at most ε^r (40) | Theorem | SOURCE-VERIFIED | arXiv:quant-ph/0510231v1, Eqs. (4) to (6), (9) and (24), PDF pp. 1-4 | Published PRL text not read |
| ce-07 | The lab's burst is not of that form, so the proof does not cover it (40) | Theorem | PROVEN | P3 | Says only that this proof does not apply |
| ce-08 | McEwen 2021: 26 Sycamore qubits, before gap engineering, about every 10 s, about 25 ms (44) | Experiment | SOURCE-VERIFIED | arXiv:2104.05219v1, PDF pp. 1, 3; "before" from Google 2024, which credits gap engineering for removing these | Published Nature Physics text not read |
| ce-09 | Harrington: MIT chip, 10 qubits, correlated events 1 per 101 s, cosmic 1 per 592 s, 17.1%; junction films of 30 and 150 nm; no deliberate gap engineering described (6, 45) | Experiment | SOURCE-VERIFIED | arXiv:2402.03208v1, abstract, event rate (PDF main text), fabrication appendix | One chip, one lab, one experiment. Published Nature Communications text not read |
| ce-10 | McEwen 2024: 12-qubit test chip with weak and strong gap engineering; strong ones show no correlated T1 errors (46) | Experiment | SOURCE-VERIFIED | arXiv:2402.15644v2, PDF p. 2 | Published PRL text not read |
| ce-11 | Google 2024: 72-qubit gap-engineered chip, distance-29 repetition code, about once an hour, about 400 µs, floor near 10^-10, older near 10^-6, cause then unknown (47) | Experiment | SOURCE-VERIFIED | arXiv:2408.13687v1, Section IV | Repetition code, said so. Published Nature text not read |
| ce-12 | Kurilovich: 60 of 72 qubits, gap engineered, phase bursts about 1 ms, 1 per 71 s, over half the qubits 1 per 22 min; a plausible cause of the floor; better pulse sequences suggested (48) | Experiment | SOURCE-VERIFIED | arXiv:2506.18228v1, abstract, PDF p. 2, appendix with burst statistics (p. 10) | "Plausible", not shown. Published PRX text not read |
| ce-13 | Gamma rays from materials around a chip can cause such events (6, 18) | Mechanism | SOURCE-VERIFIED | Harrington, source test: an added cesium source raised the rate about ten times | none |
| ce-14 | Kid picture and its break (16-20) | Picture | PROVEN and SOURCE-VERIFIED | P1; ce-03, ce-13 | none |
| ce-15 | Lab rows, Guess, badges and not-shown list (52-54) | Model output | PROVEN | P1, P2; tests `correlated-errors.test.ts` | Made-up rates, said so in the result |

## Proofs

**P1.** In a burst all d bits are independent fair coins. For odd d the number of flips k and d − k are equally likely, and exactly one of them is more than d/2. So the majority fails with chance 1/2. A round is a burst with chance b, so the failure is (1 − b) F(d,p) + b/2. For p < 1/2, F(d,p) tends to 0 as d grows (law of large numbers), so the failure tends to b/2.

**P2.** A given bit flips with chance (1 − b)p + b(1/2) = q. Independent flips at q give F(d,q). q < 1/2 when p < 1/2 and b < 1, so F(d,q) tends to 0.

**P3.** Take r given bits. The chance that all of them flip in one round is at least b (1/2)^r. A bound ε^r for every r needs b (1/2)^r ≤ ε^r, that is b ≤ (2ε)^r. For ε < 1/2 and b > 0 this fails for large r.

## Left out

The 2026 preprint arXiv:2603.13460 on radiation and gap engineering: only its abstract was read, so it is not cited. Terhal (2015), named in the curriculum: not read, so not cited.

## Source errors and errata

- Errata search, 2026-12-24: Crossref `filter=updates:` for 10.1038/s41567-021-01432-8, 10.1103/PhysRevLett.133.240601, 10.1038/s41467-025-61385-x, 10.1103/1bl4-b2f7 and 10.1103/PhysRevLett.96.050504 returned none. This does not show none exists.

## Source manifest

Fetched on 2026-12-24 with `curl -sSL`, default client, no cookies, logged out. Bodies kept outside Git; nothing is copied. Only the arXiv versions were read. No published Nature, Nature Physics, Nature Communications, PRL or PRX text was read.

| Registry key | URL opened | Version | HTTP, bytes | SHA-256 | Identity | Locations checked |
|---|---|---|---|---|---|---|
| mcewen-2021-cosmic | https://arxiv.org/pdf/2104.05219 | arXiv v1 | 200, 1685893 | `23e184084e13b0fd5767402602f006712a62a3fa3fbcba82978df47b2a7dd05a` | Title and authors | PDF pp. 1-3 |
| harrington-2025-cosmic | https://arxiv.org/pdf/2402.03208 | arXiv v1 | 200, 10325680 | `448bc97332fb8f96180d28bdc70b17e0864a65d71797779e6f3cf0b13a954d59` | Title and authors | Abstract, main text rates, source test, fabrication |
| mcewen-2024-gap | https://arxiv.org/pdf/2402.15644 | arXiv v2 | 200, 1648918 | `5b6ad265b755457521fec1ad5d91defe4fdac0a20bb15cd20adce8925d148ee7` | Title and authors | PDF pp. 1-2 |
| google-2024-threshold | https://arxiv.org/pdf/2408.13687 | arXiv v1 | 200, 3825803 | `9ba05a64dfec13f5d733e0e22484e8f22db2482dc2a5a0d63e6f0766c9c3d368` | Title | Section IV |
| kurilovich-2026-bursts | https://arxiv.org/pdf/2506.18228 | arXiv v1 | 200, 3160125 | `49234dc0906a9496af851ac360e27f67698bf857b6b4ff544ce9dc99c6a2c9c6` | Authors; arXiv title differs by one word from the published one | PDF pp. 1-2, 10, appendices |
| aharonov-2006-correlated | https://arxiv.org/pdf/quant-ph/0510231 | arXiv v1 | 200, 108807 | `768edb7788ec7835cba13964ab345829ec95e57aed82312b7db05b80c560639d` | Title and authors | Whole paper, PDF pp. 1-4 |

## Independent review, 2026-12-24, revision fb7c54287d34c6d8b457946779f5e52fc08f2e7b

PASS. The review is the `Review:` line for this revision on [#148](https://github.com/alinademi/quantum-algos/issues/148).
